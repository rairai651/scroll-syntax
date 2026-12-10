// Deterministic pseudo-random generator from a numeric seed
function rng(seed) {
  let s = (Math.abs(Math.floor(seed)) % 2147483646) + 1;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

function pt([x, y]) {
  return x.toFixed(2) + "," + y.toFixed(2);
}

export function seedFrom(value) {
  const str = String(value ?? "ysse");
  let hash = 2166136261;
  for (let i = 0; i < str.length; i++) {
    hash ^= str.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return Math.abs(hash) || 1337;
}

// High-detail organic crumpled cotton paper mesh with micro-folds, ridges, and deep crevices
export function makeCrumple(seed) {
  const r = rng(seed * 48271 + 11);
  const cx = 50;
  const cy = 50;
  const sectors = 30;
  const rings = [
    { baseR: 43.5, jitterR: 5.2, jitterA: 0.09 }, // outer pinched paper edge
    { baseR: 32.5, jitterR: 5.5, jitterA: 0.14 }, // outer ridge ring
    { baseR: 21.0, jitterR: 4.8, jitterA: 0.18 }, // mid crumple ring
    { baseR: 10.5, jitterR: 3.4, jitterA: 0.24 }, // inner core ring
  ];

  // Multi-lobe organic deformation so the silhouette feels genuinely hand-crumpled
  const phase1 = r() * Math.PI * 2;
  const phase2 = r() * Math.PI * 2;
  const phase3 = r() * Math.PI * 2;

  const ringPoints = rings.map((ring, ringIdx) => {
    const pts = [];
    for (let i = 0; i < sectors; i++) {
      const baseAngle = (i / sectors) * Math.PI * 2;
      const lobe =
        Math.sin(baseAngle * 3 + phase1) * 2.1 +
        Math.cos(baseAngle * 5 + phase2) * 1.4 +
        Math.sin(baseAngle * 7 + phase3) * 0.9;
      const scale = ringIdx === 0 ? 1 : 1 - ringIdx * 0.18;
      const rad =
        ring.baseR +
        lobe * scale +
        (r() - 0.5) * ring.jitterR * 2;
      const ang = baseAngle + (r() - 0.5) * ring.jitterA * 2;
      pts.push([cx + Math.cos(ang) * rad, cy + Math.sin(ang) * rad]);
    }
    return pts;
  });

  const center = [cx + (r() - 0.5) * 3, cy + (r() - 0.5) * 3];
  const triangles = [];
  const creases = [];
  const highlights = [];

  // Connect adjacent rings into dense organic facets + collect fold lines
  for (let ringIdx = 0; ringIdx < ringPoints.length - 1; ringIdx++) {
    const outer = ringPoints[ringIdx];
    const inner = ringPoints[ringIdx + 1];
    for (let i = 0; i < sectors; i++) {
      const j = (i + 1) % sectors;
      if ((i + ringIdx) % 2 === 0) {
        triangles.push([outer[i], outer[j], inner[j]]);
        triangles.push([outer[i], inner[j], inner[i]]);
        if (r() < 0.62) creases.push([outer[i], inner[j]]);
        if (r() < 0.45) highlights.push([inner[i], inner[j]]);
      } else {
        triangles.push([outer[i], outer[j], inner[i]]);
        triangles.push([outer[j], inner[j], inner[i]]);
        if (r() < 0.62) creases.push([outer[j], inner[i]]);
        if (r() < 0.45) highlights.push([outer[i], inner[i]]);
      }
    }
  }

  // Innermost ring to center
  const innermost = ringPoints[ringPoints.length - 1];
  for (let i = 0; i < sectors; i++) {
    const j = (i + 1) % sectors;
    triangles.push([innermost[i], innermost[j], center]);
    if (r() < 0.55) creases.push([innermost[i], center]);
  }

  // Directional key light from top-left (-2.25 rad) with warm archival cotton tones
  const lightAngle = -2.25;
  const facets = triangles.map((t) => {
    const mx = (t[0][0] + t[1][0] + t[2][0]) / 3 - cx;
    const my = (t[0][1] + t[1][1] + t[2][1]) / 3 - cy;
    const dist = Math.hypot(mx, my) / 45;
    const facing = Math.cos(Math.atan2(my, mx) - lightAngle);

    // Sharp micro-fold contrast so adjacent paper facets catch light & cast deep fold shadows
    const foldFlip = (r() - 0.5) * 26;
    const rawLight = 84 + facing * 11 - dist * 7 + foldFlip;
    const lightness = Math.max(54, Math.min(99, rawLight));
    const sat = lightness > 90 ? 14 : 18;
    const hue = lightness > 86 ? 40 : 35;

    return {
      points: t.map(pt).join(" "),
      fill: `hsl(${hue} ${sat}% ${lightness.toFixed(1)}%)`,
    };
  });

  return {
    facets,
    outline: ringPoints[0].map(pt).join(" "),
    creases: creases.map(([a, b]) => ({
      x1: a[0].toFixed(2),
      y1: a[1].toFixed(2),
      x2: b[0].toFixed(2),
      y2: b[1].toFixed(2),
      opacity: (0.16 + r() * 0.24).toFixed(2),
    })),
    highlights: highlights.map(([a, b]) => ({
      x1: a[0].toFixed(2),
      y1: a[1].toFixed(2),
      x2: b[0].toFixed(2),
      y2: b[1].toFixed(2),
      opacity: (0.35 + r() * 0.45).toFixed(2),
    })),
  };
}

// Fine organic crease network for the unfolded stationery sheet (100 x 130 box)
export function makeCreases(seed) {
  const r = rng(seed * 7919 + 17);
  const cols = 8;
  const rows = 10;
  const grid = [];

  for (let y = 0; y <= rows; y++) {
    const row = [];
    for (let x = 0; x <= cols; x++) {
      const jx = x === 0 || x === cols ? 0 : (r() - 0.5) * 7.5;
      const jy = y === 0 || y === rows ? 0 : (r() - 0.5) * 8.5;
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
      const pairs =
        (x + y) % 2 === 0
          ? [
              [a, b, d],
              [a, d, c],
            ]
          : [
              [a, b, c],
              [b, d, c],
            ];
      pairs.forEach((t) => {
        const alpha = (0.012 + r() * 0.042).toFixed(3);
        cells.push({
          points: t.map(pt).join(" "),
          fill:
            r() < 0.52
              ? "rgba(92,70,36," + alpha + ")"
              : "rgba(255,253,247," + (Number(alpha) * 2.2).toFixed(3) + ")",
        });
      });
    }
  }

  return cells;
}
