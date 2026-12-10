// Shared terrain helpers for the scripts that draw Davao from real elevation
// data (apo-skyline.js).
//
// Data: Mapzen Terrain Tiles on AWS Open Data (terrarium PNGs, mostly USGS
// SRTM around Davao), public and keyless. Tiles are cached in
// node_modules/.cache/terrain-tiles, so re-runs work offline. No
// dependencies: the tiles are plain 8-bit PNGs, decoded with node:zlib.
import { mkdirSync, existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { inflateSync } from 'node:zlib';

const root = fileURLToPath(new URL('..', import.meta.url));
const cacheDir = join(root, 'node_modules/.cache/terrain-tiles');

export const Z = 11; // about 68 m per data pixel at Davao's latitude
export const TILE = 256;
export const R = 6_371_000; // Earth radius, metres

const tileUrl = (x, y) =>
  `https://s3.amazonaws.com/elevation-tiles-prod/terrarium/${Z}/${x}/${y}.png`;

/** Web Mercator tile coordinates (fractional) at zoom Z. */
export const lonToX = lon => ((lon + 180) / 360) * 2 ** Z;
export const latToY = lat => {
  const r = (lat * Math.PI) / 180;
  return ((1 - Math.log(Math.tan(r) + 1 / Math.cos(r)) / Math.PI) / 2) * 2 ** Z;
};

/** Minimal PNG decoder for 8-bit RGB or RGBA, non-interlaced. */
function decodePng(buf) {
  let pos = 8;
  let width, height, colorType;
  const idat = [];
  while (pos < buf.length) {
    const len = buf.readUInt32BE(pos);
    const type = buf.toString('ascii', pos + 4, pos + 8);
    const data = buf.subarray(pos + 8, pos + 8 + len);
    if (type === 'IHDR') {
      width = data.readUInt32BE(0);
      height = data.readUInt32BE(4);
      colorType = data[9];
      if (data[8] !== 8 || data[12] !== 0 || ![2, 6].includes(colorType)) {
        throw new Error('Unsupported PNG: expected 8-bit RGB(A), no interlace');
      }
    } else if (type === 'IDAT') idat.push(data);
    else if (type === 'IEND') break;
    pos += 12 + len;
  }
  const bpp = colorType === 6 ? 4 : 3;
  const raw = inflateSync(Buffer.concat(idat));
  const stride = width * bpp;
  const px = Buffer.alloc(stride * height);
  for (let y = 0; y < height; y++) {
    const filter = raw[y * (stride + 1)];
    const line = raw.subarray(y * (stride + 1) + 1, (y + 1) * (stride + 1));
    for (let i = 0; i < stride; i++) {
      const a = i >= bpp ? px[y * stride + i - bpp] : 0;
      const b = y > 0 ? px[(y - 1) * stride + i] : 0;
      const c = y > 0 && i >= bpp ? px[(y - 1) * stride + i - bpp] : 0;
      let v = line[i];
      if (filter === 1) v += a;
      else if (filter === 2) v += b;
      else if (filter === 3) v += (a + b) >> 1;
      else if (filter === 4) {
        const p = a + b - c;
        const pa = Math.abs(p - a),
          pb = Math.abs(p - b),
          pc = Math.abs(p - c);
        v += pa <= pb && pa <= pc ? a : pb <= pc ? b : c;
      }
      px[y * stride + i] = v & 0xff;
    }
  }
  return { width, height, bpp, px };
}

const tiles = new Map();
async function loadTile(x, y) {
  const key = `${x}/${y}`;
  if (tiles.has(key)) return;
  const file = join(cacheDir, `${Z}-${x}-${y}.png`);
  if (!existsSync(file)) {
    const res = await fetch(tileUrl(x, y));
    if (!res.ok) throw new Error(`Tile ${key}: HTTP ${res.status}`);
    writeFileSync(file, Buffer.from(await res.arrayBuffer()));
  }
  tiles.set(key, decodePng(readFileSync(file)));
}

/** Loads (and caches) every tile covering a lat/lon box. Returns the count. */
export async function loadTilesInBox({ s, n, w, e }) {
  mkdirSync(cacheDir, { recursive: true });
  const x0 = Math.floor(lonToX(w)),
    x1 = Math.floor(lonToX(e));
  const y0 = Math.floor(latToY(n)),
    y1 = Math.floor(latToY(s));
  for (let x = x0; x <= x1; x++)
    for (let y = y0; y <= y1; y++) await loadTile(x, y);
  return (x1 - x0 + 1) * (y1 - y0 + 1);
}

/** Raw height of one data pixel, in global pixel coordinates. */
function pixel(gx, gy) {
  const t = tiles.get(`${Math.floor(gx / TILE)}/${Math.floor(gy / TILE)}`);
  if (!t) return 0;
  const i = ((gy % TILE) * t.width + (gx % TILE)) * t.bpp;
  return t.px[i] * 256 + t.px[i + 1] + t.px[i + 2] / 256 - 32768;
}

/**
 * Elevation in metres, interpolated between data pixels so near ground has
 * no 68 m steps. The sea (terrarium reads below zero) counts as 0.
 */
export function elevation(lat, lon) {
  const fx = lonToX(lon) * TILE - 0.5,
    fy = latToY(lat) * TILE - 0.5;
  const x = Math.floor(fx),
    y = Math.floor(fy);
  const u = fx - x,
    v = fy - y;
  const h =
    pixel(x, y) * (1 - u) * (1 - v) +
    pixel(x + 1, y) * u * (1 - v) +
    pixel(x, y + 1) * (1 - u) * v +
    pixel(x + 1, y + 1) * u * v;
  return Math.max(0, h);
}

/** The point `dist` metres from lat/lon along a bearing (degrees). */
export function destination(lat, lon, bearingDeg, dist) {
  const b = (bearingDeg * Math.PI) / 180;
  const p1 = (lat * Math.PI) / 180,
    l1 = (lon * Math.PI) / 180;
  const d = dist / R;
  const p2 = Math.asin(
    Math.sin(p1) * Math.cos(d) + Math.cos(p1) * Math.sin(d) * Math.cos(b)
  );
  const l2 =
    l1 +
    Math.atan2(
      Math.sin(b) * Math.sin(d) * Math.cos(p1),
      Math.cos(d) - Math.sin(p1) * Math.sin(p2)
    );
  return [(p2 * 180) / Math.PI, (l2 * 180) / Math.PI];
}

/** Douglas-Peucker on [x, y] points. */
export function simplify(pts, tol) {
  if (pts.length < 3) return pts;
  const [ax, ay] = pts[0],
    [bx, by] = pts[pts.length - 1];
  const len = Math.hypot(bx - ax, by - ay) || 1;
  let max = 0,
    idx = 0;
  for (let i = 1; i < pts.length - 1; i++) {
    const [px, py] = pts[i];
    const d =
      Math.abs((by - ay) * px - (bx - ax) * py + bx * ay - by * ax) / len;
    if (d > max) ((max = d), (idx = i));
  }
  if (max <= tol) return [pts[0], pts[pts.length - 1]];
  return [
    ...simplify(pts.slice(0, idx + 1), tol).slice(0, -1),
    ...simplify(pts.slice(idx), tol),
  ];
}
