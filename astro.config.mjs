import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://nazmul.kelenva.com',
  output: 'static',
  build: {
    format: 'directory',
  },
});
