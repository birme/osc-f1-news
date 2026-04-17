import type { MetadataRoute } from 'next';
import { getAllArticles, getAllTags } from '@/lib/articles';
import { SITE_URL } from '@/lib/site-config';

// Required for static export: declare this as fully static so Next emits
// out/sitemap.xml at build time instead of expecting a running server.
export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const articles = getAllArticles();
  const tags = getAllTags();

  const articleEntries: MetadataRoute.Sitemap = articles.map((a) => ({
    url: a.frontMatter.canonical || `${SITE_URL}/article/${a.slug}`,
    lastModified: new Date(a.frontMatter.published_at),
    changeFrequency: 'weekly',
    priority: 0.8,
  }));

  const tagEntries: MetadataRoute.Sitemap = tags.map((t) => ({
    url: `${SITE_URL}/tag/${encodeURIComponent(t)}`,
    changeFrequency: 'daily',
    priority: 0.5,
  }));

  return [
    {
      url: `${SITE_URL}/`,
      lastModified: new Date(),
      changeFrequency: 'hourly',
      priority: 1.0,
    },
    ...articleEntries,
    ...tagEntries,
  ];
}
