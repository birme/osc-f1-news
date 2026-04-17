import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getAllArticles, getArticleBySlug, renderMarkdown } from '@/lib/articles';
import { SITE_NAME, SITE_URL } from '@/lib/site-config';

export const dynamic = 'force-static';
export const dynamicParams = false;

export function generateStaticParams() {
  return getAllArticles().map((a) => ({ slug: a.slug }));
}

export async function generateMetadata(
  { params }: { params: Promise<{ slug: string }> },
): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) return {};
  const { headline, dek, canonical, published_at, tags } = article.frontMatter;
  return {
    title: headline,
    description: dek,
    alternates: { canonical },
    openGraph: {
      title: headline,
      description: dek,
      type: 'article',
      url: canonical,
      siteName: SITE_NAME,
      publishedTime: published_at,
      tags,
    },
    twitter: {
      card: 'summary_large_image',
      title: headline,
      description: dek,
    },
  };
}

export default async function ArticlePage(
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) notFound();

  const html = await renderMarkdown(article.body);
  const {
    headline,
    dek,
    published_at,
    written_at,
    canonical,
    tags,
    sources,
  } = article.frontMatter;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'NewsArticle',
    headline,
    description: dek,
    datePublished: published_at,
    dateModified: written_at,
    mainEntityOfPage: { '@type': 'WebPage', '@id': canonical },
    url: canonical,
    isBasedOn: sources,
    keywords: tags.join(', '),
    publisher: {
      '@type': 'Organization',
      name: SITE_NAME,
      url: SITE_URL,
    },
  };

  return (
    <article>
      <script
        type="application/ld+json"
        // Serialized JSON-LD for schema.org/NewsArticle.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <header className="mb-6">
        <h1 className="text-3xl font-bold leading-tight tracking-tight">
          {headline}
        </h1>
        <p className="mt-3 text-lg text-neutral-700 dark:text-neutral-300">{dek}</p>
        <div className="mt-4 flex flex-wrap items-center gap-2 text-sm text-neutral-500">
          <time dateTime={published_at}>
            {new Date(published_at).toLocaleDateString('en-US', {
              year: 'numeric',
              month: 'long',
              day: 'numeric',
            })}
          </time>
          <span aria-hidden>·</span>
          <ul className="flex flex-wrap gap-1.5">
            {tags.map((t) => (
              <li key={t}>
                <Link
                  href={`/tag/${encodeURIComponent(t)}`}
                  className="inline-block rounded-full border border-neutral-300 dark:border-neutral-700 px-2 py-0.5 text-xs hover:bg-neutral-100 dark:hover:bg-neutral-800"
                >
                  {t}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </header>

      <div
        className="prose-body"
        dangerouslySetInnerHTML={{ __html: html }}
      />

      <section className="mt-10 border-t border-neutral-200 dark:border-neutral-800 pt-6">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-neutral-500">
          Sources
        </h2>
        <ul className="mt-2 space-y-1 text-sm break-words">
          {sources.map((url) => (
            <li key={url}>
              <a
                href={url}
                rel="noopener noreferrer external"
                className="underline underline-offset-2 hover:text-neutral-900 dark:hover:text-neutral-100"
              >
                {url}
              </a>
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
}
