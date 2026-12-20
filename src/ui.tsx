import React, { useEffect, useState, useRef } from "react";
import {
  X,
  Check,
  Box,
  ScanLine,
  Radio,
  Move3D,
  Focus,
  ArrowDownToLine,
  Layers,
  Share2,
  Camera,
  Scan,
  AudioLines,
  Globe2,
  Gauge,
  Magnet,
  Satellite,
  Orbit,
  Download,
  Trash2,
} from "lucide-react";
import {
  dirs,
  layerKeys,
  layerNames,
  type Layer,
  type LayerSettings,
  MAP_HALF,
  mounts,
  names,
  type Scene,
  type Drone,
  type Sensor,
  type V,
} from "./types";
export const symbols: Record<string, typeof Box> = {
  tof: ScanLine,
  lidar: Orbit,
  imu: Move3D,
  flow: Focus,
  alt: ArrowDownToLine,
  neighbors: Share2,
  radio: Radio,
  rgb: Camera,
  depth: Scan,
  uwb: AudioLines,
  vision: Globe2,
  gps: Satellite,
  baro: Gauge,
  mag: Magnet,
};
export function DroneIcon({ size = 23 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 28 28"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
    >
      <path d="M6 6l16 16m0-16L6 22" />
      <rect x="10.5" y="9" width="7" height="10" rx="2.6" fill="currentColor" />
      {[6, 22].map((x) =>
        [6, 22].map((y) => <circle key={x + "_" + y} cx={x} cy={y} r="4.3" />),
      )}
    </svg>
  );
}
export function download(blob: Blob, name: string) {
  const url = URL.createObjectURL(blob),
    a = document.createElement("a");
  a.href = url;
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 30000);
}
export function jsonFile(value: any, name: string) {
  download(
    new Blob([JSON.stringify(value, null, 2)], { type: "application/json" }),
    name + ".json",
  );
}
export function Modal({
  title,
  children,
  close,
  wide = false,
}: {
  title: string;
  children: React.ReactNode;
  close: () => void;
  wide?: boolean;
}) {
  return (
    <div
      className="veil"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) close();
      }}
    >
      <section
        className={"modal" + (wide ? " wide" : "")}
        role="dialog"
        aria-label={title}
      >
        <header>
          <h2>{title}</h2>
          <button className="ico" onClick={close} title="关闭">
            <X />
          </button>
        </header>
        {children}
      </section>
    </div>
  );
}
export function Switch({
  on,
  toggle,
  title,
}: {
  on: boolean;
  toggle: () => void;
  title: string;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-label={title}
      aria-checked={on}
      className={"switch" + (on ? " on" : "")}
      onClick={toggle}
    >
      <i />
    </button>
  );
}
type LayerControls = {
  layers: LayerSettings;
  change: (layer: Layer) => void;
  cloudHint?: string;
};
export function LayerRows({
  layers,
  change,
  cloudHint,
  settings,
}: LayerControls & { settings?: boolean }) {
  const hints: Partial<Record<Layer, string>> = {
    virtualWalls: "控制题目四周围墙的显示，碰撞和感知仍生效",
    viewWalls: "控制场内长方体墙和门框的显示，碰撞和感知仍生效",
    cloud: cloudHint,
  };
  return layerKeys.map((key) => (
    <div
      key={key}
      className={settings ? "split setting" : "split"}
      title={hints[key]}
    >
      {layerNames[key]}
      <Switch
        title={layerNames[key]}
        on={layers[key]}
        toggle={() => change(key)}
      />
    </div>
  ));
}
export function LayerMenu({
  open,
  toggle,
  buttonClass,
  ...controls
}: LayerControls & { open: boolean; toggle: () => void; buttonClass: string }) {
  return (
    <div className="anchor layer-picker">
      <button
        type="button"
        className={buttonClass}
        title="显示图层"
        aria-label="显示图层"
        aria-expanded={open}
        onClick={toggle}
      >
        <Layers />
      </button>
      {open && (
        <div className="menu end layer-menu" role="group" aria-label="显示图层">
          <LayerRows {...controls} />
        </div>
      )}
    </div>
  );
}
export function Num({
  label,
  n,
  set,
  min = -100,
  max = 100,
  step = 0.1,
  unit = "m",
  rejectInvalid = false,
}: {
  label: string;
  n: number;
  set: (v: number) => void;
  min?: number;
  max?: number;
  step?: number;
  unit?: string;
  rejectInvalid?: boolean;
}) {
  return (
    <label className="num">
      {label}
      <span>
        <input
          key={n}
          type="number"
          defaultValue={+n.toFixed(3)}
          min={min}
          max={max}
          step={step}
          onBlur={(e) => {
            const input = e.target.valueAsNumber;
            const v =
              rejectInvalid &&
              (!Number.isFinite(input) || input < min || input > max)
                ? n
                : Math.max(min, Math.min(max, +e.target.value));
            e.target.value = String(v);
            set(v);
          }}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              e.currentTarget.blur();
            }
          }}
        />
        <small>{unit}</small>
      </span>
    </label>
  );
}
export function Position({
  v,
  set,
  min = 0.4,
  ground = false,
}: {
  v: V;
  set: (value: V) => void;
  min?: number;
  ground?: boolean;
}) {
  return (
    <div className="fields">
      {v.slice(0, ground ? 2 : 3).map((n, i) => (
        <Num
          key={i}
          rejectInvalid
          label={"XYZ"[i]}
          n={n}
          min={i === 2 ? min : -MAP_HALF}
          max={i === 2 ? 60 : MAP_HALF}
          set={(a) => {
            const next = [...v] as V;
            next[i] = a;
            set(next);
          }}
        />
      ))}
    </div>
  );
}
export function SensorEditor({
  cfg,
  d,
  save,
  close,
}: {
  cfg: Scene;
  d: Drone;
  save: (cfg: Scene) => void;
  close: () => void;
}) {
  const [s, set] = useState<Record<string, Sensor>>({
      ...d.sensors,
      vision: cfg.vision,
    }),
    [all, setAll] = useState(false);
  const missingLidar =
    cfg.algorithm === "beacon" && (!s.lidar.enabled || s.lidar.hz < 5);
  const change = (k: string, v: Partial<Sensor>) =>
    set((prev) => ({ ...prev, [k]: { ...prev[k], ...v } }));
  return (
    <Modal title={d.id + " · 传感器配置"} close={close} wide>
      <div className="body">
        {cfg.algorithm === "custom" && (
          <p>
            自定义脚本接收机身相对点云。GPS
            只提供速度，气压计只提供相对起点的高度变化，外部视觉定位仅供界面查看。
          </p>
        )}
        {Object.keys(names).map((k, i) => {
          const sensor = s[k],
            Icon = symbols[k],
            max = k === "tof" ? 6 : 4;
          return (
            <React.Fragment key={k}>
              {[0, 7, 11].includes(i) && (
                <h4>
                  {i === 0
                    ? "P0 · 基础感知"
                    : i === 7
                      ? "P1 · 视觉与定位"
                      : "P2 · 导航与环境"}
                </h4>
              )}
              <div className="configRow">
                <span className="row">
                  <Icon />
                  {names[k]}
                </span>
                {sensor.directions.length ? (
                  <div className="directions">
                    {Object.keys(dirs).map((t) => {
                      const on = sensor.directions.includes(t);
                      return (
                        <button
                          key={t}
                          disabled={
                            on
                              ? sensor.directions.length === 1
                              : sensor.directions.length >= max
                          }
                          className={on ? "sel" : ""}
                          onClick={() =>
                            change(k, {
                              directions: on
                                ? sensor.directions.filter((x) => x !== t)
                                : [...sensor.directions, t],
                            })
                          }
                        >
                          {dirs[t]}
                        </button>
                      );
                    })}
                  </div>
                ) : (
                  <small>{mounts[k]}</small>
                )}
                <Num
                  n={sensor.hz}
                  label=""
                  set={(hz) => change(k, { hz: Math.round(hz) })}
                  min={1}
                  max={200}
                  step={1}
                  unit="Hz"
                />
                <Switch
                  on={sensor.enabled}
                  toggle={() => change(k, { enabled: !sensor.enabled })}
                  title={names[k]}
                />
              </div>
            </React.Fragment>
          );
        })}
      </div>
      <footer>
        {cfg.algorithm === "beacon" ? (
          <span className={missingLidar ? "red" : ""}>
            单机信标导航需启用至少 5 Hz 的激光雷达
          </span>
        ) : (
          <label className="row">
            <input
              type="checkbox"
              checked={all}
              onChange={(e) => setAll(e.target.checked)}
            />
            同步至全部无人机
          </label>
        )}
        <button
          disabled={missingLidar}
          className="primary"
          onClick={() => {
            const { vision, ...sensors } = s;
            save({
              ...cfg,
              vision,
              drones: cfg.drones.map((a) =>
                a.id === d.id || all ? { ...a, sensors } : a,
              ),
            });
          }}
        >
          保存并重置仿真
        </button>
      </footer>
    </Modal>
  );
}
function SensorImage({ data, keyName }: { data: any; keyName: string }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const ctx = canvas.current!.getContext("2d")!;
    if (keyName === "lidar") {
      ctx.fillStyle = "#10151a";
      ctx.fillRect(0, 0, 320, 240);
      ctx.fillStyle = "#38deb5";
      for (const p of data) ctx.fillRect(p[0] * 4 + 160, 120 - p[1] * 4, 2, 2);
      ctx.fillStyle = "white";
      ctx.fillRect(157, 117, 6, 6);
    } else {
      data.forEach((row: any[], i: number) =>
        row.forEach((p, j) => {
          ctx.fillStyle = Array.isArray(p)
            ? "rgb(" + p.join(",") + ")"
            : "hsl(" + (220 - p * 3) + " 80% " + (p ? 56 : 5) + "%)";
          ctx.fillRect(j * 10, i * 10, 10, 10);
        }),
      );
    }
  }, [data, keyName]);
  return <canvas width={320} height={240} ref={canvas} />;
}
export function DataViewer({
  id,
  name,
  data,
  close,
}: {
  id: string;
  name: string;
  data: any;
  close: () => void;
}) {
  const images = data?.images || {},
    [dir, setDir] = useState("");
  return (
    <Modal title={id + " · " + names[name]} close={close}>
      <div className="body">
        {data?.points && <SensorImage keyName={name} data={data.points} />}
        {data?.images && (
          <>
            <div className="directions">
              {Object.keys(images).map((k) => (
                <button
                  key={k}
                  onClick={() => setDir(k)}
                  className={k === (dir || Object.keys(images)[0]) ? "sel" : ""}
                >
                  {dirs[k]}
                </button>
              ))}
            </div>
            <SensorImage
              data={images[dir] || Object.values(images)[0]}
              keyName={name}
            />
          </>
        )}
        <pre>
          {data ? JSON.stringify(data, null, 2).slice(0, 3600) : "正在读取…"}
        </pre>
      </div>
      <footer>
        <small>仿真时间 {data?.time?.toFixed(3)} s</small>
        <button
          className="primary"
          disabled={!data}
          onClick={() => jsonFile(data, id + "-" + name)}
        >
          <Download />
          导出数据
        </button>
      </footer>
    </Modal>
  );
}
export function DroneEditor({
  cfg,
  src,
  save,
  close,
}: {
  cfg: Scene;
  src?: Drone;
  save: (cfg: Scene, index: number) => void;
  close: () => void;
}) {
  let n = 1;
  const generate = () => "UAV-" + String(n).padStart(2, "0");
  while (cfg.drones.some((d) => d.id === generate())) n++;
  const [d, set] = useState<Drone>(
    src ?? {
      ...cfg.drones[0],
      start: [-3 + 3 * ((n - 1) % 3), -8 - 3 * Math.floor((n - 1) / 3), 5],
      id: generate(),
      battery: 100,
    },
  );
  const at = src ? cfg.drones.indexOf(src) : cfg.drones.length;
  return (
    <Modal
      title={(src ? "编辑无人机" : "添加无人机") + " · " + d.id}
      close={close}
    >
      <div className="body">
        <h4>初始位置</h4>
        <Position v={d.start} set={(start) => set({ ...d, start })} />
        <div className="fields">
          <Num
            label="偏航角"
            n={(d.yaw * 180) / Math.PI}
            min={-360}
            max={360}
            unit="°"
            set={(v) => set({ ...d, yaw: (v * Math.PI) / 180 })}
          />
          <Num
            label="初始电量"
            n={d.battery}
            min={0}
            unit="%"
            set={(battery) => set({ ...d, battery })}
          />
        </div>
        <p>修改后将重置仿真。多机控制需使用自定义 Python 算法。</p>
      </div>
      <footer>
        {src ? (
          <button
            disabled={cfg.drones.length === 1}
            className="danger"
            onClick={() =>
              save({ ...cfg, drones: cfg.drones.filter((x) => x !== src) }, 0)
            }
          >
            <Trash2 />
            移除
          </button>
        ) : (
          <small>沿用领机传感器配置</small>
        )}
        <button
          className="primary"
          onClick={() => {
            const drones = [...cfg.drones];
            drones[at] = d;
            save({ ...cfg, drones }, at);
          }}
        >
          <Check />
          确认
        </button>
      </footer>
    </Modal>
  );
}
