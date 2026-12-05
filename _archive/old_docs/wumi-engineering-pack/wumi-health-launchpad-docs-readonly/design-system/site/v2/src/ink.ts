import { init, surface, effect, clock, frame, frameLoop } from "vgpu";

export const inkShader = /* wgsl */ `
struct Params {
  time: f32,
  aspect: vec2f,
  pointer: vec2f,
  scrollFade: f32,
}
@group(0) @binding(0) var<uniform> params: Params;

fn hash(p: vec2f) -> f32 {
  return fract(sin(dot(p, vec2f(127.1, 311.7))) * 43758.5453123);
}
fn noise(p: vec2f) -> f32 {
  let i = floor(p);
  let f = fract(p);
  let u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash(i), hash(i + vec2f(1.0, 0.0)), u.x),
    mix(hash(i + vec2f(0.0, 1.0)), hash(i + vec2f(1.0, 1.0)), u.x),
    u.y,
  );
}
fn fbm(p0: vec2f) -> f32 {
  var p = p0;
  var v = 0.0;
  var a = 0.5;
  for (var i = 0; i < 5; i = i + 1) {
    v = v + a * noise(p);
    p = p * 2.02 + vec2f(17.3, 9.1);
    a = a * 0.5;
  }
  return v;
}

@fragment
fn fs_main(@location(0) uv: vec2f) -> @location(0) vec4f {
  let t = params.time * 0.05;
  let asp = params.aspect;
  let p = (uv - vec2f(0.5)) * asp;

  // pointer-reactive center
  let ptr = (params.pointer - vec2f(0.5)) * asp;
  let d2 = length(p - ptr);
  let warp = vec2f(
    fbm(p * 1.7 + vec2f(t, -t * 0.7)),
    fbm(p * 1.7 + vec2f(-t * 0.9, t * 0.6) + 41.7),
  ) - 0.5;

  var field = fbm(p * 2.2 + warp * 1.4 + vec2f(t * 0.35, 0.0));
  field = field + 0.14 * exp(-d2 * d2 * 3.0);

  // ink veins: ridged field
  let vein = pow(1.0 - abs(field - 0.5) * 2.0, 6.0);

  // palette — Lagoon Ink
  let canvas = vec3f(0.035, 0.094, 0.106);   // #09181b
  let inkFill = vec3f(0.075, 0.173, 0.196);  // #132c31 surface2
  let acid = vec3f(0.78, 1.0, 0.18);         // #c7ff2e
  let tide = vec3f(0.0, 0.807, 0.788);       // #00cec9

  var col = mix(canvas, inkFill, smoothstep(0.3, 0.75, fbm(p * 1.3 - vec2f(t * 0.2, t * 0.1))));
  // acid filament along a narrow vein band, tide fills fainter veins
  col = col + acid * vein * 0.5 * smoothstep(0.86, 1.0, field);
  col = col + tide * vein * 0.16 * smoothstep(0.5, 0.8, field) * (1.0 - smoothstep(0.86, 1.0, field));

  // pointer halo — restrained
  col = col + vec3f(0.07, 0.11, 0.11) * exp(-d2 * d2 * 6.0);

  // vignette
  let vp = (uv - 0.5) * asp;
  col *= (1.0 - smoothstep(0.55, 1.1, length(vp)) * 0.5);

  // scroll fade
  col = mix(col, canvas, clamp(params.scrollFade, 0.0, 1.0));
  return vec4f(col, 1.0);
}
`;

export async function mountInk(canvas: HTMLCanvasElement): Promise<void> {
  if (!("gpu" in navigator)) { canvas.classList.add("ink-fallback"); return; }
  try {
    const gpu = await init();
    const out = surface(gpu, canvas, { dpr: [1, 1.6] });
    const ink = effect(gpu, inkShader, {
      set: { params: { time: 0, aspect: [1, 1], pointer: [0.5, 0.5], scrollFade: 0 } },
    });
    const clk = clock(gpu);

    // pointer, lerped for restraint
    let tx = 0.5, ty = 0.5, px = 0.5, py = 0.5;
    addEventListener("pointermove", (e) => {
      tx = e.clientX / innerWidth;
      ty = 1 - e.clientY / innerHeight;
    }, { passive: true });

    // scroll fade: hero ink dissolves into canvas by 1.2 viewport heights
    let fade = 0;
    addEventListener("scroll", () => {
      fade = Math.min(1, scrollY / (innerHeight * 1.2));
    }, { passive: true });

    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      ink.set({ params: { time: 12, aspect: aspectOf(out), pointer: [0.5, 0.5], scrollFade: 0 } });
      frame(gpu, (f) => f.pass(out, ink));
      return;
    }

    frameLoop(gpu, (f) => {
      px += (tx - px) * 0.06;
      py += (ty - py) * 0.06;
      ink.set({ params: { time: clk.time, aspect: aspectOf(out), pointer: [px, py], scrollFade: fade } });
      f.pass(out, ink);
    });
  } catch {
    canvas.classList.add("ink-fallback");
  }
}

function aspectOf(out: { size: readonly [number, number] }): [number, number] {
  const [w, h] = out.size;
  return h >= w ? [1, w / h] : [h / w, 1];
}
