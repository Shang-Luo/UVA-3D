import type {
  Job,
  Progress,
  RecordRow,
  Algorithm,
  ModelSnapshot,
} from "./data";

export async function browserAlgorithm(file: File) {
  if (!file.name.toLowerCase().endsWith(".py") || file.size > 200000)
    throw Error("请选择 200 KB 以内的 .py 文件");
  const bytes = await file.arrayBuffer();
  const code = new TextDecoder("utf-8", { fatal: true }).decode(bytes);
  if (!code.trim()) throw Error("文件为空");
  if (!crypto.subtle)
    throw Error(
      "网页导入需要 localhost 或 HTTPS。也可以把文件放到 val/algorithms。",
    );
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  const sha256 = Array.from(new Uint8Array(digest), (b) =>
    b.toString(16).padStart(2, "0"),
  ).join("");
  const algorithm: Algorithm = {
    id: "browser-" + sha256,
    name: file.name,
    sha256,
    kind: "browser",
  };
  return { algorithm, code };
}

// Source selected in the browser stays in an isolated Pyodide worker. The
// simulation socket carries only job options, sensor packets and commands.
export function run(
  job: Job,
  code: string | undefined,
  handlers: {
    start: (id: string, rows: RecordRow[]) => void;
    progress: (
      event: Pick<
        Progress,
        "case" | "seed" | "time" | "done" | "total" | "active"
      > & { index: number; snapshot?: ModelSnapshot },
    ) => void;
    result: (row: RecordRow) => void;
    end: (status: "已完成" | "已中断" | "已停止", error?: string) => void;
  },
) {
  const ws = new WebSocket(
    (location.protocol === "https:" ? "wss://" : "ws://") +
      location.host +
      "/val/ws",
  );
  // Allocate a fresh interpreter for every trial, including when a slot is
  // reused. The server only sees slot-tagged commands, never the source.
  const workers = new Map<number, { engine: Worker; timer: number }>();
  let ended = false,
    stopping = false;
  function release(slot: number) {
    const worker = workers.get(slot);
    if (!worker) return;
    window.clearTimeout(worker.timer);
    worker.engine.terminate();
    workers.delete(slot);
  }
  function finish(status: "已完成" | "已中断" | "已停止", error?: string) {
    if (ended) return;
    ended = true;
    for (const slot of workers.keys()) release(slot);
    ws.close();
    handlers.end(status, error);
  }
  function dispatch(slot: number, payload: unknown, ms: number) {
    const worker = workers.get(slot);
    if (!worker) throw Error("未找到本局 Python 解释器");
    window.clearTimeout(worker.timer);
    worker.timer = window.setTimeout(
      () => finish("已中断", "脚本初始化或单步计算超时"),
      ms,
    );
    worker.engine.postMessage(payload);
  }
  function begin(slot: number) {
    release(slot);
    const engine = new Worker("/algorithm.js");
    const worker = { engine, timer: 0 };
    workers.set(slot, worker);
    engine.onerror = (e) => {
      if (workers.get(slot) === worker)
        finish("已中断", e.message || "Python 环境加载失败");
    };
    engine.onmessage = ({ data }) => {
      if (ended || workers.get(slot) !== worker) return;
      window.clearTimeout(worker.timer);
      if (data.error) finish("已中断", String(data.error));
      else if (ws.readyState === WebSocket.OPEN)
        ws.send(
          JSON.stringify(
            data.ready
              ? { slot, ready: true }
              : { slot, commands: data.commands },
          ),
        );
    };
    dispatch(slot, { code }, 45000);
  }
  ws.onopen = () => ws.send(JSON.stringify(job));
  ws.onclose = () => finish("已中断", "连接中断，已完成的回合仍可回放");
  ws.onerror = () =>
    finish("已中断", "无法连接验证服务，请检查服务和 WebSocket 配置");
  ws.onmessage = ({ data }) => {
    if (ended) return;
    try {
      const m = JSON.parse(data);
      switch (m.type) {
        case "started":
          handlers.start(m.id, m.rows ?? []);
          break;
        case "progress":
          handlers.progress(m);
          break;
        case "init":
          if (!stopping) begin(m.slot);
          break;
        case "step":
          if (!stopping) dispatch(m.slot, m.state, 2500);
          break;
        case "result":
          release(m.slot);
          handlers.result(m.row);
          break;
        case "complete":
          finish("已完成", m.warning);
          break;
        case "stopped":
          finish("已停止");
          break;
        case "error":
          finish("已中断", m.message);
          break;
      }
    } catch (err) {
      finish("已中断", String(err));
    }
  };
  return () => {
    if (ended || stopping) return;
    if (ws.readyState !== WebSocket.OPEN) return finish("已停止");
    stopping = true;
    for (const slot of workers.keys()) release(slot);
    ws.send(JSON.stringify({ type: "stop" }));
  };
}
