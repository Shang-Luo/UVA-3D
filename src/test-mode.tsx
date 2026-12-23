import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import type { Simulation } from "./client";
import { get, type Catalog } from "./testing/data";
// Keep the UI in the simulator bundle so an open tab never has to fetch a
// retired chunk after an upgrade. Data and rendering still wait for entry.
import { Validation } from "./testing/monitor";
import { browserAlgorithm } from "./testing/runner";

// Capture the applied controller once. A reconnect or a simulator telemetry
// update must not replace the algorithm while a test is in progress.
async function loadMode(client: Simulation, signal: AbortSignal) {
  const custom = client.latestScene?.algorithm === "custom";
  const checkpoint = custom ? client.checkpoint : undefined;
  const file = custom && !checkpoint ? client.file : undefined;
  const safety = checkpoint ? client.safety : undefined;
  const [initial, entry] = await Promise.all([
    get<Catalog>("/api/testing/catalog", signal),
    file ? browserAlgorithm(new File([file.code], file.name)) : undefined,
  ]);
  // Do not silently select another algorithm if the server has restarted.
  if (
    checkpoint &&
    !initial.algorithms.some(
      (a) => a.id === checkpoint.id && a.sha256 === checkpoint.sha256,
    )
  ) {
    initial.algorithms = [
      { ...checkpoint, error: "当前模型已失效，请重新导入 .pt 文件" },
      ...initial.algorithms.filter((a) => a.id !== checkpoint.id),
    ];
  }
  return { initial, checkpoint, safety, entry };
}

export function TestMode({
  client,
  close,
}: {
  client: Simulation;
  close: () => void;
}) {
  const [mode, setMode] = useState<Awaited<ReturnType<typeof loadMode>>>();
  const [error, setError] = useState("");
  const [attempt, retry] = useState(0);
  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;
    setError("");
    loadMode(client, signal).then(
      (ready) => {
        if (!signal.aborted) setMode(ready);
      },
      (err) => {
        if (!signal.aborted)
          setError(err instanceof Error ? err.message : String(err));
      },
    );
    return () => controller.abort();
  }, [client, attempt]);

  // The simulator remains mounted and inert, preserving the current map and
  // camera. Only the test view handles input until the operator returns.
  return createPortal(
    <div
      className="testMode"
      role="dialog"
      aria-modal="true"
      aria-label="测试模式"
    >
      {mode ? (
        <Validation {...mode} leave={close} />
      ) : (
        <div className="testLoading">
          <span role={error ? "alert" : "status"}>
            {error ? "测试模式加载失败 · " + error : "正在加载测试模式…"}
          </span>
          {error && <button onClick={() => retry((n) => n + 1)}>重试</button>}
          <button onClick={close}>返回仿真</button>
        </div>
      )}
    </div>,
    document.body,
  );
}
