import { useState } from "react";
import {
  Box,
  Cylinder,
  Mountain,
  Container,
  MoveUp,
  MoveDown,
  Trash2,
  Plus,
  FileCode2,
  Waypoints,
  Radio,
  Route,
  Plane,
  Upload,
  Download,
  Check,
  MousePointer2,
  Save,
  Undo2,
  ListChecks,
} from "lucide-react";
import { Modal, Num, Position, Switch } from "./ui";
import {
  kinds,
  waypoint,
  type Waypoint,
  droneWidth,
  obstacleSizes as sizes,
  type Scene,
  type Kind,
  type Obstacle,
  type V,
} from "./types";
import type { Clearance } from "./route-check";
import type { Simulation } from "./client";
const icons = {
  box: Box,
  column: Cylinder,
  rock: Mountain,
  container: Container,
};
export function MapList({
  cfg,
  choose,
  tool,
  pick,
  selection,
  multi,
  toggleMulti,
  all,
  clear,
}: {
  cfg: Scene;
  choose: (i: number, additive?: boolean) => void;
  tool: Kind | null;
  pick: (k: Kind | null) => void;
  selection: number[];
  multi: boolean;
  toggleMulti: () => void;
  all: () => void;
  clear: () => void;
}) {
  return (
    <>
      <section className="pad">
        <h2>添加障碍物</h2>
        <div className="toolgrid">
          {(Object.keys(kinds) as Kind[]).map((k) => {
            const Icon = icons[k];
            const { w, d, h } = sizes[k];
            return (
              <button
                title={w + " × " + d + " × " + h + " m"}
                className={tool === k ? "picked" : ""}
                onClick={() => pick(tool === k ? null : k)}
                key={k}
              >
                <Icon />
                {kinds[k]}
              </button>
            );
          })}
        </div>
        <p>含桨机宽 {droneWidth.toFixed(2)} m · 近景网格 2 m</p>
        <p>
          {tool
            ? "点击空地放置" + kinds[tool]
            : "按住 Ctrl / Shift 点击可多选。拖动选中项移动，蓝点标出可对齐的位置。"}
        </p>
      </section>
      <section className="pad scroll">
        <h2>
          障碍物列表 <b>{cfg.obstacles.length}</b>
        </h2>
        <div className="mapActions">
          <button aria-pressed={multi} onClick={toggleMulti}>
            <ListChecks />
            多选
          </button>
          <button disabled={!cfg.obstacles.length} onClick={all}>
            全选
          </button>
          <button
            disabled={!cfg.obstacles.length}
            onClick={clear}
            title="清空障碍物"
          >
            <Trash2 />
            清空
          </button>
        </div>
        {cfg.obstacles.map((o, i) => {
          const Icon = icons[o.kind];
          return (
            <button
              className={"listitem " + (selection.includes(i) ? "picked" : "")}
              aria-pressed={selection.includes(i)}
              key={o.id}
              onClick={(e) => choose(i, e.ctrlKey || e.shiftKey || e.metaKey)}
            >
              <Icon />
              {kinds[o.kind]}
              <small>{o.id}</small>
            </button>
          );
        })}
      </section>
    </>
  );
}
export function MapDetails({
  item: o,
  resizing,
  count,
  placing,
  set,
  save,
  remove,
}: {
  item?: Obstacle;
  resizing: boolean;
  count: number;
  placing: Kind | null;
  set: (o: Obstacle) => void;
  save: (o: Obstacle) => void;
  remove: () => void;
}) {
  if (placing)
    return (
      <section className="pad scroll">
        <h2>放置{kinds[placing]}</h2>
        <p>移动鼠标预览，单击确认，按 Esc 取消。</p>
        <h4>翻转预览</h4>
        <p>W、A、S、D 分别向前、左、后、右翻转 90°。</p>
        <h4>地面吸附</h4>
        <p>蓝点标出附近的 2 米网格交点。</p>
        <h4>模型吸附</h4>
        <p>
          只显示视线内的顶点。圆柱体和岩柱使用底部中心。矩形面四角都可见时，移到面中心
          50 像素内可吸附到浅蓝点。
        </p>
        <p>吸附范围为鼠标指向位置周围 10 米。模型底部中心会对齐到吸附点。</p>
      </section>
    );
  if (count > 1)
    return (
      <section className="pad">
        <h2>已选 {count} 个障碍物</h2>
        <p>
          拖动任一选中模型可整体移动。按住 Alt 暂停吸附。WASD 让每个模型各自翻转
          90°。
        </p>
        <p>Delete 或 Backspace 删除，Ctrl + Z 撤销。点击空地取消选择。</p>
        <button className="danger block" onClick={remove}>
          <Trash2 />
          删除选中项
        </button>
      </section>
    );
  if (!o)
    return (
      <section className="pad">
        <h2>障碍物属性</h2>
        <p className="row">
          <MousePointer2 />
          请选中一个障碍物
        </p>
      </section>
    );
  const round = o.kind === "rock" || o.kind === "column";
  return (
    <section className="pad scroll">
      <h2>
        {kinds[o.kind]} · {o.id}
      </h2>
      <p>
        {resizing
          ? "点选顶点，沿红、绿、蓝箭头调整宽、深、高。橙色锁标出固定的对角点。左下角的尺子可开启 2 米尺寸吸附。"
          : "拖动模型移动，按住 Alt 暂停吸附。WASD 翻转，Delete 删除。"}
      </p>
      <h4>水平中心与底部高度</h4>
      <Position
        min={0}
        v={[o.x, o.y, o.z]}
        set={([x, y, z]) => set({ ...o, x, y, z })}
      />
      {!round && (
        <>
          <h4>旋转角度</h4>
          <div className="fields">
            {["X", "Y", "Z"].map((name, i) => (
              <Num
                key={name}
                n={o.rotation?.[i] ?? 0}
                label={name}
                unit="°"
                min={-360}
                max={360}
                step={1}
                rejectInvalid
                set={(v) => {
                  const rotation = [...(o.rotation ?? [0, 0, 0])] as V;
                  rotation[i] = v;
                  set({ ...o, rotation });
                }}
              />
            ))}
          </div>
          <p className="planeKey">
            <span>YOZ · X</span>
            <span>ZOX · Y</span>
            <span>XOY · Z</span>
          </p>
        </>
      )}
      <h4>几何尺寸</h4>
      <div className="fields">
        {(["w", "d", "h"] as const)
          .filter((k) => !round || k !== "d")
          .map((k) => (
            <Num
              key={k}
              step={0.01}
              label={{ w: round ? "直径" : "宽度", h: "高度", d: "深度" }[k]}
              min={0.1}
              max={80}
              n={o[k]}
              set={(v) =>
                set(
                  round && k === "w" ? { ...o, w: v, d: v } : { ...o, [k]: v },
                )
              }
            />
          ))}
      </div>
      <p>
        {round ? "直径" : "宽度"}约为含桨机宽的 {(o.w / droneWidth).toFixed(1)}{" "}
        倍。应用更改会重置飞行时间。
      </p>
      <div className="actions">
        <button className="danger" onClick={remove}>
          <Trash2 />
          删除
        </button>
        <button className="primary" onClick={() => save(o)}>
          <Save />
          应用更改
        </button>
      </div>
    </section>
  );
}
export function RouteList({
  cfg,
  index,
  select,
  add,
}: {
  cfg: Scene;
  index: number;
  select: (i: number) => void;
  add: () => void;
}) {
  return (
    <section className="pad scroll">
      <div className="split">
        <h2>
          任务航点 <b>{cfg.waypoints.length}</b>
        </h2>
        <button className="ico" title="添加航点" onClick={add}>
          <Plus />
        </button>
      </div>
      <p>
        选中航点后可沿箭头拖动。单击地面取消选中，再次单击添加航点。右上角网格按钮可开启
        2 米吸附。
        {cfg.algorithm === "beacon"
          ? "中途点进入半径后切换。降落点落稳 1 秒，有后续航点时自动起飞。"
          : "编队以领机为基准保持初始间距。"}
      </p>
      {cfg.waypoints.map((w, i) => (
        <button
          className={"listitem " + (i === index ? "picked" : "")}
          key={i}
          onClick={() => select(i)}
        >
          <strong>{String(i + 1).padStart(2, "0")}</strong>
          {cfg.algorithm === "beacon"
            ? waypoint(w).kind === "land"
              ? "降落点"
              : "中途点"
            : "航点 " + (i + 1)}
          <small>
            {cfg.algorithm === "beacon"
              ? "R " + waypoint(w).radius.toFixed(2)
              : waypoint(w).position[2].toFixed(1)}{" "}
            m
          </small>
        </button>
      ))}
    </section>
  );
}
export function RouteDetails({
  cfg: s,
  set,
  i,
  clearance,
  save,
}: {
  clearance?: Clearance;
  cfg: Scene;
  set: (s: Scene) => void;
  i: number;
  save: (cfg: Scene, i: number) => void;
}) {
  const w = s.waypoints[i];
  const solo = s.algorithm === "beacon";
  const info = w && waypoint(w);
  const label = solo
    ? "单机信标导航"
    : s.algorithm === "avoid"
      ? "编队避障"
      : "编队巡航";
  function update(point: Waypoint) {
    set({
      ...s,
      waypoints: s.waypoints.map((old, j) =>
        j === i ? (solo ? point : point.position) : old,
      ),
    });
  }
  function move(j: number) {
    const waypoints = s.waypoints.slice();
    waypoints.splice(i, 1);
    waypoints.splice(j, 0, w);
    save({ ...s, waypoints }, j);
  }
  return (
    <section className="pad scroll">
      <h2>航线设置</h2>
      {!w && <p>点击场景中的航点编号或左侧列表，选择要编辑的航点。</p>}
      {w && (
        <>
          <div
            className="clearance"
            role="status"
            data-state={
              !clearance
                ? "pending"
                : !clearance.valid
                  ? "invalid"
                  : clearance.limited
                    ? "limited"
                    : "valid"
            }
          >
            <div className="row">
              <Plane />
              <strong>
                {!clearance
                  ? "检查航线中…"
                  : !clearance.valid
                    ? "航线受阻"
                    : clearance.limited
                      ? "移动受限"
                      : "航线净空检查通过"}
              </strong>
            </div>
            {clearance && (
              <small>
                {clearance.reason ||
                  clearance.centers.length +
                    " 架 · 单机净空半径 " +
                    clearance.radius.toFixed(2) +
                    " m"}
              </small>
            )}
            {clearance?.approach != null && (
              <small>
                着陆通道 · 进场高度 {clearance.approach.toFixed(2)} m
              </small>
            )}
          </div>
          <h4>航点 {i + 1} · 位置</h4>
          {solo && (
            <div className="pointKinds" role="group" aria-label="航点类型">
              {(["transit", "land"] as const).map((kind) => (
                <button
                  key={kind}
                  aria-pressed={info.kind === kind}
                  onClick={() => {
                    if (kind !== info.kind)
                      update({
                        ...info,
                        kind,
                        position: [
                          info.position[0],
                          info.position[1],
                          kind === "land" ? 0 : s.drones[0].start[2],
                        ],
                        radius: kind === "land" ? 1.2 : 0.4,
                      });
                  }}
                >
                  {kind === "land" ? "降落点" : "中途点"}
                </button>
              ))}
            </div>
          )}
          <Position
            ground={info.kind === "land"}
            v={info.position}
            set={(position: V) => update({ ...info, position })}
          />
          {solo && (
            <>
              <Num
                label="范围半径"
                min={0.1}
                max={20}
                step={0.05}
                n={info.radius}
                set={(radius) => update({ ...info, radius })}
              />
              <p>
                {info.kind === "land"
                  ? "地面高度 0 m，需在圆内触地。"
                  : "进入以此点为中心的球形范围即通过。"}
              </p>
            </>
          )}
          <div className="actions">
            <button
              className="sub"
              onClick={() => move(i - 1)}
              disabled={i === 0}
            >
              <MoveUp />
              上移
            </button>
            <button
              className="sub"
              disabled={i >= s.waypoints.length - 1}
              onClick={() => move(i + 1)}
            >
              <MoveDown />
              下移
            </button>
            <button
              className="danger"
              onClick={() =>
                save(
                  { ...s, waypoints: s.waypoints.filter((_, j) => j !== i) },
                  Math.max(0, i - 1),
                )
              }
              title="删除航点"
            >
              <Trash2 />
            </button>
          </div>
        </>
      )}
      <h4>{label}</h4>
      <Num
        label="巡航速度"
        n={s.cruise}
        unit="m/s"
        set={(cruise) => set({ ...s, cruise })}
        min={0.1}
        max={solo ? 2 : 10}
      />
      <div className="split setting">
        循环执行
        <Switch
          title="循环执行"
          on={s.loop}
          toggle={() => set({ ...s, loop: !s.loop })}
        />
      </div>
      <p>
        坐标为东、北、上方向的米数。应用后将使用
        {label}并重置仿真。
      </p>
      <button
        className="primary block"
        onClick={() =>
          save(
            {
              ...s,
              algorithm: solo
                ? "beacon"
                : s.algorithm === "avoid"
                  ? "avoid"
                  : "formation",
            },
            i,
          )
        }
      >
        <Check />
        应用航线
      </button>
    </section>
  );
}
export function Algorithms({
  cfg,
  client,
  apply,
  close,
}: {
  cfg: Scene;
  client: Simulation;
  apply: (s: Scene) => void;
  close: () => void;
}) {
  const [algo, choose] = useState(cfg.algorithm),
    [file, setFile] = useState(client.file),
    [err, setErr] = useState("");
  return (
    <Modal title="算法管理" close={close}>
      <div className="body">
        {(["formation", "avoid", "beacon", "hover", "custom"] as const).map(
          (k, i) => {
            const Icon = [Waypoints, Route, Radio, Plane, FileCode2][i];
            return (
              <button
                key={k}
                className={"choice " + (algo === k ? "picked" : "")}
                onClick={() => choose(k)}
              >
                <Icon />
                <span>
                  {
                    [
                      "编队巡航",
                      "编队避障",
                      "单机信标导航",
                      "定点悬停",
                      file?.name || "自定义 Python 算法",
                    ][i]
                  }
                  <small>
                    {
                      [
                        "保持队形直飞航点，不主动避障",
                        "按静态地图规划整队绕行路线，限速 3 m/s",
                        "仅用当前信标与激光雷达寻路，限速 2 m/s",
                        "速度指令归零，保持悬停",
                        "调用 step(state)，每秒更新 10 次",
                      ][i]
                    }
                  </small>
                </span>
                {algo === k && <Check />}
              </button>
            );
          },
        )}
        <div className="actions">
          <label className="sub">
            <Upload />
            导入 .py 文件
            <input
              hidden
              type="file"
              accept=".py"
              onChange={async (e) => {
                const f = e.target.files?.[0];
                if (!f) return;
                if (!f.name.endsWith(".py") || f.size > 200000) {
                  setErr("请选择小于 200 KB 的 Python 文件");
                  return;
                }
                setFile({ code: await f.text(), name: f.name });
                setErr("");
                choose("custom");
              }}
            />
          </label>
          <a className="sub" href="/api/example" download>
            <Download />
            示例算法
          </a>
        </div>
        {err && <p className="red">{err}</p>}
        {file && algo === "custom" && <pre>{file.code}</pre>}
        <p>
          在浏览器中使用 Pyodide 运行，仅导入可信的单文件脚本。支持 Python
          标准库。自定义算法刷新后需重新导入。
        </p>
      </div>
      <footer>
        <button className="sub" onClick={close}>
          <Undo2 />
          取消
        </button>
        <button
          className="primary"
          disabled={algo === "custom" && !file}
          onClick={() => {
            if (algo === "beacon" && cfg.drones.length !== 1)
              return setErr(
                "请保留一架无人机，或从场景菜单加载「单机信标导航」。",
              );
            if (
              algo === "beacon" &&
              (!cfg.drones[0].sensors.lidar.enabled ||
                cfg.drones[0].sensors.lidar.hz < 5)
            )
              return setErr("请先启用至少 5 Hz 的激光雷达。");
            if (
              algo !== "beacon" &&
              cfg.waypoints.some((w) => waypoint(w).kind === "land")
            )
              return setErr("其它算法不支持自动着陆，请先将降落点改为中途点。");
            client.file = file;
            apply({
              ...cfg,
              algorithm: algo,
              cruise: algo === "beacon" ? Math.min(2, cfg.cruise) : cfg.cruise,
              waypoints:
                algo === "beacon"
                  ? cfg.waypoints.map(waypoint)
                  : cfg.waypoints.map((w) => waypoint(w).position),
            });
          }}
        >
          应用并重置仿真
        </button>
      </footer>
    </Modal>
  );
}
