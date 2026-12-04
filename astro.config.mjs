// @ts-check
import { defineConfig } from 'astro/config';
import vercel from '@astrojs/vercel';
import { site } from './src/site.config.mjs';

// El sitio es estático; solo las rutas con `prerender = false` (el asistente de planificación) corren en servidor.
export default defineConfig({
  site: site.url,
  adapter: vercel({ maxDuration: 30 }),
  trailingSlash: 'always',
  build: { format: 'directory', inlineStylesheets: 'always' },
});
