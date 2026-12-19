import type { Job, Progress, RecordRow, Algorithm } from "./data";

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
    start: (total: number) => void;
    progress: (
      event: Pick<Progress, "case" | "seed" | "time" | "done" | "total">,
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
  let worker: Worker | undefined,
    timer = 0,
    ended = false;
  function finish(status: "已完成" | "已中断" | "已停止", error?: string) {
    if (ended) return;
    ended = true;
    window.clearTimeout(timer);
    worker?.terminate();
    ws.close();
    handlers.end(status, error);
  }
  function timeout(ms: number) {
    clearTimeout(timer);
    timer = window.setTimeout(
      () => finish("已中断", "脚本初始化或单步计算超时"),
      ms,
    );
  }
  function begin() {
    worker?.terminate();
    const engine = new Worker("/algorithm.js");
    worker = engine;
    engine.onerror = (e) =>
      finish("已中断", e.message || "Python 环境加载失败");
    engine.onmessage = ({ data }) => {
      if (ended || worker !== engine) return;
      window.clearTimeout(timer);
      if (data.error) finish("已中断", String(data.error));
      else if (ws.readyState === WebSocket.OPEN)
        ws.send(
          JSON.stringify(
            data.ready ? { ready: true } : { commands: data.commands },
          ),
        );
    };
    timeout(45000);
    engine.postMessage({ code });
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
          handlers.start(m.total);
          break;
        case "progress":
          handlers.progress(m);
          break;
        case "init":
          begin();
          break;
        case "step":
          timeout(2500);
          worker!.postMessage(m.state);
          break;
        case "result":
          handlers.result(m.row);
          break;
        case "complete":
          finish("已完成");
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
    if (ws.readyState === WebSocket.OPEN)
      ws.send(JSON.stringify({ type: "stop" }));
    finish("已停止");
  };
}
