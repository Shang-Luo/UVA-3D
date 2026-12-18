import {
  useLayoutEffect,
  useRef,
  useState,
  type PointerEvent,
  type CSSProperties,
} from "react";
import {
  Grid3X3,
  LockKeyhole,
  Move3D,
  Rotate3D,
  Magnet,
  RotateCw,
  Scaling,
  Ruler,
  ArrowUpFromLine,
} from "lucide-react";
import {
  AXES,
  dragPosition,
  axisDistance,
  projectAxes,
  slots,
  type Handle,
} from "./waypoint-drag";
import {
  containerPose,
  planes,
  projectRings,
  ringAngle,
  pickRing,
  turn,
  wrap,
  type RingPoint,
} from "./container";
import {
  cornerAxes,
  dimensions,
  modelAnchors,
  resizeCorner,
} from "./placement";
import { waypoint, kinds, type Scene, type V } from "./types";
import { projectCeiling } from "./ceiling";
import type { World } from "./world";

export type ToolMode = "translate" | "rotate" | "resize";
type Mode = ToolMode | "waypoint" | "ceiling";
type Drag = {
  pointer: number;
  axis: number;
  x: number;
  y: number;
  initial: Scene;
  snap: boolean;
  input:
    | { kind: "move"; handle: Handle }
    | { kind: "turn"; ring: RingPoint[]; angle: number; delta: number };
};
function target(scene: Scene, mode: Mode, index: number) {
  if (mode === "waypoint") return waypoint(scene.waypoints[index]);
  if (mode === "ceiling")
    return {
      kind: "ceiling" as const,
      position: [0, 0, scene.ceiling!.height] as V,
    };
  const o = scene.obstacles[index];
  return { kind: "container" as const, position: [o.x, o.y, o.z] as V };
}

export function TransformTools({
  world,
  index,
  scene,
  mode,
  snap,
  preview,
  movePoint,
  save,
  selectCeiling,
}: {
  world: World;
  index: number;
  scene: Scene;
  mode: Mode;
  snap: boolean;
  preview: (s: Scene) => void;
  movePoint: (
    initial: Scene,
    candidate: Scene,
    axis: number,
    snap: boolean,
    finish: boolean,
  ) => void;
  save: (s: Scene) => void;
  selectCeiling?: () => void;
}) {
  const root = useRef<HTMLDivElement>(null);
  const drag = useRef<Drag | null>(null);
  const [active, setActive] = useState(-1);
  const [hover, setHover] = useState(-1);
  const point = target(scene, mode, index);
  const handles = useRef<Handle[]>([]);
  const rings = useRef<RingPoint[][]>([]);
  const rotating = mode === "rotate";
  const resizing = mode === "resize";
  const [corner, setCorner] = useState(5);
  const object = scene.obstacles[index];
  useLayoutEffect(() => {
    if (!rotating) return;
    world.rotationRings.object = object;
    world.rotationRings.highlight = active >= 0 ? active : hover;
    world.dirty = true;
    return () => {
      world.rotationRings.object = undefined;
      world.dirty = true;
    };
  }, [world, object, rotating, active, hover]);
  const ceiling = mode === "ceiling";
  const showAxes = !ceiling || !selectCeiling;
  const waypointPosition =
    mode === "waypoint" || ceiling ? point.position : undefined;

  useLayoutEffect(() => {
    const el = root.current!;
    const vertices = resizing ? modelAnchors(object) : undefined;
    const directions = resizing ? cornerAxes(object, corner) : undefined;
    const origin =
      vertices?.[corner] ?? waypointPosition ?? containerPose(object).center;
    const project = () => {
      const { clientWidth: w, clientHeight: h } = world.host;
      const projected = ceiling
        ? projectCeiling(world.camera, world.orbit.target, origin[2], w, h)
        : projectAxes(world.camera, origin, w, h, directions);
      el.hidden = !projected;
      if (!projected) return;
      el.style.transform =
        "translate(" + projected.x + "px," + projected.y + "px)";
      if (vertices) {
        el.querySelectorAll<HTMLButtonElement>(".cornerHandle").forEach(
          (button, i) => {
            const location = projectAxes(world.camera, vertices[i], w, h);
            button.hidden = !location;
            if (location) {
              button.style.left = location.x - projected.x + "px";
              button.style.top = location.y - projected.y + "px";
            }
          },
        );
      }
      if (rotating) {
        rings.current = projectRings(world.camera, object, w, h);
        rings.current.forEach((ring, i) => {
          const path =
            "M" +
            ring
              .map(
                ([x, y]) =>
                  (x - projected.x).toFixed(2) +
                  "," +
                  (y - projected.y).toFixed(2),
              )
              .join("L") +
            "Z";
          el.querySelectorAll('[data-ring="' + i + '"] path').forEach((p) =>
            p.setAttribute("d", path),
          );
        });
      } else {
        handles.current = projected.handles;
        el.querySelectorAll<HTMLButtonElement>(".axisHandle").forEach(
          (button, i) => {
            const { angle, segment } = projected.handles[ceiling ? 2 : i];
            button.dataset.segment = segment;
            button.style.setProperty("--axis-angle", angle + "rad");
          },
        );
      }
    };
    world.projectSelection = project;
    project();
    return () => {
      world.projectSelection = undefined;
    };
  }, [
    world,
    object,
    waypointPosition,
    rotating,
    resizing,
    corner,
    ceiling,
    showAxes,
  ]);

  function release() {
    drag.current = null;
    world.axisDragging = false;
    world.orbit.enabled = true;
    setActive(-1);
  }
  function cancel() {
    if (!drag.current) return;
    preview(drag.current.initial);
    release();
  }
  useLayoutEffect(() => {
    const escape = (e: KeyboardEvent) => {
      if (e.key === "Escape" && drag.current) {
        e.preventDefault();
        e.stopImmediatePropagation();
        cancel();
      }
    };
    window.addEventListener("blur", cancel);
    window.addEventListener("keydown", escape, true);
    return () => {
      window.removeEventListener("blur", cancel);
      window.removeEventListener("keydown", escape, true);
      world.axisDragging = false;
      world.orbit.enabled = true;
    };
  }, [world, preview]);

  function angleAt(e: PointerEvent, ring: RingPoint[], last?: number) {
    const rect = world.host.getBoundingClientRect();
    return ringAngle(ring, e.clientX - rect.left, e.clientY - rect.top, last);
  }
  function hitAxis(e: PointerEvent) {
    const rect = world.host.getBoundingClientRect();
    const x = e.clientX - rect.left,
      y = e.clientY - rect.top;
    return (
      world.rotationRings.pick(
        world.camera,
        (2 * x) / rect.width - 1,
        1 - (2 * y) / rect.height,
      ) ?? pickRing(rings.current, x, y)
    );
  }
  function start(e: PointerEvent, axis: number) {
    if (e.button !== 0 || drag.current) return;
    e.preventDefault();
    e.currentTarget.setPointerCapture(e.pointerId);
    if (rotating) axis = hitAxis(e);
    const ring = rings.current[axis];
    drag.current = {
      pointer: e.pointerId,
      axis,
      x: e.clientX,
      y: e.clientY,
      initial: scene,
      snap,
      input: rotating
        ? { kind: "turn", ring, angle: angleAt(e, ring), delta: 0 }
        : { kind: "move", handle: handles.current[axis] },
    };
    world.axisDragging = true;
    world.orbit.enabled = false;
    setActive(axis);
  }

  function move(e: PointerEvent, finish = false) {
    const d = drag.current;
    if (!d || d.pointer !== e.pointerId) return;
    const { input, initial, axis } = d;
    let next = initial;
    if (input.kind === "turn") {
      const now = angleAt(e, input.ring, input.angle);
      input.delta += wrap(now - input.angle);
      input.angle = now;
      const obstacles = initial.obstacles.slice();
      const old = obstacles[index];
      const rotation = [...(old.rotation ?? [0, 0, 0])] as V;
      const value = turn(rotation[axis], input.delta, d.snap);
      if (value !== rotation[axis]) {
        rotation[axis] = value;
        obstacles[index] = { ...old, rotation };
        next = { ...initial, obstacles };
      }
    } else if (resizing) {
      const old = initial.obstacles[index];
      const value = resizeCorner(
        old,
        corner,
        axis,
        axisDistance(input.handle, e.clientX - d.x, e.clientY - d.y),
        d.snap,
      );
      if (value !== old) {
        const obstacles = initial.obstacles.slice();
        obstacles[index] = value;
        next = { ...initial, obstacles };
      }
    } else {
      const orig = target(initial, mode, index);
      const position = dragPosition(
        orig,
        axis,
        input.handle,
        e.clientX - d.x,
        e.clientY - d.y,
        d.snap,
      );
      if (position[axis] !== orig.position[axis]) {
        if (ceiling) {
          next = {
            ...initial,
            ceiling: { enabled: true, height: position[2] },
          };
        } else if (mode === "waypoint") {
          const waypoints = initial.waypoints.slice();
          const old = waypoints[index];
          waypoints[index] = Array.isArray(old)
            ? position
            : { ...old, position };
          next = { ...initial, waypoints };
        } else {
          const obstacles = initial.obstacles.slice();
          const [x, y, z] = position;
          obstacles[index] = { ...obstacles[index], x, y, z };
          next = { ...initial, obstacles };
        }
      }
    }
    if (mode === "waypoint") {
      if (finish) release();
      movePoint(initial, next, axis, d.snap, finish);
      return;
    }
    preview(next);
    if (finish) {
      release();
      if (next !== initial) save(next);
    }
  }
  const events = (i: number) => ({
    onPointerDown: (e: PointerEvent) => start(e, i),
    onPointerMove: (e: PointerEvent) => move(e),
    onPointerUp: (e: PointerEvent) => move(e, true),
    onPointerCancel: cancel,
    onLostPointerCapture: (e: PointerEvent) => {
      if (e.pointerId === drag.current?.pointer) cancel();
    },
  });
  return (
    <div
      ref={root}
      className="axisOrigin"
      data-active={active}
      data-resize={resizing}
    >
      {rotating ? (
        <svg className="turnRings" aria-label={kinds[object.kind] + "旋转环"}>
          {planes.map((plane, i) => (
            <g
              key={plane}
              data-ring={i}
              className={"axis" + AXES[i]}
              data-dragging={active === i}
            >
              <path
                className="ringHit"
                data-plane={plane}
                aria-label={plane + " 平面绕 " + AXES[i] + " 轴旋转"}
                {...events(i)}
                onPointerEnter={(e) => setHover(hitAxis(e))}
                onPointerMove={(e) =>
                  drag.current ? move(e) : setHover(hitAxis(e))
                }
                onPointerLeave={() => setHover(-1)}
              />
            </g>
          ))}
        </svg>
      ) : (
        AXES.map((name, i) => {
          if (!showAxes || (ceiling && i !== 2)) return null;
          const locked = i === 2 && point.kind === "land";
          return (
            <button
              key={name}
              className={"axisHandle axis" + name}
              disabled={locked}
              data-axis={name}
              data-dragging={active === i}
              aria-label={
                ceiling
                  ? "沿 Z 轴调整禁飞高度"
                  : locked
                    ? "降落点 Z 轴已锁定"
                    : resizing
                      ? "沿局部 " + name + " 轴调整尺寸"
                      : "沿 " +
                        name +
                        " 轴移动" +
                        (mode === "waypoint" ? "航点" : kinds[object.kind])
              }
              {...events(i)}
            >
              <svg
                preserveAspectRatio="none"
                viewBox="0 0 74 24"
                aria-hidden="true"
              >
                <path d="M 1,10 H 53 L 51,4 L 73,12 L 51,20 L 53,14 H 1 Z" />
              </svg>
              <span>
                {name}
                {locked && <LockKeyhole />}
              </span>
            </button>
          );
        })
      )}
      {ceiling &&
        (selectCeiling ? (
          <button
            className="ceilingTag"
            title="旋转 · 调整禁飞高度"
            onClick={selectCeiling}
          >
            <RotateCw /> {point.position[2]} m
          </button>
        ) : (
          <span className="ceilingTag">{point.position[2].toFixed(2)} m</span>
        ))}
      {resizing &&
        Array.from({ length: 8 }, (_, i) => (
          <button
            key={"corner" + i}
            className="cornerHandle"
            aria-pressed={corner === i}
            data-fixed={i === (corner ^ 7)}
            data-corner={i}
            title={
              i === (corner ^ 7)
                ? "固定对角点 · 点击切换"
                : "选择顶点 " + (i + 1)
            }
            aria-label={"选择顶点 " + (i + 1)}
            onPointerDown={(e) => {
              if (e.button === 0 && !drag.current) {
                e.preventDefault();
                setCorner(i);
              }
            }}
            onClick={() => {
              if (!drag.current) setCorner(i);
            }}
          >
            {i === (corner ^ 7) && <LockKeyhole />}
          </button>
        ))}
      {active !== -1 && !ceiling && (
        <output>
          {rotating
            ? planes[active] +
              " " +
              (object.rotation?.[active] ?? 0).toFixed(1) +
              "°"
            : resizing
              ? ["宽", "深", "高"][active] +
                " " +
                object[dimensions[active]].toFixed(2) +
                " m"
              : AXES[active] + " " + point.position[active].toFixed(2) + " m"}
        </output>
      )}
    </div>
  );
}

function WheelButton({
  degrees,
  label,
  pressed,
  click,
  Icon,
  hint,
}: {
  degrees: number;
  label: string;
  pressed: boolean;
  click: () => void;
  Icon: typeof Grid3X3;
  hint: string;
}) {
  const timer = useRef<number | undefined>(undefined);
  const [visible, show] = useState(false);
  function hide() {
    window.clearTimeout(timer.current);
    show(false);
  }
  useLayoutEffect(() => {
    window.addEventListener("blur", hide);
    return () => {
      window.clearTimeout(timer.current);
      window.removeEventListener("blur", hide);
    };
  }, []);
  return (
    <div
      className="wheelSlot"
      data-angle={degrees}
      data-left={degrees > 90}
      style={{ "--angle": -degrees + "deg" } as CSSProperties}
    >
      <button
        type="button"
        className="gridSnap"
        aria-label={label}
        aria-pressed={pressed}
        onPointerEnter={(e) => {
          if (e.pointerType === "touch") return;
          window.clearTimeout(timer.current);
          timer.current = window.setTimeout(() => show(true), 250);
        }}
        onPointerLeave={hide}
        onPointerCancel={hide}
        onClick={click}
      >
        <Icon />
        {Icon === RotateCw && <small className="degreeMark">10°</small>}
        {Icon === ArrowUpFromLine && <small className="degreeMark">2m</small>}
        <span role="tooltip" hidden={!visible}>
          {hint}
        </span>
      </button>
    </div>
  );
}

export function ToolWheel({
  mode,
  choose,
  snap,
  angleSnap,
  toggle,
  toggleAngle,
  objectSnap,
  toggleObject,
  canResize,
  sizeSnap,
  toggleSize,
}: {
  mode: Mode | "place" | "object";
  canResize: boolean;
  sizeSnap: boolean;
  toggleSize: () => void;
  objectSnap: boolean;
  toggleObject: () => void;
  choose: (mode: ToolMode) => void;
  snap: boolean;
  angleSnap: boolean;
  toggle: () => void;
  toggleAngle: () => void;
}) {
  if (mode === "ceiling")
    return (
      <div className="waypointWheel" role="group" aria-label="禁飞高度工具">
        <WheelButton
          degrees={slots[0]}
          label="高度吸附（2 米）"
          pressed={snap}
          click={toggle}
          Icon={ArrowUpFromLine}
          hint={(snap ? "关闭" : "开启") + "高度吸附（2 米）"}
        />
      </div>
    );
  if (mode === "place")
    return (
      <div className="waypointWheel" role="group" aria-label="放置工具">
        <WheelButton
          degrees={slots[0]}
          label="地面吸附"
          pressed={snap}
          click={toggle}
          Icon={Grid3X3}
          hint={(snap ? "关闭" : "开启") + "地面吸附"}
        />
        <WheelButton
          degrees={slots[1]}
          label="模型吸附"
          pressed={angleSnap}
          click={toggleAngle}
          Icon={Magnet}
          hint={(angleSnap ? "关闭" : "开启") + "模型吸附"}
        />
      </div>
    );
  return (
    <div
      className="waypointWheel"
      role="group"
      aria-label={mode === "waypoint" ? "航点工具" : "障碍物工具"}
    >
      {mode !== "waypoint" && (
        <WheelButton
          degrees={slots[2]}
          label="模型吸附"
          pressed={objectSnap}
          click={toggleObject}
          Icon={Magnet}
          hint={(objectSnap ? "关闭" : "开启") + "模型吸附"}
        />
      )}
      {canResize && (
        <>
          <WheelButton
            degrees={slots[6]}
            label="改变大小"
            pressed={mode === "resize"}
            click={() => choose("resize")}
            Icon={Scaling}
            hint="改变大小"
          />
          <WheelButton
            degrees={slots[7]}
            label="尺寸吸附（2 米）"
            pressed={sizeSnap}
            click={toggleSize}
            Icon={Ruler}
            hint={(sizeSnap ? "关闭" : "开启") + "尺寸吸附（2 米）"}
          />
        </>
      )}
      {(mode === "translate" || mode === "rotate" || mode === "resize") && (
        <>
          <WheelButton
            degrees={slots[4]}
            label="平移模式"
            pressed={mode === "translate"}
            click={() => choose("translate")}
            Icon={Move3D}
            hint="平移模式"
          />
          <WheelButton
            degrees={slots[5]}
            label="旋转模式"
            pressed={mode === "rotate"}
            click={() => choose("rotate")}
            Icon={Rotate3D}
            hint="旋转模式"
          />
          <WheelButton
            degrees={slots[1]}
            label="旋转吸附（10°）"
            pressed={angleSnap}
            click={toggleAngle}
            Icon={RotateCw}
            hint={(angleSnap ? "关闭" : "开启") + "旋转吸附（10°）"}
          />
        </>
      )}
      <WheelButton
        degrees={slots[0]}
        label="网格吸附（2 米）"
        pressed={snap}
        click={toggle}
        Icon={Grid3X3}
        hint={(snap ? "关闭" : "开启") + "网格吸附"}
      />
    </div>
  );
}
