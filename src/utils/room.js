// The little pixel-art room inside the "Side B" switch.
// Everything is drawn on a tiny 52 x 20 canvas, then scaled up without smoothing.
// By night the curtains close, the lamp clicks on and the record starts.
// The wall clock only ever runs forward, whichever way the switch is flipped.

export const ROOM_W = 52;
export const ROOM_H = 20;

const DAY = {
  wall: [241, 217, 184],
  floor: [201, 157, 115],
  wood: [168, 117, 79],
  sky: [143, 208, 242],
  curtain: [240, 169, 154],
  frame: [255, 244, 224],
};

const NIGHT = {
  wall: [60, 54, 100],
  floor: [36, 31, 63],
  wood: [74, 53, 80],
  sky: [20, 26, 69],
  curtain: [107, 63, 143],
  frame: [138, 127, 181],
};

const lerp = (a, b, t) => a + (b - a) * t;
const mixC = (a, b, t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];
const css = (c, a) =>
  "rgba(" +
  Math.round(c[0]) +
  "," +
  Math.round(c[1]) +
  "," +
  Math.round(c[2]) +
  "," +
  (a === undefined ? 1 : a) +
  ")";
const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const moveToward = (v, goal, step) =>
  v < goal ? Math.min(goal, v + step) : Math.max(goal, v - step);

/* ------------------------------------------------------------------ */
/* The state of the room                                               */
/* ------------------------------------------------------------------ */

export function createRoom(night, reduce) {
  const v = night ? 1 : 0;
  return {
    night: v, // where the switch is going: 0 = day, 1 = night
    reduce: !!reduce, // reduced motion: no spinning, no waiting
    toggledAt: -100,
    tone: v, // day to night, for the colours and the knob
    curtain: v,
    lampOn: !!night,
    lampAt: -100,
    recordGoal: v,
    record: reduce ? 0 : v, // how fast the record spins, 0 to 1
    arm: v, // 0 = the arm rests, 1 = the needle is down
    spin: 0,
    clock: 0, // degrees, only ever goes up
    clockTarget: 0,
    tick: 0,
  };
}

export function setNight(room, night, now) {
  const v = night ? 1 : 0;
  if (room.night === v) return;

  room.night = v;
  room.toggledAt = now;
  // The clock only runs forward: six hours on, whichever way you flip the switch
  room.clockTarget += 180;

  if (room.reduce) {
    room.tone = v;
    room.curtain = v;
    room.arm = v;
    room.lampOn = !!v;
    room.lampAt = -100;
    room.recordGoal = v;
    room.record = 0;
    room.clock = room.clockTarget;
  }
}

// Moves everything forward in time. Returns true while something is still moving.
export function stepRoom(room, now, dt) {
  const night = room.night === 1;
  const since = now - room.toggledAt;

  // By night: curtains first, then the lamp, then the record. By day: the reverse.
  const delay = night
    ? { curtain: 0.15, lamp: 0.8, record: 1.15 }
    : { record: 0, lamp: 0.25, curtain: 0.45 };

  room.tone = moveToward(room.tone, room.night, dt / 0.75);
  if (since >= delay.curtain) {
    room.curtain = moveToward(room.curtain, room.night, dt / 0.7);
  }
  if (since >= delay.lamp && room.lampOn !== night) {
    room.lampOn = night;
    room.lampAt = now;
  }
  if (since >= delay.record) room.recordGoal = room.night;

  if (!room.reduce) {
    room.record = moveToward(room.record, room.recordGoal, dt / (night ? 0.9 : 0.5));
    room.spin += room.record * dt * 7.5;
  }
  room.arm = moveToward(room.arm, room.recordGoal, dt / 0.6);

  if (room.clock < room.clockTarget) {
    room.clock = Math.min(room.clockTarget, room.clock + dt * 200);
  }
  room.tick = Math.floor(now / 1.5);

  return (
    since < 1.4 ||
    (!room.reduce && room.record > 0) ||
    room.tone !== room.night ||
    room.curtain !== room.night ||
    room.arm !== room.recordGoal ||
    room.clock < room.clockTarget
  );
}

// The lamp clicks on: off, on, a dim moment, then steady
function lampLevel(room, now) {
  if (!room.lampOn) return 0;
  const s = now - room.lampAt;
  if (s < 0.05) return 0;
  if (s < 0.12) return 1;
  if (s < 0.2) return 0.15;
  return 1;
}

/* ------------------------------------------------------------------ */
/* Drawing                                                             */
/* ------------------------------------------------------------------ */

export function drawRoom(ctx, room, now) {
  const k = ease(room.tone);
  const colour = (key) => mixC(DAY[key], NIGHT[key], k);

  const px = (x, y, c, a) => {
    ctx.fillStyle = css(c, a);
    ctx.fillRect(Math.round(x), Math.round(y), 1, 1);
  };
  const rect = (x, y, w, h, c, a) => {
    ctx.fillStyle = css(c, a);
    ctx.fillRect(x, y, w, h);
  };
  const line = (x0, y0, x1, y1, c) => {
    x0 = Math.round(x0);
    y0 = Math.round(y0);
    x1 = Math.round(x1);
    y1 = Math.round(y1);
    const dx = Math.abs(x1 - x0);
    const dy = -Math.abs(y1 - y0);
    const sx = x0 < x1 ? 1 : -1;
    const sy = y0 < y1 ? 1 : -1;
    let err = dx + dy;
    for (let i = 0; i < 64; i++) {
      px(x0, y0, c);
      if (x0 === x1 && y0 === y1) break;
      const e2 = 2 * err;
      if (e2 >= dy) {
        err += dy;
        x0 += sx;
      }
      if (e2 <= dx) {
        err += dx;
        y0 += sy;
      }
    }
  };

  const wall = colour("wall");
  const floor = colour("floor");
  const wood = colour("wood");
  const woodDark = mixC(wood, [0, 0, 0], 0.28);

  // Wall, with a pattern of small dots
  rect(0, 0, ROOM_W, ROOM_H, wall);
  const dot = mixC(wall, [255, 255, 255], 0.22);
  for (let y = 3; y < 17; y += 4) {
    for (let x = (y / 4) % 2 === 0 ? 1 : 3; x < ROOM_W; x += 4) px(x, y, dot);
  }

  // Floor and a rug
  rect(0, 17, ROOM_W, 3, floor);
  rect(0, 17, ROOM_W, 1, mixC(floor, [0, 0, 0], 0.22));
  rect(12, 18, 26, 1, mixC(floor, [200, 90, 110], 0.35));

  // String lights along the top
  rect(0, 0, ROOM_W, 1, mixC(wall, [0, 0, 0], 0.25));
  for (let x = 2; x < ROOM_W; x += 3) {
    const pink = ((x - 2) / 3) % 2 === 0;
    const twinkle = 0.8 + 0.2 * Math.sin(now * 3 + x);
    px(x, 1, pink ? [245, 163, 199] : [245, 211, 107], (0.5 + 0.5 * k) * twinkle);
  }

  // The window, with its sky
  const frame = colour("frame");
  const sky = colour("sky");
  rect(6, 3, 16, 13, frame);
  rect(7, 4, 14, 11, sky);
  // Day: sun and a cloud
  px(16, 6, [255, 226, 120], 1 - k);
  px(17, 6, [255, 226, 120], 1 - k);
  px(16, 7, [255, 226, 120], 1 - k);
  px(17, 7, [255, 226, 120], 1 - k);
  [[9, 8], [10, 8], [11, 8], [10, 7]].forEach(([x, y]) => px(x, y, [255, 255, 255], 0.9 * (1 - k)));
  // Night: a crescent moon and twinkling stars
  [[10, 6], [9, 7], [9, 8], [10, 9]].forEach(([x, y]) => px(x, y, [255, 240, 190], k));
  [[18, 9], [12, 12], [16, 5], [19, 12]].forEach(([x, y], i) =>
    px(x, y, [255, 255, 255], k * (0.45 + 0.45 * Math.sin(now * 2 + i * 1.7)))
  );
  rect(13, 4, 1, 11, frame);
  rect(7, 9, 14, 1, frame);
  rect(5, 15, 18, 1, wood);

  // Curtains: they close as the night comes in
  const curtain = colour("curtain");
  const curtainFold = mixC(curtain, [0, 0, 0], 0.2);
  const width = Math.round(2 + ease(room.curtain) * 5);
  rect(5, 3, 18, 1, woodDark);
  for (let i = 0; i < width; i++) {
    const left = 7 + i;
    const right = 20 - i;
    const c = i % 2 === 0 ? curtain : curtainFold;
    rect(left, 4, 1, 12, c);
    rect(right, 4, 1, 12, c);
  }
  rect(7, 15, width, 1, curtainFold);
  rect(21 - width, 15, width, 1, curtainFold);

  // Wall clock. Its hands only ever go forward.
  const cx = 30;
  const cy = 7;
  for (let dy = -3; dy <= 3; dy++) {
    for (let dx = -3; dx <= 3; dx++) {
      const d = Math.hypot(dx, dy);
      if (d > 3.4) continue;
      px(cx + dx, cy + dy, d >= 2.5 ? [70, 48, 56] : [250, 244, 230]);
    }
  }
  const hourAngle = (room.clock * Math.PI) / 180;
  const minuteAngle = ((room.clock * 12 + room.tick * 6) * Math.PI) / 180;
  line(cx, cy, cx + Math.sin(hourAngle) * 1.8, cy - Math.cos(hourAngle) * 1.8, [60, 40, 50]);
  line(cx, cy, cx + Math.sin(minuteAngle) * 2.4, cy - Math.cos(minuteAngle) * 2.4, [120, 70, 80]);

  // Plant
  const green = mixC([96, 160, 96], [0, 0, 0], k * 0.35);
  rect(3, 10, 1, 5, green);
  rect(2, 11, 1, 2, green);
  rect(4, 12, 1, 2, green);
  rect(2, 14, 4, 3, mixC([168, 90, 70], [0, 0, 0], k * 0.3));

  // Shelf with the record player
  rect(24, 15, 21, 1, wood);
  rect(25, 16, 1, 1, woodDark);
  rect(43, 16, 1, 1, woodDark);
  rect(27, 12, 14, 3, woodDark);

  const platter = [4, 5, 4];
  for (let i = 0; i < 3; i++) {
    rect(33 - platter[i], 10 + i, platter[i] * 2 + 1, 1, [21, 17, 31]);
  }
  rect(32, 11, 3, 1, [217, 80, 110]);
  if (room.record > 0.05) {
    // A shine travels round the record while it spins
    [0, Math.PI].forEach((offset) => {
      const a = room.spin + offset;
      px(33 + Math.cos(a) * 4, 11 + Math.sin(a) * 1.3, [130, 118, 175]);
    });
  }
  // Tone arm: rests at the side, lowers onto the record
  const armX = lerp(41, 35, room.arm);
  const armY = lerp(7, 10, room.arm);
  line(40, 9, armX, armY, [205, 205, 215]);

  // Music notes rise while the record plays
  if (room.record > 0.6) {
    for (let i = 0; i < 2; i++) {
      const phase = (now * 0.8 + i * 0.5) % 1;
      const x = 36 + i * 3 + Math.sin(phase * 6);
      const y = 8 - phase * 6;
      const a = (1 - phase) * room.record;
      px(x, y, [255, 200, 230], a);
      px(x + 1, y - 1, [255, 200, 230], a);
      px(x + 1, y - 2, [255, 200, 230], a);
    }
  }

  // Lamp
  const lamp = lampLevel(room, now);
  rect(46, 9, 1, 8, [90, 80, 90]);
  rect(44, 16, 5, 1, [90, 80, 90]);
  const shade = mixC([184, 168, 154], [255, 233, 160], lamp);
  rect(45, 5, 3, 1, shade);
  rect(44, 6, 5, 1, shade);
  rect(43, 7, 7, 2, shade);
  if (lamp > 0.5) px(46, 9, [255, 246, 200]);

  // The room gets darker at night
  rect(0, 0, ROOM_W, ROOM_H, [10, 8, 30], 0.2 * k);

  // Lamp light, spilling into the room
  if (lamp > 0.01) {
    for (let dy = -9; dy <= 9; dy++) {
      for (let dx = -11; dx <= 11; dx++) {
        const d = Math.hypot(dx * 0.8, dy);
        if (d >= 9) continue;
        let a = Math.pow(1 - d / 9, 1.5) * lamp * 0.45;
        if ((dx + dy) % 2 !== 0) a *= 0.6;
        const x = 46 + dx;
        const y = 8 + dy;
        if (x >= 0 && x < ROOM_W && y >= 0 && y < ROOM_H) px(x, y, [255, 205, 120], a);
      }
    }
  }
}

// The glass knob. It slides across and magnifies the room under it.
export function drawKnob(ctx, source, room, { w, h, scale, dpr }) {
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, w, h);

  const r = h * 0.44;
  const pad = h * 0.06;
  const cx = pad + r + (w - 2 * r - 2 * pad) * ease(room.tone);
  const cy = h / 2;

  // Shadow under the knob
  ctx.save();
  ctx.shadowColor = "rgba(0,0,0,0.5)";
  ctx.shadowBlur = h * 0.18;
  ctx.shadowOffsetY = h * 0.05;
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.fillStyle = "rgba(20,16,40,0.9)";
  ctx.fill();
  ctx.restore();

  // The magnified room
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.clip();
  ctx.imageSmoothingEnabled = false;
  const half = r / (scale * 1.7);
  ctx.drawImage(source, cx / scale - half, cy / scale - half, half * 2, half * 2, cx - r, cy - r, r * 2, r * 2);

  // Glass: a bright reflection and a darker rim
  const shine = ctx.createRadialGradient(cx - r * 0.35, cy - r * 0.4, r * 0.05, cx, cy, r);
  shine.addColorStop(0, "rgba(255,255,255,0.55)");
  shine.addColorStop(0.35, "rgba(255,255,255,0.1)");
  shine.addColorStop(0.7, "rgba(255,255,255,0)");
  shine.addColorStop(1, "rgba(255,255,255,0.18)");
  ctx.fillStyle = shine;
  ctx.fillRect(cx - r, cy - r, r * 2, r * 2);

  const rim = ctx.createRadialGradient(cx, cy, r * 0.6, cx, cy, r);
  rim.addColorStop(0, "rgba(10,6,30,0)");
  rim.addColorStop(1, "rgba(10,6,30,0.4)");
  ctx.fillStyle = rim;
  ctx.fillRect(cx - r, cy - r, r * 2, r * 2);
  ctx.restore();

  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.strokeStyle = "rgba(255,255,255,0.35)";
  ctx.lineWidth = Math.max(1, h * 0.03);
  ctx.stroke();
}
