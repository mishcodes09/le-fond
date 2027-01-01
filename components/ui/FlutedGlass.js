"use client";
import { useEffect, useRef } from "react";

const vertex = "attribute vec2 a; void main(){ gl_Position = vec4(a, 0., 1.); }";
const fragment = `
precision highp float;
uniform vec2 R; uniform float T, W; uniform vec3 D[4];
float glow(vec2 p, vec2 c, vec2 r){ float d = length((p - c) / r); return exp(-d * d * 1.9); }
void main(){
  vec2 px = gl_FragCoord.xy, uv = px / R;
  float asp = R.x / R.y, n = floor(px.x / W), f = fract(px.x / W);
  // each rib is a small lens: it bends whatever moves behind it
  vec2 p = vec2((n + .5 + (f - .5) * 2.1) * W / R.x, uv.y);
  float rib = (n + .5) * W / R.x;
  float wave = sin(rib * 7. - T * 1.15 + uv.y * 2.4) * .6 + sin(rib * 12.5 + T * .8 - uv.y * 4.) * .4;
  p.y += wave * .075; p.x += cos(uv.y * 6. - T * .9 + rib * 5.) * .022;
  float crest = 0.;
  for (int i = 0; i < 4; i++) {
    float a = T - D[i].z; if (a < 0. || a > 3.2) continue;
    vec2 q = vec2((rib - D[i].x) * asp, uv.y - D[i].y); float d = length(q);
    float w = exp(-pow((d - a * .55) * 7., 2.)) * exp(-a * 1.1) * smoothstep(0., .12, a);
    p += normalize(q + 1e-4) * w * vec2(.05, .11); crest += w;
  }
  vec3 c = vec3(.165, .405, .675);
  c = mix(c, vec3(.341, .6, .839), .95 * glow(p, vec2(.92 - .05 * sin(T * .31), .93), vec2(.42, .42)));
  c = mix(c, vec3(.74, .87, .97), .97 * glow(p, vec2(.13 + .06 * sin(T * .27), 1.02), vec2(.33, .4)));
  c = mix(c, vec3(.725, .761, .333), .92 * glow(p, vec2(.24 + .1 * sin(T * .23), .02), vec2(.36, .34)));
  // calmer, deeper blue behind the words
  bool tall = asp < .8;
  float calm = exp(-pow(length((uv - vec2(.5, tall ? .58 : .53)) / (tall ? vec2(.8, .36) : vec2(.54, .34))), 4.));
  c = mix(c, vec3(.115, .335, .585), calm * .86);
  // shimmer: a band of light crossing rib by rib
  float s = fract(T / 6.5) * 2.3 - .65, band = exp(-pow((rib + (uv.y - .5) * .34 - s) * 6.5, 2.));
  float edge = pow(1. - f, 2.6);
  float k = mix(1., .4, calm);
  float li = band * (.08 + .46 * edge) + crest * (.14 + .46 * edge) + (.5 + .5 * wave) * edge * .12;
  c += (1. - c) * vec3(.86, .94, 1.) * min(li, .75) * k;
  // the glass itself
  c += (1. - c) * edge * .15; c -= smoothstep(.55, 1., f) * .085;
  c += (fract(sin(dot(px, vec2(12.9898, 78.233))) * 43758.5453) - .5) / 255.;
  gl_FragColor = vec4(c, 1.);
}`;
const DROPS = 4;
const STILL = 6; // the moment shown when motion is reduced

function createScene(canvas) {
  const gl = canvas.getContext("webgl", { antialias: false, alpha: false, powerPreference: "low-power" });
  if (!gl) return null;
  const program = gl.createProgram();
  for (const [type, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]]) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const position = gl.getAttribLocation(program, "a");
  gl.enableVertexAttribArray(position);
  gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);
  const [R, T, W, D] = ["R", "T", "W", "D"].map(name => gl.getUniformLocation(program, name));
  return function draw(time, drops) {
    const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
    const width = Math.round(canvas.clientWidth * ratio);
    const height = Math.round(canvas.clientHeight * ratio);
    if (!width || !height) return;
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
      gl.viewport(0, 0, width, height);
    }
    const ribs = Math.max(8, Math.round(canvas.clientWidth / (canvas.clientWidth < 700 ? 48 : 90)));
    gl.uniform2f(R, width, height);
    gl.uniform1f(T, time);
    gl.uniform1f(W, width / ribs);
    gl.uniform3fv(D, drops);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };
}

/**
 * Shimmering fluted glass behind the hero. Decorative: the CSS background on
 * .fluted-glass stays visible without WebGL, and reduced motion gets a still frame.
 * Ripples start wherever the parent element is touched or hovered.
 */
export function FlutedGlass() {
  const ref = useRef(null);
  useEffect(() => {
    const canvas = ref.current;
    const stage = canvas.closest("[data-glass-stage]") || canvas.parentElement;
    const draw = createScene(canvas);
    if (!draw) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const drops = Array.from({ length: DROPS }, () => [0, 0, -99]).flat();
    let frame = 0, next = 0, last = 0, visible = true, lost = false;
    const seconds = () => performance.now() / 1000;

    function tick() {
      draw(seconds(), drops);
      frame = requestAnimationFrame(tick);
    }
    function update() {
      cancelAnimationFrame(frame);
      if (lost) return;
      if (reduced.matches) draw(STILL, drops);
      else if (visible) tick();
    }
    function ripple(event) {
      const now = seconds();
      if (reduced.matches || (event.type === "pointermove" && now - last < 0.45)) return;
      const box = canvas.getBoundingClientRect();
      drops.splice(next * 3, 3, (event.clientX - box.left) / box.width, 1 - (event.clientY - box.top) / box.height, now);
      next = (next + 1) % DROPS;
      last = now;
    }
    function onLost() {
      lost = true;
      cancelAnimationFrame(frame);
      canvas.style.opacity = 0;
    }
    const seen = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; update(); });
    const resized = new ResizeObserver(() => { if (reduced.matches && !lost) draw(STILL, drops); });
    seen.observe(canvas);
    resized.observe(canvas);
    reduced.addEventListener("change", update);
    stage.addEventListener("pointermove", ripple);
    stage.addEventListener("pointerdown", ripple);
    canvas.addEventListener("webglcontextlost", onLost);
    update();
    canvas.style.opacity = 1;
    return () => {
      cancelAnimationFrame(frame);
      seen.disconnect();
      resized.disconnect();
      reduced.removeEventListener("change", update);
      stage.removeEventListener("pointermove", ripple);
      stage.removeEventListener("pointerdown", ripple);
      canvas.removeEventListener("webglcontextlost", onLost);
    };
  }, []);
  return <div className="fluted-glass" aria-hidden="true"><canvas ref={ref} /></div>;
}
