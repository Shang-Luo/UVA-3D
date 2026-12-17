export type RenderLimit = { enabled: boolean; value: number };
export const LIMIT_KEY = "aero-render-limit";
export const MIN_FPS = 1;
export const MAX_FPS = 240;
export function readLimit(): RenderLimit {
  try {
    const saved = JSON.parse(localStorage.getItem(LIMIT_KEY) ?? "null");
    if (
      typeof saved?.enabled === "boolean" &&
      Number.isInteger(saved.value) &&
      saved.value >= MIN_FPS &&
      saved.value <= MAX_FPS
    )
      return saved;
  } catch {
    /* Storage can be disabled in a private window. */
  }
  return { enabled: true, value: 60 };
}

// Keep a fractional deadline so e.g. 24 fps on a 60 Hz display alternates
// between two and three display refreshes. Never queue frames after a stall.
export class FramePacer {
  private interval = 0;
  private next: number | null = null;
  setLimit(limit: RenderLimit) {
    this.interval = limit.enabled ? 1000 / limit.value : 0;
    this.next = null;
  }
  allow(now: number) {
    if (!this.interval) return true;
    if (this.next !== null && now + 0.25 < this.next) return false;
    const due = this.next ?? now;
    this.next = (now - due >= this.interval ? now : due) + this.interval;
    return true;
  }
}

// Count completed draws and physics steps over the same wall-clock window.
// A single WebSocket update can cover many steps, or no steps at all.
export class RateMeter {
  private since = 0;
  private lastTick = 0;
  private frames = 0;
  reset(now: number, tick: number) {
    this.since = now;
    this.lastTick = tick;
    this.frames = 0;
  }
  drawn() {
    this.frames++;
  }
  sample(now: number, tick: number) {
    const seconds = (now - this.since) / 1000;
    const fps = seconds > 0 ? Math.round(this.frames / seconds) : 0;
    const steps =
      seconds > 0 ? Math.round(Math.max(0, tick - this.lastTick) / seconds) : 0;
    this.reset(now, tick);
    return { fps, steps };
  }
}
