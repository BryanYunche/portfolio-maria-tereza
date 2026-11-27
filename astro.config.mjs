import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// URL final do site: usada no sitemap, no link canônico e na imagem de compartilhamento.
export default defineConfig({
  site: 'https://portfolio-maria-tereza.vercel.app',
  integrations: [sitemap()],
});
