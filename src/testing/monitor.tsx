import { useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  Box,
  BrainCircuit,
  ChartNoAxesCombined,
  ChevronLeft,
  ChevronRight,
  CirclePause,
  Download,
  Focus,
  Gauge,
  ArrowDownToLine,
  LoaderCircle,
  LocateFixed,
  Maximize,
  Minimize,
  Minus,
  Orbit,
  Plus,
  Radar,
  Scan,
  ShieldCheck,
  ShieldOff,
  SlidersHorizontal,
  X,
} from "lucide-react";
import { defaultLayers, type Scene, type View } from "../types";
import { type LoadedProblem, readProblem, fromScene } from "../problem";
import { jsonFile, LayerMenu } from "../ui";
import { accelerationLimit, importCheckpoint } from "../checkpoints";
import {
  type Algorithm,
  type Batch,
  type Catalog,
  type Flight,
  type Job,
  type Progress,
  type RecordRow,
  type Results,
  type Scenario,
  type Settings,
  get,
  locate,
  outcome,
  pad,
  scenarios,
} from "./data";
import { Replay } from "./flight";
import { ModelWindow, supportsInspector } from "./model-window";
import { sourceIndex, type CloudMode } from "./cloud";
import { browserAlgorithm, run } from "./runner";
import {
  icons,
  LeftPanel,
  type Panel,
  Parameters,
  Report,
  SceneButton,
  Summary,
} from "./panels";
import { Details, Modal, Telemetry, Timeline } from "./telemetry";
import "./screen.css";
import "./validation.css";
import "./workspace.css";
import "./model-window.css";

const views = [
  ["orbit", "自由视角", Orbit],
  ["top", "俯视", ArrowDownToLine],
  ["follow", "跟随", LocateFixed],
] as const;
const mobile = () => window.innerWidth <= 1000;
const defaults: Settings = {
  safety: true,
  rate_limit: false,
  seed: 9000000,
  count: 20,
  parallel: 1,
  seconds: 60,
};
const msg = (e: unknown) => (e instanceof Error ? e.message : String(e));
function read<T>(key: string, fallback: T): T {
  try {
    return JSON.parse(localStorage.getItem(key) ?? "null") ?? fallback;
  } catch {
    return fallback;
  }
}
function remember(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* Quota does not prevent live replay. */
  }
}
function rateKey(m: Algorithm) {
  if (m.action_space === "velocity_flu_mps_v1") return "val.rate_limit.velocity40";
  return "val.rate_limit." + (m.kind === "pt" ? "pt" : "py");
}
function readRateLimit(m: Algorithm) {
  return read(rateKey(m), m.kind === "pt" && m.action_space !== "velocity_flu_mps_v1");
}
function effective(model: Algorithm, settings: Settings) {
  return accelerationLimit(model)
    ? { ...settings, safety: false, rate_limit: false }
    : settings;
}
function storageKey(m: Algorithm, s: Settings) {
  return [
    "val.v2",
    m.id,
    m.sha256,
    s.count,
    s.seed,
    s.seconds,
    Number(s.safety),
    Number(s.rate_limit),
  ].join(".");
}
type BrowserEntry = Awaited<ReturnType<typeof browserAlgorithm>>;

function mergeBatch(
  old: Results,
  scope: string,
  restored: RecordRow[],
): Results {
  const next: Results = Object.fromEntries(
    Object.entries(old).filter(([key]) =>
      scope === "all" ? key.startsWith("user-") : key !== scope,
    ),
  );
  for (const row of restored) (next[row.case] ??= []).push(row);
  return next;
}

async function previousBatch(
  id: string,
  model: Algorithm,
  options: Settings,
  signal?: AbortSignal,
) {
  if (!/^[0-9a-f]{32}$/.test(id)) throw Error("批次编号无效");
  const batch = await get<Batch>(
    "/api/testing/run/" + id + "/report.json",
    signal,
  );
  if (
    batch.id !== id ||
    batch.algorithm.sha256 !== model.sha256 ||
    batch.algorithm.kind !== model.kind
  )
    throw Error("请先选择原批次使用的算法或权重");
  const keys = ["count", "seconds", "seed", "safety", "rate_limit"] as const;
  if (keys.some((key) => batch.config[key] !== options[key]))
    throw Error("请恢复原批次的测试点数、时限、种子和干预设置");
  return batch;
}

export function Validation({
  initial,
  checkpoint,
  safety,
  entry,
  leave,
}: {
  initial: Catalog;
  checkpoint?: Algorithm;
  safety?: boolean;
  entry?: BrowserEntry;
  leave: () => void;
}) {
  const [catalog, setCatalog] = useState(initial);
  const [local, setLocal] = useState(entry);
  const [model, setModel] = useState(
    () =>
      entry?.algorithm ??
      initial.algorithms.find(
        (a) => a.id === (checkpoint?.id ?? read("val.algorithm", "")),
      ) ??
      initial.algorithms.find((a) => !a.error)!,
  );
  const [preferences, setPreferences] = useState(() => {
    const saved = read("val.options", defaults);
    return {
      ...defaults,
      ...saved,
      safety: accelerationLimit(model)
        ? saved.safety
        : (safety ?? saved.safety),
      rate_limit: readRateLimit(model),
    };
  });
  const maxAccel = accelerationLimit(model);
  const opt = effective(model, preferences);
  const [custom, setCustom] = useState<LoadedProblem>();
  const groups = scenarios(catalog, opt, custom);
  const total = catalog.cases.length * opt.count;
  const [selected, setSelected] = useState(() => read("val.scene", "straight"));
  const group = groups.find((g) => g.id === selected) ?? groups[0];
  const [results, setResults] = useState(() =>
    read<Results>(storageKey(model, opt), {}),
  );
  const [resume, setResume] = useState<Batch>();
  const batchKey = storageKey(model, opt) + ".batch";
  // Before resume support, the only record of the batch ID was in each row.
  const lastRun =
    read<string>(batchKey, "") ||
    Object.entries(results).find(
      ([key, rows]) => !key.startsWith("user-") && rows.length,
    )?.[1][0].run;
  // Completion order is not the test number. Keep the selected seed stable
  // when a lower-numbered trial finishes later.
  const [pickedSeed, setPickedSeed] = useState<number>();
  const finished = results[group.id] ?? [];
  const rows = [...finished].sort((a, b) => a.seed - b.seed);
  const activeSeed = pickedSeed ?? finished[0]?.seed ?? group.seed;
  const index = rows.findIndex((r) => r.seed === activeSeed);
  const row = rows[index];
  const [progress, setProgress] = useState<Progress>();
  const busy = progress?.status === "启动中" || progress?.status === "验证中";
  const cancel = useRef<() => void>(undefined);
  const [left, setLeft] = useState(() => !mobile() && read("val.left", true));
  const [right, setRight] = useState(
    () => !mobile() && read("val.right", true),
  );
  const [full, setFull] = useState(false);
  const [panel, setPanel] = useState<Panel>("setup");
  const [inspect, setInspect] = useState<boolean | null>(() =>
    read<boolean | null>("val.inspect", null),
  );
  const [popup, setPopup] = useState<"report" | "details" | "settings" | null>(
    null,
  );
  const [dragging, setDragging] = useState(false);
  const [importing, setImporting] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const locked = busy || importing || refreshing;
  useEffect(() => {
    setResume(undefined);
    if (busy || panel !== "tests" || !lastRun) return;
    const ctrl = new AbortController();
    previousBatch(lastRun, model, opt, ctrl.signal)
      .then((batch) => {
        if (
          !ctrl.signal.aborted &&
          batch.rows.length < batch.total &&
          (batch.config.scope === "all" ||
            catalog.cases.some((c) => c.id === batch.config.scope))
        )
          setResume(batch);
      })
      .catch(() => {
        // Clearing the server's runs directory must not block new validations.
      });
    return () => ctrl.abort();
  }, [busy, panel, lastRun, batchKey, catalog.cases]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [scene, setScene] = useState<Scene>();
  const [flight, setFlight] = useState<Flight>();
  const [cloud, setCloud] = useState<CloudMode>("scene");
  const [view, setView] = useState<View>("orbit");
  const [layers, setLayers] = useState(() => ({ ...defaultLayers }));
  const [layerOpen, setLayerOpen] = useState(false);
  const [speedup, setSpeed] = useState(1);
  const [at, setAt] = useState(0);
  const [playing, setPlaying] = useState(false);
  const clock = useRef(0);
  const player = useRef<Replay>(undefined);
  const host = useRef<HTMLDivElement>(null);
  const [panelKey, resetPanel] = useState(0);
  const script = flight?.algorithm.kind !== "pt";
  const Icon = icons[group.id] ?? Box;
  const frame = flight && flight.frames[locate(flight.frames, at)];
  const input = flight && flight.frames[sourceIndex(locate(flight.frames, at))];
  const liveTrial =
    busy && !row
      ? progress.active.find(
          (trial) => trial.case === group.id && trial.seed === activeSeed,
        )
      : undefined;
  const inspectable = !importing && supportsInspector(model);
  const replay =
    flight?.algorithm.kind === "pt" &&
    flight.algorithm.sha256 === model.sha256 &&
    row &&
    flight.stats.case === group.id &&
    flight.stats.seed === activeSeed
      ? flight
      : undefined;
  const showWindow =
    inspectable &&
    (inspect ?? (!mobile() && (Boolean(replay) || !!liveTrial?.snapshot)));
  function displayInspector(open: boolean) {
    setInspect(open);
    remember("val.inspect", open);
  }

  function choose(g: Scenario, r?: RecordRow, seed?: number) {
    setError("");
    setPlaying(false);
    setPopup(null);
    setSelected(g.id);
    remember("val.scene", g.id);
    setPickedSeed(r?.seed ?? seed);
    if (mobile() && (r || seed !== undefined)) setLeft(false);
  }
  function saveOptions(a: Algorithm, s: Settings) {
    // Direct controls must not overwrite preferences for a velocity policy.
    if (maxAccel)
      s = {
        ...s,
        safety: preferences.safety,
        rate_limit: preferences.rate_limit,
      };
    if (rateKey(a) !== rateKey(model))
      s = { ...s, rate_limit: readRateLimit(a) };
    remember(rateKey(a), s.rate_limit);
    remember("val.options", s);
    setPreferences(s);
    return effective(a, s);
  }
  function change(a: Algorithm, s: Settings) {
    if (busy) return;
    const options = saveOptions(a, s);
    setError("");
    setModel(a);
    setProgress(undefined);
    setPlaying(false);
    remember("val.algorithm", a.id);
    setResults(read<Results>(storageKey(a, options), {}));
    setPickedSeed(undefined);
  }
  async function refresh() {
    if (locked) return;
    setRefreshing(true);
    try {
      const next = await get<Catalog>("/api/testing/catalog");
      setCatalog(next);
      const pick =
        next.algorithms.find((a) => a.id === model.id) ??
        next.algorithms.find((a) => a.name === model.name) ??
        next.algorithms.find((a) => !a.error)!;
      change(pick, opt);
    } catch (e) {
      setError(msg(e));
    } finally {
      setRefreshing(false);
    }
  }
  async function loadFile(file: File) {
    if (locked) return;
    setError("");
    const pt = file.name.toLowerCase().endsWith(".pt");
    if (pt) setImporting(true);
    else setRefreshing(true);
    try {
      if (file.name.toLowerCase().endsWith(".json")) {
        if (
          /^report(?:\.pending)?\.json$/i.test(file.name) &&
          file.size < 2_000_000
        ) {
          // A dropped report identifies the run. Only the server supplies rows.
          const hint = JSON.parse(await file.text());
          if (hint?.id && Array.isArray(hint.rows)) {
            const batch = await previousBatch(hint.id, model, opt);
            const scope = batch.config.scope;
            if (scope !== "all" && !catalog.cases.some((c) => c.id === scope))
              throw Error("只能恢复当前题库的验证报告");
            remember(batchKey, batch.id);
            setResults((old) => mergeBatch(old, scope, batch.rows));
            setProgress(undefined);
            setPickedSeed(undefined);
            setSelected(
              scope === "all" ? (batch.rows[0]?.case ?? "straight") : scope,
            );
            setPlaying(false);
            setPanel("tests");
            setLeft(true);
            return;
          }
        }
        const loaded = await readProblem(file);
        setCustom(loaded);
        setSelected(loaded.id);
        setPickedSeed(undefined);
        setProgress(undefined);
        setPlaying(false);
        setPanel("tests");
        resetPanel((v) => v + 1);
        setLeft(true);
        if (mobile()) setRight(false);
        return;
      }
      if (pt) {
        const model = await importCheckpoint(file);
        setCatalog((old) => ({
          ...old,
          algorithms: [
            model,
            ...old.algorithms.filter((a) => a.id !== model.id),
          ],
        }));
        change(model, opt);
      } else {
        if (!file.name.toLowerCase().endsWith(".py"))
          throw Error("请导入 .py 算法、.pt 模型或 .json 题目");
        const entry = await browserAlgorithm(file);
        setLocal(entry);
        change(entry.algorithm, opt);
      }
      setLeft(true);
      setPanel("setup");
      if (mobile()) setRight(false);
    } catch (e) {
      setError(msg(e));
    } finally {
      setImporting(false);
      setRefreshing(false);
    }
  }
  function adjust(side: "left" | "right") {
    const v = side === "left" ? !left : !right;
    if (side === "left") {
      setLeft(v);
      if (mobile()) setRight(false);
    } else {
      setRight(v);
      if (mobile()) setLeft(false);
    }
    if (!mobile()) remember("val." + side, v);
  }
  function start(scope: string, resumeId?: string) {
    if (panel === "setup" || locked || cancel.current || model.error) return;
    const all = scope === "all";
    const target = groups.find((g) => (all ? !g.imported : g.id === scope));
    if (!target) return;
    const job: Job = { ...opt, scope, algorithm: model.id };
    if (resumeId) job.resume = resumeId;
    if (model.kind === "browser") job.browser_name = model.name;
    if (target.imported) {
      if (!custom || custom.id !== scope) return;
      job.problem = custom.problem;
      job.count = 1;
    }
    setError("");
    setPlaying(false);
    setPopup(null);
    setProgress({
      scope,
      done: 0,
      total: all ? total : target.count,
      active: [],
      case: target.id,
      seed: target.seed,
      time: 0,
      status: "启动中",
    });
    if (mobile()) setLeft(false);
    cancel.current = run(
      job,
      model.kind === "browser" ? local?.code : undefined,
      {
        start: (id, restored) => {
          if (!target.imported) remember(batchKey, id);
          const restoredJobs = mergeBatch({}, scope, restored);
          const next =
            all && restored.length
              ? (groups.find(
                  (g) =>
                    !g.imported && (restoredJobs[g.id]?.length ?? 0) < g.count,
                ) ?? target)
              : target;
          setResults((old) => mergeBatch(old, scope, restored));
          setProgress(
            (p) => p && { ...p, done: restored.length, case: next.id },
          );
          setSelected(next.id);
          remember("val.scene", next.id);
          setPickedSeed(undefined);
          resetPanel((v) => v + 1);
        },
        progress: ({
          case: caseId,
          done,
          total,
          seed,
          time,
          active,
          index,
          snapshot,
        }) =>
          setProgress((previous) => ({
            case: caseId,
            active: active.map((trial) => ({
              ...trial,
              snapshot:
                trial.index === index
                  ? snapshot
                  : previous?.active.find((a) => a.index === trial.index)
                      ?.snapshot,
            })),
            scope,
            done,
            total,
            seed,
            time,
            status: "验证中",
          })),
        result: (r) => {
          setResults((old) => ({
            ...old,
            [r.case]: [...(old[r.case] ?? []), r],
          }));
          setProgress(
            (p) =>
              p && {
                ...p,
                done: p.done + 1,
                active: p.active.filter((t) => t.index !== r.index),
                time: 0,
              },
          );
        },
        end: (status, err) => {
          cancel.current = undefined;
          setProgress(
            (p) =>
              p && {
                ...p,
                status,
                active: [],
                warning: status === "已完成" ? err : undefined,
              },
          );
          if (err && status !== "已完成") setError(err);
        },
      },
    );
  }
  function seek(time: number) {
    clock.current = Math.max(0, Math.min(flight?.stats.time ?? 0, time));
    setAt(clock.current);
    setPlaying(false);
  }
  function toggle() {
    if (!flight || loading) return;
    if (at >= flight.stats.time) seek(0);
    setPlaying(!playing);
  }
  function dialog(type: typeof popup) {
    setPlaying(false);
    setPopup(type);
  }
  useEffect(() => () => cancel.current?.(), []);
  useEffect(() => {
    remember(storageKey(model, opt), results);
  }, [model, opt, results]);
  useEffect(() => {
    const media = window.matchMedia("(max-width:1000px)");
    function switchLayout() {
      setLeft(!media.matches && read("val.left", true));
      setRight(!media.matches && read("val.right", true));
    }
    media.addEventListener("change", switchLayout);
    return () => media.removeEventListener("change", switchLayout);
  }, []);
  useEffect(() => {
    const ctrl = new AbortController();
    setPlaying(false);
    setFlight(undefined);
    setScene(undefined);
    setLoading(true);
    setPopup((p) => (p === "details" ? null : p));
    clock.current = 0;
    setAt(0);
    async function load() {
      if (row) {
        const trace = await get<Flight>(
          "/api/testing/run/" + row.run + "/" + row.index + ".json",
          ctrl.signal,
        );
        if (ctrl.signal.aborted) return;
        if (
          trace.algorithm.sha256 !== model.sha256 ||
          trace.safety !== opt.safety ||
          (trace.rate_limit ?? trace.algorithm.kind === "pt") !==
            opt.rate_limit ||
          trace.stats.seed !== row.seed ||
          trace.stats.case !== row.case
        )
          throw Error("回放与当前验证条件不匹配");
        const t = trace.stats.time * 0.5;
        setScene(trace.scene);
        setFlight(trace);
        clock.current = t;
        setAt(t);
      } else if (custom?.id === group.id) {
        setScene(custom.scene);
      } else {
        const preset = await get<Scene>(
          "/api/testing/preview/" + group.id + "?seed=" + activeSeed,
          ctrl.signal,
        );
        if (!ctrl.signal.aborted) setScene(preset);
      }
    }
    load()
      .catch((e) => {
        if (!ctrl.signal.aborted) setError(msg(e));
      })
      .finally(() => {
        if (!ctrl.signal.aborted) setLoading(false);
      });
    return () => ctrl.abort();
  }, [
    group.id,
    activeSeed,
    row,
    model.sha256,
    opt.safety,
    opt.rate_limit,
    custom,
  ]);
  useEffect(() => {
    if (!host.current || !scene) return;
    try {
      player.current = new Replay(host.current, scene, flight, setView);
      player.current.seek(clock.current);
    } catch (e) {
      setError("无法显示三维场景，请检查 WebGL 2 支持。");
      console.error(e);
    }
    return () => {
      player.current?.dispose();
      player.current = undefined;
    };
  }, [flight, scene]);
  useEffect(() => {
    player.current?.setDisplay(layers, cloud);
  }, [layers, cloud, flight, scene]);
  useEffect(() => {
    if (!layerOpen) return;
    function dismiss(event: PointerEvent) {
      if (!(event.target as Element).closest(".layer-picker"))
        setLayerOpen(false);
    }
    window.addEventListener("pointerdown", dismiss);
    return () => window.removeEventListener("pointerdown", dismiss);
  }, [layerOpen]);
  useEffect(() => {
    player.current?.seek(at);
  }, [at]);
  useEffect(() => {
    if (!playing || !flight) return;
    let last = performance.now(),
      id = 0;
    const tick = (now: number) => {
      const t = Math.min(
        flight.stats.time,
        clock.current + Math.min(0.35, (now - last) / 1000) * speedup,
      );
      last = now;
      clock.current = t;
      setAt(t);
      if (t >= flight.stats.time) {
        setPlaying(false);
        return;
      }
      id = requestAnimationFrame(tick);
    };
    id = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(id);
  }, [playing, flight, speedup]);
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape" && layerOpen) {
        setLayerOpen(false);
        return;
      }
      if (
        popup ||
        e.ctrlKey ||
        e.altKey ||
        e.metaKey ||
        (e.target as HTMLElement)?.matches("button,select,input,textarea")
      )
        return;
      if (e.code === "Escape") {
        setFull(false);
        if (mobile()) {
          setLeft(false);
          setRight(false);
        }
      }
      if (e.code === "Space") {
        e.preventDefault();
        toggle();
      }
      if (e.code === "ArrowLeft" || e.code === "ArrowRight")
        seek(clock.current + (e.code === "ArrowLeft" ? -1 : 1));
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });
  const guard = (
    <div className="controls-pair">
      <button
        className="guard"
        role="switch"
        aria-checked={opt.safety}
        aria-label="程序干预"
        disabled={locked || !!maxAccel}
        onClick={() => change(model, { ...opt, safety: !opt.safety })}
        title={
          maxAccel
            ? "加速度直控不启用程序干预"
            : "控制传感器避障刹车。切换后单独记录结果，平台物理规则保持生效。"
        }
      >
        {opt.safety ? <ShieldCheck /> : <ShieldOff />}程序干预
        <i />
      </button>
      <button
        className="guard"
        role="switch"
        aria-checked={opt.rate_limit}
        aria-label="变化率限制"
        disabled={locked || !!maxAccel}
        onClick={() => change(model, { ...opt, rate_limit: !opt.rate_limit })}
        title={
          maxAccel
            ? "速度指令变化率限制不适用于加速度模型"
            : "每 0.1 秒，水平速度指令最多变化 0.2 m/s，垂直最多变化 0.1 m/s。关闭后仍有速度上限和物理加速度限制。"
        }
      >
        <Gauge />
        变化率限制
        <i />
      </button>
    </div>
  );
  return (
    <div
      onDragOver={(e) => {
        if (!e.dataTransfer.types.includes("Files")) return;
        e.preventDefault();
        if (!locked && !popup) setDragging(true);
      }}
      onDrop={(e) => {
        e.preventDefault();
        setDragging(false);
        if (!locked && !popup && e.dataTransfer.files.length) {
          if (e.dataTransfer.files.length > 1)
            setError("每次请拖入一个 .py、.pt 或 .json 文件");
          else loadFile(e.dataTransfer.files[0]);
        }
      }}
      onDragLeave={(e) => {
        if (!e.relatedTarget) setDragging(false);
      }}
      className={
        "lab validation panel-" +
        panel +
        (full ? " expanded" : "") +
        (left ? " left-open" : "") +
        (right ? " right-open" : "")
      }
    >
      {dragging && (
        <div className="file-drop">松开以导入算法、模型、题目或验证报告</div>
      )}
      <header className="lab-head" inert={!!popup}>
        <div className="wordmark">
          <img src="/mark.svg" alt="" width={32} />
          <span>AeroSwarm</span>
        </div>
        <h1>测试模式</h1>
        <div className="engine">
          <b />
          {importing ? "正在导入模型" : busy ? "验证中" : "服务就绪"}
        </div>
        <div className="actions-lab">
          <button
            className="back-sim"
            onClick={leave}
            disabled={locked}
            aria-label="返回仿真"
            title={busy ? "请先停止验证或等待本批完成" : "返回仿真"}
          >
            <ArrowLeft />
            <span>返回仿真</span>
          </button>
          {!left && panel === "setup" && (
            <button
              className="plain-button open-setup"
              onClick={() => adjust("left")}
            >
              环境设置
            </button>
          )}
          {!left && panel !== "setup" && guard}
          <button
            className="plain-button"
            aria-label="验证报告"
            title="验证报告"
            onClick={() => dialog("report")}
          >
            <ChartNoAxesCombined />
            <span>验证报告</span>
          </button>
          <button
            className="plain-button ico-dl"
            onClick={() => dialog("settings")}
            title="验证设置"
            aria-label="验证设置"
          >
            <SlidersHorizontal />
          </button>
        </div>
      </header>
      <div className="deck" inert={!!popup}>
        {(left || right) && (
          <button
            className="drawer-mask"
            aria-label="收起侧栏"
            onClick={() => {
              setLeft(false);
              setRight(false);
            }}
          />
        )}
        <LeftPanel
          panel={panel}
          navigate={setPanel}
          batch={panelKey}
          guard={left && guard}
          options={opt}
          configure={(s) => {
            if (s.seconds !== opt.seconds) change(model, s);
            else saveOptions(model, s);
          }}
          models={
            local
              ? [local.algorithm, ...catalog.algorithms]
              : catalog.algorithms
          }
          {...{ model, refresh, groups, group, results, total, busy, progress }}
          importing={importing}
          locked={locked}
          select={(a) => change(a, opt)}
          openFile={loadFile}
          saveProblem={
            scene && !loading
              ? () => {
                  const file =
                    custom?.id === group.id
                      ? custom.problem
                      : fromScene(
                          scene,
                          group.label,
                          "测试点种子 " + activeSeed,
                        );
                  jsonFile(file, group.id + "-" + activeSeed + ".aeromap");
                }
              : undefined
          }
          removeProblem={() => {
            if (group.imported) choose(groups.find((g) => !g.imported)!);
            setCustom(undefined);
            setProgress(undefined);
          }}
          activeSeed={activeSeed}
          pick={choose}
          resume={resume}
          run={start}
          stop={() => cancel.current?.()}
          close={() => setLeft(false)}
          settings={() => dialog("settings")}
        />
        <main className="flight">
          <div className="flight-head">
            <div className="title-lab">
              <Icon />
              <span title={group.label}>{group.label}</span>
            </div>
            {panel !== "setup" && (
              <SceneButton
                group={group}
                completed={rows.length === group.count}
                disabled={locked || !!model.error}
                run={start}
                current
                running={
                  !!busy &&
                  (progress.scope === group.id ||
                    progress.active.some((t) => t.case === group.id))
                }
              />
            )}
            {row ? (
              <div className="stepper">
                <button
                  aria-label="上一局"
                  disabled={index < 1}
                  onClick={() => choose(group, rows[index - 1])}
                >
                  <ChevronLeft />
                </button>
                <label>
                  {pad(row.seed - group.seed + 1)} / {group.count}
                  <select
                    value={index}
                    aria-label="切换回合"
                    onChange={(e) => choose(group, rows[+e.target.value])}
                  >
                    {rows.map((r, i) => (
                      <option key={i} value={i}>
                        {pad(r.seed - group.seed + 1)} · {outcome(r)} · {r.seed}
                      </option>
                    ))}
                  </select>
                </label>
                <button
                  aria-label="下一局"
                  disabled={index + 1 >= rows.length}
                  onClick={() => choose(group, rows[index + 1])}
                >
                  <ChevronRight />
                </button>
              </div>
            ) : null}
            <div className="scene-tools">
              {row && (
                <a
                  title="下载本局回放 JSON"
                  aria-label="下载本局回放"
                  href={
                    "/api/testing/run/" + row.run + "/" + row.index + ".json"
                  }
                  download={group.id + "-" + row.seed + ".json"}
                >
                  <Download />
                </a>
              )}
            </div>
          </div>
          <div
            className={
              "stage-wrap" + (flight && cloud !== "scene" ? " point-view" : "")
            }
          >
            <div className="viewport3d" ref={host} />
            {!full &&
              (["left", "right"] as const).map((side) => {
                const shown = side === "left" ? left : right;
                const label =
                  (shown ? "收起" : "展开") +
                  (side === "left" ? "左" : "右") +
                  "侧栏";
                return (
                  <button
                    key={side}
                    className={"fold-handle fold-" + side}
                    title={label}
                    aria-label={label}
                    aria-expanded={shown}
                    onClick={() => adjust(side)}
                  >
                    {shown === (side === "left") ? (
                      <ChevronLeft />
                    ) : (
                      <ChevronRight />
                    )}
                  </button>
                );
              })}
            <div className="glass cam">
              {views.map(([name, title, I]) => (
                <button
                  key={name}
                  className={view === name ? "sel" : ""}
                  onClick={() => player.current?.camera(name)}
                >
                  <I />
                  {title}
                </button>
              ))}
            </div>
            <div className="view-tools">
              <div className="glass cloud-mode">
                <button
                  aria-pressed={!flight || cloud === "scene"}
                  onClick={() => setCloud("scene")}
                >
                  <Box />
                  场景
                </button>
                <button
                  disabled={!flight}
                  title={
                    flight
                      ? "查看所选回合的激光雷达数据"
                      : "完成验证并选择回合后查看点云"
                  }
                  aria-pressed={!!flight && cloud !== "scene"}
                  onClick={() => {
                    if (cloud === "scene") setCloud("history");
                  }}
                >
                  <Scan />
                  点云视图
                </button>
              </div>
              <LayerMenu
                buttonClass="glass layer-key"
                open={layerOpen}
                toggle={() => setLayerOpen((open) => !open)}
                layers={layers}
                change={(key) =>
                  setLayers((old) => ({ ...old, [key]: !old[key] }))
                }
                cloudHint={
                  flight
                    ? "在场景中叠加当前帧点云"
                    : "选择已验证的测试点后，在场景中叠加当前帧点云"
                }
              />
              <button
                className="glass expand-key"
                onClick={() => setFull(!full)}
                title={full ? "退出大图" : "放大视窗"}
                aria-label={full ? "退出大图" : "放大视窗"}
              >
                {full ? <Minimize /> : <Maximize />}
              </button>
              <button
                className="glass inspect-key"
                disabled={!inspectable}
                aria-pressed={showWindow}
                aria-label="模型概览"
                title={
                  inspectable
                    ? showWindow
                      ? "关闭模型概览"
                      : "打开模型概览"
                    : "请先选择通过检查的 .pt 模型"
                }
                onClick={() => displayInspector(!showWindow)}
              >
                <BrainCircuit />
                <span>模型概览</span>
              </button>
            </div>
            {showWindow && (
              <ModelWindow
                model={model}
                seed={activeSeed}
                source={replay && input}
                frame={replay && frame}
                flight={replay}
                live={liveTrial?.snapshot}
                pending={!!liveTrial || !!(row && loading)}
                onClose={() => displayInspector(false)}
              />
            )}
            {cloud !== "scene" && input && (
              <>
                <div className="glass cloud-switch">
                  <button
                    aria-pressed={cloud === "live"}
                    onClick={() => setCloud("live")}
                  >
                    单帧
                  </button>
                  <button
                    aria-pressed={cloud === "history"}
                    onClick={() => setCloud("history")}
                  >
                    累计
                  </button>
                  <span>
                    输入 {input.t.toFixed(2)} s · {input.hits} 点
                  </span>
                </div>
                <div className="glass height-scale">
                  低<i />高
                </div>
              </>
            )}
            <div className="glass zoomers">
              <button title="放大" onClick={() => player.current?.zoom(0.8)}>
                <Plus />
              </button>
              <button title="缩小" onClick={() => player.current?.zoom(1.25)}>
                <Minus />
              </button>
              <button
                title="视角复位"
                onClick={() => player.current?.camera("orbit")}
              >
                <Focus />
              </button>
            </div>
            {flight && frame ? (
              <div className="glass flight-chip">
                {playing ? <i /> : <CirclePause />}
                {playing
                  ? "回放中"
                  : at === flight.stats.time
                    ? "已结束"
                    : "已暂停"}
                <span />
                航点 {pad(frame.target + 1)} /{" "}
                {pad(flight.scene.waypoints.length)}
              </div>
            ) : (
              scene && (
                <div className="glass flight-chip">
                  <Radar /> {group.imported ? "导入题目" : "种子 " + activeSeed}
                  <span />
                  {scene.obstacles.length} 个障碍物
                </div>
              )
            )}
            {loading && <div className="load-message">正在读取场景…</div>}
          </div>
          {flight ? (
            <Timeline
              {...{ flight, at, playing, speedup, setSpeed, seek, toggle }}
            />
          ) : (
            <div className="idle-bar">
              <div className="idle-icon">
                {busy ? <LoaderCircle className="spin" /> : <Radar />}
              </div>
              <div>
                <strong>
                  {busy
                    ? liveTrial
                      ? "正在验证 · " + group.label
                      : "正在验证"
                    : panel === "setup"
                      ? "场景预览"
                      : "等待验证"}
                </strong>
                <small>
                  {busy
                    ? progress.done +
                      " / " +
                      progress.total +
                      " 局 · " +
                      (liveTrial
                        ? "当前测试点 " + liveTrial.time.toFixed(1) + " s"
                        : progress.active.length + " 路运行中")
                    : panel === "setup"
                      ? "在环境设置中选择算法，点击「进入测试」"
                      : panel === "detail"
                        ? "点击「验证当前环境」开始模拟"
                        : "选择环境或点击「全部验证」开始模拟"}
                </small>
              </div>
            </div>
          )}
        </main>
        {flight ? (
          <Telemetry
            flight={flight}
            at={at}
            seek={seek}
            script={script}
            close={() => setRight(false)}
            details={() => dialog("details")}
          />
        ) : (
          <Summary
            {...{ group, scene, progress, results, total }}
            maxAccel={maxAccel}
            busy={locked}
            options={opt}
            change={(s) => change(model, s)}
            close={() => setRight(false)}
          />
        )}
      </div>
      <footer className="lab-foot" inert={!!popup}>
        <span>
          <Radar />
          {model.name}
        </span>
        <span>物理 200 Hz</span>
        <span>决策 10 Hz</span>
        {row && <span>种子 {row.seed}</span>}
        {busy ? (
          <span className="global-progress">
            {progress.active.length} 路运行中　{progress.done} /{" "}
            {progress.total} 局
            <button onClick={() => cancel.current?.()}>停止</button>
          </span>
        ) : (
          <span>左键旋转　中键平移　滚轮缩放　空格播放</span>
        )}
      </footer>
      {error && (
        <div className="val-error" role="alert">
          <span>{error}</span>
          <button aria-label="关闭错误" onClick={() => setError("")}>
            <X />
          </button>
        </div>
      )}
      {popup === "report" && (
        <Report
          {...{ model, groups, results }}
          options={opt}
          close={() => setPopup(null)}
          pick={(g, r) => {
            choose(g, r);
            setPanel("detail");
            setLeft(true);
            resetPanel((v) => v + 1);
            if (mobile()) setRight(false);
          }}
        />
      )}
      {popup === "details" && flight && (
        <Details {...{ flight, at, script }} close={() => setPopup(null)} />
      )}
      {popup === "settings" && (
        <Modal title="验证设置" close={() => setPopup(null)}>
          <div className="pop-body">
            <Parameters
              options={opt}
              busy={locked}
              change={(s) => change(model, s)}
            />
            {maxAccel ? (
              <p>
                加速度模型直接输出机体净加速度，上限 {maxAccel}{" "}
                m/s²。程序干预和速度变化率限制固定关闭，越过禁飞高度判为碰撞。
              </p>
            ) : (
              <p>
                程序干预允许安全层按需减速或刹停。变化率限制控制每 0.1
                秒的速度指令增量，水平最多 0.2 m/s，垂直最多 0.1
                m/s。两项独立生效，结果分开保存。
              </p>
            )}
            <p>
              .py 脚本在浏览器运行，支持 Python 标准库。.pt
              权重发送到当前服务，仅在内存中保留至服务重启。请只导入可信文件。
            </p>
            <p>
              如需长期保留模型或使用本机 Python 依赖，请把文件放入 algorithms
              后刷新算法列表。
            </p>
            <div className="pop-actions">
              <button className="primary" onClick={() => setPopup(null)}>
                完成
              </button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}
