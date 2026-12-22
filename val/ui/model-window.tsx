import { memo, useEffect, useMemo, useRef, useState } from "react";
import { BrainCircuit, GripHorizontal, Radio, X } from "lucide-react";
import { accelerationLimit } from "../../src/checkpoints";
import { decodePoints } from "./cloud";
import {
  type Activation,
  type Algorithm,
  type Decision,
  type Flight,
  type ModelSnapshot,
  type Sample,
  speed,
} from "./data";

export function supportsInspector(model: Algorithm) {
  return (
    model.kind === "pt" &&
    !model.error &&
    /\.pt$/i.test(model.name) &&
    ["teacher", "student", "no_gru"].includes(model.model ?? "")
  );
}

const signed = (n: number, places = 2) =>
  (n >= 0 ? "+" : "−") + Math.abs(n).toFixed(places);

function ScanDisplay({ data }: { data: ModelSnapshot }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [side, setSide] = useState(false);
  const [range, setRange] = useState(0);
  const points = useMemo(
    () => decodePoints(data.scan, data.hits),
    [data.scan, data.hits],
  );
  const { radius, visible } = useMemo(() => {
    let max = 1,
      visible = 0;
    for (let i = 0; i < points.length; i += 3) {
      const r = Math.hypot(points[i], points[i + (side ? 2 : 1)]);
      max = Math.max(max, r);
      if (!range || r <= range) visible++;
    }
    return { radius: range || Math.ceil(max / 5) * 5, visible };
  }, [points, side, range]);
  useEffect(() => {
    const c = canvas.current?.getContext("2d");
    if (!c) return;
    c.setTransform(2.5, 0, 0, 2.5, 160, 160);
    c.clearRect(-64, -64, 128, 128);
    const ring = (x: number, y: number, r: number) => {
      c.beginPath();
      c.arc(x, y, r, 0, Math.PI * 2);
    };
    const fill = c.createRadialGradient(0, 0, 0, 0, 0, 58);
    fill.addColorStop(0, "#113643");
    fill.addColorStop(1, "#08171f");
    ring(0, 0, 57);
    c.fillStyle = fill;
    c.fill();
    c.lineWidth = 0.7;
    for (let i = 1; i <= 4; i++) {
      ring(0, 0, 14.25 * i);
      c.strokeStyle = i === 4 ? "#469398" : "#27525e";
      c.stroke();
    }
    for (let i = 0; i < 60; i++) {
      c.beginPath();
      c.moveTo(0, i % 15 === 0 ? 0 : i % 5 === 0 ? 52 : 55);
      c.lineTo(0, 57);
      c.strokeStyle = i % 5 === 0 ? "#498b93" : "#2c5a60";
      c.stroke();
      c.rotate(Math.PI / 30);
    }
    const scale = 55 / radius;
    for (let i = 0; i < points.length; i += 3) {
      const x = points[i] * scale,
        y = -points[i + (side ? 2 : 1)] * scale;
      if (x * x + y * y > 3025.001) continue;
      const z = points[i + 2];
      c.fillStyle = z > 0.75 ? "#ffd890" : z < -0.75 ? "#55adff" : "#62ffe1";
      c.globalAlpha = 0.18;
      ring(x, y, 2.35);
      c.fill();
      c.globalAlpha = 0.93;
      ring(x, y, 1.04);
      c.fill();
    }
    c.globalAlpha = 1;
    ring(0, 0, 3.5);
    c.fillStyle = "#091923";
    c.fill();
    c.strokeStyle = "#92ffeb";
    c.lineWidth = 1;
    c.stroke();
    ring(0, 0, 1.6);
    c.fillStyle = "#c5fff7";
    c.fill();
    c.fillStyle = "#b9dbe3";
    c.font = "8px monospace";
    c.textAlign = "center";
    c.fillText(side ? "Z" : "N", 0, -57);
    c.fillText("E", 61, 3);
  }, [points, side, radius]);
  return (
    <div className="net-scan">
      <div className="net-label">
        点云输入<span>{data.hits} 点</span>
      </div>
      <button
        className="net-radar"
        title="点击切换俯视或侧视。正东向右，颜色表示相对高度。"
        aria-label="切换点云投影"
        onClick={() => setSide(!side)}
      >
        <canvas width={320} height={320} ref={canvas} />
      </button>
      <div className="net-scale">
        <span>
          {side ? "侧视" : "俯视"} · {visible} 点
        </span>
        <button
          title="切换显示半径"
          aria-label="切换点云半径"
          onClick={() => setRange(range === 0 ? 10 : range === 10 ? 25 : 0)}
        >
          {range ? "" : "全距 "}
          {radius} m
        </button>
      </div>
    </div>
  );
}

function Heatmap({ layer, name }: { layer: Activation; name: string }) {
  const values = useMemo(
    () => Int8Array.from(atob(layer.i8), (v) => v.charCodeAt(0)),
    [layer],
  );
  const [channel, setChannel] = useState<number>();
  const code = channel === undefined ? undefined : values[channel];
  return (
    <div className="net-layer">
      <div className="net-label">
        {name}
        <span>
          {code === undefined
            ? values.length + " 维"
            : "#" + (channel! + 1) + " " + signed((code * layer.peak) / 127, 3)}
        </span>
      </div>
      <div
        className="net-matrix"
        role="img"
        aria-label={name + " · " + values.length + " 个通道"}
        title="每格是一个通道，亮度按本层本帧峰值缩放，悬停查看近似激活值。"
        onPointerLeave={() => setChannel(undefined)}
        onPointerMove={(e) => {
          const box = e.currentTarget.getBoundingClientRect();
          const col = Math.max(
            0,
            Math.min(15, Math.floor(((e.clientX - box.left) / box.width) * 16)),
          );
          const row = Math.max(
            0,
            Math.min(
              values.length / 16 - 1,
              Math.floor(
                (((e.clientY - box.top) / box.height) * values.length) / 16,
              ),
            ),
          );
          setChannel(row * 16 + col);
        }}
      >
        {Array.from(values, (value, i) => (
          <i
            key={i}
            className={i === channel ? "focus" : undefined}
            style={{
              backgroundColor: value < 0 ? "#ff9676" : "#4ef1d1",
              opacity: 0.075 + 0.925 * Math.sqrt(Math.abs(value) / 127),
            }}
          />
        ))}
      </div>
    </div>
  );
}

function Output({
  decision,
  maxAccel,
}: {
  decision?: Decision | null;
  maxAccel?: number;
}) {
  const [mode, setMode] = useState("physical");
  const raw = mode === "mu";
  const physical = mode === "physical";
  const values = raw ? decision?.mu : decision?.action;
  const limit = raw
    ? Math.max(1, ...(values ?? []).map(Math.abs))
    : (maxAccel ?? 1);
  return (
    <div className="net-output">
      <div className="net-label">
        模型输出
        <select
          aria-label="模型输出类型"
          value={mode}
          onChange={(e) => setMode(e.currentTarget.value)}
        >
          <option value="physical">{maxAccel ? "m/s²" : "m/s"}</option>
          <option value="action">动作 a</option>
          <option value="mu">原始 μ</option>
        </select>
      </div>
      {["前", "左", "上"].map((label, i) => {
        const v = values?.[i];
        const width = (50 * Math.abs(v ?? 0)) / limit;
        const scale = raw
          ? 1
          : !physical
            ? 1 / limit
            : !maxAccel && i !== 2
              ? 2
              : 1;
        return (
          <div key={label} className="net-axis">
            <div>
              <span>{label}</span>
              <b>{v === undefined ? "—" : signed(v * scale, 3)}</b>
            </div>
            <div className="net-track">
              <i
                style={{
                  width: width + "%",
                  left: 50 - ((v ?? 0) < 0 ? width : 0) + "%",
                }}
              />
            </div>
          </div>
        );
      })}
      <div className="net-units">
        {raw
          ? "策略均值 μ"
          : !physical
            ? "归一化动作"
            : maxAccel
              ? "机体净加速度"
              : "机体目标速度"}
      </div>
    </div>
  );
}

const Inference = memo(function Inference({
  data,
  kind,
  maxAccel,
}: {
  data: ModelSnapshot;
  kind?: string;
  maxAccel?: number;
}) {
  const d = data.decision;
  return (
    <>
      <div className="net-flow">
        <ScanDisplay data={data} />
        <div className="net-activations">
          {d?.activations ? (
            <>
              <Heatmap layer={d.activations.lidar} name="PointNet" />
              <Heatmap
                layer={d.activations.temporal}
                name={kind === "no_gru" ? "MLP" : "GRU"}
              />
              <div className="net-key">
                负<i />正
              </div>
            </>
          ) : (
            <p>
              {d
                ? "旧回放未记录激活，请重新验证"
                : data.t === 0 && !data.executed
                  ? "等待首个决策帧"
                  : "平台接管中"}
            </p>
          )}
        </div>
        <Output decision={d} maxAccel={maxAccel} />
      </div>
      <div className="net-stats">
        <span title="从本次决策开始，未来 10 个控制周期的碰撞风险分数，未经概率校准。">
          风险分
          <b className={(d?.risk ?? 0) > 0.5 ? "hot" : ""}>
            {d?.risk === undefined ? "—" : d.risk.toFixed(3)}
          </b>
        </span>
        <span title="价值网络对未来累计奖励的估计">
          价值 V<b>{d?.value?.toFixed(2) ?? "—"}</b>
        </span>
        <span
          title={
            maxAccel
              ? "作用于物理仿真的世界系合加速度"
              : "经过限速、变化率限制和安全层后实际下发的世界系合速度"
          }
        >
          下发
          <b>
            {data.executed && (!maxAccel || d)
              ? speed(data.executed).toFixed(2) + (maxAccel ? " m/s²" : " m/s")
              : "—"}
          </b>
        </span>
      </div>
    </>
  );
});

const clamp = (n: number) => Math.max(0, Math.min(1, n));
const origin = { x: 1, y: 0 };
function savedPosition() {
  try {
    const value = JSON.parse(
      localStorage.getItem("val.inspect.position") ?? "null",
    );
    if (Number.isFinite(value?.x) && Number.isFinite(value?.y))
      return { x: clamp(value.x), y: clamp(value.y) };
  } catch {
    /* Fall back to the top right. */
  }
  return origin;
}

export function ModelWindow({
  model,
  seed,
  source,
  frame,
  flight,
  live,
  pending,
  onClose,
}: {
  model: Algorithm;
  seed: number;
  source?: Sample;
  frame?: Sample;
  flight?: Flight;
  live?: ModelSnapshot;
  pending: boolean;
  onClose: () => void;
}) {
  const panel = useRef<HTMLElement>(null);
  const drag = useRef<{
    id: number;
    x: number;
    y: number;
    left: number;
    top: number;
    width: number;
    height: number;
  }>(undefined);
  const [pos, setPos] = useState(savedPosition);
  function remember(position: typeof pos) {
    try {
      localStorage.setItem("val.inspect.position", JSON.stringify(position));
    } catch {
      /* session only */
    }
  }
  const data = useMemo<ModelSnapshot | undefined>(
    () =>
      flight && source && frame
        ? {
            t: source.t,
            scan: flight.scans[source.scan],
            hits: source.hits,
            decision: frame.decision,
            executed: frame.executed,
          }
        : live,
    [flight, source, frame, live],
  );
  if (!supportsInspector(model)) return null;
  // Percentages of remaining space keep the panel on screen after a drawer
  // folds, fullscreen toggles or the viewport changes size.
  const x = pos.x * 100 + "%",
    y = pos.y * 100 + "%";
  return (
    <div className="inspector-bounds">
      <section
        className="inspector"
        ref={panel}
        role="region"
        aria-label="模型概览"
        style={{
          left: x,
          top: y,
          transform: "translate(-" + x + ",-" + y + ")",
        }}
      >
        <header>
          <div
            className="inspector-grip"
            tabIndex={0}
            role="button"
            aria-label="移动模型概览"
            title={model.name + " · 拖动或按方向键移动，双击复位"}
            onDoubleClick={() => {
              setPos(origin);
              remember(origin);
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                e.stopPropagation();
                setPos(origin);
                remember(origin);
                return;
              }
              if (!e.key.startsWith("Arrow")) return;
              e.preventDefault();
              e.stopPropagation();
              const next = {
                x: clamp(
                  pos.x +
                    (e.key === "ArrowRight"
                      ? 0.08
                      : e.key === "ArrowLeft"
                        ? -0.08
                        : 0),
                ),
                y: clamp(
                  pos.y +
                    (e.key === "ArrowDown"
                      ? 0.08
                      : e.key === "ArrowUp"
                        ? -0.08
                        : 0),
                ),
              };
              setPos(next);
              remember(next);
            }}
            onPointerDown={(e) => {
              if (e.button !== 0 || !e.isPrimary) return;
              const view = panel.current!,
                box = view.parentElement!;
              drag.current = {
                id: e.pointerId,
                x: e.clientX,
                y: e.clientY,
                left: pos.x,
                top: pos.y,
                width: box.clientWidth - view.offsetWidth,
                height: box.clientHeight - view.offsetHeight,
              };
              e.currentTarget.setPointerCapture(e.pointerId);
            }}
            onPointerMove={(e) => {
              const d = drag.current;
              if (!d || d.id !== e.pointerId) return;
              setPos({
                x:
                  d.width > 0
                    ? clamp(d.left + (e.clientX - d.x) / d.width)
                    : pos.x,
                y:
                  d.height > 0
                    ? clamp(d.top + (e.clientY - d.y) / d.height)
                    : pos.y,
              });
            }}
            onLostPointerCapture={() => {
              drag.current = undefined;
              remember(pos);
            }}
          >
            <BrainCircuit />
            <strong>模型概览</strong>
            <span className="net-kind">
              {model.model === "teacher"
                ? "教师"
                : model.model === "student"
                  ? "学生"
                  : "无 GRU"}
            </span>
            <GripHorizontal />
            {data && (
              <small
                className={live ? "is-live" : ""}
                title={"测试点种子 " + seed + " · 输入时刻"}
              >
                {live ? (
                  <>
                    <Radio />
                    实时
                  </>
                ) : (
                  "输入"
                )}{" "}
                {data.t.toFixed(2)} s
              </small>
            )}
          </div>
          <button aria-label="关闭模型概览" onClick={onClose}>
            <X />
          </button>
        </header>
        {data ? (
          <Inference
            data={data}
            kind={model.model}
            maxAccel={accelerationLimit(model)}
          />
        ) : (
          <div className="inspector-empty">
            <BrainCircuit />
            <div>
              <strong>{model.name}</strong>
              <p>
                {pending
                  ? "正在等待模型首帧…"
                  : "验证环境后可查看点云输入、内部激活和三轴输出。"}
              </p>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
