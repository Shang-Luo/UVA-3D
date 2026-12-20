import dimensions from "../backend/dimensions.json" with { type: "json" };

export const airframe = dimensions.aircraft;
export const droneWidth = 2 * (airframe.motorOffset + airframe.rotorRadius);
export const obstacleSizes = dimensions.obstacles;
export const MAP_HALF = 200;
export type V = [number, number, number];
export interface Sensor {
  enabled: boolean;
  hz: number;
  directions: string[];
}
export type Drone = {
  id: string;
  start: V;
  yaw: number;
  battery: number;
  sensors: Record<string, Sensor>;
};
export type Kind = "box" | "column" | "container" | "rock";
export type Obstacle = {
  id: string;
  kind: Kind;
  rotation?: V;
  x: number;
  y: number;
  z: number;
  w: number;
  d: number;
  h: number;
};
export type Waypoint = {
  kind: "transit" | "land";
  position: V;
  radius: number;
};
export function waypoint(w: V | Waypoint): Waypoint {
  return Array.isArray(w) ? { kind: "transit", position: w, radius: 0.4 } : w;
}
export const phases = {
  navigate: "寻路",
  braking: "降落制动",
  descending: "自动下降",
  landed: "已着陆",
  takeoff: "自动起飞",
  complete: "已到达",
  blocked: "通路受阻",
};
export type FlightCeiling = { enabled: boolean; height: number };
export const defaultCeiling: FlightCeiling = { enabled: false, height: 6 };
export type Scene = {
  problem?: { title: string; description: string } | null;
  ceiling?: FlightCeiling;
  terrain: keyof typeof terrains | "grid" | "canyon" | "yard";
  obstacles: Obstacle[];
  drones: Drone[];
  waypoints: (V | Waypoint)[];
  vision: Sensor;
  cruise: number;
  loop: boolean;
  algorithm: "custom" | "beacon";
};
export type BeaconSignal = {
  relative: V;
  kind: Waypoint["kind"];
  radius: number;
};
export type ControlState = {
  drones: {
    id: string;
    sensors: Record<string, unknown>;
    samples: Record<string, unknown[]>;
    beacon: BeaconSignal | null;
  }[];
};
export type DroneState = {
  id: string;
  position: V;
  velocity: V;
  rpy: V;
  battery: number;
  mission?: BeaconSignal & { phase: keyof typeof phases; target: number };
};
export type Frame = {
  tick: number;
  physicsHz: number;
  controlTicks: number;
  time: number;
  drones: DroneState[];
  contact: [string, string] | null;
  target: number;
  needControl: boolean;
  control?: ControlState;
  finished: boolean;
  blocked: boolean;
  blockedReason?: string;
  plan: V[];
  beacon?: BeaconSignal & {
    phase: keyof typeof phases;
    points: V[];
    count: number;
  };
  scan?: { id: string; time: number; origin: V; points: V[] };
  vision: any;
  detail?: any;
};
export type Mode = "sim" | "map" | "route";
export type View = "orbit" | "top" | "overview" | "follow" | "front";
export const terrains = {
  slalom: "错列墙避障",
  beacon: "单机信标导航",
  vertical: "高低穿越",
  challenge: "极限障碍长廊",
};
export function terrainName(key: Scene["terrain"]) {
  return Object.hasOwn(terrains, key)
    ? terrains[key as keyof typeof terrains]
    : "自定义地图";
}
export const kinds = {
  box: "长方体",
  column: "圆柱体",
  container: "集装箱",
  rock: "岩柱",
};
export const dirs: Record<string, string> = {
  front: "前",
  back: "后",
  left: "左",
  right: "右",
  up: "上",
  down: "下",
};
export const names: Record<string, string> = {
  tof: "ToF 测距",
  lidar: "3D 激光雷达",
  imu: "IMU 惯性单元",
  flow: "光流传感器",
  alt: "下视测距",
  neighbors: "邻机感知",
  radio: "无线通信",
  rgb: "RGB 相机",
  depth: "深度相机",
  uwb: "UWB 测距",
  vision: "外部视觉定位",
  gps: "GPS / GNSS",
  baro: "气压计",
  mag: "磁力计",
};
export const mounts: Record<string, string> = {
  lidar: "顶部全向",
  imu: "机身中心",
  flow: "下方",
  alt: "下方",
  neighbors: "全向",
  radio: "全向",
  uwb: "全向",
  vision: "场景上方 · 全局",
  gps: "顶部",
  baro: "机身",
  mag: "机身",
};
export const layerNames = {
  labels: "编号标签",
  grid: "地面网格",
  ceiling: "禁飞高度",
  virtualWalls: "虚拟墙",
  viewWalls: "视图墙",
  paths: "任务航线",
  trails: "飞行轨迹",
  shadows: "地面阴影",
  cloud: "激光点云",
};
export type Layer = keyof typeof layerNames;
export type LayerSettings = Record<Layer, boolean>;
export const layerKeys = Object.keys(layerNames) as Layer[];
export const defaultLayers: LayerSettings = {
  labels: true,
  grid: true,
  ceiling: true,
  virtualWalls: true,
  viewWalls: true,
  paths: true,
  trails: true,
  shadows: true,
  cloud: false,
};

// The v1 map protocol reserves boundary-* boxes for perimeter walls.
// Display groups never change obstacle geometry, sensor returns or collisions.
export function wallLayer(o: Obstacle) {
  if (o.kind !== "box") return;
  return o.id.startsWith("boundary-") ? "virtualWalls" : "viewWalls";
}
export const clock = (t: number) =>
  [Math.floor(t / 3600), Math.floor(t / 60) % 60, Math.floor(t) % 60]
    .map((n) => String(n).padStart(2, "0"))
    .join(":");
