import sharp from 'sharp';
import { mkdir } from 'node:fs/promises';
await mkdir('public/photos/4k', { recursive: true });
for (let i = 1; i <= 5; i++) {
  await sharp(`public/photos/memory-${i}.jpg`).rotate().resize({ width: 3840, height: 3840, fit: 'inside', kernel: 'lanczos3' }).sharpen({ sigma: 0.65 }).jpeg({ quality: 92, mozjpeg: true }).toFile(`public/photos/4k/memory-${i}.jpg`);
  await sharp(`public/photos/memory-${i}.jpg`).rotate().resize({ width: 1200, height: 1200, fit: 'inside', withoutEnlargement: true }).webp({ quality: 88 }).toFile(`public/photos/memory-${i}.webp`);
}
console.log('Created web previews and 3840px long-edge upscaled JPEGs. Originals preserved.');
