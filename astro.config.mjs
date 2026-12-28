import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://perubuilds.archity.pe',
  build: { inlineStylesheets: 'never' },
  vite: { build: { assetsInlineLimit: 0 } },
});
