import type { Algorithm } from "./checkpoints";
import { phases, type ControlState, type Scene, type Frame } from "./types.ts";

// Preserve edited legacy fleets. A Python file is never stored with a scene.
export function restoreScene(
  saved: Omit<Scene, "algorithm"> & { algorithm: string },
): Scene {
  if (!saved?.drones?.length) throw Error("无效的场景");
  const { algorithm } = saved;
  if (algorithm === "custom" || algorithm === "beacon")
    return { ...saved, algorithm };
  if (!["formation", "avoid", "hover"].includes(algorithm))
    throw Error("未知算法");
  const lidar = saved.drones[0].sensors.lidar;
  const solo =
    algorithm !== "hover" &&
    saved.drones.length === 1 &&
    lidar.enabled &&
    lidar.hz >= 5;
  return {
    ...saved,
    algorithm: solo ? "beacon" : "custom",
    cruise: solo ? Math.min(2, saved.cruise) : saved.cruise,
  };
}

// Never forward the spectator frame, sensor inspector or scene to the worker.
// Fail closed when connected to an old server without a control projection.
export function controlState(frame: Frame): ControlState {
  if (!frame.needControl || !frame.control)
    throw Error("缺少受限控制数据，请检查后端版本");
  return {
    drones: frame.control.drones.map(({ id, beacon, sensors, samples }) => ({
      id,
      sensors,
      samples,
      beacon: beacon && {
        relative: beacon.relative,
        kind: beacon.kind,
        radius: beacon.radius,
      },
    })),
  };
}

export class Simulation {
  ws?: WebSocket;
  cfg?: Scene;
  frame?: Frame;
  ready = false;
  playing = false;
  speed = 1;
  selected = "";
  inspect = "";
  onScene = (s: Scene) => {};
  onFrame = (f: Frame) => {};
  onStatus = () => {};
  log = (s: string, kind = "info") => {};
  error = (s: string) => {};
  requestScript = () => {};
  private interval = 0;
  private timer = 0;
  private prev = 0;
  private ticks = 0;
  private busy = false;
  private pending?: Scene;
  private loading?: Scene;
  private refresh = false;
  private py?: Worker;
  private waiting = false;
  private timeout = 0;
  private commands?: any;
  file?: { name: string; code: string };
  checkpoint?: Algorithm;
  safety = true;

  async start() {
    const raw = localStorage.getItem("aero-scene");
    try {
      const saved = raw
        ? JSON.parse(raw)
        : await fetch("/api/demo/slalom").then((r) => r.json());
      let scene = restoreScene(saved);
      // Migrate only unedited factory layouts. Compare the exact saved version,
      // including obsolete fleet algorithms, before replacing anything.
      const v3 = localStorage.getItem("aero-layout-v3");
      const retired = ["yard", "canyon", "grid"].includes(scene.terrain);
      const fleet = saved.algorithm === (v3 ? "avoid" : "formation");
      if (
        raw &&
        ((fleet && (retired || scene.terrain === "slalom")) ||
          (retired && saved.algorithm === "beacon" && !scene.ceiling?.enabled))
      ) {
        try {
          const version = !fleet
            ? "?layout=4"
            : v3
              ? "?layout=3"
              : localStorage.getItem("aero-layout-v2")
                ? "?layout=2"
                : "?original=true";
          const original = await fetch(
            "/api/demo/" + scene.terrain + version,
          ).then((r) => r.json());
          if (!scene.ceiling) delete original.ceiling;
          if (!("problem" in scene)) delete original.problem;
          if (JSON.stringify(scene) === JSON.stringify(original)) {
            const updated = await fetch("/api/demo/slalom");
            if (updated.ok) scene = await updated.json();
          }
        } catch {
          // An edited or offline scene remains usable without template lookup.
        }
      }
      if (scene.algorithm === "custom") {
        try {
          const last = JSON.parse(
            localStorage.getItem("aero-checkpoint") ?? "null",
          );
          if (last?.id) {
            const models: Algorithm[] = await fetch("/api/checkpoints", {
              cache: "no-store",
            }).then((res) => res.json());
            this.checkpoint = models.find((a) => a.id === last.id && !a.error);
            this.safety = last.safety !== false;
          }
        } catch {
          // An expired model must not prevent loading the user's scene.
        }
      }
      this.pending = scene;
    } catch {
      this.error("场景加载失败，请刷新重试");
      return;
    }
    this.connect();
    this.interval = window.setInterval(
      () => this.advance(performance.now()),
      16,
    );
  }
  private connect() {
    const socket = (this.ws = new WebSocket(
      (location.protocol === "https:" ? "wss://" : "ws://") +
        location.host +
        "/ws/view",
    ));
    socket.onopen = () => {
      this.ready = true;
      this.busy = false;
      this.pending = this.cfg ?? this.pending;
      this.log("仿真服务已连接", "success");
      this.onStatus();
    };
    socket.onclose = () => {
      this.ready = false;
      this.pause();
      this.log("连接中断，正在重连", "warn");
      this.timer = window.setTimeout(() => this.connect(), 1500);
    };
    socket.onmessage = (e) => {
      const f: Frame & { error?: string; loaded?: boolean } = JSON.parse(
        e.data,
      );
      this.busy = false;
      if (f.error) {
        this.pause();
        this.error(f.error);
        if (!this.cfg) {
          localStorage.removeItem("aero-scene");
          fetch("/api/demo/slalom")
            .then((r) => r.json())
            .then((s) => (this.pending = s));
        }
        return;
      }
      if (this.pending) return;
      if (f.loaded && this.loading) {
        this.cfg = this.loading;
        this.loading = undefined;
        this.frame = undefined;
        this.commands = undefined;
        this.ticks = 0;
        this.clearWorker();
        this.onScene(this.cfg);
        try {
          localStorage.setItem("aero-scene", JSON.stringify(this.cfg));
          if (this.cfg.algorithm === "custom" && this.checkpoint) {
            localStorage.setItem(
              "aero-checkpoint",
              JSON.stringify({
                id: this.checkpoint.id,
                safety: this.safety,
              }),
            );
          } else localStorage.removeItem("aero-checkpoint");
        } catch {}
      }
      if (f.contact && !this.frame?.contact) {
        this.pause();
        this.log(f.contact.join(" 与 ") + " 碰撞", "warn");
      }
      if (f.blocked && !this.frame?.blocked) {
        this.pause();
        this.log(f.blockedReason ?? "没有安全通路，请调整障碍物或航点", "warn");
      }
      if (f.beacon && f.beacon.phase !== this.frame?.beacon?.phase) {
        this.log(
          "信标 " + (f.target + 1) + " · " + phases[f.beacon.phase],
          f.beacon.phase === "landed" ? "success" : "info",
        );
      }
      f.drones.forEach((d, i) => {
        const m = d.mission;
        const old = this.frame?.drones[i]?.mission;
        if (m && (m.target !== old?.target || m.phase !== old?.phase)) {
          this.log(
            (f.drones.length > 1 ? d.id + " · " : "") +
              "信标 " +
              (m.target + 1) +
              " · " +
              phases[m.phase],
            m.phase === "landed" ? "success" : "info",
          );
        }
      });
      if (f.finished && !this.frame?.finished) {
        this.pause();
        this.log("任务航点已全部到达", "success");
      }
      if (
        f.beacon &&
        this.frame &&
        f.target !== this.frame.target &&
        !f.finished
      )
        this.log("前往航点 " + (f.target + 1));
      this.frame = f;
      this.onFrame(f);
      if (this.ticks >= 1) this.advance(performance.now());
    };
  }
  private advance = (now: number) => {
    const dt = Math.min(1000, now - this.prev);
    this.prev = now;
    if (!this.ready) return;
    if (this.playing && this.frame)
      this.ticks = Math.min(
        this.ticks + ((dt * this.frame.physicsHz) / 1000) * this.speed,
        this.frame.physicsHz * 2,
      );
    if (this.busy) return;
    const req: any = { selected: this.selected, inspect: this.inspect };
    if (this.pending) {
      this.loading = req.scene = this.pending;
      if (this.pending.algorithm === "custom" && this.checkpoint) {
        req.checkpoint = this.checkpoint.id;
        req.safety = this.safety;
      }
      this.pending = undefined;
    } else if (this.ticks >= 1 && this.frame) {
      if (this.frame.needControl && !this.commands) {
        if (!this.waiting) this.ask();
        return;
      }
      const remaining =
        this.cfg?.algorithm === "custom"
          ? this.frame.controlTicks -
            (this.frame.tick % this.frame.controlTicks)
          : 40;
      req.steps = Math.min(Math.floor(this.ticks), remaining);
      req.commands = this.commands;
      this.commands = undefined;
      this.ticks -= req.steps;
    } else if (!this.refresh) return;
    this.refresh = false;
    this.ws!.send(JSON.stringify(req));
    this.busy = true;
  };
  private clearWorker() {
    clearTimeout(this.timeout);
    this.py?.terminate();
    this.py = undefined;
    this.waiting = false;
  }
  private ask() {
    if (!this.file || !this.cfg) {
      this.pause();
      this.requestScript();
      return;
    }
    this.waiting = true;
    const fail = (msg: string) => {
      this.pause();
      this.clearWorker();
      this.error(msg);
    };
    const run = () => {
      clearTimeout(this.timeout);
      this.timeout = window.setTimeout(
        () => fail("step 运行超时，请检查算法。"),
        2500,
      );
      try {
        this.py!.postMessage(controlState(this.frame!));
      } catch (err) {
        fail(String(err));
      }
    };
    if (this.py) {
      run();
      return;
    }
    this.log("正在初始化 Python 算法");
    const py = (this.py = new Worker("/algorithm.js"));
    this.timeout = window.setTimeout(() => fail("Python 初始化超时"), 30000);
    py.onerror = (e) => fail(e.message || "Python 运行失败");
    py.onmessage = ({ data }) => {
      if (data.ready) {
        this.ticks = 1;
        run();
        return;
      }
      if (
        data.error ||
        !data.commands ||
        typeof data.commands !== "object" ||
        Array.isArray(data.commands)
      ) {
        fail(data.error || "step 必须返回字典");
        return;
      }
      clearTimeout(this.timeout);
      this.commands = data.commands;
      this.waiting = false;
    };
    py.postMessage({ code: this.file.code });
  }
  // A second keypress can arrive before the previous configuration is echoed.
  get latestScene() {
    return this.pending ?? this.loading ?? this.cfg;
  }
  configure(cfg: Scene) {
    this.pause();
    this.pending = cfg;
  }
  watch(id: string, key: string) {
    this.selected = id;
    this.inspect = key;
    this.refresh = true;
  }
  pause() {
    this.playing = false;
    this.ticks = 0;
    this.onStatus();
  }
  play() {
    this.prev = performance.now();
    this.playing = true;
    this.onStatus();
  }
  step() {
    this.pause();
    this.ticks = 1;
  }
  close() {
    clearInterval(this.interval);
    clearTimeout(this.timer);
    this.clearWorker();
    if (this.ws) {
      this.ws.onclose = null;
      this.ws.close();
    }
  }
}
