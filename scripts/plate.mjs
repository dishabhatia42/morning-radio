// Converts the illustration renders into the AVIF plates the site ships.
//
//   npm run plate -- <landscape.png> [portrait.png]
//
// Targets roughly 350 KB per plate, which is what saloon.wtf ships and is the
// point where the grain still survives compression.
import sharp from 'sharp';
import { statSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const kb = (p) => Math.round(statSync(p).size / 1024);

const jobs = [
  { src: process.argv[2], out: 'plate.avif', width: 2560 },
  { src: process.argv[3], out: 'plate-portrait.avif', width: 1440 },
];

if (!jobs[0].src) {
  console.error('usage: npm run plate -- <landscape.png> [portrait.png]');
  process.exit(1);
}

for (const { src, out, width } of jobs) {
  if (!src) continue;

  const dest = resolve(root, 'public', out);
  const meta = await sharp(src).metadata();

  await sharp(src)
    .resize({ width: Math.min(width, meta.width), withoutEnlargement: true })
    .avif({ quality: 62, effort: 6, chromaSubsampling: '4:2:0' })
    .toFile(dest);

  console.log(`${out}  ${meta.width}x${meta.height} -> ${Math.min(width, meta.width)}w  ${kb(dest)} KB`);
}
