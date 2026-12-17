import {
  useLayoutEffect,
  useRef,
  useState,
  type PointerEvent,
  type CSSProperties,
} from "react";
import { Grid3X3, LockKeyhole, Move3D, Rotate3D, Magnet } from "lucide-react";
import {
  AXES,
  dragPosition,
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
import { waypoint, type Scene, type V } from "./types";
import type { World } from "./world";

export type ToolMode = "translate" | "rotate";
type Mode = ToolMode | "waypoint";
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
  save,
}: {
  world: World;
  index: number;
  scene: Scene;
  mode: Mode;
  snap: boolean;
  preview: (s: Scene) => void;
  save: (s: Scene) => void;
}) {
  const root = useRef<HTMLDivElement>(null);
  const drag = useRef<Drag | null>(null);
  const [active, setActive] = useState(-1);
  const [hover, setHover] = useState(-1);
  const point = target(scene, mode, index);
  const handles = useRef<Handle[]>([]);
  const rings = useRef<RingPoint[][]>([]);
  const rotating = mode === "rotate";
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
  const waypointPosition = mode === "waypoint" ? point.position : undefined;

  useLayoutEffect(() => {
    const el = root.current!;
    const origin = waypointPosition ?? containerPose(object).center;
    const project = () => {
      const { clientWidth: w, clientHeight: h } = world.host;
      const projected = projectAxes(world.camera, origin, w, h);
      el.hidden = !projected;
      if (!projected) return;
      el.style.transform =
        "translate(" + projected.x + "px," + projected.y + "px)";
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
        projected.handles.forEach(({ angle, segment }, i) => {
          const button = el.children[i] as HTMLButtonElement;
          button.dataset.segment = segment;
          button.style.setProperty("--axis-angle", angle + "rad");
        });
      }
    };
    world.projectSelection = project;
    project();
    return () => {
      world.projectSelection = undefined;
    };
  }, [world, object, waypointPosition, rotating]);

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
        if (mode === "waypoint") {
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
    <div ref={root} className="axisOrigin" data-active={active}>
      {rotating ? (
        <svg className="turnRings" aria-label="集装箱旋转环">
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
          const locked = i === 2 && point.kind === "land";
          return (
            <button
              key={name}
              className={"axisHandle axis" + name}
              disabled={locked}
              data-axis={name}
              data-dragging={active === i}
              aria-label={
                locked
                  ? "降落点 Z 轴已锁定"
                  : "沿 " +
                    name +
                    " 轴移动" +
                    (mode === "waypoint" ? "航点" : "集装箱")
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
      {active !== -1 && (
        <output>
          {rotating
            ? planes[active] +
              " " +
              (object.rotation?.[active] ?? 0).toFixed(1) +
              "°"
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
}: {
  mode: Mode | "place";
  choose: (mode: ToolMode) => void;
  snap: boolean;
  angleSnap: boolean;
  toggle: () => void;
  toggleAngle: () => void;
}) {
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
      aria-label={mode === "waypoint" ? "航点工具" : "集装箱工具"}
    >
      {mode !== "waypoint" && (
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
            Icon={Magnet}
            hint={(angleSnap ? "关闭" : "开启") + "旋转吸附"}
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
