// The "bonfire": a burn that spreads from the press point and leaves a quiet
// night behind. Everything here is plain maths and canvas drawing (no React).

export const HOLD_SECONDS = 1.6; // how long you have to hold
export const HEAL_SECONDS = 0.9; // how long healing back takes

export function createBurn() {
  return {
    p: 0, // 0 = untouched paper, 1 = fully burnt
    holding: false,
    locked: false, // true once fully burnt, until it is healed
    reduce: false, // reduced motion: no flicker or embers
    time: 0,
    w: 0,
    h: 0,
    ox: 0, // where the fire started
    oy: 0,
    maxR: 0,
    embers: [],
    stars: [],
  };
}

function updateMaxR(burn) {
  const dx = Math.max(burn.ox, burn.w - burn.ox);
  const dy = Math.max(burn.oy, burn.h - burn.oy);
  burn.maxR = Math.hypot(dx, dy) * 1.3;
}

export function setSize(burn, w, h) {
  burn.w = w;
  burn.h = h;
  burn.stars = Array.from({ length: 70 }, () => ({
    x: Math.random() * w,
    y: Math.random() * h,
    s: 0.6 + Math.random() * 1.6,
    ph: Math.random() * 6.3,
  }));
  updateMaxR(burn);
}

export function setOrigin(burn, x, y) {
  burn.ox = x;
  burn.oy = y;
  updateMaxR(burn);
}

const ease = (t) => t * t * (3 - 2 * t);

function edge(a, t) {
  return (
    0.5 * Math.sin(a * 3 + t * 1.7) +
    0.3 * Math.sin(a * 7 - t * 2.3 + 1.3) +
    0.2 * Math.sin(a * 13 + t * 3.1)
  );
}

// The ragged edge of the burn
function rim(burn, r) {
  const count = 140;
  const points = [];
  for (let i = 0; i < count; i++) {
    const a = (i / count) * Math.PI * 2;
    const t = burn.reduce ? 0 : burn.time;
    const flicker = burn.reduce ? 0 : Math.sin(a * 37 + burn.time * 11) * 2.2;
    const radius = Math.max(0, r * (1 + 0.09 * edge(a, t)) + flicker);
    points.push([
      burn.ox + Math.cos(a) * radius,
      burn.oy + Math.sin(a) * radius,
      a,
    ]);
  }
  return points;
}

// Moves the burn forward in time. Returns "burnt" the moment it is fully burnt.
export function step(burn, dt) {
  burn.time += dt;
  const before = burn.p;
  let event = null;

  if (burn.holding && !burn.locked) {
    burn.p = Math.min(1, burn.p + dt / HOLD_SECONDS);
    if (burn.p >= 1) {
      burn.locked = true;
      burn.holding = false;
      event = "burnt";
    }
  } else if (!burn.locked) {
    burn.p = Math.max(0, burn.p - dt / HEAL_SECONDS);
  }

  // Sparks lift off the burning edge while it is moving
  const moving = burn.p !== before && burn.p > 0 && burn.p < 1 && !burn.reduce;
  if (moving) {
    const r = ease(burn.p) * burn.maxR;
    const count = Math.ceil(dt * 90);
    for (let i = 0; i < count && burn.embers.length < 180; i++) {
      const a = Math.random() * Math.PI * 2;
      burn.embers.push({
        x: burn.ox + Math.cos(a) * r,
        y: burn.oy + Math.sin(a) * r,
        vx: (Math.random() - 0.5) * 40,
        vy: -(30 + Math.random() * 80),
        life: 0.7 + Math.random() * 0.9,
        s: 1 + Math.random() * 1.8,
      });
    }
  }

  burn.embers = burn.embers.filter((e) => {
    e.life -= dt;
    e.x += e.vx * dt;
    e.y += e.vy * dt;
    return e.life > 0;
  });

  return event;
}

function drawEmbers(ctx, burn) {
  if (burn.embers.length === 0) return;
  ctx.save();
  ctx.globalCompositeOperation = "lighter";
  burn.embers.forEach((e) => {
    const alpha = Math.min(1, e.life / 0.5);
    ctx.fillStyle = "rgba(150,255,240," + alpha.toFixed(2) + ")";
    ctx.beginPath();
    ctx.arc(e.x, e.y, e.s, 0, Math.PI * 2);
    ctx.fill();
  });
  ctx.restore();
}

export function drawBurn(ctx, burn) {
  const { w, h, ox, oy, time } = burn;
  ctx.clearRect(0, 0, w, h);

  if (burn.p <= 0.001) {
    drawEmbers(ctx, burn);
    return;
  }

  const r = ease(burn.p) * burn.maxR;
  const pts = rim(burn, r);
  const trace = () => {
    ctx.beginPath();
    pts.forEach((pt, i) => {
      if (i === 0) ctx.moveTo(pt[0], pt[1]);
      else ctx.lineTo(pt[0], pt[1]);
    });
    ctx.closePath();
  };

  // 1. A faint smoky halo around the burn
  ctx.save();
  trace();
  ctx.lineWidth = 38;
  ctx.lineJoin = "round";
  ctx.strokeStyle = "rgba(30,40,46,0.10)";
  ctx.stroke();
  ctx.restore();

  // 2. The quiet night inside the burn
  ctx.save();
  trace();
  ctx.clip();
  const sky = ctx.createLinearGradient(0, 0, 0, h);
  sky.addColorStop(0, "#06141b");
  sky.addColorStop(1, "#0b2a36");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, w, h);
  const glow = ctx.createRadialGradient(ox, oy, 0, ox, oy, Math.max(r, 1));
  glow.addColorStop(0, "rgba(40,200,190,0.30)");
  glow.addColorStop(1, "rgba(40,200,190,0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, w, h);
  burn.stars.forEach((s) => {
    const twinkle = burn.reduce ? 0.6 : 0.45 + 0.35 * Math.sin(time * 2 + s.ph);
    ctx.fillStyle = "rgba(200,255,250," + twinkle.toFixed(2) + ")";
    ctx.fillRect(s.x, s.y, s.s, s.s);
  });
  ctx.restore();

  // 3. The aqua flame along the edge
  if (burn.p < 1) {
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    ctx.lineJoin = "round";
    ctx.shadowColor = "rgba(60,255,230,0.9)";
    ctx.shadowBlur = 26;
    trace();
    ctx.lineWidth = 14;
    ctx.strokeStyle = "rgba(30,200,190,0.28)";
    ctx.stroke();
    trace();
    ctx.lineWidth = 6;
    ctx.strokeStyle = "rgba(90,245,225,0.55)";
    ctx.stroke();
    ctx.shadowBlur = 0;
    trace();
    ctx.lineWidth = 2;
    ctx.strokeStyle = "rgba(225,255,250,0.95)";
    ctx.stroke();

    // Flame tongues licking outwards
    for (let i = 0; i < pts.length; i += 4) {
      const [x, y, a] = pts[i];
      const f = burn.reduce ? 0.5 : 0.5 + 0.5 * Math.sin(time * 9 + i * 1.7);
      const len = 10 + 22 * f;
      const cx = x + Math.cos(a) * len * 0.5;
      const cy = y + Math.sin(a) * len * 0.5;
      const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, len);
      g.addColorStop(0, "rgba(110,255,235," + (0.3 + 0.3 * f).toFixed(2) + ")");
      g.addColorStop(1, "rgba(110,255,235,0)");
      ctx.fillStyle = g;
      ctx.fillRect(cx - len, cy - len, len * 2, len * 2);
    }
    ctx.restore();
  }

  drawEmbers(ctx, burn);
}
