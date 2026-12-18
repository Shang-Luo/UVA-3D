import type { Scene } from "./types.ts";

export const UNDO_KEY = "aero-undo-steps";
export const MAX_UNDO = 100;
export function readUndoLimit() {
  try {
    const n = Number(localStorage.getItem(UNDO_KEY));
    if (Number.isInteger(n) && n >= 1 && n <= MAX_UNDO) return n;
  } catch {
    /* Private browsing */
  }
  return 10;
}

// Scene edits replace immutable entries. Retain just the changed span, never
// drone/sensor configuration, WebSocket frames, Three objects or video.
type Patch<T> = { at: number; count: number; previous: T[] };
function difference<T>(before: T[], after: T[]): Patch<T> | undefined {
  if (before === after) return;
  const same = (a: T, b: T) =>
    a === b || JSON.stringify(a) === JSON.stringify(b);
  const length = Math.min(before.length, after.length);
  let start = 0,
    end = 0;
  while (start < length && same(before[start], after[start])) start++;
  if (start === length && before.length === after.length) return;
  while (
    end < length - start &&
    same(before[before.length - 1 - end], after[after.length - 1 - end])
  )
    end++;
  return {
    at: start,
    count: after.length - start - end,
    previous: before.slice(start, before.length - end),
  };
}
function restore<T>(list: T[], patch?: Patch<T>) {
  if (!patch) return list;
  const next = list.slice();
  next.splice(patch.at, patch.count, ...patch.previous);
  return next;
}
type Edit = {
  label: string;
  obstacles?: Patch<Scene["obstacles"][number]>;
  waypoints?: Patch<Scene["waypoints"][number]>;
  options: Partial<Pick<Scene, "cruise" | "loop" | "algorithm" | "ceiling">>;
};
export class EditHistory {
  private entries: Edit[] = [];
  private limit = readUndoLimit();
  get size() {
    return this.entries.length;
  }
  get capacity() {
    return this.limit;
  }
  set capacity(value: number) {
    if (!Number.isFinite(value)) return;
    this.limit = Math.min(MAX_UNDO, Math.max(1, Math.round(value)));
    this.trim();
    try {
      localStorage.setItem(UNDO_KEY, String(this.limit));
    } catch {
      /* Optional */
    }
  }
  private trim() {
    if (this.size > this.limit) this.entries.splice(0, this.size - this.limit);
  }
  clear() {
    this.entries.length = 0;
  }
  record(before: Scene, after: Scene, label: string) {
    const obstacles = difference(before.obstacles, after.obstacles);
    const waypoints = difference(before.waypoints, after.waypoints);
    const options: Edit["options"] = {};
    if (before.loop !== after.loop) options.loop = before.loop;
    if (before.cruise !== after.cruise) options.cruise = before.cruise;
    if (before.algorithm !== after.algorithm)
      options.algorithm = before.algorithm;
    if (
      before.ceiling?.enabled !== after.ceiling?.enabled ||
      before.ceiling?.height !== after.ceiling?.height
    )
      options.ceiling = before.ceiling;
    if (!obstacles && !waypoints && !Object.keys(options).length) return;
    this.entries.push({ label, obstacles, waypoints, options });
    this.trim();
  }
  undo(current: Scene) {
    const edit = this.entries.pop();
    if (!edit) return;
    return {
      label: edit.label,
      scene: {
        ...current,
        ...edit.options,
        obstacles: restore(current.obstacles, edit.obstacles),
        waypoints: restore(current.waypoints, edit.waypoints),
      },
    };
  }
}
