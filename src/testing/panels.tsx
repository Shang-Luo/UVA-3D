import { type ReactNode, useRef, useState, useEffect } from "react";
import {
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
  Download,
  FileCode2,
  FileJson2,
  PanelLeftClose,
  PanelsLeftBottom,
  Columns2,
  Flag,
  Layers,
  LoaderCircle,
  Play,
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
import type { Scene } from "../types";
import {
  type Algorithm,
  type Batch,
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
  accelerationLimit,
  CheckpointButton,
  isVelocity40,
  modelInfo,
  modelOption,
} from "../checkpoints";

export const icons: Record<string, typeof Box> = {
  straight: ArrowRight,
  wall: Route,
  over_under: Layers,
  gate_one: ScanLine,
  gate_pair: Columns2,
  gate_offset: PanelsLeftBottom,
  bamboo: Trees,
  container_portal: Warehouse,
  gate_forest: PanelLeftClose,
  mission: Waypoints,
};

function scenarioNote(group: Scenario) {
  return (
    (group.imported
      ? "导入的固定题目，单独验证 1 局。"
      : "种子从 " + group.seed + " 起逐局递增。") + group.note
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
          ["count", "每题测试点数", 1, 100, "局"],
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
      <p>内置题目按种子连续取样。导入题目单独验证 1 局。</p>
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
  saveProblem,
  removeProblem,
  importing,
  locked,
  groups,
  group,
  results,
  activeSeed,
  pick,
  total,
  resume,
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
  saveProblem?: () => void;
  removeProblem: () => void;
  importing: boolean;
  locked: boolean;
  groups: Scenario[];
  group: Scenario;
  results: Results;
  activeSeed?: number;
  pick: (g: Scenario, r?: RecordRow, seed?: number) => void;
  total: number;
  resume?: Batch;
  run: (scope: string, resumeId?: string) => void;
  stop: () => void;
  busy: boolean;
  progress?: Progress;
  close: () => void;
  settings: () => void;
}) {
  const input = useRef<HTMLInputElement>(null);
  const [fold, setFold] = useState<string | undefined>(group.id);
  const current = busy ? (progress?.active ?? []) : [];
  const list = useRef<HTMLDivElement>(null);
  const now = groups.find((g) => g.id === progress?.case);
  const disabled = locked || !!model.error;
  const pending = !busy && resume;
  const done = pending ? pending.rows.length : (progress?.done ?? 0);
  const n = pending ? pending.total : (progress?.total ?? total);
  const progressValue = Math.min(
    n,
    done + current.reduce((sum, t) => sum + t.time / options.seconds, 0),
  );
  const ratio = (100 * progressValue) / n;
  const problemInput = useRef<HTMLInputElement>(null);
  const initialList = useRef(true);
  const selectedRows = results[group.id] ?? [];
  useEffect(() => {
    if (batch) setFold(undefined);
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
  }, [group.id, fold, group.count, batch, panel]);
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
              href="/api/example?name=example"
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
              {accelerationLimit(model) && " · 加速度直控，两个开关固定关闭"}
              {isVelocity40(model) && " · 关闭两个开关可测试自主飞行"}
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
            : pending
              ? (pending.config.scope === "all"
                  ? "全部场景"
                  : groups.find((g) => g.id === pending.config.scope)?.label) +
                " · 未完成"
              : (progress?.status ?? "等待验证")}
        </span>
        {pending && (
          <button
            className="resume-batch"
            disabled={disabled}
            title="保留原批次的回放，只验证缺少的测试点"
            onClick={() => run(pending.config.scope, pending.id)}
          >
            <Play fill="currentColor" />
            继续验证
          </button>
        )}
        <span>
          {done} / {n}
        </span>
      </div>
      <progress aria-label="验证进度" value={progressValue} max={n} />
      {progress?.warning && <small role="status">{progress.warning}</small>}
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
          {(busy || (progress?.warning && progress.scope === group.id)) &&
            progressBar}
        </section>
        <div className="case-title">
          <h3>测试点</h3>
          {activeSeed !== undefined && !group.imported && (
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
            <Play fill="currentColor" /> 全部验证<span>内置 {total} 局</span>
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
      <div className="problem-files">
        <input
          hidden
          ref={problemInput}
          type="file"
          accept=".json"
          aria-label="题目文件"
          onChange={(e) => {
            const file = e.target.files?.[0];
            e.target.value = "";
            if (file) openFile(file);
          }}
        />
        <button
          disabled={locked}
          onClick={() => problemInput.current?.click()}
          title="选择题目 JSON，或选择原批次的 report.json 恢复验证"
        >
          <FileJson2 />
          导入题目
        </button>
        <button
          disabled={locked || !saveProblem}
          onClick={saveProblem}
          title="将当前选中的测试点导出为题目 JSON"
        >
          <Download />
          导出题目
        </button>
      </div>
      <div className="scene-groups" ref={list}>
        {groups.map((g) => {
          const Icon = icons[g.id] ?? Flag;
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
              {g.imported && (
                <div className="imported-title">
                  导入题目 · 单独验证
                  <button
                    aria-label="移除导入题目"
                    title="移除导入题目"
                    disabled={locked}
                    onClick={removeProblem}
                  >
                    <X />
                  </button>
                </div>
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
                    {rows.length ? passed + "/" + rows.length : g.count + " 局"}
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
  maxAccel,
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
  maxAccel?: number;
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
          k.startsWith("user-") ? [] : v,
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
          <dt>禁飞高度</dt>
          <dd>{scene?.ceiling?.height ?? "—"} m</dd>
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
          {maxAccel
            ? `机体加速度上限 ${maxAccel} m/s²。模型直接控制加速度，飞越禁飞高度判为碰撞，平台负责自动起降。`
            : options.safety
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
  function csvTitle(title: string) {
    const safe = /^[=+@-]/.test(title.trim()) ? "'" + title : title;
    return '"' + safe.replaceAll('"', '""') + '"';
  }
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
        csvTitle(groups.find((g) => g.id === r.case)!.label),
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
