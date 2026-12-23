import { defineConfig } from 'astro/config';

export default defineConfig({
  output: 'static',
  site: 'https://boduo.id',
  build: {
    format: 'directory',
  },
});
