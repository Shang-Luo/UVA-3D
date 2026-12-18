import { useCallback, useEffect, useRef, useState } from "react";
import { waypoint, type Scene, type V } from "./types";

export type Clearance = {
  valid: boolean;
  limited: boolean;
  reason: string;
  position: V | null;
  centers: V[];
  radius: number;
  halfHeight: number;
};
type CheckJob = {
  scene: Scene;
  index: number;
  move?: { axis: number; origin: number; snap: boolean };
  receive: (result: Clearance) => void;
  failed?: () => void;
};

export function useRouteChecks(
  scene: Scene | undefined,
  index: number,
  setDraft: (s: Scene | undefined) => void,
  commit: (s: Scene, index: number, label: string) => void,
  message: (s: string) => void,
) {
  const [checked, setChecked] = useState<{
    scene: Scene;
    index: number;
    result: Clearance;
  }>();
  const active = useRef<AbortController | null>(null);
  const next = useRef<CheckJob | null>(null);
  const cancel = useCallback(() => {
    next.current = null;
    active.current?.abort();
    active.current = null;
  }, []);
  // Keep at most one in-flight drag check and one latest mouse position.
  // Selection changes, Escape and pointer-up supersede stale responses.
  async function check(job: CheckJob, dragging = false) {
    if (dragging && active.current) {
      next.current = job;
      return;
    }
    cancel();
    const controller = new AbortController();
    active.current = controller;
    try {
      const response = await fetch("/api/route/check", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          scene: job.scene,
          index: job.index,
          ...job.move,
        }),
        signal: controller.signal,
      });
      if (!response.ok) throw Error();
      const result: Clearance = await response.json();
      if (!controller.signal.aborted) job.receive(result);
    } catch {
      if (!controller.signal.aborted) {
        job.failed?.();
        message("航点净空检查未完成，本次更改未保存");
      }
    } finally {
      if (active.current === controller) {
        active.current = null;
        if (next.current) void check(next.current);
      }
    }
  }
  const clearance =
    scene && checked?.scene === scene && checked.index === index
      ? checked.result
      : undefined;
  useEffect(() => {
    if (!scene?.waypoints[index]) {
      cancel();
      setChecked(undefined);
      return;
    }
    if (!clearance)
      void check({
        scene,
        index,
        receive: (result) => setChecked({ scene, index, result }),
      });
  }, [scene, index, clearance]);
  useEffect(() => cancel, [cancel]);
  const restore = useCallback(
    (initial: Scene) => {
      cancel();
      setDraft(initial);
    },
    [cancel, setDraft],
  );
  function drag(
    initial: Scene,
    candidate: Scene,
    axis: number,
    snap: boolean,
    finish: boolean,
  ) {
    if (initial === candidate) {
      restore(initial);
      return;
    }
    const origin = waypoint(initial.waypoints[index]).position[axis];
    void check(
      {
        scene: candidate,
        index,
        move: { axis, origin, snap },
        failed: () => setDraft(initial),
        receive: (result) => {
          const position = result.position!;
          const original = initial.waypoints[index];
          const changed = result.valid && position[axis] !== origin;
          let updated = initial;
          if (changed) {
            const waypoints = initial.waypoints.slice();
            waypoints[index] = Array.isArray(original)
              ? position
              : { ...original, position };
            updated = { ...initial, waypoints };
          }
          setDraft(updated);
          setChecked({ scene: updated, index, result });
          if (finish) {
            if (changed) commit(updated, index, "移动航点 " + (index + 1));
            if (result.limited)
              message(
                (changed ? "停在可用边界 · " : "保留原位 · ") + result.reason,
              );
          }
        },
      },
      !finish,
    );
  }
  function save(s: Scene, selected: number, label: string) {
    const i = s.waypoints[selected] ? selected : -1;
    // Deleting a point must not depend on clearance of the next selection.
    if (scene && s.waypoints.length < scene.waypoints.length) {
      cancel();
      commit(s, i, label);
      return;
    }
    void check({
      scene: s,
      index: i,
      receive: (result) => {
        if (result.valid) {
          commit(s, i, label);
        } else {
          message("未保存 · " + result.reason);
        }
      },
    });
  }
  return { clearance, cancel, restore, drag, save };
}
