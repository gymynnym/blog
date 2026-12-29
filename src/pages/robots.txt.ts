import type { APIRoute } from 'astro';
import { catalogPath } from '@/lib/routes';

export const GET: APIRoute = ({ site }) => {
  if (!site) {
    throw new Error('Set site in astro.config.mjs to generate robots.txt.');
  }

  const sitemapUrl = new URL('/sitemap.xml', site);
  const catalogUrl = new URL(catalogPath, site);
  const robots = `User-agent: *\nAllow: /\n\nSitemap: ${sitemapUrl.href}\nAgentmap: ${catalogUrl.href}\n`;

  return new Response(robots, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
