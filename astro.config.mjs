import { defineConfig } from 'astro/config';

// Il sito è statico: `npm run build` produce la cartella dist/ da caricare su qualunque hosting.
// SITE_URL e BASE_PATH permettono di pubblicarlo in una sottocartella (es. GitHub Pages)
// o alla radice di un dominio (es. devpsychobiology.com) senza toccare il codice.
export default defineConfig({
  site: process.env.SITE_URL || 'https://www.devpsychobiology.com',
  base: process.env.BASE_PATH || '/',
  trailingSlash: 'always',
});
