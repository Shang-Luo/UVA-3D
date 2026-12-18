import { Vector3 } from "three";

const UP = new Vector3(0, 1, 0);
const CODES = new Set(["KeyW", "KeyA", "KeyS", "KeyD", "KeyQ", "KeyE"]);

// Work in the horizontal camera frame. The small XZ offset of the top and
// overview cameras defines north even when the view is almost vertical.
export function moveCamera(
  position: Vector3,
  target: Vector3,
  keys: ReadonlySet<string>,
  seconds: number,
) {
  const right = Number(keys.has("KeyD")) - Number(keys.has("KeyA"));
  const back = Number(keys.has("KeyS")) - Number(keys.has("KeyW"));
  const turn = Number(keys.has("KeyE")) - Number(keys.has("KeyQ"));
  if (seconds <= 0 || !(right || back || turn)) return false;

  const offset = position.clone().sub(target);
  const angle = turn * (Math.PI / 2) * seconds;
  if (right || back) {
    const speed = Math.max(2, offset.length() * 0.4);
    const shift = new Vector3(right, 0, back)
      .setLength(speed * seconds)
      .applyAxisAngle(UP, Math.atan2(offset.x, offset.z) + angle / 2);
    target.add(shift);
  }
  position.copy(target).add(offset.applyAxisAngle(UP, angle));
  return true;
}

export class CameraKeys {
  private pressed = new Set<string>();
  private last = 0;

  private readonly position: Vector3;
  private readonly target: Vector3;
  private readonly changed: () => void;

  constructor(position: Vector3, target: Vector3, changed: () => void) {
    this.position = position;
    this.target = target;
    this.changed = changed;
  }

  update() {
    if (!this.pressed.size) return;
    const now = performance.now();
    const elapsed = Math.min((now - this.last) / 1000, 0.25);
    this.last = now;
    if (moveCamera(this.position, this.target, this.pressed, elapsed))
      this.changed();
  }

  stopPanning() {
    for (const code of ["KeyW", "KeyA", "KeyS", "KeyD"])
      this.pressed.delete(code);
  }

  bind() {
    const listeners = new AbortController();
    const options = { signal: listeners.signal };
    const clear = () => this.pressed.clear();
    const editing = (el: EventTarget | null) =>
      el instanceof HTMLElement &&
      (el.isContentEditable ||
        el.matches("input, textarea, select, [role=textbox]"));

    window.addEventListener(
      "keydown",
      (e) => {
        if (
          e.ctrlKey ||
          e.metaKey ||
          e.altKey ||
          e.isComposing ||
          editing(e.target)
        ) {
          clear();
          return;
        }
        if (e.defaultPrevented || !CODES.has(e.code)) return;
        e.preventDefault();
        if (e.repeat || this.pressed.has(e.code)) return;
        this.update();
        this.last = performance.now();
        this.pressed.add(e.code);
      },
      options,
    );
    window.addEventListener(
      "keyup",
      (e) => {
        if (!this.pressed.has(e.code)) return;
        // Integrate a short tap even when both events land between frames.
        this.update();
        this.pressed.delete(e.code);
      },
      options,
    );
    window.addEventListener("blur", clear, options);
    document.addEventListener("visibilitychange", clear, options);
    document.addEventListener(
      "focusin",
      (e) => {
        if (editing(e.target)) clear();
      },
      options,
    );

    return () => {
      listeners.abort();
      clear();
    };
  }
}
