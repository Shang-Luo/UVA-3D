import { useRef } from "react";
import { Cpu, LoaderCircle } from "lucide-react";

export type Algorithm = {
  id: string;
  name: string;
  kind: "browser" | "pt" | "py";
  sha256: string;
  imported?: boolean;
  example?: boolean;
  model?: string;
  steps?: number;
  stage?: string;
  action_space?: string;
  max_accel?: number;
  experiment_d?: boolean;
  error?: string;
};

export function accelerationLimit(a?: Algorithm) {
  return a?.action_space === "acceleration_flu_mps2_v1"
    ? a.max_accel
    : undefined;
}

export function isVelocity40(a?: Algorithm) {
  return a?.action_space === "velocity_flu_mps_v1";
}

function controlLabel(a: Algorithm) {
  if (accelerationLimit(a)) return "加速度";
  return isVelocity40(a) ? "速度 · 40 维" : "速度";
}

export function modelInfo(a: Algorithm) {
  const kind =
    a.model === "teacher" ? "教师" : a.model === "student" ? "学生" : "无 GRU";
  return [
    kind,
    controlLabel(a),
    a.experiment_d && "实验 D",
    (a.steps ?? 0).toLocaleString("en-US") + " 步",
  ]
    .filter(Boolean)
    .join(" · ");
}

export function modelOption(a: Algorithm) {
  const label = a.experiment_d ? "速度 · D" : controlLabel(a);
  return [a.name, label, a.sha256.slice(0, 8)].join(" · ");
}

export async function importCheckpoint(file: File): Promise<Algorithm> {
  if (!file.name.toLowerCase().endsWith(".pt"))
    throw Error("请选择 .pt 模型文件");
  if (!file.size) throw Error("模型文件为空");
  if (file.size > 32 * 1024 * 1024) throw Error("模型文件不能超过 32 MiB");
  const res = await fetch("/api/checkpoints", {
    method: "POST",
    headers: {
      "Content-Type": "application/octet-stream",
      "X-Val-Filename": encodeURIComponent(file.name),
    },
    body: file,
    redirect: "error",
  });
  if (!res.ok) {
    const info = await res.json().catch(() => ({}));
    if (res.status === 404 || res.status === 405)
      throw Error(
        "当前服务不支持模型导入，请从项目根目录启动新版 AeroSwarm 并刷新页面",
      );
    throw Error(info.detail || "模型导入失败，请检查服务和文件大小");
  }
  return res.json();
}

export function CheckpointButton({
  disabled,
  loading,
  openFile,
}: {
  disabled: boolean;
  loading: boolean;
  openFile: (file: File) => void;
}) {
  const input = useRef<HTMLInputElement>(null);
  return (
    <>
      <button
        className="sub pt-import"
        type="button"
        onClick={() => input.current?.click()}
        disabled={disabled || loading}
        aria-busy={loading}
        title="仅导入可信的 .pt 模型（最多 32 MiB），权重发送到当前服务并保存在内存中"
      >
        {loading ? <LoaderCircle className="pt-spin" /> : <Cpu />}
        {loading ? "导入中" : "导入 .pt"}
      </button>
      <input
        ref={input}
        aria-label="选择 PyTorch 模型"
        type="file"
        hidden
        accept=".pt"
        disabled={disabled || loading}
        onChange={(e) => {
          const f = e.currentTarget.files?.[0];
          e.currentTarget.value = "";
          if (f) openFile(f);
        }}
      />
    </>
  );
}
