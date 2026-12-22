import { waypoint, type Scene, type V, type Waypoint } from "./types";

export interface Problem {
  format: "aeroswarm.problem";
  version: 1;
  title: string;
  description?: string;
  start: V;
  ceiling: number;
  obstacles: Scene["obstacles"];
  waypoints: Waypoint[];
}
export type LoadedProblem = { id: string; scene: Scene; problem: Problem };

export function fromScene(
  scene: Scene,
  title: string,
  description = "",
): Problem {
  if (scene.drones.length !== 1 || !scene.waypoints.length)
    throw Error("请保留一架无人机并添加至少一个航点。");
  if (!scene.ceiling?.enabled)
    throw Error("请先在地图编辑中开启禁飞高度并设置高度，再导出题目。");
  return {
    format: "aeroswarm.problem",
    version: 1,
    title: title.trim(),
    description,
    start: scene.drones[0].start,
    ceiling: scene.ceiling.height,
    obstacles: scene.obstacles,
    waypoints: scene.waypoints.map(waypoint),
  };
}

// The preview, editor and WebSocket use the same server-side schema and
// clearance checks. No algorithm, runtime state or sensor overrides in a file.
export async function checkProblem(value: unknown): Promise<LoadedProblem> {
  const res = await fetch("/api/testing/problem", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(value),
  });
  if (!res.ok) {
    const data = await res.json().catch(() => ({}));
    const issue = data.detail?.[0];
    const field = issue?.loc?.slice(1).join(".");
    const reason = issue?.msg?.replace(/^Value error, /, "");
    throw Error(
      ["题目无效", field, reason || "请检查 JSON 格式和版本"]
        .filter(Boolean)
        .join(" · "),
    );
  }
  return res.json();
}

export async function readProblem(file: File) {
  if (file.size > 256 * 1024) throw Error("题目文件不能超过 256 KiB。");
  let data;
  try {
    data = JSON.parse(await file.text());
  } catch {
    throw Error("无法读取题目，请选择 UTF-8 编码的 JSON 文件。");
  }
  if (data?.format !== "aeroswarm.problem" || data?.version !== 1)
    throw Error("请选择 AeroSwarm v1 题目文件。普通场景请在设置中导入。");
  return checkProblem(data);
}
