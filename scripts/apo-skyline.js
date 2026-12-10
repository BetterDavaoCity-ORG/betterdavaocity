// Draws the home hero's skyline (Mount Apo and Davao Gulf as seen from the Coastal
// Road in Davao City) from real elevation data, so the landscape is the place
// itself and not an invented silhouette.
//
//   node scripts/apo-skyline.js
//
// Data and tile handling: scripts/terrain.js. Output:
// src/components/layout/Skyline.tsx, the foot of the home hero, an inline
// SVG whose layers take their colours from the navy tokens.
import { writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { format, resolveConfig } from 'prettier';
import {
  destination,
  elevation,
  loadTilesInBox,
  R,
  simplify,
} from './terrain.js';

const root = fileURLToPath(new URL('..', import.meta.url));
const outFile = join(root, 'src/components/layout/Skyline.tsx');

// ── The view ─────────────────────────────────────────────────
// From the Davao City Coastal Road near Times Beach, at street level,
// facing Mount Apo: Davao Gulf on the left, Apo and Talomo ahead, the
// city's hills to the right, and the shore itself as the dark front that
// closes the home hero.
const VIEWER = { lat: 7.0505, lon: 125.5955 };
const SHORE_BEARING = 150; // degrees from the road to the water's edge
const EYE = 2; // metres above the ground: standing on the seawall
const APO = { lat: 6.9875, lon: 125.2733 }; // summit, to aim the view
const FOV = 160; // degrees across the strip
// Turn left of Apo so open water on the gulf fills the left of the strip.
const OFFSET = -14;
const MAX_DIST = 75_000; // metres; Apo is about 38 km away
const STEP = 40; // metres between samples along each ray
// Heights interpolated across the waterline read a metre or so above the
// sea; ground lower than this counts as water.
const SHORE_NOISE = 2;

// Each layer is the skyline of all ground nearer than its limit, drawn far
// to near. Ridges stand on the horizon line; the ground layer (the city)
// fills down to the bottom edge, closing the hero, and the sea
// strip shows only where there is open water in front. Each layer is a
// Tailwind text colour (navy tokens in src/index.css) painted through
// fill="currentColor", so the skyline follows the tokens.
const LAYERS = [
  { name: 'far', to: MAX_DIST, tone: 'text-navy-300' },
  { name: 'middle', to: 22_000, tone: 'text-navy-500' },
  { name: 'near', to: 9_000, tone: 'text-navy-800' },
];
const SEA_TONE = 'text-navy-200'; // open gulf
// Night navy, the darkest front, where the hero meets the page below.
const GROUND = { to: 2_000, tone: 'text-navy-950' };
// ── Output size ──────────────────────────────────────────────
const WIDTH = 1440;
const HEIGHT = 176;
const HORIZON = 150; // y of the sea horizon
const TOP = 10; // y of the highest summit
const SIMPLIFY = 0.35; // px tolerance for Douglas-Peucker
// ── Geometry ─────────────────────────────────────────────────
const K = 0.13; // standard atmospheric refraction coefficient

// ── Run ──────────────────────────────────────────────────────
// Every tile the rays can touch: the box around the viewer at MAX_DIST.
const corners = [0, 90, 180, 270].map(b =>
  destination(VIEWER.lat, VIEWER.lon, b, MAX_DIST)
);
const tileCount = await loadTilesInBox({
  s: corners[2][0],
  n: corners[0][0],
  w: corners[3][1],
  e: corners[1][1],
});
console.log(`Tiles: ${tileCount}`);

// Walk from the road toward the gulf to the last land before the water:
// the seawall, where nothing on land stands between the eye and the sea.
for (let i = 0; i < 300; i++) {
  const [lat, lon] = destination(VIEWER.lat, VIEWER.lon, SHORE_BEARING, 10);
  if (elevation(lat, lon) <= 0) break;
  VIEWER.lat = lat;
  VIEWER.lon = lon;
}
console.log(`Seawall: ${VIEWER.lat.toFixed(4)}, ${VIEWER.lon.toFixed(4)}`);

// The eye is EYE above the ground at the viewer's spot.
const groundH = elevation(VIEWER.lat, VIEWER.lon);
const eyeH = groundH + EYE;
console.log(
  `Viewer ground: ${groundH.toFixed(1)} m; eye at ${eyeH.toFixed(1)} m`
);
if (groundH <= 0) throw new Error('VIEWER is in the sea; move it inland');

/** Elevation angle (radians) of ground at a distance, after curvature. */
const angleTo = (h, dist) =>
  Math.atan2(h - ((1 - K) * dist * dist) / (2 * R) - eyeH, dist);
// The sea horizon sits a little below level from the eye.
const dip = -Math.sqrt((2 * eyeH * (1 - K)) / R);

function bearing(from, to) {
  const p1 = (from.lat * Math.PI) / 180,
    p2 = (to.lat * Math.PI) / 180;
  const dl = ((to.lon - from.lon) * Math.PI) / 180;
  const y = Math.sin(dl) * Math.cos(p2);
  const x =
    Math.cos(p1) * Math.sin(p2) - Math.sin(p1) * Math.cos(p2) * Math.cos(dl);
  return ((Math.atan2(y, x) * 180) / Math.PI + 360) % 360;
}
const FACING = bearing(VIEWER, APO) + OFFSET;
console.log(`Facing ${FACING.toFixed(1)}° (${-OFFSET}° left of Mount Apo)`);

// For each screen column, the highest angle within each distance band.
// Ridges start at the horizon; the ground starts nowhere (open water).
const profiles = LAYERS.map(() => new Float64Array(WIDTH).fill(dip));
const ground = new Float64Array(WIDTH).fill(-Infinity);
let peak = { angle: -Infinity };
for (let col = 0; col < WIDTH; col++) {
  const az = (FACING - FOV / 2 + (FOV * (col + 0.5)) / WIDTH + 360) % 360;
  for (let d = STEP; d <= MAX_DIST; d += STEP) {
    const [lat, lon] = destination(VIEWER.lat, VIEWER.lon, az, d);
    const h = elevation(lat, lon);
    if (h <= SHORE_NOISE) continue;
    const a = angleTo(h, d);
    LAYERS.forEach((layer, i) => {
      if (d <= layer.to && a > profiles[i][col]) profiles[i][col] = a;
    });
    if (d <= GROUND.to && a > ground[col]) ground[col] = a;
    if (a > peak.angle) peak = { angle: a, az, d, h };
  }
}
console.log(
  `Highest point: ${Math.round(peak.h)} m at bearing ${peak.az.toFixed(1)}°, ` +
    `${(peak.d / 1000).toFixed(1)} km (${((peak.angle * 180) / Math.PI).toFixed(2)}° up)`
);

// One vertical scale for every layer: the sea horizon at HORIZON and the
// highest summit at TOP. Every layer stands on the sea.
const scale = (HORIZON - TOP) / (peak.angle - dip);
// The shore meets open water in a single column, which draws a sheer
// cliff; SHORE_SLOPE (px per px) eases the ground down into the sea.
const SHORE_SLOPE = 0.3;
function path(profile, floor = HORIZON) {
  const pts = Array.from(profile, (a, col) => [
    col + 0.5,
    Math.min(floor, HORIZON - (a - dip) * scale),
  ]);
  // Only open-water columns change, so real ground keeps its shape.
  if (floor === HEIGHT) {
    const water = Array.from(profile, a => a === -Infinity);
    for (let i = 1; i < WIDTH; i++)
      if (water[i])
        pts[i][1] = Math.min(pts[i][1], pts[i - 1][1] + SHORE_SLOPE);
    for (let i = WIDTH - 2; i >= 0; i--)
      if (water[i])
        pts[i][1] = Math.min(pts[i][1], pts[i + 1][1] + SHORE_SLOPE);
  }
  const line = simplify(
    [[0, pts[0][1]], ...pts, [WIDTH, pts.at(-1)[1]]],
    SIMPLIFY
  );
  const d = line.map(
    ([x, y], i) => `${i ? 'L' : 'M'}${+x.toFixed(1)} ${+y.toFixed(1)}`
  );
  return `${d.join('')}V${floor}H0Z`;
}

const ridges = LAYERS.map((l, i) => ({ ...l, d: path(profiles[i]) }));
const tsx = `// Generated by scripts/apo-skyline.js: do not edit by hand. Change the
// view in the script and run \`node scripts/apo-skyline.js\`.
//
// Mount Apo and Davao Gulf from the Davao City Coastal Road, drawn from
// Mapzen Terrain Tiles (USGS SRTM). Inline, so each layer takes its colour
// from a navy token. It closes the home hero: the hero's Navy Wash band is
// its sky, and its Night Navy shore is the darkest front.

export const SKYLINE_WIDTH = ${WIDTH};
export const SKYLINE_HEIGHT = ${HEIGHT};

export default function Skyline({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 ${WIDTH} ${HEIGHT}"
      width={${WIDTH}}
      height={${HEIGHT}}
      className={className}
      aria-hidden="true"
      focusable="false"
    >
${ridges.map(r => `      <path className="${r.tone}" fill="currentColor" d="${r.d}" />`).join('\n')}
      <rect
        className="${SEA_TONE}"
        fill="currentColor"
        x="0"
        y="${HORIZON}"
        width="${WIDTH}"
        height="${HEIGHT - HORIZON}"
      />
      <path className="${GROUND.tone}" fill="currentColor" d="${path(ground, HEIGHT)}" />
    </svg>
  );
}
`;
// Format as the pre-commit hook would, so a re-run with unchanged data
// leaves Skyline.tsx unchanged.
const formatted = await format(tsx, {
  ...(await resolveConfig(outFile)),
  filepath: outFile,
});
writeFileSync(outFile, formatted);
console.log(`Wrote ${outFile} (${(formatted.length / 1024).toFixed(1)} KB)`);
