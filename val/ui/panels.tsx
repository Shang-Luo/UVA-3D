import { type ReactNode, useRef, useState } from "react";
import {
  Activity,
  ArrowDownToLine,
  Box,
  ChartNoAxesCombined,
  Check,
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

export function LeftPanel({
  guard,
  seconds,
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
  active,
  pick,
  total,
  run,
  stop,
  busy,
  progress,
  close,
  settings,
}: {
  guard: ReactNode;
  seconds: number;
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
  active?: RecordRow;
  pick: (g: Scenario, r?: RecordRow) => void;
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
  const now = groups.find((g) => g.id === progress?.case);
  const disabled = locked || !!model.error;
  const done = progress?.done ?? 0;
  const n = progress?.total ?? total;
  const progressValue = Math.min(
    n,
    done + (busy && progress ? progress.time / seconds : 0),
  );
  const ratio = (100 * progressValue) / n;
  const [tab, setTab] = useState<boolean | null>(null);
  const fixed = tab ?? group.fixed;
  return (
    <aside className="case-panel">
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
          <button
            className="mobile-dismiss"
            onClick={close}
            aria-label="收起场景"
          >
            <X />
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
          <a href="./api/example" download="example.py" title="下载示例算法">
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
        {busy ? (
          <button className="abort" onClick={stop}>
            <Square fill="currentColor" />
            停止验证
          </button>
        ) : (
          <>
            <button
              className="primary"
              disabled={disabled}
              onClick={() => run("all")}
              aria-label="全部验证"
            >
              <Play fill="currentColor" />
              全部验证<span>{total} 局</span>
            </button>
            <button
              className="plain-button"
              disabled={disabled}
              onClick={() => run(group.id)}
              aria-label="验证当前场景"
              title={"验证" + group.label}
            >
              <ScanLine />
              验证当前场景<span>{group.count} 局</span>
            </button>
          </>
        )}
        <div className="progress-label">
          <span>
            {busy && now
              ? now.label + " · " + progress!.time.toFixed(1) + " s"
              : (progress?.status ?? "等待验证")}
          </span>
          <span>
            {done} / {n}
          </span>
        </div>
        <progress aria-label="验证进度" value={progressValue} max={n} />
        {busy && (
          <small>
            种子 {progress?.seed} · {ratio.toFixed(1)}%
          </small>
        )}
      </div>
      <div className="case-title">
        <h3>测试场景</h3>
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
      <div className="scene-groups">
        {groups
          .filter((g) => g.fixed === fixed)
          .map((g) => {
            const Icon = icons[g.id] ?? Box;
            const selected = g.id === group.id;
            const expanded = selected && fold !== g.id;
            const rows = results[g.id] ?? [];
            const passed = rows.filter((r) => r.success).length;
            const working = busy && now?.id === g.id;
            return (
              <div className={"group" + (selected ? " chosen" : "")} key={g.id}>
                {g.id === "speed" && (
                  <div className="extra-title">单独验证</div>
                )}
                <button
                  className="group-head"
                  aria-label={g.label}
                  aria-expanded={expanded}
                  onClick={() => {
                    if (selected) setFold(expanded ? g.id : undefined);
                    else {
                      setFold(undefined);
                      pick(g, rows[0]);
                    }
                  }}
                >
                  <Icon />
                  <span>{g.label}</span>
                  {working ? (
                    <LoaderCircle className="spin" />
                  ) : (
                    <small
                      className={
                        rows.length
                          ? passed === rows.length
                            ? "ok"
                            : "bad"
                          : ""
                      }
                    >
                      {rows.length
                        ? passed + " / " + rows.length
                        : g.count + " 局"}
                    </small>
                  )}
                  {expanded ? <ChevronDown /> : <ChevronRight />}
                </button>
                {expanded && (
                  <div className="result-block">
                    <div className="cells">
                      {Array.from({ length: g.count }, (_, i) => {
                        const r = rows[i],
                          running = working && progress?.seed === g.seed + i;
                        const label =
                          "第 " +
                          (i + 1) +
                          " 局 · " +
                          (r ? outcome(r) : running ? "验证中" : "待验证");
                        return (
                          <button
                            key={i}
                            className={
                              "square " +
                              (r
                                ? r.success
                                  ? "pass"
                                  : "fail"
                                : running
                                  ? "current"
                                  : "pending")
                            }
                            aria-label={label}
                            aria-pressed={
                              !!r &&
                              r.run === active?.run &&
                              r.index === active.index
                            }
                            title={
                              label +
                              " · 种子 " +
                              (g.seed + i) +
                              (r ? " · " + r.time.toFixed(2) + " s" : "")
                            }
                            disabled={!r}
                            onClick={() => r && pick(g, r)}
                          >
                            {r ? (
                              r.success ? (
                                <Check />
                              ) : (
                                <X />
                              )
                            ) : running ? (
                              <LoaderCircle className="spin" />
                            ) : (
                              pad(i + 1)
                            )}
                          </button>
                        );
                      })}
                    </div>
                    <div className="cell-caption">
                      <span>
                        <i />
                        到达 {passed}
                      </span>
                      <span>
                        <i />
                        失败 {rows.length - passed}
                      </span>
                      <span>
                        {rows.length} / {g.count}
                      </span>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
      </div>
      <div className="branch">
        <Code2 />
        val<span title={model.sha256}>SHA {model.sha256.slice(0, 8)}</span>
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
        </dl>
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
  const all = groups.flatMap((g) => results[g.id] ?? []);
  function csv() {
    const table = [
      [
        "场景",
        "种子",
        "结果",
        "时间 (s)",
        "已过航点",
        "航程 (m)",
        "干预步数",
        "程序干预",
        "算法 SHA-256",
        "批次",
        "回合索引",
      ],
      ...all.map((r) => [
        groups.find((g) => g.id === r.case)!.label,
        r.seed,
        outcome(r),
        r.time,
        r.passed,
        r.route_length,
        r.interventions,
        options.safety ? "开启" : "关闭",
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
