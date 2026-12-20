import {
  BufferAttribute,
  BufferGeometry,
  Group,
  Points,
  ShaderMaterial,
} from "three";
import type { Flight, Sample } from "./data";

export type CloudMode = "scene" | "live" | "history";

// Each recorded action ends at frame k and consumes observation k-1. At
// reset, the first scan is already available but no instruction has run yet.
export const sourceIndex = (k: number) => Math.max(0, k - 1);
export function decodeScan(flight: Flight, frame: Sample): Float32Array {
  return decodePoints(flight.scans[frame.scan], frame.hits);
}
export function decodePoints(scan: string, hits: number): Float32Array {
  const raw = atob(scan);
  if (raw.length !== hits * 6) throw Error("点云长度与输入不符");
  const bytes = Uint8Array.from(raw, (x) => x.charCodeAt(0));
  const view = new DataView(bytes.buffer);
  const meters = new Float32Array(raw.length / 2);
  for (let i = 0; i < meters.length; i++)
    meters[i] = view.getInt16(i * 2, true) * 0.002;
  return meters;
}

function layer(size: number, history: boolean) {
  const mat = new ShaderMaterial({
    uniforms: { radius: { value: size }, past: { value: history ? 1 : 0 } },
    vertexShader: `
    uniform float radius;
    uniform float past;
    varying vec3 tint;
    void main(){
      float h=clamp(position.y / 5.0,0.,1.);
      tint=mix(vec3(.23,.63,1.),vec3(.23,1.,.82),smoothstep(0.,.5,h));
      tint=mix(tint,vec3(1.,.72,.24),smoothstep(.5,1.,h));
      tint*=mix(1.,.59,past);
      gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      gl_PointSize=radius;
    }`,
    fragmentShader: `
    varying vec3 tint;
    void main(){
      float r=2.*length(gl_PointCoord-0.5);
      if(r>1.) discard;
      gl_FragColor=vec4(tint,1.-smoothstep(.70,1.,r));
    }`,
    transparent: true,
    depthWrite: false,
  });
  const cloud = new Points(new BufferGeometry(), mat);
  cloud.frustumCulled = false;
  cloud.renderOrder = history ? 4 : 5;
  return cloud;
}

// GPU buffers hold one exact masked sample per decision plus a decimated
// historical layer. A time cursor limits both draw ranges, even on rewind.
export class RecordedCloud extends Group {
  private current: ReturnType<typeof layer>;
  private previous: ReturnType<typeof layer>;
  private offsets: number[] = [0];
  private prefixes: number[] = [0];
  constructor(flight: Flight, pixelRatio: number) {
    super();
    this.current = layer(5.2 * pixelRatio, false);
    this.previous = layer(2.8 * pixelRatio, true);
    this.add(this.previous, this.current);
    const n = flight.frames.reduce((sum, f) => sum + f.hits, 0);
    const now = new Float32Array(n * 3),
      past = new Float32Array(n * 3);
    const seen = new Set<number>();
    const scans = new Map<number, Float32Array>();
    let a = 0,
      b = 0;
    for (const frame of flight.frames) {
      let points = scans.get(frame.scan);
      if (!points) {
        points = decodeScan(flight, frame);
        scans.set(frame.scan, points);
      }
      const origin = frame.pos[0];
      for (let j = 0; j < points.length; j += 3) {
        const x = origin[0] + points[j],
          y = origin[1] + points[j + 1],
          z = origin[2] + points[j + 2];
        now[a++] = x;
        now[a++] = z;
        now[a++] = -y;
        // Only the older display layer uses an additional 8 cm voxel grid.
        const key =
          (Math.floor(x * 12.5) * 131072 + Math.floor(y * 12.5)) * 131072 +
          Math.floor(z * 12.5);
        if (seen.has(key)) continue;
        seen.add(key);
        past[b++] = x;
        past[b++] = z;
        past[b++] = -y;
      }
      this.offsets.push(a / 3);
      this.prefixes.push(b / 3);
    }
    this.current.geometry.setAttribute("position", new BufferAttribute(now, 3));
    this.previous.geometry.setAttribute(
      "position",
      new BufferAttribute(past.slice(0, b), 3),
    );
  }
  show(k: number, mode: CloudMode, overlay = false) {
    this.visible = mode !== "scene" || overlay;
    // Scene overlay matches the simulator. Exclusive LiDAR views always
    // show the incoming scan and may also include accumulated history.
    this.current.material.depthTest = mode !== "scene";
    const i = sourceIndex(k);
    this.current.geometry.setDrawRange(
      this.offsets[i],
      this.offsets[i + 1] - this.offsets[i],
    );
    this.previous.visible = mode === "history";
    this.previous.geometry.setDrawRange(0, this.prefixes[i]);
  }
}
