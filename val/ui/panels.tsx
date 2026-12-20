import { type ReactNode, useRef, useState, useEffect } from "react";
import {
  Activity,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ArrowDownToLine,
  Box,
  ChartNoAxesCombined,
  ChevronDown,
  ChevronRight,
  CircleCheck,
  CircleX,
  Clock3,
  Code2,
  Cpu,
  Cylinder,
  Download,
  FileCode2,
  Flag,
  Grid3X3,
  Layers,
  LoaderCircle,
  Mountain,
  Plane,
  Play,
  Radar,
  RefreshCw,
  Route,
  ScanLine,
  SlidersHorizontal,
  Square,
  Trees,
  Upload,
  Warehouse,
  Waypoints,
  X,
} from "lucide-react";
import type { Scene } from "../../src/types";
import {
  type Algorithm,
  type Progress,
  type RecordRow,
  type Scenario,
  type Settings,
  type Results,
  outcome,
  verdict,
  pad,
} from "./data";
import { Modal } from "./telemetry";
import {
  CheckpointButton,
  modelInfo,
  modelOption,
} from "../../src/checkpoints";

export const icons: Record<string, typeof Box> = {
  empty: Box,
  pillar: Cylinder,
  gate: ScanLine,
  forest: Trees,
  scripted: Plane,
  validation: CircleCheck,
  canyon: Mountain,
  yard: Warehouse,
  slalom: Route,
  beacon: Radar,
  vertical: Layers,
  challenge: Waypoints,
  grid: Grid3X3,
  speed: Activity,
  editor: Flag,
};

const variations: Record<string, string> = {
  empty: "无障碍，起终点水平距离为 4–14 m。",
  pillar: "单柱的直径为 1.3–2.2 m，每局改变柱子相对航线的位置。",
  gate: "门宽为 2.4–3.4 m，门心向航线左侧或右侧偏移 1.4–2.8 m。",
  forest:
    "4 排共 20 根柱子，位置、直径和高度随种子变化。航程水平距离为 22–26 m。",
  scripted:
    "另一架无人机从左侧或右侧横穿，也可能迎面飞来。双方的飞行高度也会变化。",
};
function scenarioNote(group: Scenario) {
  if (group.fixed) return "固定地图，只运行 1 个测试点。";
  const source = group.id === "validation" ? "模型验证集" : "随机场景";
  return (
    source +
    "从种子 " +
    group.seed +
    " 起，每个编号递增 1。" +
    variations[group.course]
  );
}

export function Parameters({
  options,
  change,
  busy,
}: {
  options: Settings;
  change: (s: Settings) => void;
  busy: boolean;
}) {
  return (
    <div className="params">
      {(
        [
          ["count", "随机场景回合数", 1, 100, "局"],
          ["seconds", "单局时限", 1, 300, "秒"],
          ["seed", "初始种子", 0, 2147483547, ""],
        ] as const
      ).map(([key, label, min, max, unit]) => (
        <label key={key}>
          {label}
          <span>
            <input
              key={options[key]}
              type="number"
              min={min}
              max={max}
              aria-label={label}
              defaultValue={options[key]}
              disabled={busy}
              onKeyDown={(e) => {
                if (e.key === "Enter") e.currentTarget.blur();
              }}
              onBlur={(e) => {
                const v = e.currentTarget.valueAsNumber;
                const n = Number.isFinite(v)
                  ? Math.max(min, Math.min(max, Math.round(v)))
                  : options[key];
                e.currentTarget.value = String(n);
                if (n !== options[key]) change({ ...options, [key]: n });
              }}
            />
            {unit && <small>{unit}</small>}
          </span>
        </label>
      ))}
      <p>每个随机场景从初始种子连续取样。平台预设各运行 1 局。</p>
    </div>
  );
}

export function SceneButton({
  group,
  completed,
  running,
  disabled,
  run,
  current = false,
}: {
  group: Scenario;
  completed: boolean;
  running: boolean;
  disabled: boolean;
  run: (scope: string) => void;
  current?: boolean;
}) {
  const text = running
    ? "验证中"
    : completed
      ? "重新验证"
      : current
        ? "验证当前场景"
        : "验证";
  const label = current ? text : text + group.label;
  return (
    <button
      className={"case-action" + (completed ? " retry" : "")}
      disabled={disabled}
      onClick={() => run(group.id)}
      aria-label={label}
      title={text + " · " + group.label + " · " + group.count + " 局"}
    >
      {running ? (
        <LoaderCircle className="spin" />
      ) : completed ? (
        <RefreshCw />
      ) : (
        <Play fill="currentColor" />
      )}
      <span>{text}</span>
    </button>
  );
}

function RunSettings({
  options,
  configure,
  locked,
}: {
  options: Settings;
  configure: (s: Settings) => void;
  locked: boolean;
}) {
  return (
    <div className="run-settings">
      <label>
        并行验证数
        <select
          value={options.parallel}
          aria-label="并行验证数"
          disabled={locked}
          onChange={(e) =>
            configure({ ...options, parallel: +e.currentTarget.value })
          }
        >
          {Array.from({ length: 8 }, (_, i) => (
            <option value={i + 1} key={i}>
              {i + 1} 路
            </option>
          ))}
        </select>
      </label>
      <label>
        最大模拟时间
        <span>
          <input
            type="number"
            aria-label="最大模拟时间"
            min={1}
            max={300}
            step={1}
            key={options.seconds}
            defaultValue={options.seconds}
            list="trial-times"
            disabled={locked}
            title="每局最多 1 至 300 仿真秒"
            onKeyDown={(e) => {
              if (e.key === "Enter") e.currentTarget.blur();
            }}
            onBlur={(e) => {
              const value = e.currentTarget.valueAsNumber;
              const seconds = Number.isFinite(value)
                ? Math.max(1, Math.min(300, Math.round(value)))
                : options.seconds;
              e.currentTarget.value = String(seconds);
              if (seconds !== options.seconds)
                configure({ ...options, seconds });
            }}
          />
          秒
        </span>
        <datalist id="trial-times">
          {[5, 10, 15, 30, 60, 90, 120, 180, 240, 300].map((s) => (
            <option key={s} value={s} />
          ))}
        </datalist>
      </label>
    </div>
  );
}

export type Panel = "setup" | "tests" | "detail";

function TrialGrid({
  group,
  rows,
  activeSeed,
  running,
  detail,
  pick,
}: {
  group: Scenario;
  rows: RecordRow[];
  activeSeed?: number;
  running: Set<number>;
  detail: boolean;
  pick: (group: Scenario, row?: RecordRow, seed?: number) => void;
}) {
  const bySeed = new Map(rows.map((r) => [r.seed, r]));
  const passed = rows.filter((r) => r.success).length;
  return (
    <div className="result-block">
      <div className="cells">
        {Array.from({ length: group.count }, (_, i) => {
          const seed = group.seed + i;
          const r = bySeed.get(seed);
          const active = running.has(seed);
          const state = r
            ? r.success
              ? "pass"
              : r.collision
                ? "fail"
                : r.timeout
                  ? "timeout"
                  : "other"
            : active
              ? "current"
              : "pending";
          const status = r
            ? verdict(r) + " · " + outcome(r)
            : active
              ? "验证中"
              : "待验证";
          const label = "第 " + (i + 1) + " 局 · " + status;
          return (
            <button
              key={seed}
              className={"square " + state}
              aria-label={label}
              aria-pressed={seed === activeSeed}
              title={
                label +
                " · 种子 " +
                seed +
                (r ? " · " + r.time.toFixed(2) + " s" : " · 预览地图")
              }
              onClick={() => pick(group, r, seed)}
            >
              <span>{pad(i + 1)}</span>
              {r ? (
                <b>{verdict(r)}</b>
              ) : active ? (
                <LoaderCircle className="spin" />
              ) : null}
              {detail && <small>{r ? r.time.toFixed(2) + " s" : status}</small>}
            </button>
          );
        })}
      </div>
      <div className="cell-caption">
        <span title="通过">
          <i />
          AC {passed}
        </span>
        <span title="碰撞">
          <i />
          WA {rows.filter((r) => r.collision).length}
        </span>
        <span title="超时">
          <i />
          TLE {rows.filter((r) => r.timeout).length}
        </span>
        <span>
          {rows.length} / {group.count}
        </span>
      </div>
    </div>
  );
}

export function LeftPanel({
  panel,
  navigate,
  batch,
  guard,
  options,
  configure,
  models,
  model,
  select,
  refresh,
  openFile,
  importing,
  locked,
  groups,
  group,
  results,
  activeSeed,
  pick,
  total,
  run,
  stop,
  busy,
  progress,
  close,
  settings,
}: {
  panel: Panel;
  navigate: (mode: Panel) => void;
  batch: number;
  guard: ReactNode;
  options: Settings;
  configure: (s: Settings) => void;
  models: Algorithm[];
  model: Algorithm;
  select: (a: Algorithm) => void;
  refresh: () => void;
  openFile: (file: File) => void;
  importing: boolean;
  locked: boolean;
  groups: Scenario[];
  group: Scenario;
  results: Results;
  activeSeed?: number;
  pick: (g: Scenario, r?: RecordRow, seed?: number) => void;
  total: number;
  run: (scope: string) => void;
  stop: () => void;
  busy: boolean;
  progress?: Progress;
  close: () => void;
  settings: () => void;
}) {
  const input = useRef<HTMLInputElement>(null);
  const [fold, setFold] = useState<string>();
  const current = busy ? (progress?.active ?? []) : [];
  const list = useRef<HTMLDivElement>(null);
  const now = groups.find((g) => g.id === progress?.case);
  const disabled = locked || !!model.error;
  const done = progress?.done ?? 0;
  const n = progress?.total ?? total;
  const progressValue = Math.min(
    n,
    done + current.reduce((sum, t) => sum + t.time / options.seconds, 0),
  );
  const ratio = (100 * progressValue) / n;
  const [tab, setTab] = useState<boolean | null>(null);
  const fixed = tab ?? group.fixed;
  const initialList = useRef(true);
  const selectedRows = results[group.id] ?? [];
  useEffect(() => {
    setFold(undefined);
    setTab(null);
  }, [batch]);
  useEffect(() => {
    if (panel !== "tests") return;
    // On first visit show the list from its beginning, even when a long
    // default group is expanded below the fold.
    if (initialList.current) {
      initialList.current = false;
      if (!selectedRows.length) return;
    }
    const chosen = list.current?.querySelector<HTMLElement>(".chosen");
    if (!chosen || !list.current || fold === group.id) return;
    const viewport = list.current.getBoundingClientRect();
    const bounds = chosen.getBoundingClientRect();
    if (bounds.top < viewport.top || bounds.bottom > viewport.bottom) {
      const offset = Math.min(
        bounds.top - viewport.top,
        bounds.bottom - viewport.bottom,
      );
      // Scroll by whole rows so the scene at the top remains legible.
      let first = chosen;
      while (
        first.previousElementSibling instanceof HTMLElement &&
        first.previousElementSibling.getBoundingClientRect().top >=
          viewport.top + offset
      )
        first = first.previousElementSibling;
      list.current.scrollTop +=
        first.getBoundingClientRect().top - viewport.top;
    }
  }, [fixed, group.id, fold, group.count, batch, panel]);
  const closeButton = (
    <button className="mobile-dismiss" onClick={close} aria-label="收起场景">
      <X />
    </button>
  );
  if (panel === "setup")
    return (
      <aside className="case-panel setup-panel" aria-label="环境设置">
        <div className="panel-bar">
          <SlidersHorizontal />
          <h2>环境设置</h2>
          {closeButton}
        </div>
        <div className="algorithms">
          <div className="field-label">
            验证算法
            <button
              disabled={locked}
              aria-label="刷新算法"
              title="刷新已导入的模型和本机算法"
              onClick={refresh}
            >
              <RefreshCw />
            </button>
          </div>
          <div className="source" title={model.name}>
            {model.kind === "pt" ? <Cpu /> : <FileCode2 />}
            <div>
              <strong title={model.name}>{model.name}</strong>
              <small>
                {model.error
                  ? "无法加载"
                  : model.kind === "pt"
                    ? modelInfo(model)
                    : model.kind === "browser"
                      ? "浏览器 · Pyodide"
                      : model.example
                        ? "内置示例 · 信标直飞"
                        : "本机 · Python"}
              </small>
            </div>
            <ChevronDown />
            <select
              aria-label="验证算法"
              value={model.id}
              disabled={locked}
              onChange={(e) =>
                select(models.find((m) => m.id === e.currentTarget.value)!)
              }
            >
              {models.map((a) => (
                <option key={a.id} value={a.id}>
                  {a.kind === "pt" ? modelOption(a) : a.name}
                  {a.kind === "browser"
                    ? "（浏览器）"
                    : a.example
                      ? "（示例）"
                      : ""}
                </option>
              ))}
            </select>
          </div>
          <div className="upload-row">
            <button
              onClick={() => input.current?.click()}
              disabled={locked}
              title="点击选择或直接拖入 .py 文件"
            >
              <Upload />
              导入 .py
            </button>
            <CheckpointButton
              loading={importing}
              disabled={locked}
              openFile={openFile}
            />
            <a
              href="/val/api/example"
              download="example.py"
              title="下载示例算法"
            >
              <ArrowDownToLine />
              示例
            </a>
            <input
              ref={input}
              aria-label="选择 Python 文件"
              type="file"
              hidden
              accept=".py"
              onChange={(e) => {
                const f = e.currentTarget.files?.[0];
                if (f) openFile(f);
                e.currentTarget.value = "";
              }}
            />
          </div>
          {importing && (
            <small className="pt-note" role="status">
              正在检查模型结构和权重…
            </small>
          )}
          {!importing && model.kind === "pt" && !model.error && (
            <small className="pt-note">
              {model.imported ? "服务内存" : "本机文件"} ·{" "}
              {model.sha256.slice(0, 8)}
              {model.experiment_d && " · 竹林起训练时关闭干预"}
            </small>
          )}
          {model.error && <small className="bad">{model.error}</small>}
        </div>
        <div className="launch">
          {guard}
          <button
            className="primary enter-tests"
            disabled={disabled}
            onClick={() => navigate("tests")}
          >
            进入测试 <ArrowRight />
          </button>
        </div>
      </aside>
    );

  const progressBar = (
    <>
      <div className="progress-label">
        <span>
          {busy && now
            ? current.length > 1
              ? current.length + " 路并行 · " + ratio.toFixed(1) + "%"
              : now.label + " · " + progress!.time.toFixed(1) + " s"
            : (progress?.status ?? "等待验证")}
        </span>
        <span>
          {done} / {n}
        </span>
      </div>
      <progress aria-label="验证进度" value={progressValue} max={n} />
    </>
  );
  const runningSeeds = (g: Scenario) =>
    new Set(current.filter((t) => t.case === g.id).map((t) => t.seed));
  const stopButton = (
    <button key="stop" className="abort" onClick={stop}>
      <Square fill="currentColor" />
      停止验证
    </button>
  );
  const back = panel === "detail" ? "返回测试列表" : "返回环境设置";
  const header = (
    <div className="panel-bar">
      <button
        className="panel-back"
        aria-label={back}
        title={back}
        disabled={panel === "tests" && busy}
        onClick={() => navigate(panel === "detail" ? "tests" : "setup")}
      >
        <ArrowLeft />
      </button>
      <h2>{panel === "detail" ? "环境详情" : "环境测试"}</h2>
      <span className="panel-model" title={model.name}>
        {model.kind === "pt" ? <Cpu /> : <FileCode2 />}
        <span>{model.name}</span>
      </span>
      {closeButton}
    </div>
  );
  if (panel === "detail") {
    const Icon = icons[group.id] ?? Box;
    const complete = selectedRows.length === group.count;
    return (
      <aside className="case-panel detail-panel" aria-label="环境详情">
        {header}
        <section className="launch">
          <div className="environment-name">
            <Icon />
            <h3>{group.label}</h3>
            <span>{group.count} 局</span>
          </div>
          <p className="environment-note">{scenarioNote(group)}</p>
          {busy ? (
            stopButton
          ) : (
            <button
              key="environment"
              className="primary run-environment"
              aria-label={complete ? "重新验证" : "验证当前环境"}
              disabled={disabled}
              onClick={() => run(group.id)}
            >
              {complete ? <RefreshCw /> : <Play fill="currentColor" />}
              {complete ? "重新验证" : "验证当前环境"}
              <span>
                {Math.min(options.parallel, group.count)} 路 · {options.seconds}{" "}
                s
              </span>
            </button>
          )}
          {busy && progressBar}
        </section>
        <div className="case-title">
          <h3>测试点</h3>
          {activeSeed !== undefined && !group.fixed && (
            <small>种子 {activeSeed}</small>
          )}
        </div>
        <TrialGrid
          group={group}
          rows={selectedRows}
          activeSeed={activeSeed}
          running={runningSeeds(group)}
          pick={pick}
          detail
        />
      </aside>
    );
  }
  return (
    <aside className="case-panel test-panel" aria-label="环境测试">
      {header}
      <div className="launch">
        {busy ? (
          stopButton
        ) : (
          <button
            key="start"
            className="primary"
            disabled={disabled}
            onClick={() => run("all")}
            aria-label="全部验证"
          >
            <Play fill="currentColor" /> 全部验证<span>{total} 局</span>
          </button>
        )}
        <RunSettings {...{ options, configure, locked }} />
        {progressBar}
      </div>
      <div className="case-title">
        <h3>测试环境</h3>
        <button onClick={settings} aria-label="验证参数" title="验证参数">
          <SlidersHorizontal />
        </button>
      </div>
      <div className="case-tabs tabs">
        <button className={!fixed ? "sel" : ""} onClick={() => setTab(false)}>
          随机场景
        </button>
        <button className={fixed ? "sel" : ""} onClick={() => setTab(true)}>
          平台预设
        </button>
      </div>
      <div className="scene-groups" ref={list}>
        {groups
          .filter((g) => g.fixed === fixed)
          .map((g) => {
            const Icon = icons[g.id] ?? Box;
            const selected = g.id === group.id;
            const expanded = selected && fold !== g.id;
            const rows = results[g.id] ?? [];
            const passed = rows.filter((r) => r.success).length;
            const running = runningSeeds(g);
            function openGroup() {
              setFold(undefined);
              if (!selected) pick(g);
            }
            const working =
              busy && (running.size > 0 || progress?.scope === g.id);
            return (
              <div className={"group" + (selected ? " chosen" : "")} key={g.id}>
                {g.id === "speed" && (
                  <div className="extra-title">单独验证</div>
                )}
                <div className="group-line">
                  <button
                    className="group-head"
                    aria-label={g.label}
                    title={scenarioNote(g)}
                    aria-expanded={expanded}
                    onClick={() => {
                      if (selected) setFold(expanded ? g.id : undefined);
                      else openGroup();
                    }}
                  >
                    <Icon />
                    <span>{g.label}</span>
                    <small
                      className={
                        rows.length && passed !== rows.length ? "bad" : ""
                      }
                    >
                      {rows.length
                        ? passed + "/" + rows.length
                        : g.count + " 局"}
                    </small>
                    {expanded ? <ChevronDown /> : <ChevronRight />}
                  </button>
                  <SceneButton
                    group={g}
                    completed={rows.length === g.count}
                    disabled={disabled}
                    running={working}
                    run={run}
                  />
                  <button
                    className="open-detail"
                    aria-label={g.label + "详情"}
                    title={"查看" + g.label + "的测试点"}
                    onClick={() => {
                      // Opening a detail page selects its environment, not a replay.
                      // Keep the drawer on screen on narrow devices.
                      openGroup();
                      navigate("detail");
                    }}
                  >
                    详情
                    <ArrowUpRight />
                  </button>
                </div>
                {expanded && (
                  <TrialGrid
                    group={g}
                    rows={rows}
                    activeSeed={activeSeed}
                    running={running}
                    pick={pick}
                    detail={false}
                  />
                )}
              </div>
            );
          })}
      </div>
      <div className="branch">
        <Code2 />
        算法指纹<span title={model.sha256}>SHA {model.sha256.slice(0, 8)}</span>
      </div>
    </aside>
  );
}

export function Summary({
  group,
  scene,
  options,
  change,
  busy,
  progress,
  results,
  total,
  close,
}: {
  group: Scenario;
  scene?: Scene;
  options: Settings;
  change: (s: Settings) => void;
  busy: boolean;
  progress?: Progress;
  results: Results;
  total: number;
  close: () => void;
}) {
  const rows =
    progress?.scope === "all"
      ? Object.entries(results).flatMap(([k, v]) =>
          k === "speed" || k === "editor" ? [] : v,
        )
      : (results[group.id] ?? []);
  const n = progress?.scope === "all" ? total : group.count;
  const pass = rows.filter((r) => r.success).length;
  const fails = rows.length - pass;
  const angle = (360 * pass) / n;
  const used = (360 * rows.length) / n;
  return (
    <aside className="instrument overview">
      <section>
        <h3>
          <ChartNoAxesCombined />
          验证概览
          <small>{progress?.scope === "all" ? "全部场景" : "当前场景"}</small>
          <button
            className="mobile-dismiss"
            onClick={close}
            aria-label="收起概览"
          >
            <X />
          </button>
        </h3>
        <div className="chart-wrap">
          <div
            className="donut"
            style={{
              background:
                "conic-gradient(var(--green) " +
                angle +
                "deg, #f48782 " +
                angle +
                "deg " +
                used +
                "deg, #2c3846 " +
                used +
                "deg)",
            }}
          >
            <div>
              <strong>
                {rows.length
                  ? Math.round((100 * pass) / rows.length) + "%"
                  : "—"}
              </strong>
              <small>到达率</small>
            </div>
          </div>
          <dl className="summary-numbers">
            <dt>
              <CircleCheck />
              已到达
            </dt>
            <dd>{pass}</dd>
            <dt>
              <CircleX />
              未到达
            </dt>
            <dd>{fails}</dd>
            <dt>
              <Clock3 />
              待验证
            </dt>
            <dd>{n - rows.length}</dd>
          </dl>
        </div>
      </section>
      <section>
        <h3>
          <SlidersHorizontal />
          验证参数<span> </span>
        </h3>
        <Parameters options={options} change={change} busy={busy} />
      </section>
      <section>
        <h3>
          <Layers />
          场景信息<small>{group.label}</small>
        </h3>
        <dl>
          <dt>无人机</dt>
          <dd>{scene?.drones.length ?? "—"} 架</dd>
          <dt>障碍物</dt>
          <dd>{scene?.obstacles.length ?? "—"} 个</dd>
          <dt>任务航点</dt>
          <dd>{scene?.waypoints.length ?? "—"} 个</dd>
          <dt>程序干预</dt>
          <dd className={options.safety ? "ok" : "warn"}>
            {options.safety ? "已开启" : "已关闭"}
          </dd>
          <dt>变化率限制</dt>
          <dd className={options.rate_limit ? "ok" : ""}>
            {options.rate_limit ? "已开启" : "已关闭"}
          </dd>
        </dl>
        <p className="hint">{scenarioNote(group)}</p>
        <p className="hint">
          {options.safety
            ? "传感器检测到风险时，安全层可降低或暂停速度指令。"
            : "安全层不再主动刹车。物理碰撞、限速和自动起降仍然生效。"}
        </p>
      </section>
    </aside>
  );
}

export function Report({
  options,
  model,
  groups,
  results,
  close,
  pick,
}: {
  options: Settings;
  model: Algorithm;
  groups: Scenario[];
  results: Results;
  close: () => void;
  pick: (g: Scenario, r?: RecordRow) => void;
}) {
  const all = groups.flatMap((g) =>
    [...(results[g.id] ?? [])].sort((a, b) => a.seed - b.seed),
  );
  function csv() {
    const table = [
      [
        "场景",
        "种子",
        "判定",
        "结果",
        "时间 (s)",
        "已过航点",
        "航程 (m)",
        "干预步数",
        "程序干预",
        "变化率限制",
        "算法 SHA-256",
        "批次",
        "回合索引",
      ],
      ...all.map((r) => [
        groups.find((g) => g.id === r.case)!.label,
        r.seed,
        verdict(r),
        outcome(r),
        r.time,
        r.passed,
        r.route_length,
        r.interventions,
        options.safety ? "开启" : "关闭",
        options.rate_limit ? "开启" : "关闭",
        model.sha256,
        r.run,
        r.index,
      ]),
    ];
    const link = document.createElement("a");
    link.href = URL.createObjectURL(
      new Blob(["\ufeff", table.map((row) => row.join(",")).join("\r\n")], {
        type: "text/csv;charset=utf-8",
      }),
    );
    link.download = "算法验证.csv";
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 5000);
  }
  return (
    <Modal title="验证报告" close={close} wide>
      <div className="pop-body">
        <p className="description">
          {model.name}　·　程序干预{options.safety ? "开启" : "关闭"}
          　·　变化率限制{options.rate_limit ? "开启" : "关闭"}
          　·　每局最多 {options.seconds} s　·　已完成 {all.length} 局
        </p>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>场景</th>
                <th>完成 / 计划</th>
                <th>到达</th>
                <th>碰撞</th>
                <th>超时</th>
                <th>到达率</th>
                <th>干预步数</th>
              </tr>
            </thead>
            <tbody>
              {groups.map((g) => {
                const a = results[g.id] ?? [];
                const good = a.filter((r) => r.success).length;
                return (
                  <tr key={g.id} onClick={() => pick(g, a[0])}>
                    <td>
                      <button>{g.label}</button>
                    </td>
                    <td>
                      {a.length} / {g.count}
                    </td>
                    <td className="ok">{good}</td>
                    <td>{a.filter((r) => r.collision).length}</td>
                    <td>{a.filter((r) => r.timeout).length}</td>
                    <td>
                      {a.length
                        ? Math.round((100 * good) / a.length) + "%"
                        : "—"}
                    </td>
                    <td>{a.reduce((n, r) => n + r.interventions, 0)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <p>
          每个场景展示当前算法和设置下最近一次验证的结果。点击场景，再选左侧方块查看对应回放。
        </p>
        <div className="pop-actions">
          <button className="primary" disabled={!all.length} onClick={csv}>
            <Download />
            导出逐局 CSV
          </button>
        </div>
      </div>
    </Modal>
  );
}
