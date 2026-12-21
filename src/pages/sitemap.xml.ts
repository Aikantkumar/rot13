import type { APIRoute } from 'astro';
import { languages, type Lang } from '../i18n/ui';
import { getAlternateLinks, getLocalizedPath } from '../i18n/utils';
import { TOOL_PRESETS } from '../store/presets';

export const GET: APIRoute = () => {
  const base = 'https://rot-13.com';

  const basePaths: string[] = [
    '/',
    '/information/ciphers',
    '/information/polybius-square',
    '/information/encoding',
    '/information/cryptography',
    '/information/about',
    '/contact',
    '/privacy-policy',
    '/terms',
  ];

  for (const preset of TOOL_PRESETS) {
    basePaths.push(`/tools/${preset.slug}`);
    basePaths.push(`/tools/${preset.slug}-encoder`);
    basePaths.push(`/tools/${preset.slug}-decoder`);
  }

  const urlEntries: string[] = [];
  const langKeys = Object.keys(languages) as Lang[];

  for (const basePath of basePaths) {
    const alternates = getAlternateLinks(basePath, base);
    const alternateXml = alternates
      .map((alt) => `    <xhtml:link rel="alternate" hreflang="${alt.lang}" href="${alt.href}" />`)
      .join('\n');

    for (const lang of langKeys) {
      const loc = `${base}${getLocalizedPath(basePath, lang)}`;
      urlEntries.push(`  <url>\n    <loc>${loc}</loc>\n${alternateXml}\n  </url>`);
    }
  }

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urlEntries.join('\n')}
</urlset>`;

  return new Response(body, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
