import { useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  Activity,
  ClipboardCheck,
  AlertTriangle,
  ArrowUpFromLine,
  Box,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Code2,
  Compass,
  Cpu,
  Download,
  Gauge,
  Keyboard,
  Layers,
  Map as MapIcon,
  MapPinned,
  Maximize,
  Minimize,
  Minus,
  MousePointer2,
  Move,
  Pause,
  Pencil,
  Play,
  Plus,
  Radio,
  RotateCcw,
  Route,
  Scan,
  Settings,
  SlidersHorizontal,
  CircleDashed,
  Square,
  StepForward,
  Terminal,
  Trash2,
  Upload,
  Video,
  Zap,
  PanelLeft,
  PanelRight,
  Expand,
  Orbit,
  LocateFixed,
} from "lucide-react";
import { TestMode } from "./test-mode";
import { useRouteChecks } from "./route-check";
import { EditHistory, MAX_UNDO } from "./edit-history";
import { cuboid } from "./container";
import { flipRotation } from "./placement";
import { checkProblem, fromScene, readProblem } from "./problem";
import { Simulation, restoreScene } from "./client";
import {
  LIMIT_KEY,
  MIN_FPS,
  MAX_FPS,
  readLimit,
  type RenderLimit,
} from "./performance";
import { TransformTools, ToolWheel, type ToolMode } from "./WaypointTools";
import { World, portrait } from "./world";
import {
  MAP_HALF,
  defaultCeiling,
  waypoint,
  phases,
  type V,
  clock,
  names,
  terrains,
  terrainName,
  layerNames,
  kinds,
  type Scene,
  type Kind,
  type Mode,
  type Frame,
  type View as Cam,
  type Layer,
  type DroneState,
} from "./types";
import {
  DroneIcon,
  SensorEditor,
  DataViewer,
  DroneEditor,
  symbols,
  jsonFile,
  download,
  Modal,
  Num,
  Switch,
} from "./ui";
import {
  Algorithms,
  MapList,
  MapDetails,
  CeilingDetails,
  RouteList,
  RouteDetails,
} from "./editors";
import "./style.css";

const views = {
  orbit: "自由视角",
  top: "俯视视角",
  overview: "全图视角",
  follow: "跟随视角",
  front: "正面视角",
};
const nav = [
  ["sim", "仿真视图", Box],
  ["map", "地图编辑", MapIcon],
  ["route", "任务航点", Route],
  ["algo", "算法管理", Code2],
  ["test", "测试模式", ClipboardCheck],
] as const;
type Event = { text: string; time: string; kind: string };
function Portrait() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => portrait(ref.current!), []);
  return (
    <div className="portrait">
      <canvas ref={ref} />
    </div>
  );
}
function Logs({ events }: { events: Event[] }) {
  return (
    <div className="logs">
      {events.map((e, i) => (
        <div key={i} className={e.kind}>
          <time>{e.time}</time>
          <span>{e.text}</span>
        </div>
      ))}
    </div>
  );
}
function Telemetry({ d }: { d: DroneState }) {
  const values = [
    [ArrowUpFromLine, "飞行高度", d.position[2].toFixed(2), "m"],
    [Gauge, "飞行速度", Math.hypot(...d.velocity).toFixed(2), "m/s"],
    [
      Compass,
      "航向角",
      ((90 - (d.rpy[2] * 180) / Math.PI + 3600) % 360).toFixed(1),
      "°",
    ],
    [Zap, "剩余电量", Math.round(d.battery), "%"],
  ] as const;
  return (
    <section className="telemetry pad">
      <h3>
        <Activity />
        实时遥测
      </h3>
      <div className="metrics">
        {values.map(([Icon, label, n, u]) => (
          <div key={label}>
            <small>
              <Icon />
              {label}
            </small>
            <strong>{n}</strong>
            <em>{u}</em>
          </div>
        ))}
      </div>
      <div className="position">
        {d.position.map((n, i) => (
          <span key={i}>
            <b>{"XYZ"[i]}</b>
            {n.toFixed(2)}
          </span>
        ))}
        <small>m</small>
      </div>
    </section>
  );
}
function Controls({
  client,
  frame,
  chooseSpeed,
  run,
  reset,
  menu,
  toggle,
}: {
  client: Simulation;
  frame: Frame;
  chooseSpeed: (n: number) => void;
  run: () => void;
  reset: () => void;
  menu: string;
  toggle: (k: string) => void;
}) {
  const blocked =
    !!frame.contact || frame.blocked || frame.finished || !client.ready;
  return (
    <div className="control hud">
      <button title="重置仿真" onClick={reset}>
        <RotateCcw />
      </button>
      <button
        className="play"
        onClick={run}
        title={client.playing ? "暂停仿真" : "开始仿真"}
        disabled={blocked}
      >
        {client.playing ? (
          <Pause fill="currentColor" />
        ) : (
          <Play fill="currentColor" />
        )}
      </button>
      <button title="单步前进" disabled={blocked} onClick={() => client.step()}>
        <StepForward fill="currentColor" />
      </button>
      <div className="divider" />
      <span className="clock" title={frame.time.toFixed(3) + " s"}>
        {clock(frame.time)}
        <small>
          .{String(Math.round(frame.time * 1000) % 1000).padStart(3, "0")}
        </small>
      </span>
      <div className="anchor">
        <button className="speed" onClick={() => toggle("speed")}>
          {client.speed}×<ChevronDown />
        </button>
        {menu === "speed" && (
          <div className="menu above">
            {[0.25, 0.5, 1, 2, 4].map((n) => (
              <button key={n} onClick={() => chooseSpeed(n)}>
                {n}× {n === client.speed && <Check />}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
function RateSettings({
  limit,
  change,
  rates,
  physicsHz,
  speed,
}: {
  limit: RenderLimit;
  change: (v: RenderLimit) => void;
  rates: { fps: number; steps: number };
  physicsHz: number;
  speed: number;
}) {
  const [draft, setDraft] = useState(String(limit.value));
  const choose = (value: number) => {
    setDraft(String(value));
    change({ ...limit, value });
  };
  const valid =
    Number.isInteger(Number(draft)) &&
    Number(draft) >= MIN_FPS &&
    Number(draft) <= MAX_FPS;
  return (
    <>
      <h4>渲染与仿真</h4>
      <section className="ratePanel">
        <div className="rateReadings">
          <div>
            <small>
              <Activity />
              渲染帧率
            </small>
            <strong>{rates.fps}</strong> 帧/秒
          </div>
          <div>
            <small>
              <Cpu />
              仿真步频
            </small>
            <strong>{rates.steps}</strong> 步/秒
          </div>
        </div>
        <div className="split setting">
          帧率限制
          <Switch
            title="帧率限制"
            on={limit.enabled}
            toggle={() => change({ ...limit, enabled: !limit.enabled })}
          />
        </div>
        <div className="rateControls">
          <div className="ratePresets" role="group" aria-label="常用帧率">
            {[15, 30, 60, 120].map((value) => (
              <button
                key={value}
                disabled={!limit.enabled}
                aria-pressed={limit.enabled && limit.value === value}
                onClick={() => choose(value)}
              >
                {value}
              </button>
            ))}
          </div>
          <label className="num rateInput">
            <span>
              <input
                aria-label="帧率上限"
                type="number"
                inputMode="numeric"
                min={MIN_FPS}
                max={MAX_FPS}
                step={1}
                value={draft}
                aria-invalid={!valid}
                disabled={!limit.enabled}
                onChange={(event) => {
                  const input = event.currentTarget;
                  setDraft(input.value);
                  if (
                    input.validity.valid &&
                    Number.isInteger(input.valueAsNumber)
                  )
                    change({ ...limit, value: input.valueAsNumber });
                }}
                onBlur={() => setDraft(String(limit.value))}
                onKeyDown={(event) => {
                  if (event.key === "Enter") event.currentTarget.blur();
                }}
              />
              <small>帧/秒</small>
            </span>
          </label>
        </div>
        {limit.enabled && !valid && (
          <small className="red" role="alert">
            请输入 {MIN_FPS} 至 {MAX_FPS} 的整数
          </small>
        )}
        <div className="rateDetail">
          <span>
            {limit.enabled
              ? "渲染上限 " + limit.value + " 帧/秒"
              : "渲染不限帧"}
          </span>
          <span>
            {speed}× 目标 {physicsHz * speed} 步/秒
          </span>
        </div>
      </section>
      <p className="rateHelp">
        每个仿真秒固定推进 {physicsHz} 步。限帧只影响三维画面，静止时按需渲染。
      </p>
    </>
  );
}

function readPanels() {
  try {
    const saved = localStorage.getItem("aero-folded-panels") ?? "";
    return { left: saved.includes("left"), right: saved.includes("right") };
  } catch {
    return { left: false, right: false };
  }
}

function App() {
  const [client] = useState(() => new Simulation());
  const host = useRef<HTMLDivElement>(null),
    world = useRef<World | null>(null);
  const [cfg, setCfg] = useState<Scene>(),
    [frame, setFrame] = useState<Frame>();
  const [mode, setMode] = useState<Mode>("sim"),
    [selected, select] = useState(0),
    [routeIndex, setIndex] = useState(0);
  const [history] = useState(() => new EditHistory());
  const [selection, setSelection] = useState<number[]>([]);
  const [multi, setMulti] = useState(false);
  const index =
    mode === "map" ? (selection.length === 1 ? selection[0] : -1) : routeIndex;
  const [routeDraft, setRouteDraft] = useState<Scene>();
  const [snap, setSnap] = useState(false);
  const routeScene = routeDraft ?? cfg;
  const [mapDraft, setMapDraft] = useState<Scene>();
  const [transform, chooseTransform] = useState<ToolMode>("translate");
  const [wheelOpen, setWheelOpen] = useState(true);
  const [groundSnap, setGroundSnap] = useState(false);
  const [modelSnap, setModelSnap] = useState(false);
  const [sizeSnap, setSizeSnap] = useState(false);
  const [angleSnap, setAngleSnap] = useState(false);
  const [heightSnap, setHeightSnap] = useState(false);
  const [ceilingSelected, setCeilingSelected] = useState(false);
  const [folded, setFolded] = useState(readPanels);
  useEffect(() => {
    try {
      localStorage.setItem(
        "aero-folded-panels",
        [folded.left ? "left" : "", folded.right ? "right" : ""].join(" "),
      );
    } catch {
      /* Keep the in-memory preference. */
    }
  }, [folded]);
  const w = world.current;
  const layers = w?.layers;
  const mapScene = mapDraft ?? cfg;
  const ceiling = mapScene?.ceiling ?? defaultCeiling;
  const item = mode === "map" ? mapScene?.obstacles[index] : undefined;
  const toolMode =
    mode === "route" && routeScene?.waypoints[index]
      ? "waypoint"
      : cuboid(item)
        ? transform
        : null;
  function selectObstacles(indices: number[]) {
    setCeilingSelected(false);
    setMapDraft(undefined);
    chooseTransform("translate");
    pick(null);
    setSelection(indices);
    if (!multi || !indices.length) panel("");
  }
  function selectObstacle(n: number, additive = false) {
    selectObstacles(
      n < 0
        ? []
        : multi || additive
          ? selection.includes(n)
            ? selection.filter((j) => j !== n)
            : [...selection, n]
          : [n],
    );
  }
  function selectAllObstacles() {
    if (cfg) selectObstacles(cfg.obstacles.map((_, j) => j));
  }
  function removeObstacles(all = false) {
    const base = client.latestScene;
    if (!base) return;
    const obstacles = all
      ? []
      : base.obstacles.filter((_, j) => !selection.includes(j));
    const count = base.obstacles.length - obstacles.length;
    if (!count) return;
    selectObstacles([]);
    setMulti(false);
    applyEdit(
      { ...base, obstacles },
      all ? "清空障碍物" : "删除 " + count + " 个障碍物",
    );
  }
  const [tool, pick] = useState<Kind | null>(null),
    [view, setView] = useState<Cam>("orbit");
  const placing = mode === "map" && tool !== null;
  const editingObjects = mode === "map" && (placing || selection.length > 0);
  const canEditHeight = mode === "map" && ceiling.enabled && !editingObjects;
  const editingHeight = canEditHeight && ceilingSelected;
  const showCeilingTool = canEditHeight && layers?.ceiling;
  const gizmo = showCeilingTool ? "ceiling" : toolMode;
  const toggleHeightSnap = () => setHeightSnap((v) => !v);
  function selectCeiling() {
    selectObstacles([]);
    setMulti(false);
    setCeilingSelected(true);
  }
  function updateCeiling(enabled: boolean, height: number) {
    const base = client.latestScene;
    if (!base) return;
    const old = base.ceiling ?? defaultCeiling;
    if (enabled === old.enabled && height === old.height) return;
    const next = { ...base, ceiling: { enabled, height } };
    setMapDraft(next);
    applyEdit(next, enabled ? "禁飞高度 " + height + " m" : "关闭禁飞高度");
  }
  const [menu, setMenu] = useState(""),
    [modal, open] = useState(() => (location.hash === "#test" ? "test" : "")),
    [sensor, inspect] = useState("");
  const [events, setEvents] = useState<Event[]>([]),
    [toast, show] = useState(""),
    [error, setError] = useState("");
  const [full, expand] = useState(false),
    [, rerender] = useState(0),
    [limit, setLimit] = useState(readLimit),
    [rates, setRates] = useState({ fps: 0, steps: 0 });
  const [side, panel] = useState(""),
    [rec, setRec] = useState(false);
  useEffect(() => {
    if (!rec) return;
    const id = window.setInterval(() => {
      if (world.current && !client.playing) world.current.dirty = true;
    }, 200);
    return () => clearInterval(id);
  }, [rec]);
  const recorder = useRef<MediaRecorder | null>(null);
  const scroll = useRef<HTMLDivElement>(null);
  const left = useRef<HTMLElement>(null);
  const [exportTitle, setExportTitle] = useState("");
  const [chooseTerrain, setTerrain] = useState<keyof typeof terrains>("slalom");
  const i = Math.min(selected, (cfg?.drones.length ?? 1) - 1);
  const drone = cfg?.drones[i],
    d = frame?.drones[i];
  const signal = d?.mission ?? frame?.beacon;
  const lastWaypoint = routeScene?.waypoints.at(-1);
  const lastPosition = lastWaypoint && waypoint(lastWaypoint).position;
  const algo =
    cfg?.algorithm === "beacon"
      ? "单机信标导航"
      : (client.checkpoint?.name ?? client.file?.name ?? "自定义算法 · 待导入");
  function log(text: string, kind = "info") {
    setEvents((prev) => [
      ...prev.slice(-149),
      { text, time: new Date().toTimeString().slice(0, 8), kind },
    ]);
  }
  function toggle(k: string) {
    setMenu(k === menu ? "" : k);
  }
  function close() {
    if (modal === "test" && location.hash === "#test") {
      window.history.replaceState(
        null,
        "",
        location.pathname + location.search,
      );
    }
    open("");
    inspect("");
    setError("");
  }
  function go(m: Mode) {
    if (m !== mode && m !== "sim") {
      client.pause();
      setIndex(-1);
      chooseTransform("translate");
      panel(window.matchMedia("(max-width: 1010px)").matches ? "left" : "");
    } else panel("");
    if (mode !== m) {
      w?.cancelObjectDrag?.();
      setRouteDraft(undefined);
      setMapDraft(undefined);
      setCeilingSelected(false);
      setSelection([]);
      setMulti(false);
    }
    setMode(m);
    setMenu("");
    pick(null);
  }
  function run() {
    if (!client.ready || frame?.contact || frame?.blocked || frame?.finished)
      return;
    if (client.playing) {
      client.pause();
      log("仿真已暂停", "warn");
    } else if (
      cfg?.algorithm === "custom" &&
      !client.file &&
      !client.checkpoint
    ) {
      open("algo");
    } else {
      client.play();
      log("仿真开始 · " + algo, "success");
    }
  }
  function reset() {
    if (cfg) {
      client.configure(cfg);
      log("仿真已重置");
      show("已恢复初始状态");
    }
  }
  function apply(s: Scene, msg: string, sel?: number) {
    if (sel !== undefined) select(sel);
    client.configure(s);
    log(msg, "success");
    close();
    setMenu("");
  }
  function applyEdit(s: Scene, msg: string) {
    const old = client.latestScene;
    if (old) history.record(old, s, msg);
    apply(s, msg);
  }
  const routeChecks = useRouteChecks(
    mode === "route" ? routeScene : undefined,
    index,
    setRouteDraft,
    (s, j, msg) => {
      applyEdit(s, msg);
      setIndex(j);
    },
    show,
  );
  useEffect(() => {
    if (!w || !cfg) return;
    w.formationPreview.updateRange(routeChecks.clearance, cfg.drones);
    w.dirty = true;
  }, [w, cfg, routeChecks.clearance]);
  function undoEdit() {
    const current = client.latestScene;
    if (!current || w?.axisDragging) return;
    routeChecks.cancel();
    const edit = history.undo(current);
    if (!edit) {
      show("没有可撤销的编辑");
      return;
    }
    setIndex(-1);
    selectObstacles([]);
    setRouteDraft(undefined);
    apply(edit.scene, "撤销 · " + edit.label);
    show("已撤销上一步编辑");
  }
  function replaceWorkspace() {
    history.clear();
    setIndex(-1);
    selectObstacles([]);
    setMulti(false);
    setRouteDraft(undefined);
  }
  function record() {
    if (rec) {
      recorder.current?.stop();
      return;
    }
    try {
      const stream = w!.renderer.domElement.captureStream(30);
      const mime = [
        "video/webm;codecs=vp9",
        "video/webm;codecs=vp8",
        "video/webm",
      ].find((t) => MediaRecorder.isTypeSupported(t));
      if (!mime) throw new Error();
      const r = (recorder.current = new MediaRecorder(stream, {
        mimeType: mime,
        videoBitsPerSecond: 8000000,
      }));
      const chunks: Blob[] = [];
      r.ondataavailable = (e) => {
        if (e.data.size) chunks.push(e.data);
      };
      r.onstop = () => {
        stream.getTracks().forEach((t) => t.stop());
        setRec(false);
        if (chunks.length) {
          download(
            new Blob(chunks, { type: "video/webm" }),
            "AeroSwarm-" + Date.now() + ".webm",
          );
          log("视频已导出", "success");
        } else setError("未捕获视频帧，请重试");
      };
      r.start(500);
      w!.dirty = true;
      setRec(true);
      log("开始录制三维视图");
      show("录制中 · 再次点击可停止并导出 WebM");
    } catch {
      setError("当前浏览器无法录制 WebM，请使用新版 Chrome 或 Edge。");
    }
  }
  useEffect(() => {
    let engine: World;
    try {
      engine = world.current = new World(host.current!);
    } catch (e) {
      setError("无法启动 WebGL 2，请检查硬件加速设置。" + String(e));
      return;
    }
    engine.cameraMode = setView;
    engine.outside = () => show(`请在地图内放置，X、Y 范围为 ±${MAP_HALF} m`);
    const statsTimer = window.setInterval(() => {
      if (!engine.frame) return;
      const next = engine.meter.sample(performance.now(), engine.frame.tick);
      setRates((old) =>
        old.fps === next.fps && old.steps === next.steps ? old : next,
      );
    }, 1000);
    client.log = log;
    client.error = (e) => {
      setError(e);
      log("操作失败", "warn");
    };
    client.requestScript = () => open("algo");
    client.onStatus = () => rerender((v) => v + 1);
    client.onScene = (s) => {
      const initial = !engine.cfg;
      engine.meter.reset(performance.now(), 0);
      setRates({ fps: 0, steps: 0 });
      engine.setScene(s);
      setRouteDraft(undefined);
      setMapDraft(undefined);
      setCfg(s);
      setExportTitle(s.problem?.title ?? terrainName(s.terrain));
      if (initial) {
        log("已加载" + (s.problem?.title ?? terrainName(s.terrain)));
        log("已初始化 " + s.drones.length + " 架无人机");
        log("传感器就绪", "success");
      }
    };
    client.onFrame = (f) => {
      engine.update(f);
      setFrame(f);
    };
    client.start();
    return () => {
      window.clearInterval(statsTimer);
      client.close();
      engine.dispose();
    };
  }, []);
  useEffect(() => {
    if (modal || sensor) return;
    return world.current?.keys.bind();
  }, [modal, sensor]);
  useEffect(() => {
    world.current?.pacer.setLimit(limit);
    try {
      localStorage.setItem(LIMIT_KEY, JSON.stringify(limit));
    } catch {
      /* The active tab still keeps the preference. */
    }
  }, [limit]);
  useEffect(() => {
    if (scroll.current) scroll.current.scrollTop = scroll.current.scrollHeight;
  }, [events]);
  useEffect(() => {
    const t = setTimeout(() => show(""), 3000);
    return () => clearTimeout(t);
  }, [toast]);
  useEffect(() => {
    if (!w || !cfg) return;
    w.mode = mode;
    w.selected = i;
    if (mode !== "sim" || !drone?.sensors.lidar.enabled) w.setPointView(false);
    w.selectObjects(mode === "map" ? selection : []);
    if (editingObjects) w.keys.stopPanning();
    w.select = (n) => {
      select(n);
      if (n !== i) panel("");
    };
    w.edit = (n, p, additive) => {
      if (n >= 0) {
        if (mode === "map") {
          selectObstacle(n, additive);
          return;
        }
        setIndex(n);
        panel("");
        if (mode === "sim") {
          client.pause();
          setMode("route");
        }
        return;
      }
      if (!p) return;
      if (mode === "map" && tool) {
        if (cfg.obstacles.length >= 100) {
          show("最多 100 个障碍物");
          return;
        }
        const obstacles = [...cfg.obstacles, w.placementAt(p)];
        chooseTransform("translate");
        pick(null);
        setSelection([obstacles.length - 1]);
        applyEdit({ ...cfg, obstacles }, "已添加" + kinds[tool]);
      } else if (mode === "map") {
        selectObstacles([]);
      } else if (mode === "route") {
        if (routeScene?.waypoints[index]) {
          setIndex(-1);
          panel("");
        } else addWaypoint(p);
      }
    };
    w.dirty = true;
  }, [cfg, mode, index, i, tool, routeScene, selection, multi]);
  useEffect(() => {
    if (w && cfg)
      w.previewRoute(
        mode === "route" && routeDraft ? routeDraft.waypoints : cfg.waypoints,
        mode === "route" ? index : -1,
      );
  }, [w, cfg, mode, index, routeDraft]);
  useEffect(() => {
    if (w && item && cuboid(item))
      w.previewCuboid(index, item, transform !== "translate");
  }, [w, item, index, transform, cfg, mode, selection, multi]);
  useEffect(() => {
    if (!w) return;
    w.ceiling = ceiling;
    w.selectCeiling =
      showCeilingTool && !editingHeight ? selectCeiling : undefined;
    w.dirty = true;
  }, [w, ceiling, showCeilingTool, editingHeight]);
  useEffect(() => {
    if (editingHeight && w?.layers.ceiling && cfg?.ceiling?.enabled)
      w.frameCeiling(cfg.ceiling.height);
  }, [w, editingHeight, cfg?.ceiling]);
  useEffect(() => {
    if (w && cfg) {
      w.dragSnap = { grid: snap, models: modelSnap };
      w.setPlacement(mode === "map" ? tool : null, groundSnap, modelSnap);
      w.moveObstacles = (obstacles) =>
        applyEdit(
          { ...cfg, obstacles },
          "移动 " + selection.length + " 个障碍物",
        );
    }
  }, [w, cfg, mode, tool, groundSnap, modelSnap, snap, selection]);
  useEffect(() => {
    client.watch(drone?.id ?? "", sensor);
  }, [i, sensor, cfg]);
  useEffect(() => {
    const editKey = (e: KeyboardEvent) => {
      if (
        modal ||
        sensor ||
        menu ||
        e.isComposing ||
        e.altKey ||
        e.defaultPrevented ||
        (e.target instanceof HTMLElement &&
          (e.target.isContentEditable ||
            e.target.matches("input,textarea,select,[role=textbox]")))
      )
        return;
      const ctrl = e.ctrlKey || e.metaKey;
      if (ctrl && !e.shiftKey && e.code === "KeyZ") {
        e.preventDefault();
        if (!e.repeat) undoEdit();
        return;
      }
      if (mode !== "map") return;
      if (!placing && ctrl && e.code === "KeyA") {
        e.preventDefault();
        if (!w?.axisDragging && !e.repeat) selectAllObstacles();
        return;
      }
      if (!editingObjects) return;
      if (!placing && (e.key === "Backspace" || e.key === "Delete")) {
        e.preventDefault();
        if (!w?.axisDragging && !e.repeat) removeObstacles();
        return;
      }
      if (!/^Key[WASD]$/.test(e.code) || e.metaKey || (!placing && ctrl))
        return;
      e.preventDefault();
      if (e.repeat || !w || w.axisDragging) return;
      if (placing) w.flipPlacement(e.code);
      else {
        const base = client.latestScene;
        if (!base) return;
        const azimuth = w.orbit.getAzimuthalAngle();
        const obstacles = base.obstacles.map((o, j) =>
          selection.includes(j)
            ? { ...o, rotation: flipRotation(o, e.code, azimuth) }
            : o,
        );
        applyEdit(
          { ...base, obstacles },
          "旋转 " + selection.length + " 个障碍物",
        );
      }
    };
    const key = (e: KeyboardEvent) => {
      if (modal === "test") return;
      if (e.key === "Escape") {
        if (mode !== "sim" && !modal && !menu && !side) {
          if (mode === "map") selectObstacle(-1);
          else setIndex(-1);
        }
        close();
        setMenu("");
        panel("");
        if (!modal) expand(false);
      }
      if (
        e.code === "Space" &&
        !modal &&
        !sensor &&
        e.target === document.body
      ) {
        e.preventDefault();
        run();
      }
    };
    const away = (e: MouseEvent) => {
      if (!(e.target as Element).closest(".anchor")) setMenu("");
    };
    window.addEventListener("keydown", editKey, true);
    window.addEventListener("keydown", key);
    window.addEventListener("mousedown", away);
    return () => {
      window.removeEventListener("keydown", editKey, true);
      window.removeEventListener("keydown", key);
      window.removeEventListener("mousedown", away);
    };
  });
  function addWaypoint(p: number[]) {
    p = p.map((x) => Math.max(-MAP_HALF, Math.min(x, MAP_HALF)));
    if (!routeScene) return;
    if (routeScene.waypoints.length >= 60) {
      show("最多 60 个任务航点");
      return;
    }
    const position: V = [
      p[0],
      p[1],
      lastPosition?.[2] || routeScene.drones[0].start[2],
    ];
    routeChecks.save(
      {
        ...routeScene,
        waypoints: [...routeScene.waypoints, waypoint(position)],
      },
      routeScene.waypoints.length,
      "已添加任务航点",
    );
  }
  function changeLayer(k: Layer) {
    if (!w) return;
    if (k === "cloud" && !w.layers.cloud && !drone?.sensors.lidar.enabled) {
      show("请先启用 3D 激光雷达");
      return;
    }
    w.setLayer(k, !w.layers[k]);
    rerender((v) => v + 1);
  }
  function viewChange(v: Cam) {
    w?.changeView(v);
    setMenu("");
  }
  const loaded = cfg && frame && drone && d && w;
  const sensors =
    drone && cfg
      ? ({ ...drone.sensors, vision: cfg.vision } as Record<
          string,
          import("./types").Sensor
        >)
      : {};
  const enabled = Object.keys(names).filter((k) => sensors[k]?.enabled);
  const status = !client.ready
    ? "连接中"
    : mode === "route"
      ? "航点编辑"
      : frame?.contact
        ? "发生碰撞"
        : frame?.blocked
          ? "无安全通路"
          : frame?.finished
            ? "任务完成"
            : !client.playing
              ? frame?.time
                ? "已暂停"
                : "就绪"
              : "运行中";
  return (
    <div
      inert={modal === "test"}
      className={"app " + (full ? "full " : "") + (side ? "show-" + side : "")}
    >
      {modal === "test" && <TestMode client={client} close={close} />}
      <header className="top">
        <div className="brand">
          <img width="36" src="/mark.svg" />
          <span>AeroSwarm</span>
        </div>
        <nav>
          {nav.map(([m, title, Icon]) => (
            <button
              key={m}
              className={mode === m ? "active" : ""}
              onClick={() => {
                if (m === "test") {
                  client.pause();
                  setMenu("");
                  open("test");
                } else if (m === "algo") open("algo");
                else go(m);
              }}
            >
              <Icon />
              {title}
            </button>
          ))}
        </nav>
        <div className="rightTools">
          <span className={"connection " + (client.ready ? "" : "off")}>
            <i />
            {client.ready ? "已连接" : "未连接"}
          </span>
          <button
            className={"record " + (rec ? "recording" : "")}
            onClick={record}
            title={rec ? "停止并导出视频" : "录制视频"}
            disabled={!loaded}
          >
            {rec ? <Square fill="currentColor" /> : <Video />}
            <span>{rec ? "停止导出" : "录制视频"}</span>
          </button>
          <button
            className="ico"
            title="仿真设置"
            onClick={() => open("settings")}
          >
            <Settings />
          </button>
        </div>
      </header>
      <div
        className="layout"
        data-fold-left={folded.left}
        data-fold-right={folded.right}
      >
        {side && <div className="backdrop" onClick={() => panel("")} />}
        <aside className="left" id="left-panel" ref={left}>
          {loaded && mode === "sim" && (
            <>
              <section className="fleet">
                <div className="split">
                  <h2>
                    无人机集群 <b>{cfg.drones.length}</b>
                  </h2>
                  <button
                    title={
                      cfg.algorithm === "beacon"
                        ? "信标导航仅支持单机"
                        : "添加无人机"
                    }
                    disabled={
                      cfg.drones.length >= 24 || cfg.algorithm === "beacon"
                    }
                    className="ico plus"
                    onClick={() => open("add")}
                  >
                    <Plus />
                  </button>
                </div>
                <div className="drones">
                  {frame.drones.map((a, n) => (
                    <button
                      className={"drone " + (n === i ? "active" : "")}
                      key={a.id}
                      onClick={() => {
                        select(n);
                        panel("");
                      }}
                      onDoubleClick={() => open("edit")}
                    >
                      <DroneIcon />
                      <strong>{a.id}</strong>
                      <span
                        className="bars"
                        title={
                          sensors && cfg.drones[n].sensors.radio.enabled
                            ? "无线通信已启用"
                            : "无线通信已关闭"
                        }
                      >
                        {[1, 2, 3, 4].map((j) => (
                          <i
                            key={j}
                            style={{
                              height: 2 + j * 2.6,
                              opacity: cfg.drones[n].sensors.radio.enabled
                                ? 1
                                : 0.2,
                            }}
                          />
                        ))}
                      </span>
                      <span className="power">
                        <i style={{ width: a.battery + "%" }} />
                      </span>
                      <span className="percent">{Math.round(a.battery)}%</span>
                    </button>
                  ))}
                </div>
              </section>
              <section className="pad algorithm">
                <h3>当前算法</h3>
                <button onClick={() => open("algo")}>
                  <span className="fileicon">
                    {client.checkpoint && cfg.algorithm === "custom" ? (
                      <Cpu />
                    ) : (
                      <Code2 />
                    )}
                  </span>
                  <span title={algo}>{algo}</span>
                  <ChevronRight />
                </button>
              </section>
              {signal && (
                <section className="pad signal">
                  <div className="split">
                    <h3>
                      <Radio />
                      信标 {(d.mission?.target ?? frame.target) + 1} /{" "}
                      {cfg.waypoints.length}
                    </h3>
                    <strong>{phases[signal.phase]}</strong>
                  </div>
                  <div className="split">
                    <span>
                      {signal.kind === "land" ? "降落点" : "中途点"} · R{" "}
                      {signal.radius} m
                    </span>
                    <span>
                      {signal.kind === "land" ? "水平 " : "距离 "}
                      {Math.hypot(
                        ...signal.relative.slice(
                          0,
                          signal.kind === "land" ? 2 : 3,
                        ),
                      ).toFixed(2)}{" "}
                      m
                    </span>
                  </div>
                  <div
                    className="delta"
                    title="信标相对机身中心的东、北、上偏移量（米）"
                  >
                    {signal.relative.map((n, j) => (
                      <span key={j}>
                        {"XYZ"[j]}{" "}
                        <b>{(Math.abs(n) < 0.005 ? 0 : n).toFixed(2)}</b>
                      </span>
                    ))}
                  </div>
                </section>
              )}
              {drone.sensors.lidar.enabled && (
                <div className="split scanStats">
                  <span>
                    {w.mapView && w.singleScan ? "单帧" : "累计"}点云 ·{" "}
                    {w.pointMap.count.toLocaleString()} 点
                  </span>
                  <button
                    title="导出点云 PLY"
                    disabled={!w.pointMap.count}
                    onClick={() =>
                      download(
                        new Blob([w.pointMap.ply()], {
                          type: "application/octet-stream",
                        }),
                        "lidar-" + frame.tick + ".ply",
                      )
                    }
                  >
                    <Download /> PLY
                  </button>
                </div>
              )}
              <section className="events">
                <div className="split">
                  <h3>
                    <Terminal />
                    事件日志
                  </h3>
                  <button
                    className="ico"
                    title="展开日志"
                    onClick={() => open("logs")}
                  >
                    <Expand />
                  </button>
                </div>
                <div ref={scroll} className="logScroll">
                  <Logs events={events} />
                </div>
              </section>
            </>
          )}
          {loaded && mode === "map" && (
            <MapList
              cfg={cfg}
              ceiling={ceiling}
              selectedCeiling={editingHeight}
              selectCeiling={selectCeiling}
              toggleCeiling={() => {
                if (!ceiling.enabled) selectCeiling();
                else setCeilingSelected(false);
                updateCeiling(!ceiling.enabled, ceiling.height);
              }}
              ceilingIssue={frame.blockedReason}
              selection={selection}
              multi={multi}
              toggleMulti={() => setMulti(!multi)}
              all={selectAllObstacles}
              clear={() => open("clear-obstacles")}
              choose={selectObstacle}
              pick={(k) => {
                selectObstacle(-1);
                setMulti(false);
                pick(k);
                panel("");
              }}
              tool={tool}
            />
          )}
          {loaded && mode === "route" && (
            <RouteList
              cfg={routeScene!}
              index={index}
              select={(n) => {
                setIndex(n);
                panel("");
              }}
              add={() => addWaypoint([0, Number((lastPosition?.[1] ?? 0) + 2)])}
            />
          )}
        </aside>
        <main className="viewport">
          <div
            className={
              "viewport3d " +
              (mode === "route" || (mode === "map" && tool) ? "placing" : "")
            }
            ref={host}
          />
          {!loaded ? (
            <div className="loading">{error || "正在初始化三维仿真…"}</div>
          ) : (
            <>
              {(["left", "right"] as const).map((edge) => {
                const isLeft = edge === "left";
                const label =
                  (folded[edge] ? "展开" : "收起") +
                  (isLeft ? "左侧栏" : "右侧栏");
                const Arrow =
                  isLeft !== folded[edge] ? ChevronLeft : ChevronRight;
                return (
                  <button
                    key={edge}
                    className={"panelTab tab-" + edge}
                    title={label}
                    aria-label={label}
                    aria-expanded={!folded[edge]}
                    aria-controls={edge + "-panel"}
                    onClick={() =>
                      setFolded((old) => ({ ...old, [edge]: !old[edge] }))
                    }
                  >
                    <Arrow />
                  </button>
                );
              })}
              {gizmo && (
                <TransformTools
                  key={gizmo + index}
                  mode={gizmo}
                  selectCeiling={
                    showCeilingTool && !editingHeight
                      ? selectCeiling
                      : undefined
                  }
                  world={w}
                  index={index}
                  scene={mode === "map" ? mapScene! : routeScene!}
                  snap={
                    editingHeight
                      ? heightSnap
                      : toolMode === "rotate"
                        ? angleSnap
                        : toolMode === "resize"
                          ? sizeSnap
                          : snap
                  }
                  preview={mode === "map" ? setMapDraft : routeChecks.restore}
                  movePoint={routeChecks.drag}
                  save={(s) =>
                    applyEdit(
                      s,
                      editingHeight
                        ? "禁飞高度 " + s.ceiling!.height + " m"
                        : mode === "map"
                          ? "已更新障碍物 " + item?.id
                          : "已移动航点 " + (index + 1),
                    )
                  }
                />
              )}
              {mode !== "sim" && (
                <button
                  className="hud wheelToggle"
                  title={wheelOpen ? "关闭工具菜单" : "开启工具菜单"}
                  aria-pressed={wheelOpen}
                  onClick={() => setWheelOpen((v) => !v)}
                >
                  <CircleDashed />
                  <span>工具菜单</span>
                </button>
              )}
              <div className="hudTop">
                <button
                  className="hud mobile"
                  title="打开左栏"
                  onClick={() => panel("left")}
                >
                  <PanelLeft />
                </button>
                <div className="anchor">
                  <button className="hud" onClick={() => toggle("map")}>
                    <MapIcon />
                    {cfg.problem ? (
                      <span className="problem-name" title={cfg.problem.title}>
                        {cfg.problem.title}
                      </span>
                    ) : (
                      terrainName(cfg.terrain)
                    )}
                    <ChevronDown />
                  </button>
                  {menu === "map" && (
                    <div className="menu">
                      {(Object.keys(terrains) as (keyof typeof terrains)[]).map(
                        (k) => (
                          <button
                            key={k}
                            onClick={() => {
                              setTerrain(k);
                              setMenu("");
                              open("terrain");
                            }}
                          >
                            {terrains[k]}
                            {k === cfg.terrain && <Check />}
                          </button>
                        ),
                      )}
                    </div>
                  )}
                </div>
                <div className="spacer" />
                <div className="anchor">
                  <button
                    className="hud"
                    onClick={() => toggle("cam")}
                    title="切换视角"
                  >
                    <Box />
                    <span>{views[view]}</span>
                    <ChevronDown />
                  </button>
                  {menu === "cam" && (
                    <div className="menu end">
                      {(Object.keys(views) as Cam[]).map((k) => (
                        <button key={k} onClick={() => viewChange(k)}>
                          {views[k]}
                          {k === view && <Check />}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
                <div className="anchor">
                  <button
                    className="hud"
                    title="显示图层"
                    onClick={() => toggle("layer")}
                  >
                    <Layers />
                  </button>
                  {menu === "layer" && (
                    <div
                      className="menu end"
                      role="group"
                      aria-label="显示图层"
                    >
                      {(Object.keys(layerNames) as Layer[]).map((k) => (
                        <div key={k} className="split">
                          {layerNames[k]}
                          <Switch
                            title={layerNames[k]}
                            on={w.layers[k]}
                            toggle={() => changeLayer(k)}
                          />
                        </div>
                      ))}
                    </div>
                  )}
                </div>
                <button
                  className="hud maximize"
                  title={full ? "退出全屏" : "全屏视图"}
                  onClick={() => expand(!full)}
                >
                  {full ? <Minimize /> : <Maximize />}
                </button>
                <button
                  className="hud mobile"
                  title="打开右栏"
                  onClick={() => panel("right")}
                >
                  <PanelRight />
                </button>
              </div>
              {mode !== "sim" && (
                <div className="editHint hud">
                  {mode === "map"
                    ? editingHeight
                      ? showCeilingTool
                        ? "拖动 Z 箭头调整禁飞高度"
                        : "图层已隐藏，限高仍生效"
                      : toolMode === "rotate"
                        ? "拖动圆环旋转" + kinds[item!.kind]
                        : toolMode === "resize"
                          ? "选顶点拖动小箭头 · 对角点固定"
                          : toolMode === "translate"
                            ? "拖动箭头或模型平移" + kinds[item!.kind]
                            : tool
                              ? "单击确认放置" + kinds[tool]
                              : selection.length
                                ? "已选 " + selection.length + " 个 · WASD 旋转"
                                : "选择障碍物进行编辑"
                    : routeScene?.waypoints[index]
                      ? "拖动箭头调整，点地面取消选中"
                      : "点击地面添加航点"}
                  <button onClick={() => go("sim")}>完成</button>
                </div>
              )}
              {mode === "sim" && (
                <div
                  className="viewSwitch hud"
                  role="group"
                  aria-label="视图切换"
                >
                  {[false, true].map((on) => (
                    <button
                      key={String(on)}
                      aria-pressed={w.mapView === on}
                      title={
                        on && !drone.sensors.lidar.enabled
                          ? "请先启用 3D 激光雷达"
                          : undefined
                      }
                      onClick={() => {
                        if (on && !drone.sensors.lidar.enabled) {
                          show("请先启用该无人机的 3D 激光雷达");
                          return;
                        }
                        w.setPointView(on);
                        rerender((v) => v + 1);
                      }}
                    >
                      {on ? <Scan /> : <Box />}
                      {on ? "点云视图" : "仿真场景"}
                    </button>
                  ))}
                  {w.mapView && (
                    <div
                      className="scanSwitch"
                      role="group"
                      aria-label="点云范围"
                    >
                      {[true, false].map((single) => (
                        <button
                          key={String(single)}
                          aria-pressed={w.singleScan === single}
                          onClick={() => {
                            w.singleScan = single;
                            w.dirty = true;
                            rerender((v) => v + 1);
                          }}
                        >
                          {single ? "单帧" : "累计"}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )}
              {frame.blocked && mode === "sim" && (
                <div className="warning">
                  <AlertTriangle />{" "}
                  {frame.blockedReason ?? "无安全通路，请调整障碍物或航点"}
                </div>
              )}
              {frame.contact && mode === "sim" && (
                <div className="warning">
                  <AlertTriangle />
                  {frame.contact.join(" · ")} 发生碰撞，仿真已停止
                </div>
              )}
              <div className="cameraBar">
                <div className="hud">
                  <button title="放大" onClick={() => w.zoom(0.8)}>
                    <Plus />
                  </button>
                  <button title="缩小" onClick={() => w.zoom(1.25)}>
                    <Minus />
                  </button>
                </div>
                <button
                  className="hud"
                  title={`全图视角 · ${MAP_HALF * 2} × ${MAP_HALF * 2} m`}
                  onClick={() => viewChange("overview")}
                >
                  <MapPinned />
                </button>
                <button
                  className="hud"
                  title="重置视角"
                  onClick={() => viewChange("orbit")}
                >
                  <Scan />
                </button>
              </div>
              <button
                className="compassOuter"
                title="朝北"
                onClick={() => viewChange("orbit")}
              >
                <div className="compass">
                  <b>N</b>
                  <i />
                </div>
              </button>
              <Controls
                client={client}
                frame={frame}
                menu={menu}
                toggle={toggle}
                run={run}
                reset={reset}
                chooseSpeed={(n) => {
                  client.speed = n;
                  setMenu("");
                }}
              />
              {toast && <div className="toast">{toast}</div>}
            </>
          )}
        </main>
        {loaded &&
          !menu &&
          wheelOpen &&
          (toolMode ||
            editingObjects ||
            (editingHeight && showCeilingTool)) && (
            <ToolWheel
              mode={gizmo ?? (placing ? "place" : "object")}
              canResize={item?.kind === "box"}
              sizeSnap={sizeSnap}
              toggleSize={() => setSizeSnap((v) => !v)}
              objectSnap={modelSnap}
              toggleObject={() => setModelSnap((v) => !v)}
              choose={chooseTransform}
              snap={editingHeight ? heightSnap : placing ? groundSnap : snap}
              angleSnap={placing ? modelSnap : angleSnap}
              toggle={() =>
                editingHeight
                  ? toggleHeightSnap()
                  : placing
                    ? setGroundSnap((v) => !v)
                    : setSnap((v) => !v)
              }
              toggleAngle={() =>
                placing ? setModelSnap((v) => !v) : setAngleSnap((v) => !v)
              }
            />
          )}
        <aside className="right" id="right-panel">
          {loaded && mode === "sim" && (
            <>
              <section className="profile">
                <div className="split">
                  <h2>
                    {d.id}
                    <span
                      className={
                        "badge " + (frame.contact?.includes(d.id) ? "hit" : "")
                      }
                    >
                      <i />
                      {frame.contact?.includes(d.id)
                        ? "碰撞"
                        : client.playing
                          ? "飞行中"
                          : "在线"}
                    </span>
                  </h2>
                  <div className="row">
                    <button
                      title="编辑无人机"
                      className="ico"
                      onClick={() => open("edit")}
                    >
                      <Pencil />
                    </button>
                    <button
                      title="跟随无人机"
                      className="ico"
                      onClick={() => viewChange("follow")}
                    >
                      <LocateFixed />
                    </button>
                  </div>
                </div>
                <Portrait />
              </section>
              <Telemetry d={d} />
              <section className="sensorList pad">
                <div className="split">
                  <h3>
                    <Radio />
                    机载传感器 <b>{enabled.length}</b>
                  </h3>
                  <button
                    className="config"
                    title="配置传感器"
                    onClick={() => open("sensors")}
                  >
                    <SlidersHorizontal />
                    配置
                  </button>
                </div>
                {enabled.map((k) => {
                  const Icon = symbols[k];
                  return (
                    <button
                      className="sensor"
                      key={k}
                      onClick={() => inspect(k)}
                    >
                      <Icon />
                      {names[k]}
                      <small>{sensors[k].hz} Hz</small>
                      <i />
                    </button>
                  );
                })}
                {!enabled.length && <p>暂无启用的传感器</p>}
              </section>
            </>
          )}
          {loaded && editingHeight && (
            <CeilingDetails
              height={ceiling.height}
              layerVisible={w.layers.ceiling}
              set={(height) => updateCeiling(true, height)}
              snap={heightSnap}
              toggle={toggleHeightSnap}
            />
          )}
          {loaded && mode === "map" && !editingHeight && (
            <MapDetails
              key={item?.id}
              item={item}
              resizing={toolMode === "resize"}
              count={selection.length}
              placing={tool}
              set={(o) =>
                setMapDraft({
                  ...cfg,
                  obstacles: cfg.obstacles.map((a, j) => (index === j ? o : a)),
                })
              }
              save={(o) =>
                applyEdit(
                  {
                    ...cfg,
                    obstacles: cfg.obstacles.map((a, j) =>
                      index === j ? o : a,
                    ),
                  },
                  "已更新障碍物",
                )
              }
              remove={() => removeObstacles()}
            />
          )}
          {loaded && mode === "route" && (
            <RouteDetails
              key={index}
              i={index}
              cfg={routeScene!}
              set={setRouteDraft}
              clearance={routeChecks.clearance}
              save={(s, j) => routeChecks.save(s, j, "已更新任务航线")}
            />
          )}
        </aside>
      </div>
      <footer className="status">
        <span className={frame?.contact ? "red" : "mint"}>
          <i />
          {status}
        </span>
        <button
          className="rateStatus"
          title="仿真实测 / 目标步频"
          onClick={() => open("settings")}
          disabled={!loaded}
        >
          <Cpu />
          <em>仿真</em>
          <strong>
            {rates.steps} / {frame ? frame.physicsHz * client.speed : "—"} 步/秒
          </strong>
        </button>
        <button
          className="rateStatus"
          title="渲染实测 / 帧率上限"
          onClick={() => open("settings")}
          disabled={!loaded}
        >
          <Activity />
          <em>渲染</em>
          <strong>
            {rates.fps}
            {limit.enabled ? " / " + limit.value : ""} 帧/秒
            {limit.enabled ? "" : " · 不限"}
          </strong>
        </button>
        <div className="spacer" />
        <span
          className="keyHint"
          title={
            editingObjects
              ? "W/S 前后翻转，A/D 左右翻转，Q/E 环绕"
              : "W/S 前后平移，A/D 左右平移，Q/E 围绕视图中心旋转"
          }
        >
          <Keyboard />
          WASD {editingObjects ? "旋转" : "平移"} · Q/E 环绕
        </span>
        <span>
          <MousePointer2 />
          左键旋转
        </span>
        <span>
          <Move />
          中键平移
        </span>
        <span>
          <Orbit />
          滚轮缩放
        </span>
      </footer>
      {loaded && (
        <>
          {modal === "clear-obstacles" && (
            <Modal title="清空障碍物" close={close}>
              <div className="body">
                <p>
                  将移除地图中全部 {cfg.obstacles.length}{" "}
                  个障碍物，保留无人机和航点。可用 Ctrl + Z 撤销。
                </p>
              </div>
              <footer>
                <button className="sub" onClick={close}>
                  取消
                </button>
                <button
                  className="danger"
                  onClick={() => removeObstacles(true)}
                >
                  <Trash2 />
                  确认清空
                </button>
              </footer>
            </Modal>
          )}
          {modal === "logs" && (
            <Modal title="事件日志" close={close}>
              <div className="body">
                <Logs events={events} />
              </div>
              <footer>
                <button className="danger" onClick={() => setEvents([])}>
                  <Trash2 />
                  清空
                </button>
                <button
                  className="sub"
                  onClick={() => jsonFile(events, "events")}
                >
                  <Download />
                  导出日志
                </button>
              </footer>
            </Modal>
          )}
          {modal === "sensors" && (
            <SensorEditor
              cfg={cfg}
              d={drone}
              save={(s) => apply(s, "已更新传感器配置")}
              close={close}
            />
          )}
          {(modal === "add" || modal === "edit") && (
            <DroneEditor
              cfg={cfg}
              src={modal === "edit" ? drone : undefined}
              save={(s, n) => apply(s, "已更新无人机集群", n)}
              close={close}
            />
          )}
          {modal === "algo" && (
            <Algorithms
              client={client}
              cfg={cfg}
              apply={(s) => {
                if (cfg.algorithm !== s.algorithm) replaceWorkspace();
                apply(s, "算法已更新");
              }}
              close={close}
            />
          )}
          {sensor && (
            <DataViewer
              id={d.id}
              name={sensor}
              data={frame.detail}
              close={close}
            />
          )}
          {modal === "terrain" && (
            <Modal title="切换场景" close={close}>
              <div className="body">
                {chooseTerrain === "beacon" && (
                  <p>
                    单架无人机仅接收当前航点的相对位置和激光雷达回波。它需要绕过两道错列墙，经过中途点，在第一个降落点着陆，自动复飞绕过圆柱，最后在第二个降落点停机。播放时可切换至「点云地图」。
                  </p>
                )}
                {chooseTerrain === "vertical" && (
                  <p>
                    单机从 2.5 米高处飞向同高的唯一航点。前方有一堵 3
                    米高的矮墙，后方横梁距地 2
                    米。点击播放，观察无人机如何根据雷达回波先爬升、再下降，穿过横梁下方后回到目标高度。
                  </p>
                )}
                {chooseTerrain === "slalom" && (
                  <p>
                    单机飞往 18
                    米外的唯一航点。两道错列墙挡住直线航路，观察信标导航如何根据雷达回波调整青色航线。
                  </p>
                )}
                {chooseTerrain === "challenge" && (
                  <p>
                    高难度 · 96 米 · 6
                    个航点。飞越错列墙，穿过高低门、柱阵和集装箱间隙。第 3
                    点降落后自动复飞，第 6
                    点着陆结束。建议切换到跟随视角观察避障。
                  </p>
                )}
                <p>
                  加载「{terrains[chooseTerrain]}
                  」默认配置将替换当前地图、集群和任务。可先在设置中导出场景。
                </p>
              </div>
              <footer>
                <button className="sub" onClick={close}>
                  取消
                </button>
                <button
                  className="primary"
                  onClick={async () => {
                    const s = await fetch("/api/demo/" + chooseTerrain).then(
                      (r) => r.json(),
                    );
                    replaceWorkspace();
                    go("sim");
                    w.setLayer("paths", true);
                    apply(s, "已加载" + terrains[chooseTerrain], 0);
                    viewChange("orbit");
                  }}
                >
                  加载场景
                </button>
              </footer>
            </Modal>
          )}
          {modal === "settings" && (
            <Modal title="仿真设置" close={close}>
              <div className="body">
                <RateSettings
                  limit={limit}
                  change={setLimit}
                  rates={rates}
                  physicsHz={frame.physicsHz}
                  speed={client.speed}
                />
                <h4>编辑历史</h4>
                <Num
                  label="撤销步数"
                  n={history.capacity}
                  min={1}
                  max={MAX_UNDO}
                  step={1}
                  unit="步"
                  set={(value) => {
                    history.capacity = value;
                    rerender((v) => v + 1);
                  }}
                />
                <p>
                  Ctrl + Z 撤销最近的障碍物、航点或禁飞高度编辑，当前可撤销{" "}
                  {history.size} 步。刷新、切换场景或算法时清空历史。
                </p>
                <h4>视角操作</h4>
                <p>
                  W/S 前后平移，A/D 左右平移，Q/E
                  围绕视图中心向左或向右旋转。左键拖动旋转，中键拖动平移，滚轮以指针位置为中心缩放。选中或预览障碍物时，WASD
                  改为旋转模型，点空地取消选中后恢复平移。
                </p>
                <h4>场景配置</h4>
                <p>
                  场景、无人机、传感器和航点自动保存在当前浏览器。导入将替换当前配置，请单独选择脚本或模型。
                </p>
                <div className="actions">
                  <button
                    className="sub"
                    onClick={() => jsonFile(cfg, "AeroSwarm")}
                  >
                    <Download />
                    导出场景
                  </button>
                  <label className="sub">
                    <Upload />
                    导入场景
                    <input
                      type="file"
                      hidden
                      accept=".json"
                      onChange={async (e) => {
                        const f = e.target.files?.[0];
                        if (!f) return;
                        try {
                          const s = restoreScene(JSON.parse(await f.text()));
                          client.file = undefined;
                          client.checkpoint = undefined;
                          replaceWorkspace();
                          apply(s, "已请求加载场景", 0);
                        } catch {
                          setError("请导入有效的场景 JSON 文件。");
                        }
                      }}
                    />
                  </label>
                </div>
                <h4>单机题目</h4>
                <p>
                  题目只包含起点、禁飞高度、障碍物与航点。导入将替换当前场景，并使用单机信标导航。导出的
                  JSON 可直接在测试模式验证。
                </p>
                <label className="split setting">
                  题目名称
                  <input
                    aria-label="题目名称"
                    maxLength={40}
                    value={exportTitle}
                    onChange={(e) => setExportTitle(e.target.value)}
                  />
                </label>
                <div className="actions">
                  <button
                    className="sub"
                    onClick={async () => {
                      try {
                        const { problem } = await checkProblem(
                          fromScene(cfg, exportTitle, cfg.problem?.description),
                        );
                        jsonFile(problem, "AeroSwarm.aeromap");
                      } catch (err) {
                        setError(
                          err instanceof Error ? err.message : "题目导出失败",
                        );
                      }
                    }}
                  >
                    <Download />
                    导出题目
                  </button>
                  <label className="sub">
                    <Upload />
                    导入题目
                    <input
                      hidden
                      type="file"
                      accept=".json"
                      onChange={async (e) => {
                        const file = e.target.files?.[0];
                        e.target.value = "";
                        if (!file) return;
                        try {
                          const { scene, problem } = await readProblem(file);
                          client.file = undefined;
                          client.checkpoint = undefined;
                          replaceWorkspace();
                          go("sim");
                          apply(
                            { ...scene, algorithm: "beacon" },
                            "已导入题目 · " + problem.title,
                            0,
                          );
                          viewChange("orbit");
                        } catch (err) {
                          setError(
                            err instanceof Error ? err.message : "题目导入失败",
                          );
                        }
                      }}
                    />
                  </label>
                </div>
                <h4>图层显示</h4>
                {(Object.keys(layerNames) as Layer[]).map((k) => (
                  <div key={k} className="split setting">
                    {layerNames[k]}
                    <Switch
                      title={layerNames[k]}
                      on={w.layers[k]}
                      toggle={() => changeLayer(k)}
                    />
                  </div>
                ))}
              </div>
              <footer>
                <small>AeroSwarm v1.0</small>
                <a className="sub" href="/api/download" download>
                  <Download />
                  下载项目源码
                </a>
              </footer>
            </Modal>
          )}
        </>
      )}
      {error && (
        <Modal title="操作失败" close={close}>
          <div className="body">
            <pre>{error}</pre>
          </div>
        </Modal>
      )}
    </div>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
