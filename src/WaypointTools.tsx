import {
  useLayoutEffect,
  useRef,
  useState,
  type PointerEvent,
  type CSSProperties,
} from "react";
import { Grid3X3, LockKeyhole } from "lucide-react";
import {
  AXES,
  dragPosition,
  projectAxes,
  slots,
  type Handle,
} from "./waypoint-drag";
import { waypoint, type Scene } from "./types";
import type { World } from "./world";

type Drag = {
  pointer: number;
  axis: number;
  x: number;
  y: number;
  handle: Handle;
  initial: Scene;
  snap: boolean;
};

export function WaypointTools({
  world,
  index,
  scene,
  snap,
  preview,
  save,
}: {
  world: World;
  index: number;
  scene: Scene;
  snap: boolean;
  preview: (s: Scene) => void;
  save: (s: Scene) => void;
}) {
  const root = useRef<HTMLDivElement>(null);
  const drag = useRef<Drag | null>(null);
  const [active, setActive] = useState(-1);
  const point = waypoint(scene.waypoints[index]);
  const handles = useRef<Handle[]>([]);

  useLayoutEffect(() => {
    const el = root.current!;
    const project = () => {
      const projected = projectAxes(
        world.camera,
        point.position,
        world.host.clientWidth,
        world.host.clientHeight,
      );
      el.hidden = !projected;
      if (!projected) return;
      el.style.transform =
        "translate(" + projected.x + "px," + projected.y + "px)";
      handles.current = projected.handles;
      projected.handles.forEach(({ angle, segment }, i) => {
        const button = el.children[i] as HTMLButtonElement;
        button.dataset.segment = segment;
        button.style.setProperty("--axis-angle", angle + "rad");
      });
    };
    world.projectSelection = project;
    project();
    return () => {
      world.projectSelection = undefined;
    };
  }, [world, point.position]);

  function release() {
    drag.current = null;
    world.axisDragging = false;
    world.orbit.enabled = true;
    setActive(-1);
  }
  useLayoutEffect(() => {
    const cancel = () => {
      if (!drag.current) return;
      preview(drag.current.initial);
      release();
    };
    const escape = (e: KeyboardEvent) => {
      if (e.key === "Escape" && drag.current) {
        e.preventDefault();
        e.stopImmediatePropagation();
        cancel();
      }
    };
    window.addEventListener("blur", cancel);
    window.addEventListener("keydown", escape, true);
    return () => {
      window.removeEventListener("blur", cancel);
      window.removeEventListener("keydown", escape, true);
      world.axisDragging = false;
      world.orbit.enabled = true;
    };
  }, [world, preview]);

  function start(e: PointerEvent<HTMLButtonElement>, axis: number) {
    if (e.button !== 0 || drag.current) return;
    e.preventDefault();
    e.currentTarget.setPointerCapture(e.pointerId);
    drag.current = {
      pointer: e.pointerId,
      axis,
      x: e.clientX,
      y: e.clientY,
      handle: handles.current[axis],
      initial: scene,
      snap,
    };
    world.axisDragging = true;
    world.orbit.enabled = false;
    setActive(axis);
  }
  function move(e: PointerEvent<HTMLButtonElement>, finish = false) {
    const d = drag.current;
    if (!d || d.pointer !== e.pointerId) return;
    const old = d.initial.waypoints[index];
    const orig = waypoint(old);
    const position = dragPosition(
      orig,
      d.axis,
      d.handle,
      e.clientX - d.x,
      e.clientY - d.y,
      d.snap,
    );
    const changed = position[d.axis] !== orig.position[d.axis];
    const waypoints = d.initial.waypoints.slice();
    waypoints[index] = Array.isArray(old) ? position : { ...old, position };
    const next = changed ? { ...d.initial, waypoints } : d.initial;
    preview(next);
    if (finish) {
      release();
      if (changed) save(next);
    }
  }
  return (
    <div ref={root} className="axisOrigin" data-active={active}>
      {AXES.map((name, i) => {
        const locked = i === 2 && point.kind === "land";
        return (
          <button
            key={name}
            className={"axisHandle axis" + name}
            disabled={locked}
            data-axis={name}
            data-dragging={active === i}
            aria-label={
              locked ? "降落点 Z 轴已锁定" : "沿 " + name + " 轴移动航点"
            }
            onPointerDown={(e) => start(e, i)}
            onPointerMove={(e) => move(e)}
            onPointerUp={(e) => move(e, true)}
            onLostPointerCapture={(e) => {
              if (e.pointerId === drag.current?.pointer) {
                preview(drag.current.initial);
                release();
              }
            }}
          >
            <svg
              preserveAspectRatio="none"
              viewBox="0 0 74 24"
              aria-hidden="true"
            >
              <path d="M 1,10 H 53 L 51,4 L 73,12 L 51,20 L 53,14 H 1 Z" />
            </svg>
            <span>
              {name}
              {locked && <LockKeyhole />}
            </span>
          </button>
        );
      })}
      {active !== -1 && (
        <output>
          {AXES[active]} {point.position[active].toFixed(2)} m
        </output>
      )}
    </div>
  );
}

export function WaypointWheel({
  snap,
  toggle,
}: {
  snap: boolean;
  toggle: () => void;
}) {
  const timer = useRef<number | undefined>(undefined);
  const [hint, showHint] = useState(false);
  function hideHint() {
    window.clearTimeout(timer.current);
    showHint(false);
  }
  useLayoutEffect(() => {
    window.addEventListener("blur", hideHint);
    return () => {
      window.clearTimeout(timer.current);
      window.removeEventListener("blur", hideHint);
    };
  }, []);
  return (
    <div className="waypointWheel" role="group" aria-label="航点工具">
      {slots.map((degrees, i) => (
        <div
          key={degrees}
          className="wheelSlot"
          data-angle={degrees}
          style={{ "--angle": -degrees + "deg" } as CSSProperties}
        >
          {i === 0 ? (
            <button
              type="button"
              className="gridSnap"
              onPointerEnter={(e) => {
                if (e.pointerType === "touch") return;
                window.clearTimeout(timer.current);
                timer.current = window.setTimeout(() => showHint(true), 250);
              }}
              onPointerLeave={hideHint}
              onPointerCancel={hideHint}
              onClick={toggle}
              aria-label="水平网格吸附（2 米）"
              aria-pressed={snap}
            >
              <Grid3X3 />
              <span role="tooltip" hidden={!hint}>
                {snap ? "关闭" : "开启"}网格吸附
              </span>
            </button>
          ) : (
            <i aria-hidden="true" />
          )}
        </div>
      ))}
    </div>
  );
}
