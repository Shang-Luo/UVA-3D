import type { Algorithm } from "../../src/checkpoints";
export type { Algorithm } from "../../src/checkpoints";
import type { Scene, V } from "../../src/types";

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
  desired: V;
  slewed: V;
  mu?: V;
  value?: number;
  risk?: number;
  activations?: { lidar: Activation; temporal: Activation };
  world_clipped: boolean;
  slew: boolean;
  approach: boolean;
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
  limits: {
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
export const reasonLabel = (v?: string) =>
  !v
    ? "正常放行"
    : v === "coverage"
      ? "感知覆盖不足"
      : v === "emergency_brake"
        ? "紧急制动"
        : v === "scaled_0"
          ? "制动至零"
          : v.startsWith("scaled_")
            ? "限速至 " + percent(Number(v.slice(7)))
            : v;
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
  random: Record<string, string>;
  presets: Record<string, string>;
  extra: Record<string, string>;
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
  browser_name?: string;
  scope: string;
  scene?: Scene;
};
export type Scenario = {
  id: string;
  label: string;
  count: number;
  seed: number;
  course: string;
  fixed: boolean;
  extra: boolean;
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
  model: Algorithm,
  opt: Settings,
): Scenario[] {
  const groups: Scenario[] = [];
  for (const [id, label] of Object.entries(catalog.random))
    groups.push({
      id,
      label,
      count: opt.count,
      seed: opt.seed,
      course: id,
      fixed: false,
      extra: false,
    });
  const v = model.validation;
  if (v)
    groups.push({
      id: "validation",
      label: v.label,
      count: v.count,
      seed: v.seed,
      course: v.stage,
      fixed: false,
      extra: false,
    });
  for (const [id, label] of Object.entries({
    ...catalog.presets,
    ...catalog.extra,
  }))
    groups.push({
      id,
      label,
      count: 1,
      seed: opt.seed,
      course: id,
      fixed: true,
      extra: id in catalog.extra,
    });
  return groups;
}
