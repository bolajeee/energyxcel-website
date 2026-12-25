// Turns the full-size hero frames into the lighter set the site ships.
// Run after `npm run hero:frames`:  npm run hero:shrink
// Reads media/hero-frames-full/<set>, writes public/hero/<VERSION>/<set>. Frame 001 doubles as the poster.
// Bump VERSION in this file AND in src/components/ScrollHero.astro whenever the output changes:
// the folder is cached for a year (vercel.json), so a changed file must have a new path.
import sharp from 'sharp';
import { mkdirSync, readdirSync, rmSync, statSync } from 'node:fs';
import { join } from 'node:path';

const VERSION = 'v4';
const STRIDE = 1; // keep every frame: dropping frames made the scroll choppy, so we shrink each frame instead
// The large-screen set is AVIF: at 1920px it is far sharper than WebP for the same bytes (about 3.4MB for 91 frames).
// The page probes for AVIF and falls back to the 1200px WebP set where it is not supported.
const sets = {
  mobile: { width: 640, quality: 42, format: 'webp' },
  desktop: { width: 1200, quality: 50, format: 'webp' },
  'desktop-hd': { width: 1920, quality: 36, format: 'avif' },
};

const outRoot = join('public', 'hero', VERSION);
rmSync(outRoot, { recursive: true, force: true });

for (const [set, { width, quality, format }] of Object.entries(sets)) {
  const inDir = join('media', 'hero-frames-full', set);
  let files;
  try {
    files = readdirSync(inDir).filter((f) => f.endsWith('.webp')).sort();
  } catch {
    console.log(`${set}: no input at ${inDir}, skipped`);
    continue;
  }
  const outDir = join(outRoot, set);
  mkdirSync(outDir, { recursive: true });
  let bytes = 0;
  const kept = files.filter((_, i) => i % STRIDE === 0);
  for (let n = 0; n < kept.length; n++) {
    const out = join(outDir, `${String(n + 1).padStart(3, '0')}.${format}`);
    const img = sharp(join(inDir, kept[n])).resize({ width });
    await (format === 'avif' ? img.avif({ quality, effort: 4 }) : img.webp({ quality, effort: 6 })).toFile(out);
    bytes += statSync(out).size;
  }
  console.log(`${set}: ${kept.length} frames, ${(bytes / 1048576).toFixed(2)} MB (${format})`);
}
