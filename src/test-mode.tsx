import { useLayoutEffect, useRef } from "react";
import { createPortal } from "react-dom";
import type { Simulation } from "./client";
import type { Algorithm } from "./checkpoints";

export type TestLaunch = {
  checkpoint?: Algorithm;
  safety?: boolean;
  file?: Simulation["file"];
};

// Keep the live world, editor and any browser-only script in this tab. Test
// mode has its own rendering loop, controls and independent validation socket.
export function TestMode({
  client,
  close,
}: {
  client: Simulation;
  close: () => void;
}) {
  const frame = useRef<HTMLIFrameElement>(null);
  useLayoutEffect(() => {
    const child = frame.current!.contentWindow!;
    function receive(event: MessageEvent) {
      if (event.origin !== location.origin || event.source !== child) return;
      if (event.data === "val:close") close();
      if (event.data !== "val:ready") return;
      const launch: TestLaunch = {};
      if (client.latestScene?.algorithm === "custom") {
        if (client.checkpoint) {
          launch.checkpoint = client.checkpoint;
          launch.safety = client.safety;
        } else launch.file = client.file;
      }
      child.postMessage({ type: "val:init", launch }, location.origin);
    }
    window.addEventListener("message", receive);
    return () => window.removeEventListener("message", receive);
  }, [client, close]);
  return createPortal(
    <iframe
      ref={frame}
      className="testMode"
      src="/val/?from=sim"
      title="测试模式"
    />,
    document.body,
  );
}
