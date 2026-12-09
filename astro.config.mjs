import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// GitHub Pages com domínio próprio: https://triaedu.com.br/ (arquivo public/CNAME).
export default defineConfig({
  site: 'https://triaedu.com.br',
  trailingSlash: 'ignore',
  integrations: [sitemap()],
});
