import { defineConfig } from 'astro/config';
import { createHash } from 'node:crypto';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

// Content Security Policy. Astro hashes the scripts and styles it bundles. Scripts marked `is:inline`
// are written by hand (they must run before first paint), so Astro cannot hash them. We hash them
// here, from the source, on every build. Edit one and its hash updates by itself; nothing to remember.
const walk = (dir) =>
  readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? walk(path) : path.endsWith('.astro') ? [path] : [];
  });

const inlineScriptHashes = walk('src').flatMap((file) =>
  [...readFileSync(file, 'utf8').matchAll(/<script\s+is:inline\s*>([\s\S]*?)<\/script>/g)].map(
    // Astro writes the script with LF line endings, so hash that form
    (m) => 'sha256-' + createHash('sha256').update(m[1].replace(/\r\n/g, '\n')).digest('base64'),
  ),
);

export default defineConfig({
  site: 'https://energyxcelltd.com',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
  security: {
    csp: {
      scriptDirective: { hashes: inlineScriptHashes },
      directives: [
        "default-src 'self'",
        "img-src 'self' data:", // data: is the film-grain texture
        "font-src 'self'",
        "connect-src 'self'",
        'frame-src https://www.google.com', // the map on the contact page
        "object-src 'none'",
        "base-uri 'none'",
        "form-action 'self'",
      ],
    },
  },
});
