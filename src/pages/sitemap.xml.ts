import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';

export const GET: APIRoute = async ({ site }) => {
  const repos = await getCollection('repos');
  const paths = ['/', '/portfolio/', '/about/', ...repos.map(({ id }) => `/repos/${encodeURIComponent(id)}/`)];
  const urls = paths.map((path) => `  <url><loc>${new URL(path, site)}</loc></url>`);

  return new Response(`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join('\n')}
</urlset>
`, { headers: { 'Content-Type': 'application/xml' } });
};
