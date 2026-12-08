// Builds every logo asset from the client's logo file (public/brand/main-logo.jpeg, on white).
// Run `pnpm brand` after replacing that file. See docs/BRAND.md.
//
//   public/brand/isle-homes-logo-full.png     full logo, full colour, transparent   (light backgrounds)
//   public/brand/isle-homes-logo-reverse.png  full logo, blues → paper, transparent (loader, on lagoon)
//   public/brand/isle-homes-mark.png          house + waves, full colour, transparent
//   public/brand/isle-homes-mark-reverse.png  house + waves, blues → paper          (nav, curtain, share cards)
//   public/brand/isle-homes-logo.png          512×512 full logo on white            (Google logo, manifest)
//   app/icon.png, app/apple-icon.png, app/favicon.ico                              (browser / home-screen icons)
import { writeFile, rm } from 'node:fs/promises';
import { join } from 'node:path';
import sharp from 'sharp';

const root = process.cwd();
const SRC = join(root, 'public/brand/main-logo.jpeg');
const out = (p) => join(root, p);
const PAPER = [0xf5, 0xf3, 0xef];
// Mark (house + waves) region in the source; the wordmark sits left of and below it.
const MARK = { left: 382, top: 268, width: 901 - 382 + 1, height: 534 - 268 + 1 };

const { data, info } = await sharp(SRC).removeAlpha().raw().toBuffer({ resolveWithObject: true });
const { width: W, height: H } = info;

// The logo's inks: red, navy, light blue.
const INKS = [
  [238, 38, 44],
  [28, 58, 102],
  [138, 166, 187],
];

/**
 * White → transparent. Each pixel is read as a blend of white and the nearest ink: the blend amount
 * is its alpha, so anti-aliased edges fade out cleanly while solid areas stay fully opaque.
 */
function toRgba(reverse) {
  const px = Buffer.alloc(W * H * 4);
  for (let i = 0, j = 0; i < data.length; i += 3, j += 4) {
    const r = data[i], g = data[i + 1], b = data[i + 2];
    if (Math.min(r, g, b) > 248) continue; // white and JPEG noise
    const d = [255 - r, 255 - g, 255 - b];
    let a = 0, best = Infinity;
    for (const ink of INKS) {
      const k = [255 - ink[0], 255 - ink[1], 255 - ink[2]];
      const t = Math.min(1, Math.max(0, (d[0] * k[0] + d[1] * k[1] + d[2] * k[2]) / (k[0] ** 2 + k[1] ** 2 + k[2] ** 2)));
      const err = (d[0] - t * k[0]) ** 2 + (d[1] - t * k[1]) ** 2 + (d[2] - t * k[2]) ** 2;
      if (err < best) [best, a] = [err, t];
    }
    if (a < 0.06) continue; // faint JPEG specks
    // Un-blend from white (solid pixels keep their own colour, including darker shading).
    let R = Math.max(0, 255 - (255 - r) / a), G = Math.max(0, 255 - (255 - g) / a), B = Math.max(0, 255 - (255 - b) / a);
    if (reverse && B > R + 20) {
      // Blues (wordmark, tagline, waves) → paper. The light-blue wave stays lighter than the navy one.
      const L = 0.299 * R + 0.587 * G + 0.114 * B;
      a *= Math.min(1, Math.max(0.5, 1 - (L - 70) / 200));
      [R, G, B] = PAPER;
    }
    px[j] = Math.round(R); px[j + 1] = Math.round(G); px[j + 2] = Math.round(B); px[j + 3] = Math.round(a * 255);
  }
  return sharp(px, { raw: { width: W, height: H, channels: 4 } });
}

async function save(img, file) {
  const buf = await img.png({ compressionLevel: 9, palette: false }).toBuffer();
  await writeFile(out(file), buf);
  const m = await sharp(buf).metadata();
  console.log(`${file}  ${m.width}×${m.height}`);
  return m;
}

const pad = (n) => ({ top: n, bottom: n, left: n, right: n, background: { r: 0, g: 0, b: 0, alpha: 0 } });
const fullBuf = async (reverse) => (await toRgba(reverse)).png().toBuffer();
const trimmed = async (reverse) => sharp(await sharp(await fullBuf(reverse)).trim().toBuffer()).extend(pad(8));
const mark = async (reverse) =>
  // Separate pipelines: within one, sharp trims before it extracts.
  sharp(await sharp(await sharp(await fullBuf(reverse)).extract(MARK).toBuffer()).trim().toBuffer()).extend(pad(4));

await save(await trimmed(false), 'public/brand/isle-homes-logo-full.png');
await save(await trimmed(true), 'public/brand/isle-homes-logo-reverse.png');
await save(await mark(false), 'public/brand/isle-homes-mark.png');
await save(await mark(true), 'public/brand/isle-homes-mark-reverse.png');

// Square full logo on white, for structured data and the web manifest.
const logoOnWhite = async (size, inner) =>
  sharp({ create: { width: size, height: size, channels: 4, background: '#ffffff' } }).composite([
    { input: await (await trimmed(false)).resize(inner, inner, { fit: 'inside' }).toBuffer(), gravity: 'center' },
  ]);
await save(await logoOnWhite(512, 448), 'public/brand/isle-homes-logo.png');

// Icons: the mark on a white rounded tile, so it reads on light and dark browser tabs alike. The mark is
// about 2:1 (so is the house alone: the roof is wide), so it is scaled nearly edge to edge.
const markColour = await (await mark(false)).toBuffer();
async function tile(size, { radius = 0.22, inset = 0.14 } = {}) {
  const r = Math.round(size * radius);
  const bg = Buffer.from(`<svg width="${size}" height="${size}"><rect width="${size}" height="${size}" rx="${r}" fill="#fff"/></svg>`);
  const inner = Math.round(size * (1 - 2 * inset));
  const m = await sharp(markColour).resize(inner, inner, { fit: 'inside' }).toBuffer();
  return sharp(bg).composite([{ input: m, gravity: 'center' }]).png().toBuffer();
}
await writeFile(out('app/icon.png'), await tile(512, { inset: 0.08 }));
console.log('app/icon.png  512×512');
// iOS draws its own rounded corners and has no transparency: full-bleed white.
await writeFile(out('app/apple-icon.png'), await tile(180, { radius: 0, inset: 0.12 }));
console.log('app/apple-icon.png  180×180');

// favicon.ico with embedded PNGs (16, 32, 48) for browsers that request /favicon.ico directly.
const sizes = [16, 32, 48];
const pngs = await Promise.all(sizes.map((s) => tile(s, { radius: 0.2, inset: 0.03 })));
const header = Buffer.alloc(6 + 16 * sizes.length);
header.writeUInt16LE(0, 0);
header.writeUInt16LE(1, 2);
header.writeUInt16LE(sizes.length, 4);
let offset = header.length;
sizes.forEach((s, k) => {
  const e = 6 + 16 * k;
  header.writeUInt8(s, e);
  header.writeUInt8(s, e + 1);
  header.writeUInt8(0, e + 2);
  header.writeUInt8(0, e + 3);
  header.writeUInt16LE(1, e + 4);
  header.writeUInt16LE(32, e + 6);
  header.writeUInt32LE(pngs[k].length, e + 8);
  header.writeUInt32LE(offset, e + 12);
  offset += pngs[k].length;
});
await writeFile(out('app/favicon.ico'), Buffer.concat([header, ...pngs]));
console.log('app/favicon.ico  16/32/48');

// The old placeholder icon would take precedence over icon.png.
await rm(out('app/icon.svg'), { force: true });
