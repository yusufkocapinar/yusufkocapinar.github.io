// @ts-check
import { defineConfig } from 'astro/config';
import { gorselleriHafiflet } from './src/lib/gorsel.mjs';

// Özel alan adı yok: site doğrudan https://yusufkocapinar.github.io adresinde yayınlanır.
export default defineConfig({
  site: 'https://yusufkocapinar.github.io',
  trailingSlash: 'ignore',
  integrations: [gorselleriHafiflet()],
});
