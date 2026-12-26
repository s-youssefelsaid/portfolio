import { defineConfig, loadEnv, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

/**
 * SITE_URL is the final public origin (e.g. https://youssef-hassan.vercel.app).
 * When set, canonical / og:url / absolute og:image tags and sitemap.xml are emitted.
 * When unset, no canonical URL is written — no domain is ever invented.
 */
function siteMeta(siteUrl: string): Plugin {
  const origin = siteUrl.replace(/\/+$/, '');
  return {
    name: 'site-meta',
    transformIndexHtml(html, ctx) {
      const preload = Object.keys(ctx.bundle ?? {})
        .filter((f) => /(instrument-serif-latin-400-normal|geist-latin-wght-normal)-.*\.woff2$/.test(f))
        .map((f) => `<link rel="preload" href="/${f}" as="font" type="font/woff2" crossorigin />`)
        .join('\n    ');
      const absolute = origin
        ? `<link rel="canonical" href="${origin}/" />\n    <meta property="og:url" content="${origin}/" />`
        : '';
      return html
        .replace('<!--SITE_URL_TAGS-->', [absolute, preload].filter(Boolean).join('\n    '))
        .replace(/%OG_IMAGE%/g, `${origin}/og-image.png`);
    },
    generateBundle() {
      if (!origin) return;
      const today = new Date().toISOString().slice(0, 10);
      this.emitFile({
        type: 'asset',
        fileName: 'sitemap.xml',
        source: `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>${origin}/</loc><lastmod>${today}</lastmod></url>
</urlset>
`,
      });
      this.emitFile({
        type: 'asset',
        fileName: 'robots.txt',
        source: `User-agent: *\nAllow: /\n\nSitemap: ${origin}/sitemap.xml\n`,
      });
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const siteUrl = env.SITE_URL || env.VITE_SITE_URL || '';
  return {
    plugins: [react(), siteMeta(siteUrl)],
    build: { target: 'es2020', cssCodeSplit: true, sourcemap: false },
  };
});
