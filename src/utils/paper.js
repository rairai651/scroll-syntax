// Small helpers that draw crumpled paper (shapes are generated from a seed,
// so every notice gets its own ball, and it never changes between renders)

export function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// A number from a notice id like "7" (or any text)
export function seedFrom(id) {
  const n = Number(id);
  if (Number.isFinite(n)) return Math.round(n) + 1;
  return String(id)
    .split("")
    .reduce((sum, ch) => sum + ch.charCodeAt(0), 1);
}

const pt = (p) => p[0].toFixed(1) + "," + p[1].toFixed(1);

// A faceted ball of paper inside a 100 x 100 box
export function makeCrumple(seed) {
  const r = rng(seed * 9301 + 49297);
  const cx = 50;
  const cy = 50;
  const R = 40;
  const count = 14;
  const outer = [];
  const mid = [];

  for (let i = 0; i < count; i++) {
    const a = (i / count) * Math.PI * 2 + (r() - 0.5) * 0.25;
    const ro = R * (0.78 + r() * 0.22);
    const rm = R * (0.42 + r() * 0.2);
    const am = a + (r() - 0.5) * 0.3;
    outer.push([cx + Math.cos(a) * ro, cy + Math.sin(a) * ro]);
    mid.push([cx + Math.cos(am) * rm, cy + Math.sin(am) * rm]);
  }

  const triangles = [];
  for (let i = 0; i < count; i++) {
    const j = (i + 1) % count;
    triangles.push([outer[i], outer[j], mid[j]]);
    triangles.push([outer[i], mid[j], mid[i]]);
    triangles.push([[cx, cy], mid[i], mid[j]]);
  }

  const lightAngle = -2.2; // light comes from the upper left
  const facets = triangles.map((t) => {
    const mx = (t[0][0] + t[1][0] + t[2][0]) / 3 - cx;
    const my = (t[0][1] + t[1][1] + t[2][1]) / 3 - cy;
    const facing = Math.cos(Math.atan2(my, mx) - lightAngle);
    const lightness = Math.max(46, Math.min(99, 78 + facing * 12 + (r() - 0.5) * 24));
    return {
      points: t.map(pt).join(" "),
      fill: "hsl(215 8% " + lightness.toFixed(0) + "%)",
    };
  });

  return { facets, outline: outer.map(pt).join(" ") };
}

// Faint creases for the flattened sheet (in a 100 x 130 box)
export function makeCreases(seed) {
  const r = rng(seed * 7919 + 17);
  const cols = 5;
  const rows = 6;
  const grid = [];

  for (let y = 0; y <= rows; y++) {
    const row = [];
    for (let x = 0; x <= cols; x++) {
      const jx = x === 0 || x === cols ? 0 : (r() - 0.5) * 10;
      const jy = y === 0 || y === rows ? 0 : (r() - 0.5) * 12;
      row.push([(x / cols) * 100 + jx, (y / rows) * 130 + jy]);
    }
    grid.push(row);
  }

  const cells = [];
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      const a = grid[y][x];
      const b = grid[y][x + 1];
      const c = grid[y + 1][x];
      const d = grid[y + 1][x + 1];
      [
        [a, b, d],
        [a, d, c],
      ].forEach((t) => {
        const alpha = (0.015 + r() * 0.055).toFixed(3);
        cells.push({
          points: t.map(pt).join(" "),
          fill:
            r() < 0.5
              ? "rgba(80,62,30," + alpha + ")"
              : "rgba(255,255,255," + (Number(alpha) * 2).toFixed(3) + ")",
        });
      });
    }
  }

  return cells;
}
