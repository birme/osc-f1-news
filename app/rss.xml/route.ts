import { getAllArticles } from '@/lib/articles';
import { SITE_NAME, SITE_DESCRIPTION, SITE_URL } from '@/lib/site-config';
import { escapeXml } from '@/lib/format';

// Static RSS feed generated at build time. Next's static export runs GET once
// and writes the result to out/rss.xml.
export const dynamic = 'force-static';

export function GET(): Response {
  const articles = getAllArticles().slice(0, 50);
  const now = new Date().toUTCString();

  const items = articles
    .map((a) => {
      const fm = a.frontMatter;
      const url = fm.canonical || `${SITE_URL}/article/${a.slug}`;
      return [
        '    <item>',
        `      <title>${escapeXml(fm.headline)}</title>`,
        `      <link>${escapeXml(url)}</link>`,
        `      <guid isPermaLink="true">${escapeXml(url)}</guid>`,
        `      <pubDate>${new Date(fm.published_at).toUTCString()}</pubDate>`,
        `      <description>${escapeXml(fm.dek)}</description>`,
        ...fm.tags.map((t) => `      <category>${escapeXml(t)}</category>`),
        '    </item>',
      ].join('\n');
    })
    .join('\n');

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">',
    '  <channel>',
    `    <title>${escapeXml(SITE_NAME)}</title>`,
    `    <link>${escapeXml(SITE_URL)}</link>`,
    `    <description>${escapeXml(SITE_DESCRIPTION)}</description>`,
    `    <language>en-us</language>`,
    `    <lastBuildDate>${now}</lastBuildDate>`,
    `    <atom:link href="${escapeXml(SITE_URL + '/rss.xml')}" rel="self" type="application/rss+xml" />`,
    items,
    '  </channel>',
    '</rss>',
  ].join('\n');

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/rss+xml; charset=utf-8',
    },
  });
}
