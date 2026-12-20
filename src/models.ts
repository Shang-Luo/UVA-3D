import * as T from "three";
import { cuboid, placeObstacle } from "./container.ts";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import {
  MAP_HALF,
  airframe as spec,
  type Obstacle,
  type Scene,
} from "./types.ts";
type G = T.Group;
type C = string | number;
export function random(seed: number) {
  return () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
}
function add(
  g: G,
  geo: T.BufferGeometry,
  c: C,
  x: number,
  y: number,
  z: number,
) {
  const obj = new T.Mesh(
    geo,
    new T.MeshStandardMaterial({ color: c, roughness: 0.75 }),
  );
  obj.position.set(x, y, z);
  g.add(obj);
  return obj;
}
function box(
  g: G,
  c: C,
  x: number,
  y: number,
  z: number,
  w: number,
  h: number,
  d: number,
  r = 0,
) {
  return add(
    g,
    r ? new RoundedBoxGeometry(w, h, d, 1, r) : new T.BoxGeometry(w, h, d),
    c,
    x,
    y,
    z,
  );
}
function rod(
  g: G,
  c: C,
  x: number,
  y: number,
  z: number,
  r: number,
  h: number,
  n = 16,
  b = r,
) {
  return add(g, new T.CylinderGeometry(r, b, h, n), c, x, y, z);
}
function beam(g: G, c: C, from: number[], to: number[], r: number) {
  const a = new T.Vector3(...from),
    b = new T.Vector3(...to),
    mid = a.clone().lerp(b, 0.5);
  const m = rod(g, c, mid.x, mid.y, mid.z, r, b.distanceTo(a), 8);
  m.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), b.sub(a).normalize());
  return m;
}
// Bake the small, differently coloured details into a single draw call.
function bake(g: G, flat = false) {
  const list: T.BufferGeometry[] = [];
  g.updateMatrixWorld();
  g.traverse((o) => {
    if (!(o instanceof T.Mesh)) return;
    const geo: T.BufferGeometry = o.geometry.index
      ? o.geometry.toNonIndexed()
      : o.geometry;
    geo.applyMatrix4(o.matrixWorld);
    geo.deleteAttribute("uv");
    if (flat) geo.computeVertexNormals();
    const rgb = new Float32Array(geo.attributes.position.count * 3);
    for (let i = 0; i < rgb.length; i += 3) o.material.color.toArray(rgb, i);
    geo.setAttribute("color", new T.BufferAttribute(rgb, 3));
    list.push(geo);
  });
  const mesh = new T.Mesh(
    mergeGeometries(list),
    new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.8 }),
  );
  if (flat) indexDressing(mesh, list);
  mesh.castShadow = mesh.receiveShadow = true;
  return mesh;
}
export function aircraft() {
  // Nose points along local +X in world coordinates.
  const g = new T.Group(),
    group = new T.Group();
  const black = 0x10151c,
    metal = 0x394351,
    silver = 0xd9e1e5,
    white = 0xf2f6f8,
    accent = 0x00d7a1;
  box(g, metal, 0, 0, 0, 0.86, 0.24, 0.448, 0.09);
  box(g, black, 0, -0.076, 0, 0.81, 0.17, 0.47, 0.065);
  box(g, silver, -0.015, 0.088, 0, 0.88, 0.17, 0.47, 0.077);
  box(g, white, 0.052, 0.158, 0, 0.59, 0.1, 0.385, 0.05);
  box(g, metal, -0.165, 0.197, 0, 0.23, 0.04, 0.32, 0.025);
  for (let j = 0; j < 4; j++)
    box(g, black, -0.23 + j * 0.044, 0.22, 0, 0.018, 0.01, 0.205);
  box(g, accent, 0.197, 0.21, 0, 0.054, 0.009, 0.345);
  box(g, black, 0.402, 0.018, 0, 0.057, 0.147, 0.34, 0.028);
  box(g, black, 0.277, -0.184, 0, 0.145, 0.15, 0.13, 0.032);
  box(g, metal, 0.32, -0.238, 0, 0.21, 0.178, 0.252, 0.042);
  for (const [x, r, c] of [
    [0.427, 0.083, black],
    [0.45, 0.063, 0x425467],
    [0.465, 0.05, black],
    [0.477, 0.031, 0x376382],
  ]) {
    rod(g, c, x, -0.24, 0, r, 0.027).rotation.z = Math.PI / 2;
  }
  // Top-mounted LiDAR hub at the same elevation as the simulated rays.
  const lidar = spec.lidarHeight / spec.modelScale;
  rod(g, black, 0, lidar - 0.02, 0, 0.094, 0.055);
  rod(g, accent, 0, lidar, 0, 0.096, 0.014);
  rod(g, metal, 0, lidar + 0.016, 0, 0.09, 0.018);
  const offset = spec.motorOffset / spec.modelScale;
  const radius = spec.rotorRadius / spec.modelScale;
  for (const a of [-1, 1]) {
    for (const b of [-1, 1]) {
      const X = a * offset,
        Z = b * offset;
      const arm = box(
        g,
        metal,
        X * 0.74,
        0,
        Z * 0.67,
        0.57,
        0.103,
        0.115,
        0.022,
      );
      arm.rotation.y = -a * b * 0.885;
      box(
        g,
        black,
        X * 0.74,
        -0.046,
        Z * 0.67,
        0.56,
        0.063,
        0.116,
        0.02,
      ).rotation.y = -a * b * 0.885;
      box(
        g,
        silver,
        X * 0.62,
        0.043,
        Z * 0.51,
        0.22,
        0.057,
        0.124,
        0.015,
      ).rotation.y = -a * b * 0.885;
      rod(g, black, X, 0.03, Z, 0.115, 0.175, 16, 0.085);
      rod(g, metal, X, 0.123, Z, 0.106, 0.086);
      rod(g, black, X, 0.166, Z, 0.078, 0.042);
      rod(g, a > 0 ? accent : 0xff4d38, X, -0.04, Z, 0.094, 0.032);
      box(
        g,
        accent,
        X * 0.87,
        0.064,
        Z * 0.83,
        0.032,
        0.014,
        0.117,
      ).rotation.y = -a * b * 0.885;
      beam(
        g,
        black,
        [X * 0.55, -0.07, b * 0.185],
        [X * 0.57, -0.32, b * 0.29],
        0.026,
      );
      beam(
        g,
        black,
        [X * 0.23, -0.07, b * 0.195],
        [X * 0.5, -0.32, b * 0.29],
        0.018,
      );
      rod(g, 0x15191e, X, 0.204, Z, 0.044, 0.068);
      rod(g, silver, X, 0.24, Z, 0.021, 0.011);
      // swept two-blade propellers
      const theta = a * b * 0.46 + a * 0.34 + 0.55,
        propeller = new T.Group();
      for (const s of [-1, 1]) {
        const blade = box(
          propeller,
          0x151a20,
          Math.cos(theta) * 0.209 * s,
          0.198,
          Math.sin(theta) * 0.209 * s,
          0.406,
          0.017,
          0.057,
          0.008,
        );
        blade.rotation.y = -theta - 0.047 * s;
        const stripe = box(
          propeller,
          0xb7c1c5,
          Math.cos(theta) * 0.37 * s,
          0.208,
          Math.sin(theta) * 0.37 * s,
          0.024,
          0.005,
          0.058,
        );
        stripe.rotation.y = -theta;
      }
      const blades = bake(propeller);
      blades.position.set(X, 0, Z);
      blades.name = "rotor";
      blades.userData.spin = a * b;
      group.add(blades);
      const disc = new T.Mesh(
        new T.CircleGeometry(radius, 48),
        new T.MeshBasicMaterial({
          color: 0x17212b,
          transparent: true,
          opacity: 0.19,
          depthWrite: false,
          side: T.DoubleSide,
        }),
      );
      disc.rotation.x = -Math.PI / 2;
      disc.position.set(X, 0.2, Z);
      group.add(disc);
      const edge = new T.Mesh(
        new T.RingGeometry(radius - 0.018, radius, 48),
        new T.MeshBasicMaterial({
          color: 0x12181d,
          transparent: true,
          opacity: 0.38,
          side: T.DoubleSide,
          depthWrite: false,
        }),
      );
      edge.rotation.x = -Math.PI / 2;
      edge.position.set(X, 0.2, Z);
      group.add(edge);
      const led = new T.Mesh(
        new T.SphereGeometry(0.037, 8, 6),
        new T.MeshBasicMaterial({ color: a > 0 ? 0x20ffbb : 0xff492b }),
      );
      led.position.set(X, -0.062, Z);
      group.add(led);
    }
    beam(g, black, [-0.39, -0.32, a * 0.29], [0.4, -0.32, a * 0.29], 0.026);
    rod(g, black, 0.443, 0.035, a * 0.104, 0.046, 0.023).rotation.z =
      Math.PI / 2;
    rod(g, 0x41d3bd, 0.458, 0.035, a * 0.104, 0.026, 0.01).rotation.z =
      Math.PI / 2;
    box(g, black, 0.018, 0.06, a * 0.236, 0.24, 0.042, 0.011);
    for (let i = 0; i < 5; i++)
      box(g, metal, -0.09 + i * 0.044, 0.06, a * 0.243, 0.012, 0.05, 0.011);
  }
  group.add(bake(g));
  group.scale.setScalar(spec.modelScale);
  return group;
}

// Layered strata with staggered erosion and slanted vertical fractures.
function mesa(
  g: G,
  x: number,
  z: number,
  r: number,
  h: number,
  rng: () => number,
  distant = false,
) {
  const n = distant ? 10 : 32;
  const phases = Array.from(
    { length: n },
    (_, i) => ((i + (distant ? rng() * 0.54 : 0)) * Math.PI * 2) / n,
  );
  const sizes = phases.map(() => 0.88 + rng() * 0.18);
  const rise = phases.map(() => 0.88 + rng() * 0.13);
  const bands = distant
    ? [
        [-0.1, 1.24],
        [0.65, 0.83],
        [0.92, 0.73],
        [1, 0.58],
      ]
    : [
        [0, 1],
        [0.14, 1.02],
        [0.32, 0.9],
        [0.355, 0.83],
        [0.41, 0.86],
        [0.62, 0.8],
        [0.69, 0.69],
        [0.74, 0.72],
        [0.94, 0.69],
        [1, 0.59],
      ];
  const colors = distant
    ? [0xba8771, 0xc68e70, 0xd29b78]
    : [
        0xc58156, 0xd68b60, 0xf4b884, 0xba6745, 0xd78152, 0xe79a66, 0xb76a46,
        0xda8558, 0xf3b380,
      ];
  const pts: number[] = [],
    rgb: number[] = [];
  let last: T.Vector3[] = [];
  for (let k = 0; k < bands.length; k++) {
    const [t, scale] = bands[k];
    const next = phases.map((p, i) => {
      // Interactive pillars have a cylindrical collision hull. Keep their
      // layered relief inside it, with a level cap and full-radius rim.
      const rim = k === 0 || k === bands.length - 1;
      const l = distant
        ? (sizes[i] * scale + (0.5 - rng()) * 0.08) * r
        : r * (rim ? 1 : 0.968 + (scale - 0.59) * 0.038 + rng() * 0.015);
      const y = distant
        ? rise[i] * t + (rng() - 0.5) * 0.028
        : t + (rim ? 0 : Math.sin(3 * p) * 0.038 + (rng() - 0.5) * 0.024);
      return new T.Vector3(
        x + l * Math.cos(p) + (distant ? t * r * 0.1 : 0),
        h * y,
        z + l * Math.sin(p),
      );
    });
    for (let i = 0; i < n && k > 0; i++) {
      const j = (i + 1) % n;
      const col = new T.Color(colors[k - 1]).multiplyScalar(
        0.89 + rng() * 0.22,
      );
      for (const pt of [last[i], next[i], last[j], last[j], next[i], next[j]]) {
        pts.push(...pt.toArray());
        rgb.push(...col.toArray());
      }
      if (k === bands.length - 1) {
        for (const pt of [
          next[i],
          new T.Vector3(x, distant ? h * 0.96 : h, z),
          next[j],
        ]) {
          pts.push(...pt.toArray());
          rgb.push(...new T.Color(0xe8ac79).toArray());
        }
      }
    }
    last = next;
  }
  const geo = new T.BufferGeometry();
  geo.setAttribute("position", new T.Float32BufferAttribute(pts, 3));
  geo.setAttribute("color", new T.Float32BufferAttribute(rgb, 3));
  geo.computeVertexNormals();
  const m = new T.Mesh(geo, new T.MeshLambertMaterial({ vertexColors: true }));
  m.castShadow = !distant;
  m.receiveShadow = true;
  g.add(m);
}

export function obstacle(o: Obstacle) {
  const g = new T.Group(),
    base = new T.Group();
  const { w, d, h } = o;
  // Keep editor-created objects visually stable while moving them. Preserve the
  // original terrain-specific palettes and erosion patterns for preset models.
  const variant = /^OBJ-(\d+)$/.exec(o.id)?.[1];
  if (o.kind === "rock") {
    mesa(
      base,
      0,
      0,
      w / 2,
      h,
      random(100 + (variant ? Number(variant) : Math.round(o.x * 19))),
    );
  } else if (o.kind === "column") {
    if (o.id?.startsWith("bamboo-")) {
      rod(g, 0x387961, 0, h / 2, 0, w / 2, h, 24);
      for (const y of [0.08, 0.29, 0.5, 0.71, 0.92])
        rod(g, 0x91be7f, 0, h * y, 0, w * 0.508, 0.019 * h, 24);
    } else {
      rod(g, 0x939ba2, 0, h / 2, 0, w / 2, h, 32);
      for (const y of [0.08, 0.82, 0.91])
        rod(g, 0xe69a32, 0, h * y, 0, w * 0.505, 0.048 * h, 32);
    }
  } else if (o.kind === "box") {
    box(g, 0x455c74, 0, h / 2, 0, w, h, d, 0.025);
    // High-contrast end caps stay legible in the top-down planning view.
    const longX = w >= d;
    for (const sign of [-1, 1]) {
      const end = sign * 0.47;
      box(
        g,
        0xf2bc62,
        longX ? end * w : 0,
        h,
        longX ? 0 : end * d,
        w * (longX ? 0.056 : 0.94),
        0.008 * h,
        d * (longX ? 0.94 : 0.056),
      );
    }
    for (const y of [0.08, 0.92])
      box(g, 0xf2bc62, 0, h * y, 0, w + 0.018, 0.05 * h, d + 0.018);
  } else {
    const L = Math.max(w, d),
      D = Math.min(w, d);
    const blue = variant
      ? Number(variant) % 2 === 0
      : (o.y > 10 && o.x > 0) || o.z > 0;
    const color = blue ? 0x427080 : 0xcc5826,
      dark = blue ? 0x234052 : 0x873d24,
      light = blue ? 0x6794a3 : 0xed783a;
    box(g, color, 0, h / 2, 0, L, h, D, 0.022);
    for (const s of [-1, 1]) {
      for (let i = -L / 2 + 0.16; i < L / 2 - 0.07; i += 0.24) {
        box(g, light, i, h / 2, (s * D) / 2, 0.136, h * 0.88, 0.079);
        if (s > 0) box(g, light, i, h + 0.006, 0, 0.136, 0.035, D * 0.82);
      }
      for (const t of [-1, 1]) {
        box(
          g,
          dark,
          s * (L / 2 - 0.045),
          h / 2,
          t * (D / 2 - 0.045),
          0.14,
          h,
          0.14,
        );
        box(
          g,
          color,
          (s * L) / 2,
          h / 2,
          t * D * 0.235,
          0.085,
          h * 0.92,
          D * 0.454,
        );
        for (const j of [0.13, 0.37])
          box(
            g,
            0x66554a,
            s * (L / 2 + 0.05),
            h / 2,
            t * D * j,
            0.055,
            h * 0.92,
            0.038,
          );
        for (const y of [0.025, 0.975]) {
          box(g, dark, 0, y * h, (t * D) / 2, L, 0.05 * h, 0.075);
          box(
            g,
            0x664639,
            s * (L / 2 - 0.04),
            y * h,
            t * (D / 2 - 0.04),
            0.16,
            0.055 * h,
            0.16,
          );
        }
      }
      box(
        g,
        0xf5daa7,
        -L * 0.29,
        h * 0.66,
        s * (D / 2 + 0.05),
        L * 0.18,
        h * 0.18,
        0.012,
      );
      for (let n = 0; n < 3; n++)
        box(
          g,
          dark,
          -L * 0.29,
          h * (0.7 - 0.04 * n),
          s * (D / 2 + 0.06),
          L * 0.15,
          h * 0.014,
          0.012,
        );
    }
  }
  if (g.children.length) {
    const m = bake(g);
    if (o.kind === "container" && w < d) m.rotation.y = Math.PI / 2;
    // Include ribs, handles and paint in the requested outer dimensions.
    const bounds = new T.Box3().setFromObject(m);
    const size = bounds.getSize(new T.Vector3());
    const center = bounds.getCenter(new T.Vector3());
    if (cuboid(o)) {
      m.position.copy(center).negate();
      base.add(m);
      base.scale.set(1 / size.x, 1 / size.y, 1 / size.z);
      const pivot = new T.Group();
      pivot.add(base);
      placeObstacle(pivot, o);
      return pivot;
    }
    base.scale.set(
      w / size.x,
      h / size.y,
      (o.kind === "column" ? w : d) / size.z,
    );
    m.position.set(-center.x, -bounds.min.y, -center.z);
    base.add(m);
  }
  const pivot = new T.Group();
  base.position.y = -h / 2;
  pivot.add(base);
  placeObstacle(pivot, o);
  return pivot;
}

// Retain each plant/rock's bounds in a spatial tree when baking the terrain.
// This lets placement rays skip distant triangles without extra draw calls.
function indexDressing(mesh: T.Mesh, parts: T.BufferGeometry[]) {
  const geometry = mesh.geometry;
  type Node = {
    bounds: T.Box3;
    start: number;
    count: number;
    children?: Node[];
  };
  let offset = 0;
  const leaves = parts.map((part) => {
    part.computeBoundingBox();
    const count = part.attributes.position.count;
    const leaf = { bounds: part.boundingBox!, start: offset, count };
    offset += count;
    return leaf;
  });
  function split(items: Node[]): Node {
    if (items.length === 1) return items[0];
    const bounds = new T.Box3();
    for (const item of items) bounds.union(item.bounds);
    const size = bounds.getSize(new T.Vector3());
    const axis = size.x > size.z ? "x" : "z";
    items.sort(
      (a, b) =>
        a.bounds.min[axis] +
        a.bounds.max[axis] -
        b.bounds.min[axis] -
        b.bounds.max[axis],
    );
    const mid = items.length >> 1;
    return {
      bounds,
      start: -1,
      count: 0,
      children: [split(items.slice(0, mid)), split(items.slice(mid))],
    };
  }
  const root = split(leaves);
  const inverse = new T.Matrix4();
  const ray = new T.Ray();
  mesh.raycast = (caster, hits) => {
    ray.copy(caster.ray).applyMatrix4(inverse.copy(mesh.matrixWorld).invert());
    const { start, count } = geometry.drawRange;
    const visit = (node: Node) => {
      if (!ray.intersectsBox(node.bounds)) return;
      if (node.children) return node.children.forEach(visit);
      geometry.setDrawRange(node.start, node.count);
      T.Mesh.prototype.raycast.call(mesh, caster, hits);
    };
    try {
      visit(root);
    } finally {
      geometry.setDrawRange(start, count);
    }
  };
}

export function desert() {
  const base = new T.Group(),
    small = new T.Group(),
    rng = random(27);
  for (let i = 0; i < 65; i++) {
    const theta = i * 2.4,
      l = Math.SQRT2 * MAP_HALF + 55 + rng() * 65;
    mesa(
      base,
      Math.sin(theta) * l,
      Math.cos(theta) * l,
      16 + rng() * 22,
      5 + rng() * 12,
      rng,
      true,
    );
  }
  // Gravel, grasses and branching cacti, confined to the visual dressing layer.
  function stone(x: number, z: number, r: number) {
    const c = [0xbc7854, 0xd39567, 0x9b715b, 0xe9ae78, 0xc1835a][
      Math.floor(rng() * 5)
    ];
    const rock = add(
      small,
      new T.DodecahedronGeometry(r, 0),
      c,
      x,
      r * 0.18,
      z,
    );
    rock.scale.set(1, 0.33 + rng() * 0.64, 0.54 + rng() * 0.3);
    rock.rotation.y = rng() * 5;
  }
  function tuft(x: number, z: number, r: number) {
    for (let k = 0; k < 9; k++) {
      const theta = 2.4 * k;
      const leaf = rod(
        small,
        rng() < 0.5 ? 0x858343 : 0xa29a51,
        x + Math.cos(theta) * r * 0.27,
        r * 0.34,
        z + Math.sin(theta) * r * 0.27,
        0.001,
        r * (0.75 + rng() * 0.65),
        4,
        r * 0.16,
      );
      leaf.rotation.set(Math.sin(theta) * 0.91, 0, -Math.cos(theta) * 0.9);
    }
  }
  function cactus(x: number, z: number, h: number) {
    const green = 0x5f895e;
    const r = h * 0.082;
    rod(small, green, x, h * 0.5, z, r, h, 8, r * 1.12);
    add(small, new T.IcosahedronGeometry(r), green, x, h, z);
    for (const a of [-1, 1]) {
      const l = (a === 1 ? 0.48 : 0.29) * h,
        m = 0.21 * h;
      beam(small, green, [x, l, z], [x + a * m, l + 0.05 * h, z], r * 0.69);
      rod(small, green, x + a * m, l + h * 0.171, z, r * 0.69, h * 0.32, 8);
      add(
        small,
        new T.IcosahedronGeometry(r * 0.69),
        green,
        x + a * m,
        l + h * 0.33,
        z,
      );
    }
  }
  for (let i = 0; i < 720; i++) {
    const x = (rng() - 0.5) * 93,
      z = 32 - rng() * 94;
    const side = Math.abs(x) > 9 || z < -20;
    const r = (side ? 0.75 : 0.18) * rng() + 0.025;
    if (side || rng() < 0.29) stone(x, z, r);
    if (i % 4 === 0 && (side || rng() < 0.39))
      tuft(x + 0.4, z, 0.17 + rng() * (side ? 0.64 : 0.22));
  }
  for (const [x, z, h] of [
    [-7.8, 4.5, 1.7],
    [8, 2, 1.8],
    [-10, -10, 2.2],
    [5.3, -13, 1.85],
    [-4, -9, 1.1],
    [11, -6, 2.1],
    [-4, 7.7, 0.82],
    [7, 7.2, 1.2],
    [4, -26, 2.6],
  ]) {
    cactus(x, z, h);
    tuft(x + 0.45, z, h * 0.25);
    stone(x - 0.35, z + 0.2, h * 0.19);
  }
  // Scatter small landmarks over the expanded area, batched with the near field.
  for (let i = 0; i < 410; i++) {
    const x = (rng() * 2 - 1) * MAP_HALF,
      z = (rng() * 2 - 1) * MAP_HALF;
    if (Math.abs(x) < 46 && Math.abs(z) < 48) continue;
    stone(x, z, 0.22 + rng() * 0.82);
    if (i % 5 === 0) tuft(x + 1, z, 0.65);
    if (i % 9 === 0) cactus(x - 1.6, z, 1.3 + rng() * 1.3);
  }
  // Non-colliding ground dressing should stay below the flight corridor.
  const dressing = bake(small, true);
  dressing.scale.setScalar(0.5);
  base.add(dressing);
  return base;
}
// A painted metre scale and sector markings, independent of the editable
// geometry. The transparent layer never participates in placement or sensing.
function coursePaint() {
  const canvas = document.createElement("canvas");
  canvas.width = 640;
  canvas.height = 2304;
  const ctx = canvas.getContext("2d")!;
  ctx.translate(canvas.width / 2, canvas.height / 2);
  ctx.scale(20, 20);
  ctx.fillStyle = "#2239476b";
  ctx.fillRect(-11, -51, 22, 102);
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.font = "bold 2.3px sans-serif";
  for (const side of [-1, 1]) {
    ctx.fillStyle = "#ffc059";
    ctx.fillRect(side * 11 - 0.07, -51, 0.14, 102);
    for (let y = -48; y <= 48; y += 2) {
      const major = y % 16 === 0;
      ctx.fillStyle = major ? "#ffc059" : "#dbe7eeaa";
      ctx.fillRect(side * 10.8, y - 0.07, -side * (major ? 2.4 : 0.65), 0.14);
    }
    ctx.fillStyle = "#e2f0f7cc";
    for (let n = 1; n <= 6; n++) {
      const y = 56 - 16 * n;
      ctx.fillText("0" + n, side * 13.2, y);
      ctx.strokeStyle = "#e2f0f7aa";
      ctx.lineWidth = 0.16;
      for (const offset of [-2.4, -1.9]) {
        ctx.beginPath();
        ctx.moveTo(side * 13.2 - 0.9, y + offset);
        ctx.lineTo(side * 13.2, y + offset - 0.5);
        ctx.lineTo(side * 13.2 + 0.9, y + offset);
        ctx.stroke();
      }
    }
  }
  const paint = new T.CanvasTexture(canvas);
  paint.colorSpace = T.SRGBColorSpace;
  paint.anisotropy = 8;
  const mesh = new T.Mesh(
    new T.PlaneGeometry(32, 115.2),
    new T.MeshLambertMaterial({
      map: paint,
      transparent: true,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -1,
      polygonOffsetUnits: -1,
    }),
  );
  mesh.receiveShadow = true;
  mesh.raycast = () => {};
  return mesh;
}

export function ground(terrain: Scene["terrain"], grid: boolean) {
  const canyon = terrain === "canyon";
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 1024;
  const ctx = canvas.getContext("2d")!,
    rng = random(121);
  ctx.fillStyle = canyon
    ? "#e9b883"
    : terrain === "yard"
      ? "#89949a"
      : "#526371";
  ctx.fillRect(0, 0, 1024, 1024);
  if (canyon)
    for (let i = 0; i < 18000; i++) {
      ctx.fillStyle =
        rng() < 0.64 ? "rgba(152,68,30,.13)" : "rgba(255,233,196,.32)";
      ctx.fillRect(rng() * 1024, rng() * 1024, rng() * 4, rng() * 2);
    }
  if (grid) {
    ctx.strokeStyle = canyon
      ? "rgba(255,250,224,.66)"
      : "rgba(233,251,255,.35)";
    for (let i = 0; i <= 1024; i += 128) {
      ctx.lineWidth = i % 512 === 0 ? 2.2 : 1.2;
      ctx.beginPath();
      ctx.moveTo(0, i);
      ctx.lineTo(1024, i);
      ctx.moveTo(i, 0);
      ctx.lineTo(i, 1024);
      ctx.stroke();
    }
  }
  const map = new T.CanvasTexture(canvas);
  map.wrapS = map.wrapT = T.RepeatWrapping;
  const span = 2 * MAP_HALF;
  map.repeat.set(span / 16, span / 16);
  map.colorSpace = T.SRGBColorSpace;
  map.anisotropy = 8;
  const m = new T.Mesh(
    new T.PlaneGeometry(span, span),
    new T.MeshLambertMaterial({ map }),
  );
  m.rotation.x = -Math.PI / 2;
  m.receiveShadow = true;
  // A square apron outside the editable area makes the map edge clear at any zoom.
  const apron = new T.Mesh(
    new T.RingGeometry(MAP_HALF * Math.SQRT2, 1500, 4, 1, Math.PI / 4),
    new T.MeshLambertMaterial({ color: canyon ? 0xaa7953 : 0x525f69 }),
  );
  m.add(apron);
  if (terrain === "challenge") m.add(coursePaint());
  return m;
}
