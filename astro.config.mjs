import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://energyxcelltd.com',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
});
