import { useEffect, useMemo, type ReactNode } from "react";
import {
  Activity,
  ChevronRight,
  ChevronDown,
  CircleCheck,
  CircleX,
  Clock3,
  Cpu,
  Focus,
  Pause,
  Play,
  Radar,
  RotateCcw,
  Route,
  StepForward,
  X,
} from "lucide-react";
import {
  type Flight,
  type Sample,
  color,
  elapsed,
  outcome,
  reasonLabel,
  sign,
  speed,
  locate,
} from "./data";
import { phases, type V } from "../types";
import { isVelocity40 } from "../checkpoints";
import { sourceIndex } from "./cloud";
const frameRates = [0.25, 0.5, 1, 2, 4, 8];
function Status({ row }: { row: Flight["stats"] }) {
  const Icon = row.success ? CircleCheck : row.collision ? CircleX : Clock3;
  return (
    <span className={"flag " + color(row)}>
      <Icon />
      {outcome(row)}
    </span>
  );
}
export function Modal({
  title,
  close,
  children,
  wide = false,
}: {
  title: string;
  close: () => void;
  children: ReactNode;
  wide?: boolean;
}) {
  useEffect(() => {
    function key(e: KeyboardEvent) {
      if (e.key === "Escape") close();
    }
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [close]);
  return (
    <div className="shade" onClick={close}>
      <section
        className={"popup" + (wide ? " wide" : "")}
        role="dialog"
        aria-modal="true"
        aria-label={title}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="pop-head">
          <h2>{title}</h2>
          <button aria-label="关闭" onClick={close}>
            <X />
          </button>
        </div>
        {children}
      </section>
    </div>
  );
}
function requestVector(frame: Sample, limits: Flight["limits"]): V | undefined {
  if ("max_accel" in limits) return frame.decision?.action;
  return (
    frame.decision?.requested ??
    (frame.decision?.action?.map(
      (v, i) => v * (i === 2 ? limits.z : limits.xy),
    ) as V | undefined)
  );
}
function CommandPlot({
  limits,
  frames,
  at,
  seek,
}: {
  limits: Flight["limits"];
  frames: Sample[];
  at: number;
  seek: (t: number) => void;
}) {
  const duration = Math.max(0.005, frames.at(-1)!.t);
  const acceleration = "max_accel" in limits;
  const graph = useMemo(() => {
    const values = frames.map((f) =>
      speed(acceleration ? f.executed : f.vel[0]),
    );
    const requested = frames.map((f) => speed(requestVector(f, limits)));
    const hi = Math.max(
      1,
      Math.ceil(Math.max(...values, ...requested) * 2) / 2,
    );
    const requestPath = requested
      .map((v, i) =>
        frames[i].decision
          ? (i && frames[i - 1].decision ? "L" : "M") +
            ((frames[i].t / duration) * 260).toFixed(2) +
            " " +
            (59 - (v / hi) * 54).toFixed(2)
          : "",
      )
      .join(" ");
    const points = values
      .map((v, i) =>
        [
          +((frames[i].t / duration) * 260).toFixed(2),
          +(59 - (v / hi) * 54).toFixed(2),
        ].join(","),
      )
      .join(" ");
    return { points, hi, requestPath, values };
  }, [frames, duration, limits, acceleration]);
  return (
    <div
      className="plot"
      onClick={(e) => {
        const b = e.currentTarget.getBoundingClientRect();
        seek(((e.clientX - b.left) / b.width) * duration);
      }}
    >
      <svg
        viewBox="0 0 260 64"
        preserveAspectRatio="none"
        role="img"
        aria-label={
          acceleration ? "请求加速度与执行加速度" : "请求速度与实际飞行速度"
        }
      >
        <defs>
          <linearGradient id="graph" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#42e9c0" stopOpacity=".32" />
            <stop offset="100%" stopColor="#42e9c0" stopOpacity="0" />
          </linearGradient>
        </defs>
        {[5, 32, 59].map((y) => (
          <line
            key={y}
            x1={0}
            y1={y}
            x2={260}
            y2={y}
            stroke="#36404c"
            strokeDasharray="3 4"
          />
        ))}
        <polygon
          points={"0,59 " + graph.points + " 260,59"}
          fill="url(#graph)"
        />
        <path
          d={graph.requestPath}
          stroke="#91bcff"
          strokeWidth={1.4}
          strokeDasharray="4 3"
          fill="none"
        />
        <polyline
          points={graph.points}
          strokeWidth={1.6}
          stroke="#4cdbb6"
          fill="none"
        />
        <line
          x1={(at / duration) * 260}
          x2={(at / duration) * 260}
          y1={1}
          y2={62}
          stroke="#bfd8e0"
          strokeWidth={1}
        />
        <circle
          cx={(at / duration) * 260}
          cy={59 - (graph.values[locate(frames, at)] / graph.hi) * 54}
          r={3}
          stroke="#baffed"
          fill="#39e9b9"
        />
      </svg>
      <div>
        <span>0 s</span>
        <span>{sign(duration)} s</span>
      </div>
    </div>
  );
}
function commandState(f: Sample, source: Sample) {
  const d = f.decision;
  if (!d)
    return f.t
      ? (phases[source.phase as keyof typeof phases] ?? "平台接管")
      : "等待首帧";
  if (f.reason) return reasonLabel(f.reason);
  if (f.applied_ticks === 0) return "未执行";
  if (!d.locked) return "信标失锁";
  if (d.approach) return "近点减速";
  if (d.slew) return "变化率限制";
  if (d.world_clipped) return "轴向限速";
  return "原样放行";
}

function commandSample(flight: Flight, at: number) {
  const k = locate(flight.frames, at),
    f = flight.frames[k],
    source = flight.frames[sourceIndex(k)];
  return { f, d: f.decision, source };
}

export function Details({
  flight,
  at,
  script,
  close,
}: {
  flight: Flight;
  at: number;
  script: boolean;
  close: () => void;
}) {
  const { f, source, d } = commandSample(flight, at);
  const limits = flight.limits;
  const acceleration = "max_accel" in limits;
  const velocity40 = isVelocity40(flight.algorithm);
  const rateLimit = flight.rate_limit ?? (!script && !velocity40);
  const vector = (label: string, v?: number[]) => (
    <tr key={label}>
      <td>{label}</td>
      {[0, 1, 2].map((i) => (
        <td key={i}>
          {v ? (Math.abs(v[i]) < 0.0005 ? 0 : v[i]).toFixed(3) : "—"}
        </td>
      ))}
    </tr>
  );
  return (
    <Modal
      title={acceleration ? "加速度指令明细" : "速度指令明细"}
      close={close}
    >
      <div className="pop-body decision-info">
        <div className="decision-line">
          <span>
            输入 {sign(source.t)} s　→　状态 {sign(f.t)} s
          </span>
          <b className={f.reason ? "warn" : "ok"}>{commandState(f, source)}</b>
        </div>
        {acceleration ? (
          <>
            <p>
              输入点云 {source.hits} 点。机体净加速度由策略均值 μ
              计算，三轴合成上限 {limits.max_accel} m/s²。
            </p>
            <table>
              <thead>
                <tr>
                  <th>机体系</th>
                  <th>前</th>
                  <th>左</th>
                  <th>上</th>
                </tr>
              </thead>
              <tbody>
                {vector("原始 μ", d?.mu)}
                {vector("请求 (m/s²)", d?.action)}
              </tbody>
              <thead>
                <tr>
                  <th>世界系</th>
                  <th>东</th>
                  <th>北</th>
                  <th>上</th>
                </tr>
              </thead>
              <tbody>
                {vector("指令 (m/s²)", d ? f.command : undefined)}
                {vector("执行 (m/s²)", d ? f.executed : undefined)}
                {vector("速度 (m/s)", f.vel[0])}
              </tbody>
            </table>
            <p>
              {d
                ? `该指令生效 ${f.applied_ticks} 个物理步。每步 5 ms，飞越禁飞高度判为碰撞。`
                : f.t
                  ? "该周期由平台控制。"
                  : "尚未执行首条指令。"}
            </p>
          </>
        ) : script ? (
          <>
            <p>
              输入点云 {source.hits} 点。脚本输出为东、北、上方向的目标速度。
            </p>
            <table>
              <thead>
                <tr>
                  <th>世界系 (m/s)</th>
                  <th>东</th>
                  <th>北</th>
                  <th>上</th>
                </tr>
              </thead>
              <tbody>
                {vector("脚本请求", d?.requested)}
                {vector("平台限速后", d?.desired)}
                {rateLimit && vector("变化率限制后", d?.slewed)}
                {vector("最终下发", f.executed)}
                {vector("实际速度", f.vel[0])}
              </tbody>
            </table>
            <p>
              平台合速度上限 12 m/s，物理加速度上限 5.5
              m/s²。输出强度按速度请求相对上限计算。
            </p>
          </>
        ) : (
          <>
            {" "}
            <p>
              输入点云 {source.hits} 点。
              {!d
                ? f.t
                  ? "该周期由平台控制。"
                  : "尚未执行首条指令。"
                : "μ 为策略网络的原始输出，经过 tanh 和水平归一化后得到动作。"}{" "}
            </p>
            <table>
              <thead>
                <tr>
                  <th>机体系</th>
                  <th>前</th>
                  <th>左</th>
                  <th>上</th>
                </tr>
              </thead>
              <tbody>
                {!script && vector("原始 μ", d?.mu)}
                {vector("动作 a", d?.action)}
                {vector("请求 (m/s)", requestVector(f, limits))}
              </tbody>
              <thead>
                <tr>
                  <th>世界系 (m/s)</th>
                  <th>东</th>
                  <th>北</th>
                  <th>上</th>
                </tr>
              </thead>
              <tbody>
                {vector("轴向限速后", d?.desired)}
                {rateLimit && vector("变化率限制后", d?.slewed)}
                {!velocity40 && vector("近点减速后", d ? f.command : undefined)}
                {vector("最终下发", f.executed)}
                {vector("实际速度", f.vel[0])}
              </tbody>
            </table>
            <p>
              水平输出强度为动作前、左分量的合成幅度，垂直强度带方向。水平满幅{" "}
              {limits.xy} m/s，垂直满幅 ±{limits.z}{" "}
              m/s。旋转到世界系后再次检查这两项上限。
            </p>
          </>
        )}
        <p>
          本局程序干预已{flight.safety ? "开启" : "关闭"}，变化率限制已
          {rateLimit ? "开启" : "关闭"}
          。自动起降始终由平台接管。
        </p>{" "}
        <p>
          每 {Math.round(limits.step * 1000)} ms 决策一次。
          {rateLimit && !acceleration && (
            <>
              相对上次下发值，水平指令变化不超过{" "}
              {(limits.acc_xy * limits.step).toFixed(1)} m/s，垂直变化不超过{" "}
              {(limits.acc_z * limits.step).toFixed(1)} m/s。
            </>
          )}
          {!script && !acceleration && !velocity40 && "近点减速仍然生效。"}
          {velocity40 && "模型自行控制接近航点时的速度，越过限高面判为碰撞。"}
          {flight.safety && "安全干预可更快减速。"}实际飞行受动力学约束。
        </p>
        {d?.value !== undefined && (
          <small>
            价值估计 V　{d.value.toFixed(3)}　·　用于估计未来累计奖励
          </small>
        )}
      </div>
    </Modal>
  );
}
function Power({
  name,
  value,
  signed = false,
}: {
  name: string;
  value?: number;
  signed?: boolean;
}) {
  const n = Math.min(100, Math.abs(value ?? 0) * 100);
  return (
    <div className="power-item">
      <span>{name}</span>
      <div className={"power-bar" + (signed ? " bipolar" : "")}>
        <i
          style={{
            width: (signed ? n / 2 : n) + "%",
            left: signed ? ((value ?? 0) < 0 ? 50 - n / 2 + "%" : "50%") : 0,
          }}
        />
      </div>
      <b>
        {value === undefined
          ? "—"
          : (signed && n >= 0.05 ? (value < 0 ? "−" : "+") : "") +
            n.toFixed(1) +
            "%"}
      </b>
    </div>
  );
}
export function Telemetry({
  flight,
  at,
  seek,
  script,
  close,
  details,
}: {
  flight: Flight;
  at: number;
  seek: (t: number) => void;
  script: boolean;
  close: () => void;
  details: () => void;
}) {
  const { f, source, d } = commandSample(flight, at),
    r = flight.stats;
  const maxAccel =
    "max_accel" in flight.limits ? flight.limits.max_accel : undefined;
  const unit = maxAccel ? "m/s²" : "m/s";
  const scale = maxAccel ?? 1;
  const rows = [
    [script ? "算法请求" : "模型请求", requestVector(f, flight.limits), unit],
    [maxAccel ? "世界系指令" : "限速后", d ? f.command : undefined, unit],
    ["最终下发", maxAccel && !d ? undefined : f.executed, unit],
    ["实际速度", f.vel[0], "m/s"],
  ] as const;
  const restricted =
    f.reason || d?.slew || d?.approach || d?.world_clipped || (d && !d.locked);
  return (
    <aside className="instrument">
      <section className="model-run">
        <h3>
          <Cpu />
          {script ? "算法运行概览" : "模型运行概览"}
          <span className={"run-tag " + (restricted ? "warn" : "ok")}>
            {commandState(f, source)}
          </span>
          <button
            className="mobile-dismiss"
            onClick={close}
            aria-label="收起遥测"
          >
            <X />
          </button>
        </h3>
        <div className="power-title">
          <span>输出强度</span>
          <span>
            {script
              ? "相对 12 m/s"
              : maxAccel
                ? `相对 ${maxAccel} m/s²`
                : "机体系"}
          </span>
        </div>
        <Power
          name="水平"
          value={
            d?.requested
              ? Math.hypot(...d.requested.slice(0, 2)) / 12
              : d?.action
                ? Math.hypot(d.action[0], d.action[1]) / scale
                : undefined
          }
        />
        <Power
          name="垂直"
          value={
            d?.requested
              ? d.requested[2] / 12
              : d?.action && d.action[2] / scale
          }
          signed
        />
        <div className="dispatch">
          {rows.map(([label, v, units]) => (
            <div key={label}>
              <small>{label}</small>
              <strong>{v ? sign(speed(v)) : "—"}</strong> <em>{units}</em>
            </div>
          ))}
        </div>
        <div className="input-line">
          <span>
            <Radar />
            点云输入 {source.hits} 点
          </span>
          <button className="explainer" onClick={details}>
            指令明细
            <ChevronRight />
          </button>
        </div>
      </section>
      <section className="sensor-run">
        <h3>
          <Activity />
          飞行遥测<small>{at.toFixed(1)} s</small>
        </h3>
        <div className="readings">
          {(
            [
              ["高度", f.pos[0][2]],
              ["目标距离", f.distance],
              ["观测净空", f.clearance],
            ] as const
          ).map(([label, v]) => (
            <div key={label}>
              <small>{label}</small>
              <div>
                {typeof v === "number" ? sign(v) : "—"} <em>m</em>
              </div>
            </div>
          ))}
        </div>
        <div className="legend">
          <span />
          {maxAccel ? "执行加速度" : "实际速度"}
          <span className="ask-line" />
          {maxAccel ? "请求加速度" : "请求速度"}
          <small>{unit}</small>
        </div>
        <CommandPlot
          limits={flight.limits}
          frames={flight.frames}
          at={at}
          seek={seek}
        />
      </section>
      <section className="outcome-info">
        <h3>
          <Route />
          回合结果 <Status row={r} />
        </h3>
        <dl>
          <dt>仿真用时</dt>
          <dd>{sign(r.time)} s</dd>
          <dt>实际航程</dt>
          <dd>{sign(r.route_length)} m</dd>
          <dt>已过航点</dt>
          <dd>
            {r.passed} / {flight.scene.waypoints.length}
          </dd>
          <dt>干预步数</dt>
          <dd className={r.interventions ? "warn" : ""}>
            {r.interventions} 步
          </dd>
        </dl>
        {r.first_intervention !== null && (
          <button className="jump" onClick={() => seek(r.first_intervention!)}>
            <Focus />
            定位首次干预 · {sign(r.first_intervention)} s<ChevronRight />
          </button>
        )}
        {flight.contact && (
          <small className="bad">{flight.contact.join(" × ")}</small>
        )}
      </section>
    </aside>
  );
}
export function Timeline({
  flight,
  at,
  playing,
  speedup,
  setSpeed,
  seek,
  toggle,
}: {
  flight: Flight;
  at: number;
  playing: boolean;
  speedup: number;
  setSpeed: (n: number) => void;
  seek: (t: number) => void;
  toggle: () => void;
}) {
  const frames = flight.frames,
    total = Math.max(flight.stats.time, 0.005);
  const marks = useMemo(() => {
    const bars: { a: number; b: number }[] = [];
    frames.forEach((f, i) => {
      if (f.reason) {
        let last = bars.at(-1);
        if (last && f.t - last.b < 0.15) last.b = f.t;
        else bars.push({ a: frames[i - 1]?.t ?? 0, b: f.t });
      }
    });
    return bars;
  }, [flight]);
  return (
    <section className="timeline">
      <div className="scrub">
        <div className="rail">
          <div style={{ width: (100 * at) / total + "%" }} />
          {marks.map((m) => (
            <i
              key={m.a}
              style={{
                left: (100 * m.a) / total + "%",
                width: ((m.b - m.a) * 100) / total + "%",
              }}
            />
          ))}
        </div>
        <input
          type="range"
          aria-label="回放时间"
          min={0}
          max={total}
          step="any"
          value={at}
          onChange={(e) => seek(Number(e.target.value))}
        />
      </div>
      <div className="transport">
        <button title="返回起点" aria-label="返回起点" onClick={() => seek(0)}>
          <RotateCcw />
        </button>
        <button
          className="playback"
          onClick={toggle}
          aria-label={playing ? "暂停" : "播放"}
          title="空格键播放或暂停"
        >
          {playing ? (
            <Pause fill="currentColor" />
          ) : (
            <Play fill="currentColor" />
          )}
        </button>
        <button
          title="下一帧"
          aria-label="下一帧"
          onClick={() => seek(frames[locate(frames, at) + 1]?.t ?? total)}
        >
          <StepForward />
        </button>
        <div className="times">
          {elapsed(at)} <span>/ {elapsed(total)}</span>
        </div>
        <div className="tick-legend">
          <span />
          飞行轨迹{" "}
          {marks.length > 0 && (
            <>
              <span />
              安全干预
            </>
          )}
        </div>
        <label className="rate">
          {speedup}×<ChevronDown />
          <select
            aria-label="回放倍速"
            value={speedup}
            onChange={(e) => setSpeed(+e.target.value)}
          >
            {frameRates.map((x) => (
              <option value={x} key={x}>
                {x}×
              </option>
            ))}
          </select>
        </label>
      </div>
    </section>
  );
}
