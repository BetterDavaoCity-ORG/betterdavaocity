// Draws the footer's durian (Davao is the Durian Capital of the
// Philippines) as flat faceted shapes: pyramid thorns set over an egg-shaped
// husk, each face shaded by one light, in four navy tones. No gradients or
// shadows: the roundness comes from the thorns crowding toward the edges.
//
//   node scripts/durian-mark.js
//
// Output: public/durian-mark.svg, shown as a lazy <img> behind the footer
// links. Tones are navy tokens from src/index.css (an <img> cannot read CSS
// variables); they sit just above the footer's night navy so the fruit
// stays quiet behind text.
import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const outFile = fileURLToPath(
  new URL('../public/durian-mark.svg', import.meta.url)
);

// Darkest to lightest: navy-900, navy-800, navy-700, navy-600.
const TONES = ['#0b1f4d', '#142755', '#1f3260', '#34456e'];

// ── Shape ────────────────────────────────────────────────────
const W = 240;
const H = 300;
const CX = 120;
const CY = 172;
const RX = 88; // husk radii, before the thorns
const RY = 104;
const TILT = (-14 * Math.PI) / 180; // lean the top toward the viewer
const THORN = 10; // half the width of a thorn's base
const RISE = 16; // thorn height
const CROWN = 76; // degrees of latitude kept clear for the stalk's collar

// Light from the upper left, a little in front.
const LIGHT = norm([-0.55, 0.65, 0.55]);

// ── Vector helpers ───────────────────────────────────────────
function norm(v) {
  const l = Math.hypot(...v);
  return v.map(c => c / l);
}
const add = (a, b) => a.map((c, i) => c + b[i]);
const sub = (a, b) => a.map((c, i) => c - b[i]);
const mul = (a, s) => a.map(c => c * s);
const dot = (a, b) => a.reduce((s, c, i) => s + c * b[i], 0);
const cross = (a, b) => [
  a[1] * b[2] - a[2] * b[1],
  a[2] * b[0] - a[0] * b[2],
  a[0] * b[1] - a[1] * b[0],
];
// Rotate about the x axis: tips the crown toward the viewer.
const tilt = ([x, y, z]) => [
  x,
  y * Math.cos(TILT) - z * Math.sin(TILT),
  y * Math.sin(TILT) + z * Math.cos(TILT),
];
const screen = ([x, y]) => [CX + x, CY - y];
// Whole units: at the size shown, tenths are invisible and double the file.
const fmt = n => Math.round(n);

/** Point and outward normal on the husk at latitude/longitude (radians). */
function husk(lat, lon) {
  // Egg: a little fuller below the middle.
  const rx = RX * (1 - 0.05 * Math.sin(lat));
  const p = [
    rx * Math.cos(lat) * Math.sin(lon),
    RY * Math.sin(lat),
    rx * Math.cos(lat) * Math.cos(lon),
  ];
  const n = norm([p[0] / rx ** 2, p[1] / RY ** 2, p[2] / rx ** 2]);
  return { p: tilt(p), n: tilt(n) };
}

/** Index into TONES for a face normal. */
function tone(n) {
  const l = dot(n, LIGHT);
  if (l > 0.72) return 3;
  if (l > 0.42) return 2;
  if (l > 0.12) return 1;
  return 0;
}

// ── Thorns ───────────────────────────────────────────────────
// Rows of latitude spaced one thorn apart; each row holds as many thorns as
// fit round it, offset every other row like the real husk.
const faces = [];
const rowStep = (2 * THORN) / RY;
let row = 0;
for (
  let lat = -Math.PI / 2 + rowStep;
  lat < (CROWN * Math.PI) / 180;
  lat += rowStep, row++
) {
  const ring = 2 * Math.PI * RX * Math.cos(lat);
  const count = Math.max(6, Math.round(ring / (2 * THORN)));
  for (let k = 0; k < count; k++) {
    const lon = ((k + (row % 2) / 2) / count) * 2 * Math.PI;
    const { p, n } = husk(lat, lon);
    if (n[2] < -0.25) continue; // round the back, hidden
    // A square base on the husk, turned 45°, and an apex above it.
    const t1 = norm(
      cross([0, 1, 0], n).some(Math.abs) ? cross([0, 1, 0], n) : [1, 0, 0]
    );
    const t2 = cross(n, t1);
    const base = [t1, t2, mul(t1, -1), mul(t2, -1)].map(t =>
      add(p, mul(t, THORN))
    );
    const apex = add(p, mul(n, RISE));
    for (let i = 0; i < 4; i++) {
      const a = base[i],
        b = base[(i + 1) % 4];
      let fn = norm(cross(sub(a, apex), sub(b, apex)));
      if (dot(fn, n) < 0) fn = mul(fn, -1);
      if (fn[2] <= 0) continue; // faces turned away
      const depth = (a[2] + b[2] + apex[2]) / 3;
      faces.push({ pts: [apex, a, b], tone: tone(fn), depth });
    }
  }
}
faces.sort((f, g) => f.depth - g.depth);

// ── Assemble ─────────────────────────────────────────────────
const poly = pts =>
  'M' +
  pts
    .map(screen)
    .map(([x, y]) => `${fmt(x)} ${fmt(y)}`)
    .join('L') +
  'Z';

// The husk under the thorns, in the darkest tone.
const outline = [];
for (let i = 0; i < 96; i++) {
  const a = (i / 96) * 2 * Math.PI;
  const rx = RX * (1 - 0.05 * Math.sin(a));
  outline.push(tilt([rx * Math.cos(a), RY * Math.sin(a), 0]));
}

// Painter's order matters (far faces first), so consecutive faces of the
// same tone are merged into one path, keeping the order between tones.
const runs = [];
for (const f of faces) {
  const last = runs.at(-1);
  if (last && last.tone === f.tone) last.d += poly(f.pts);
  else runs.push({ tone: f.tone, d: poly(f.pts) });
}

// The stalk and its collar on the crown, lit from the left.
const top = husk(Math.PI / 2, 0).p;
const [tx, ty] = screen(top);
const collar = (cx, cy, rx, ry) =>
  `M${fmt(cx - rx)} ${fmt(cy)}A${rx} ${ry} 0 1 0 ${fmt(cx + rx)} ${fmt(cy)}A${rx} ${ry} 0 1 0 ${fmt(cx - rx)} ${fmt(cy)}Z`;
const stalk = [
  `<path fill="${TONES[0]}" d="${collar(tx, ty, 22, 9)}"/>`,
  `<path fill="${TONES[2]}" d="M${fmt(tx - 20)} ${fmt(ty - 2)}A20 7 0 0 1 ${fmt(tx + 20)} ${fmt(ty - 2)}L${fmt(tx + 6)} ${fmt(ty - 3)}Z"/>`,
  `<path fill="${TONES[1]}" d="M${fmt(tx - 7)} ${fmt(ty - 2)}C${fmt(tx - 6)} ${fmt(ty - 26)} ${fmt(tx - 3)} ${fmt(ty - 44)} ${fmt(tx + 4)} ${fmt(ty - 62)}L${fmt(tx + 15)} ${fmt(ty - 60)}C${fmt(tx + 9)} ${fmt(ty - 44)} ${fmt(tx + 7)} ${fmt(ty - 26)} ${fmt(tx + 8)} ${fmt(ty - 2)}Z"/>`,
  `<path fill="${TONES[3]}" d="M${fmt(tx - 7)} ${fmt(ty - 2)}C${fmt(tx - 6)} ${fmt(ty - 26)} ${fmt(tx - 3)} ${fmt(ty - 44)} ${fmt(tx + 4)} ${fmt(ty - 62)}L${fmt(tx + 7)} ${fmt(ty - 61)}C${fmt(tx + 2)} ${fmt(ty - 44)} ${fmt(tx)} ${fmt(ty - 26)} ${fmt(tx)} ${fmt(ty - 2)}Z"/>`,
  `<path fill="${TONES[2]}" d="M${fmt(tx + 1)} ${fmt(ty - 63)}L${fmt(tx + 17)} ${fmt(ty - 60)}L${fmt(tx + 15)} ${fmt(ty - 55)}L${fmt(tx + 3)} ${fmt(ty - 57)}Z"/>`,
];

const svg =
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}">` +
  `<!-- Durian, generated by scripts/durian-mark.js. -->` +
  `<path fill="${TONES[0]}" d="${poly(outline)}"/>` +
  runs.map(r => `<path fill="${TONES[r.tone]}" d="${r.d}"/>`).join('') +
  stalk.join('') +
  `</svg>\n`;
writeFileSync(outFile, svg);
console.log(
  `${faces.length} faces in ${runs.length} runs; wrote ${outFile} (${(svg.length / 1024).toFixed(1)} KB)`
);
