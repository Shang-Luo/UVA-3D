import type { Problem, LoadedProblem } from "../problem";
import type { Algorithm } from "../checkpoints";
export type { Algorithm } from "../checkpoints";
import type { Scene, V } from "../types";

export interface RecordRow {
  seed: number;
  case: string;
  success: boolean;
  collision: string;
  interrupted: boolean;
  blocked: boolean;
  timeout: boolean;
  run: string;
  index: number;
  min_clearance: number | null;
  first_intervention: number | null;
  route_length: number;
  passed: number;
  reward: number;
  interventions: number;
  steps: number;
  time: number;
}
export type Activation = { peak: number; i8: string };
export interface Decision {
  locked: boolean;
  action?: V;
  requested?: V;
  desired?: V;
  slewed?: V;
  mu?: V;
  value?: number;
  risk?: number;
  activations?: { lidar: Activation; temporal: Activation };
  world_clipped?: boolean;
  slew?: boolean;
  approach?: boolean;
}
export interface Sample {
  scan: number;
  decision?: Decision;
  t: number;
  pos: V[];
  vel: V[];
  rpy: V[];
  phase: string;
  target: number;
  command?: V;
  executed?: V;
  applied_ticks?: number;
  reason?: string;
  clearance?: number | null;
  distance: number;
  hits: number;
}
export type Flight = {
  stats: Omit<RecordRow, "run" | "index">;
  safety: boolean;
  rate_limit?: boolean;
  algorithm: Algorithm;
  frames: Sample[];
  scans: string[];
  limits:
    | { max_accel: number; step: number }
    | {
        xy: number;
        z: number;
        acc_xy: number;
        acc_z: number;
        step: number;
      };
  scene: Scene;
  contact?: string[];
};
export const speed = (v?: V) => (v ? Math.hypot(...v) : 0);
export const verdict = (r: Flight["stats"]) =>
  r.success
    ? "AC"
    : r.collision
      ? "WA"
      : r.timeout
        ? "TLE"
        : r.interrupted
          ? "失锁"
          : "受阻";
export const outcome = (r: Flight["stats"]) =>
  r.success
    ? "到达"
    : r.collision
      ? "碰撞"
      : r.timeout
        ? "超时"
        : r.interrupted
          ? "失锁"
          : "受阻";
export const color = (r: Flight["stats"]) =>
  r.success ? "ok" : r.collision ? "bad" : "warn";
export const percent = (n: number) => (n * 100).toFixed(0) + "%";
export const elapsed = (v: number) => {
  const cs = Math.round(v * 100);
  return (
    [Math.floor(cs / 6000), Math.floor(cs / 100) % 60]
      .map((x) => String(x).padStart(2, "0"))
      .join(":") +
    "." +
    String(cs % 100).padStart(2, "0")
  );
};
export function reasonLabel(v?: string) {
  if (!v) return "正常放行";
  if (v === "acceleration_changed") return "加速度不一致";
  if (v === "coverage") return "感知覆盖不足";
  if (v === "emergency_brake") return "紧急制动";
  if (v === "swept_brake") return "预测碰撞制动";
  if (v === "near_rest") return "近障低速刹停";
  if (v === "scaled_0") return "制动至零";
  if (v.startsWith("scaled_")) return "限速至 " + percent(Number(v.slice(7)));
  return v;
}
export function locate(samples: Sample[], t: number) {
  // Last time point before the display instant, including sub-tick contacts.
  let lo = 0,
    hi = samples.length;
  while (lo + 1 < hi) {
    const mid = (lo + hi) >> 1;
    if (samples[mid].t > t) hi = mid;
    else lo = mid;
  }
  return lo;
}

export type Catalog = {
  algorithms: Algorithm[];
  cases: { id: string; label: string; note: string }[];
};
export type Settings = {
  parallel: number;
  count: number;
  seconds: number;
  seed: number;
  safety: boolean;
  rate_limit: boolean;
};
export type Job = Settings & {
  algorithm: string;
  resume?: string;
  browser_name?: string;
  scope: string;
  problem?: Problem;
};
export type Batch = {
  id: string;
  config: Job;
  total: number;
  rows: RecordRow[];
  algorithm: Algorithm;
};
export type Scenario = {
  id: string;
  label: string;
  count: number;
  seed: number;
  note: string;
  imported: boolean;
};
export type ModelSnapshot = {
  t: number;
  scan: string;
  hits: number;
  decision?: Decision | null;
  executed?: V;
};
export type ActiveTrial = {
  snapshot?: ModelSnapshot;
  case: string;
  seed: number;
  index: number;
  time: number;
};
export type Progress = {
  warning?: string;
  active: ActiveTrial[];
  scope: string;
  done: number;
  total: number;
  case: string;
  seed: number;
  time: number;
  status: "启动中" | "验证中" | "已停止" | "已完成" | "已中断";
};
export type Results = Record<string, RecordRow[]>;
export const pad = (i: number) => String(i).padStart(2, "0");
export const sign = (v: number) => v.toFixed(2);
export async function get<T>(url: string, signal?: AbortSignal): Promise<T> {
  const r = await fetch(url, { signal, cache: "no-store" });
  if (!r.ok) throw Error("未能读取验证数据 (" + r.status + ")");
  return r.json();
}
export function scenarios(
  catalog: Catalog,
  opt: Settings,
  custom?: LoadedProblem,
): Scenario[] {
  const groups = catalog.cases.map((c) => ({
    ...c,
    count: opt.count,
    seed: opt.seed,
    imported: false,
  }));
  if (custom)
    groups.unshift({
      id: custom.id,
      label: custom.problem.title,
      note: custom.problem.description || "",
      count: 1,
      seed: opt.seed,
      imported: true,
    });
  return groups;
}
