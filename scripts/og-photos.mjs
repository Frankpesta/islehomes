// Share cards (next/og) can't decode WebP, so every photo in public/media gets a 1200×630 JPEG twin
// in assets/og/. Run `pnpm og:photos` whenever a photo in public/media is added or replaced.
import { readdir, mkdir } from 'node:fs/promises';
import { join, parse } from 'node:path';
import sharp from 'sharp';

const src = join(process.cwd(), 'public/media');
const out = join(process.cwd(), 'assets/og');
await mkdir(out, { recursive: true });
const files = (await readdir(src)).filter((f) => /\.(webp|jpe?g|png)$/i.test(f));
for (const f of files) {
  await sharp(join(src, f)).resize(1200, 630, { fit: 'cover' }).jpeg({ quality: 78, mozjpeg: true }).toFile(join(out, `${parse(f).name}.jpg`));
}
console.log(`og:photos → ${files.length} JPEGs in assets/og`);
