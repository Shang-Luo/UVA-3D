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
  Radio,
  Plane,
  Upload,
  Download,
  Check,
  MousePointer2,
  Save,
  Undo2,
  ListChecks,
  RotateCw,
  ArrowUpToLine,
  AlertTriangle,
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
  type FlightCeiling,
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
  ceiling,
  selectedCeiling,
  toggleCeiling,
  selectCeiling,
  ceilingIssue,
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
  ceiling: FlightCeiling;
  selectedCeiling: boolean;
  toggleCeiling: () => void;
  selectCeiling: () => void;
  ceilingIssue?: string;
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
      </section>
      <section className="pad ceilingPanel">
        <div className="split">
          <h2>禁飞高度</h2>
          <Switch
            title="禁飞高度"
            on={ceiling.enabled}
            toggle={toggleCeiling}
          />
        </div>
        {ceiling.enabled && (
          <button
            className="ceilingControl"
            aria-pressed={selectedCeiling}
            title="旋转 · 调整禁飞高度"
            onClick={selectCeiling}
          >
            <ArrowUpToLine />
            <strong>{ceiling.height} m</strong>
            <span className="spacer" />
            调整高度 <RotateCw />
          </button>
        )}
        {ceiling.enabled && ceilingIssue && (
          <p role="alert" className="ceilingIssue">
            <AlertTriangle />
            {ceilingIssue}
          </p>
        )}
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
export function CeilingDetails({
  height,
  layerVisible,
  set,
  snap,
  toggle,
}: {
  height: number;
  layerVisible: boolean;
  set: (height: number) => void;
  snap: boolean;
  toggle: () => void;
}) {
  return (
    <section className="pad scroll">
      <h2>禁飞高度</h2>
      <div className="fields">
        <Num
          label="高度 Z"
          n={height}
          set={set}
          min={0.4}
          max={60}
          step={0.01}
          rejectInvalid
        />
      </div>
      {layerVisible ? (
        <div className="setting split">
          拖动吸附 · 2 m
          <Switch title="拖动时吸附到 2 米倍数" on={snap} toggle={toggle} />
        </div>
      ) : (
        <p>可直接输入高度。在「显示图层」中开启「禁飞高度」即可恢复 Z 箭头。</p>
      )}
      <p>全图生效。无人机中心、起点和航点的高度不能超过设定值。</p>
      <p>高度范围为 0.4 至 60 m。按 Ctrl + Z 撤销。</p>
    </section>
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
        进入中途点半径后自动切换。飞到降落区上方后，平台接管下降，落稳 1
        秒后有后续航点时自动起飞。
      </p>
      {cfg.waypoints.map((w, i) => (
        <button
          className={"listitem " + (i === index ? "picked" : "")}
          key={i}
          onClick={() => select(i)}
        >
          <strong>{String(i + 1).padStart(2, "0")}</strong>
          {waypoint(w).kind === "land" ? "降落点" : "中途点"}
          <small>R {waypoint(w).radius.toFixed(2)} m</small>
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
  const label = solo ? "单机信标导航" : "自定义 Python 算法";
  function update(point: Waypoint) {
    set({
      ...s,
      waypoints: s.waypoints.map((old, j) => (j === i ? point : old)),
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
                  ? "检查航点净空…"
                  : !clearance.valid
                    ? "航点净空不足"
                    : clearance.limited
                      ? "移动受限"
                      : "航点净空充足"}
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
            <small>仅检查该点的机体占用空间，飞行路径由算法规划。</small>
          </div>
          <h4>航点 {i + 1} · 位置</h4>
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
          <Position
            ground={info.kind === "land"}
            v={info.position}
            set={(position: V) => update({ ...info, position })}
          />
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
              ? "平台在降落区内控制触地。有下一航点时自动起飞。"
              : "进入以此点为中心的球形范围即通过。"}
          </p>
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
      {solo ? (
        <Num
          label="巡航速度"
          n={s.cruise}
          unit="m/s"
          set={(cruise) => set({ ...s, cruise })}
          min={0.1}
          max={2}
        />
      ) : (
        <p>脚本根据当前信标和传感器输出速度。平台自动切换航点、降落和复飞。</p>
      )}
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
      <button className="primary block" onClick={() => save(s, i)}>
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
        {(["beacon", "custom"] as const).map((key) => {
          const beacon = key === "beacon";
          return (
            <button
              key={key}
              aria-pressed={algo === key}
              className={"choice " + (algo === key ? "picked" : "")}
              onClick={() => {
                choose(key);
                setErr("");
              }}
            >
              {beacon ? <Radio /> : <FileCode2 />}
              <span>
                {beacon ? "单机信标导航" : "自定义 Python 算法"}
                <small>
                  {beacon
                    ? "当前信标 + 激光雷达 · 三维避障 · 限速 2 m/s"
                    : "当前信标 + 传感器 · 10 Hz 速度控制 · 支持多机"}
                </small>
              </span>
              {algo === key && <Check />}
            </button>
          );
        })}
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
                e.target.value = "";
                if (!f.name.toLowerCase().endsWith(".py") || f.size > 200000) {
                  setErr("请选择不超过 200 KB 的 Python 文件");
                  return;
                }
                setFile({ code: await f.text(), name: f.name });
                setErr("");
                choose("custom");
              }}
            />
          </label>
          <a className="sub" href="/api/example?name=waypoint" download>
            <Download />
            航点示例
          </a>
        </div>
        {err && <p className="red">{err}</p>}
        {algo === "custom" &&
          (file ? (
            <details className="apiHelp">
              <summary title={file.name}>{file.name}</summary>
              <pre>{file.code}</pre>
            </details>
          ) : (
            <p>请导入单个 .py 文件。可下载示例，在「空白网格」试飞。</p>
          ))}
        <details className="apiHelp">
          <summary>Python 接口说明</summary>
          <p>
            导航时每 0.1 个仿真秒调用一次 step(state)。每架无人机仅提供
            id、sensors、samples 和当前信标
            beacon。脚本无法直接读取地图、绝对位置或完整航线。
          </p>
          <pre>{`from math import hypot

def step(state):
    d = state["drones"][0]
    b = d["beacon"]
    if not b:
        return {}
    x, y, z = b["relative"]
    if b["kind"] == "land":
        z = 0
    k = max(1, hypot(x, y, z))
    v = [x / k, y / k, z / k]
    return {d["id"]: {"velocity": v}}`}</pre>
          <p>
            上例只跟踪单机信标。请在空白网格试飞。可下载「航点示例」查看雷达刹停逻辑。
          </p>
          <p>
            beacon 包含相对机身的 relative、类型 kind 和范围半径
            radius。无目标时为 None。雷达 points
            与速度均按东、北、上排列，单位分别为 m、m/s。
          </p>
          <p>
            脚本负责寻路与避障。进入中途点球体后自动切换，飞到降落区上方后平台接管制动和下降。落稳
            1 秒后，若有后续航点则自动复飞。接管期间该机的速度指令不生效。
          </p>
        </details>
        <p>
          仅导入可信脚本。Python 在浏览器内运行，支持标准库。刷新后需重新导入。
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
            client.file = file;
            apply({
              ...cfg,
              algorithm: algo,
              cruise: algo === "beacon" ? Math.min(2, cfg.cruise) : cfg.cruise,
            });
          }}
        >
          应用并重置仿真
        </button>
      </footer>
    </Modal>
  );
}
