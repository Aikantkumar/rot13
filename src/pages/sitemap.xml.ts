import type { APIRoute } from 'astro';
import { TOOL_PRESETS } from '../store/presets';

export const GET: APIRoute = () => {
  const base = 'https://rot-13.com';
  const urls: string[] = [`${base}/`];

  const informationPages = [
    '/information/ciphers',
    '/information/polybius-square',
    '/information/encoding',
    '/information/cryptography',
    '/information/about',
  ];

  for (const page of informationPages) {
    urls.push(`${base}${page}`);
  }

  for (const preset of TOOL_PRESETS) {
    urls.push(`${base}/tools/${preset.slug}`);
    urls.push(`${base}/tools/${preset.slug}-encoder`);
    urls.push(`${base}/tools/${preset.slug}-decoder`);
  }

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((url) => `  <url><loc>${url}</loc></url>`).join('\n')}
</urlset>`;

  return new Response(body, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
