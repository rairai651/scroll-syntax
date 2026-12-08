import { useEffect, useRef, useState } from "react";
import EyeButton from "./EyeButton";
import Icon from "./Icon";

// A pinned scroll story: full-bleed pictures whose seams tear and melt into
// marbling as they cross the view (strongest when you scroll fast), then
// settle clean as each picture arrives. The pictures are painted with code
// below and drawn on the screen by a small WebGL shader.

const W = 1280;
const H = 720;

/* ------------------------------------------------------------------ */
/* Tiny drawing helpers                                                */
/* ------------------------------------------------------------------ */

function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const rgba = (c, a) => "rgba(" + c[0] + "," + c[1] + "," + c[2] + "," + a + ")";

function vGradient(ctx, stops) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  stops.forEach(([offset, color]) => g.addColorStop(offset, color));
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
}

function glow(ctx, x, y, radius, color, alpha) {
  const g = ctx.createRadialGradient(x, y, 0, x, y, radius);
  g.addColorStop(0, rgba(color, alpha));
  g.addColorStop(1, rgba(color, 0));
  ctx.fillStyle = g;
  ctx.fillRect(x - radius, y - radius, radius * 2, radius * 2);
}

function dot(ctx, x, y, radius, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.fill();
}

function roundRectPath(ctx, x, y, w, h, radius) {
  const k = Math.min(radius, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + k, y);
  ctx.arcTo(x + w, y, x + w, y + h, k);
  ctx.arcTo(x + w, y + h, x, y + h, k);
  ctx.arcTo(x, y + h, x, y, k);
  ctx.arcTo(x, y, x + w, y, k);
  ctx.closePath();
}

function ridge(ctx, base, amp, color, seed) {
  const r = rng(seed);
  const p = [r() * 6, r() * 6, r() * 6];
  const yAt = (x) =>
    base -
    amp *
      (0.55 * Math.sin(x * 0.006 + p[0]) +
        0.3 * Math.sin(x * 0.015 + p[1]) +
        0.15 * Math.sin(x * 0.04 + p[2]));
  ctx.beginPath();
  ctx.moveTo(0, H);
  for (let x = 0; x <= W; x += 8) ctx.lineTo(x, yAt(x));
  ctx.lineTo(W, H);
  ctx.closePath();
  ctx.fillStyle = color;
  ctx.fill();
  return yAt;
}

function grain(ctx, seed) {
  const r = rng(seed);
  for (let i = 0; i < 4500; i++) {
    ctx.fillStyle = r() < 0.5 ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.06)";
    ctx.fillRect(r() * W, r() * H, 2, 2);
  }
}

/* ------------------------------------------------------------------ */
/* The four pictures                                                   */
/* ------------------------------------------------------------------ */

/* Picture 1: a warm study desk at night */
function paintLearn(ctx) {
  const r = rng(11);
  vGradient(ctx, [[0, "#08242e"], [0.55, "#0f4c5c"], [1, "#051a22"]]);
  glow(ctx, 980, 200, 560, [184, 245, 208], 0.5);
  glow(ctx, 240, 520, 440, [255, 200, 87], 0.35);

  ctx.fillStyle = "rgba(220,255,240,0.10)";
  ctx.fillRect(800, 60, 360, 340);
  ctx.strokeStyle = "rgba(6,31,39,0.75)";
  ctx.lineWidth = 12;
  ctx.strokeRect(800, 60, 360, 340);
  ctx.beginPath();
  ctx.moveTo(980, 60);
  ctx.lineTo(980, 400);
  ctx.moveTo(800, 230);
  ctx.lineTo(1160, 230);
  ctx.stroke();

  for (let i = 0; i < 26; i++) {
    glow(ctx, r() * W, r() * H * 0.65, 14 + r() * 46, [184, 245, 208], 0.1 + r() * 0.18);
  }

  const desk = ctx.createLinearGradient(0, 500, 0, H);
  desk.addColorStop(0, "#0a2c37");
  desk.addColorStop(1, "#041217");
  ctx.fillStyle = desk;
  ctx.fillRect(0, 500, W, H - 500);
  ctx.fillStyle = "rgba(184,245,208,0.18)";
  ctx.fillRect(0, 500, W, 3);

  glow(ctx, 700, 400, 380, [184, 245, 208], 0.35);
  ctx.fillStyle = "#0b1f27";
  roundRectPath(ctx, 540, 300, 320, 200, 14);
  ctx.fill();
  const screen = ctx.createLinearGradient(0, 316, 0, 486);
  screen.addColorStop(0, "#1c6b73");
  screen.addColorStop(1, "#0e3f4a");
  ctx.fillStyle = screen;
  roundRectPath(ctx, 554, 314, 292, 172, 8);
  ctx.fill();
  for (let i = 0; i < 7; i++) {
    ctx.fillStyle = "rgba(184,245,208," + (0.35 + r() * 0.4) + ")";
    ctx.fillRect(574 + (i % 3) * 14, 336 + i * 20, 60 + r() * 150, 7);
  }
  ctx.fillStyle = "#0b1f27";
  ctx.beginPath();
  ctx.moveTo(500, 500);
  ctx.lineTo(900, 500);
  ctx.lineTo(930, 526);
  ctx.lineTo(470, 526);
  ctx.closePath();
  ctx.fill();

  ["#d98a6b", "#6f8fb8", "#c9b27c"].forEach((color, i) => {
    ctx.fillStyle = color;
    roundRectPath(ctx, 130 + i * 8, 500 - 26 * (i + 1), 190 - i * 14, 24, 4);
    ctx.fill();
  });

  ctx.fillStyle = "#e9e1cf";
  roundRectPath(ctx, 980, 452, 58, 48, 8);
  ctx.fill();
  ctx.strokeStyle = "#e9e1cf";
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.arc(1042, 476, 14, -1.3, 1.3);
  ctx.stroke();

  ctx.strokeStyle = "#0b1f27";
  ctx.lineWidth = 8;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(430, 500);
  ctx.lineTo(450, 390);
  ctx.lineTo(380, 330);
  ctx.stroke();
  ctx.fillStyle = "#0b1f27";
  ctx.beginPath();
  ctx.moveTo(340, 320);
  ctx.lineTo(430, 300);
  ctx.lineTo(410, 360);
  ctx.closePath();
  ctx.fill();
  glow(ctx, 380, 370, 220, [255, 200, 87], 0.55);
}

/* Picture 2: ideas turning into products */
function paintBuild(ctx) {
  const r = rng(23);
  vGradient(ctx, [[0, "#051a22"], [0.6, "#0b3a47"], [1, "#04222c"]]);
  glow(ctx, 640, 120, 640, [125, 211, 252], 0.3);

  ctx.strokeStyle = "rgba(125,211,252,0.25)";
  ctx.lineWidth = 2;
  const horizon = 400;
  for (let i = -14; i <= 14; i++) {
    ctx.beginPath();
    ctx.moveTo(640 + i * 40, horizon);
    ctx.lineTo(640 + i * 190, H);
    ctx.stroke();
  }
  for (let j = 0; j < 10; j++) {
    const y = horizon + Math.pow(j / 9, 2.2) * (H - horizon);
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(W, y);
    ctx.stroke();
  }

  const nodes = [];
  for (let i = 0; i < 16; i++) nodes.push([80 + r() * 1120, 60 + r() * 380]);
  ctx.lineWidth = 1.5;
  nodes.forEach((a, i) => {
    nodes.forEach((b, j) => {
      if (j <= i) return;
      const d = Math.hypot(a[0] - b[0], a[1] - b[1]);
      if (d < 260) {
        ctx.strokeStyle = "rgba(125,211,252," + 0.35 * (1 - d / 260) + ")";
        ctx.beginPath();
        ctx.moveTo(a[0], a[1]);
        ctx.lineTo(b[0], b[1]);
        ctx.stroke();
      }
    });
  });
  nodes.forEach(([x, y]) => {
    glow(ctx, x, y, 26, [125, 211, 252], 0.7);
    dot(ctx, x, y, 4, "#e6fbff");
  });

  const windows = [
    [110, 90, 300, 190],
    [860, 70, 320, 210],
    [500, 160, 260, 150],
    [930, 340, 270, 150],
  ];
  windows.forEach(([x, y, w, h]) => {
    roundRectPath(ctx, x, y, w, h, 14);
    ctx.fillStyle = "rgba(6,31,39,0.55)";
    ctx.fill();
    ctx.strokeStyle = "rgba(125,211,252,0.6)";
    ctx.lineWidth = 2;
    ctx.stroke();
    ["#ff7a59", "#ffc857", "#34d399"].forEach((c, k) => dot(ctx, x + 18 + k * 16, y + 18, 4.5, c));
    const lines = Math.floor((h - 50) / 20);
    for (let l = 0; l < lines; l++) {
      ctx.fillStyle = l % 3 === 0 ? "rgba(255,200,87,0.65)" : "rgba(184,245,208,0.55)";
      ctx.fillRect(x + 20 + (l % 2) * 20, y + 44 + l * 20, 40 + r() * (w - 110), 7);
    }
  });
}

/* Picture 3: sunrise from a mountain top */
function paintLead(ctx) {
  const r = rng(37);
  vGradient(ctx, [[0, "#0b2230"], [0.45, "#2d4f6a"], [0.72, "#ff9a6b"], [1, "#ffc857"]]);
  glow(ctx, 760, 430, 640, [255, 214, 140], 0.8);
  dot(ctx, 760, 430, 72, "rgba(255,243,210,0.95)");

  for (let i = 0; i < 70; i++) {
    dot(ctx, r() * W, r() * 300, 0.8 + r() * 1.4, "rgba(255,255,255," + (0.3 + r() * 0.5) + ")");
  }

  ridge(ctx, 470, 120, "rgba(70,120,150,0.75)", 1);
  ridge(ctx, 520, 140, "#2a5d72", 2);
  const yAt = ridge(ctx, 575, 150, "#12404f", 3);

  let peakX = 450;
  for (let x = 300; x <= 1000; x += 4) {
    if (yAt(x) < yAt(peakX)) peakX = x;
  }
  const peakY = yAt(peakX);
  ctx.strokeStyle = "#061f27";
  ctx.lineWidth = 4;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(peakX, peakY);
  ctx.lineTo(peakX, peakY - 84);
  ctx.stroke();
  ctx.fillStyle = "#ff7a59";
  ctx.beginPath();
  ctx.moveTo(peakX, peakY - 84);
  ctx.lineTo(peakX + 54, peakY - 70);
  ctx.lineTo(peakX, peakY - 54);
  ctx.closePath();
  ctx.fill();

  ridge(ctx, 660, 70, "#082530", 4);
}

/* Picture 4: a community gathered at dusk */
function paintConnect(ctx) {
  const r = rng(51);
  vGradient(ctx, [[0, "#10243a"], [0.5, "#3b3a6b"], [0.8, "#d8647a"], [1, "#ff9a6b"]]);
  glow(ctx, 640, 650, 520, [255, 170, 100], 0.65);

  ctx.strokeStyle = "rgba(10,27,39,0.8)";
  ctx.lineWidth = 3;
  ctx.beginPath();
  for (let i = 0; i <= 40; i++) {
    const t = i / 40;
    const x = t * W;
    const y = 70 + 80 * Math.sin(t * Math.PI);
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.stroke();
  for (let i = 1; i < 14; i++) {
    const t = i / 14;
    const x = t * W;
    const y = 70 + 80 * Math.sin(t * Math.PI);
    glow(ctx, x, y + 10, 34, [255, 200, 87], 0.7);
    dot(ctx, x, y + 10, 5, "#fff3c8");
  }

  const heads = [];
  const figures = [];
  for (let i = 0; i < 7; i++) {
    const t = i / 6;
    const x = 170 + t * 940;
    const base = 664 - Math.sin(t * Math.PI) * 24;
    const height = 130 + r() * 50;
    figures.push([x, base, height]);
    heads.push([x, base - height + 16]);
  }

  ctx.lineWidth = 2.5;
  for (let i = 0; i < heads.length - 1; i++) {
    const [ax, ay] = heads[i];
    const [bx, by] = heads[i + 1];
    ctx.strokeStyle = "rgba(184,245,208,0.6)";
    ctx.beginPath();
    ctx.moveTo(ax, ay - 34);
    ctx.quadraticCurveTo((ax + bx) / 2, Math.min(ay, by) - 100, bx, by - 34);
    ctx.stroke();
  }
  heads.forEach(([x, y]) => {
    glow(ctx, x, y - 34, 26, [184, 245, 208], 0.8);
    dot(ctx, x, y - 34, 4, "#eafff4");
  });

  figures.forEach(([x, base, height]) => {
    ctx.fillStyle = "#0a1b27";
    roundRectPath(ctx, x - 32, base - height + 38, 64, height - 38, 26);
    ctx.fill();
    dot(ctx, x, base - height + 16, 25, "#0a1b27");
  });

  const ground = ctx.createLinearGradient(0, 640, 0, H);
  ground.addColorStop(0, "#0a1b27");
  ground.addColorStop(1, "#050f16");
  ctx.fillStyle = ground;
  ctx.fillRect(0, 668, W, H - 668);
}

const SCENES = [
  { word: "Learn", note: "Skills, workshops and shared knowledge", paint: paintLearn },
  { word: "Build", note: "Projects that turn ideas into products", paint: paintBuild },
  { word: "Lead", note: "Confidence to guide and inspire", paint: paintLead },
  { word: "Connect", note: "A community that grows together", paint: paintConnect },
];

// All pictures are painted into one tall image (an "atlas"), one below another
function buildAtlas() {
  const atlas = document.createElement("canvas");
  atlas.width = W;
  atlas.height = H * SCENES.length;
  const ctx = atlas.getContext("2d");

  SCENES.forEach((scene, i) => {
    ctx.save();
    ctx.translate(0, i * H);
    ctx.beginPath();
    ctx.rect(0, 0, W, H);
    ctx.clip();
    scene.paint(ctx);
    grain(ctx, 100 + i);
    ctx.restore();
  });

  return atlas;
}

/* ------------------------------------------------------------------ */
/* WebGL: the tearing and marbling                                     */
/* ------------------------------------------------------------------ */

const VERT = `
attribute vec2 aPos;
varying vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}
`;

const FRAG = `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif

uniform sampler2D uTex;
uniform vec2 uRes;
uniform float uTime;
uniform float uProgress;
uniform float uVel;
varying vec2 vUv;

const float N = ${SCENES.length}.0;

float gIdx;
float gNext;
float gMask;

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  float a = hash(i);
  float b = hash(i + vec2(1.0, 0.0));
  float c = hash(i + vec2(0.0, 1.0));
  float d = hash(i + vec2(1.0, 1.0));
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(a, b, u.x) + (c - a) * u.y * (1.0 - u.x) + (d - b) * u.x * u.y;
}

float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  for (int i = 0; i < 4; i++) {
    v += a * noise(p);
    p = p * 2.03 + vec2(1.7, 9.2);
    a *= 0.5;
  }
  return v;
}

// One picture from the atlas, fitted to cover the screen
vec3 pic(float idx, vec2 s) {
  float sa = uRes.x / uRes.y;
  float ia = 1280.0 / 720.0;
  vec2 c = s - 0.5;
  if (sa > ia) {
    c.y *= ia / sa;
  } else {
    c.x *= sa / ia;
  }
  c += 0.5;
  c = clamp(c, 0.002, 0.998);
  return texture2D(uTex, vec2(c.x, (idx + c.y) / N)).rgb;
}

vec3 scene(vec2 s) {
  return mix(pic(gIdx, s), pic(gNext, s), gMask);
}

void main() {
  vec2 st = vec2(vUv.x, 1.0 - vUv.y);
  float aspect = uRes.x / uRes.y;

  float idx = min(floor(uProgress + 0.0001), N - 1.0);
  float f = uProgress - idx;
  if (idx >= N - 1.0) f = 0.0;
  gIdx = idx;
  gNext = min(idx + 1.0, N - 1.0);

  float v = clamp(uVel, 0.0, 1.0);
  float act = smoothstep(0.0, 0.04, f) * (1.0 - smoothstep(0.96, 1.0, f));

  // The seam: the next picture arrives from the bottom with a melting edge
  float edgeNoise = fbm(vec2(st.x * aspect * 2.2, uTime * 0.12)) - 0.5;
  float seam = mix(1.3, -0.3, f) + edgeNoise * (0.06 + v * 0.3) * act;
  gMask = smoothstep(seam - 0.07, seam + 0.07, st.y);

  // Distortion strength: scroll speed, stronger near the seam
  float near = 1.0 - smoothstep(0.0, 0.3, abs(st.y - seam));
  float m = clamp(v * (0.7 + near * act * 1.3), 0.0, 1.0);

  // Marbling: a flowing warp of the picture
  vec2 p = vec2(st.x * aspect, st.y) * 2.2;
  float n1 = fbm(p + vec2(uTime * 0.05, 0.0));
  float n2 = fbm(p * 1.6 + n1 * 2.5 + vec2(3.1, uTime * 0.04));
  vec2 flow = vec2(n1 - 0.5, n2 - 0.5);
  vec2 s = st + flow * (0.01 + m * 0.3);

  // Torn seams: blocks of the picture slide out of place
  vec2 cell = floor(st * vec2(10.0, 6.0));
  float h = hash(cell + floor(uTime * 4.0));
  float tear = step(0.6 - m * 0.3, h) * m;
  s.x += (hash(cell + 7.3) - 0.5) * 0.12 * tear;
  s.y += (hash(cell + 3.7) - 0.5) * 0.06 * tear;

  // A little colour split where it tears
  vec2 o = vec2(0.006 * m, 0.0);
  vec3 col = vec3(scene(s + o).r, scene(s).g, scene(s - o).b);

  col += (n2 - 0.5) * 0.10 * m;
  float vig = smoothstep(0.55, 1.15, length((st - 0.5) * vec2(aspect * 0.8, 1.0)));
  col *= 1.0 - vig * 0.45;
  col += (hash(st * uRes + fract(uTime)) - 0.5) * 0.03;

  gl_FragColor = vec4(col, 1.0);
}
`;

function setupGL(canvas, atlas) {
  const gl =
    canvas.getContext("webgl", { alpha: false, antialias: false }) ||
    canvas.getContext("experimental-webgl");
  if (!gl || gl.getParameter(gl.MAX_TEXTURE_SIZE) < atlas.height) return null;

  function compile(type, source) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      console.warn(gl.getShaderInfoLog(shader));
      return null;
    }
    return shader;
  }

  const vertex = compile(gl.VERTEX_SHADER, VERT);
  const fragment = compile(gl.FRAGMENT_SHADER, FRAG);
  if (!vertex || !fragment) return null;

  const program = gl.createProgram();
  gl.attachShader(program, vertex);
  gl.attachShader(program, fragment);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);

  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(
    gl.ARRAY_BUFFER,
    new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
    gl.STATIC_DRAW
  );
  const position = gl.getAttribLocation(program, "aPos");
  gl.enableVertexAttribArray(position);
  gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

  const texture = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, texture);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, atlas);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);

  const u = {
    res: gl.getUniformLocation(program, "uRes"),
    time: gl.getUniformLocation(program, "uTime"),
    progress: gl.getUniformLocation(program, "uProgress"),
    vel: gl.getUniformLocation(program, "uVel"),
  };
  gl.uniform1i(gl.getUniformLocation(program, "uTex"), 0);

  return { gl, u };
}

// Plain cross-fade, used only when WebGL is not available
function drawFallback(ctx, canvas, atlas, progress) {
  const last = SCENES.length - 1;
  const index = Math.min(Math.floor(progress), last);
  const f = progress - index;

  function draw(i, alpha) {
    const sa = canvas.width / canvas.height;
    const ia = W / H;
    let sw = W;
    let sh = H;
    let sx = 0;
    let sy = 0;
    if (sa > ia) {
      sh = W / sa;
      sy = (H - sh) / 2;
    } else {
      sw = H * sa;
      sx = (W - sw) / 2;
    }
    ctx.globalAlpha = alpha;
    ctx.drawImage(atlas, sx, i * H + sy, sw, sh, 0, 0, canvas.width, canvas.height);
  }

  draw(index, 1);
  if (f > 0 && index < last) draw(index + 1, f);
  ctx.globalAlpha = 1;
}

/* ------------------------------------------------------------------ */
/* Scroll maths                                                        */
/* ------------------------------------------------------------------ */

// 0 to (number of pictures - 1), from how far the story has been scrolled
function readProgress(container) {
  const rect = container.getBoundingClientRect();
  const total = rect.height - window.innerHeight;
  const raw = total > 0 ? -rect.top / total : 0;
  return Math.min(1, Math.max(0, raw)) * (SCENES.length - 1);
}

// Each picture holds still, then the change happens in the middle of its segment
function ease(p) {
  const last = SCENES.length - 1;
  if (p >= last) return last;
  if (p <= 0) return 0;
  const i = Math.floor(p);
  const f = p - i;
  return i + f * f * (3 - 2 * f);
}

/* ------------------------------------------------------------------ */
/* The component                                                       */
/* ------------------------------------------------------------------ */

function ScrollStory() {
  const containerRef = useRef(null);
  const glRef = useRef(null);
  const flatRef = useRef(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const container = containerRef.current;
    const glCanvas = glRef.current;
    const flatCanvas = flatRef.current;
    const stage = glCanvas.parentElement;

    const atlas = buildAtlas();
    const renderer = setupGL(glCanvas, atlas);
    const flat = renderer ? null : flatCanvas.getContext("2d");
    if (renderer) {
      flatCanvas.style.display = "none";
    } else {
      glCanvas.style.display = "none";
    }

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const width = Math.max(1, Math.round(stage.clientWidth * dpr));
      const height = Math.max(1, Math.round(stage.clientHeight * dpr));
      [glCanvas, flatCanvas].forEach((canvas) => {
        canvas.width = width;
        canvas.height = height;
      });
    }
    resize();
    window.addEventListener("resize", resize);

    let visible = true;
    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
      },
      { rootMargin: "100px" }
    );
    observer.observe(container);

    let shown = readProgress(container);
    let previous = shown;
    let velocity = 0;
    let lastTime = performance.now();
    let lastActive = -1;
    let frame = 0;

    function tick(now) {
      frame = requestAnimationFrame(tick);
      if (!visible) {
        lastTime = now;
        return;
      }

      const dt = Math.max((now - lastTime) / 1000, 0.001);
      lastTime = now;

      // Follow the scroll position smoothly
      const target = readProgress(container);
      shown = reduce ? target : shown + (target - shown) * Math.min(1, dt * 4);

      // How fast the story is moving: 0 (still) to 1 (fast). It fades out
      // after you stop, so each picture settles clean.
      const speed = Math.abs(shown - previous) / dt;
      previous = shown;
      velocity += (Math.min(1, speed * 0.6) - velocity) * Math.min(1, dt * 6);
      if (reduce || velocity < 0.01) velocity = 0;

      const eased = ease(shown);
      const current = Math.round(eased);
      if (current !== lastActive) {
        lastActive = current;
        setActive(current);
      }

      if (renderer) {
        const { gl, u } = renderer;
        gl.viewport(0, 0, glCanvas.width, glCanvas.height);
        gl.uniform2f(u.res, glCanvas.width, glCanvas.height);
        gl.uniform1f(u.time, reduce ? 0 : (now / 1000) % 600);
        gl.uniform1f(u.progress, eased);
        gl.uniform1f(u.vel, velocity);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      } else {
        drawFallback(flat, flatCanvas, atlas, eased);
      }
    }
    frame = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      observer.disconnect();
    };
  }, []);

  return (
    <>
      <section
        ref={containerRef}
        className="relative h-[460vh]"
        aria-label="YSSE introduction"
      >
        <div className="sticky top-0 h-svh overflow-hidden bg-ink-deep">
          <canvas
            ref={glRef}
            className="absolute inset-0 h-full w-full"
            aria-hidden="true"
          />
          <canvas
            ref={flatRef}
            className="absolute inset-0 h-full w-full"
            aria-hidden="true"
          />

          {/* Shade, so the text stays readable on every picture */}
          <div
            className="absolute inset-0 bg-linear-to-t from-ink-deep/95 via-ink-deep/25 to-ink-deep/50"
            aria-hidden="true"
          />

          {/* Intro text */}
          <div className="relative z-10 mx-auto flex h-full max-w-6xl flex-col justify-end px-4 pb-12 pt-28 sm:px-6 sm:pb-16">
            <p className="inline-flex w-fit items-center gap-2 rounded-full border border-mint/30 bg-mint/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-mint backdrop-blur">
              <span className="h-2 w-2 rounded-full bg-coral" />
              YSSE Main Portal
            </p>
            <h1 className="mt-5 max-w-2xl font-display text-3xl leading-[1.1] text-white sm:text-5xl lg:text-6xl">
              Welcome to the{" "}
              <span className="bg-linear-to-r from-mint via-sky to-leaf bg-clip-text text-transparent">
                YSSE
              </span>{" "}
              Main Portal
            </h1>
            <p className="mt-4 max-w-xl text-base text-cream/80 sm:text-lg">
              Placeholder introduction to YSSE. Replace this text with the
              official description of the organisation.
            </p>
            <div className="mt-6 flex flex-wrap gap-4">
              <EyeButton to="/programs" colorway="mint">
                Explore Programs
              </EyeButton>
              <EyeButton to="/contact" colorway="coral" eyes={1}>
                Contact Us
              </EyeButton>
            </div>
          </div>

          {/* Scroll hint */}
          <div
            className={`pointer-events-none absolute bottom-5 left-1/2 z-10 hidden -translate-x-1/2 items-center gap-2 text-xs uppercase tracking-[0.25em] text-white/70 transition-opacity duration-500 sm:flex ${
              active === 0 ? "opacity-100" : "opacity-0"
            }`}
            aria-hidden="true"
          >
            Scroll
            <Icon name="arrow-right" className="h-3.5 w-3.5 rotate-90" />
          </div>
        </div>
      </section>

      {/* The dark story fades into the page below it */}
      <div
        className="h-40 bg-linear-to-b from-ink-deep to-transparent"
        aria-hidden="true"
      />
    </>
  );
}

export default ScrollStory;
