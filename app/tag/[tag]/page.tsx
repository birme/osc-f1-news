import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getAllTags, getArticlesByTag } from '@/lib/articles';
import { relativeTime } from '@/lib/format';

export const dynamic = 'force-static';
export const dynamicParams = false;

export function generateStaticParams() {
  return getAllTags().map((tag) => ({ tag }));
}

export async function generateMetadata(
  { params }: { params: Promise<{ tag: string }> },
): Promise<Metadata> {
  const { tag } = await params;
  const decoded = decodeURIComponent(tag);
  return {
    title: `#${decoded}`,
    description: `Stories tagged ${decoded}`,
  };
}

export default async function TagPage(
  { params }: { params: Promise<{ tag: string }> },
) {
  const { tag } = await params;
  const decoded = decodeURIComponent(tag);
  const articles = getArticlesByTag(decoded);
  if (articles.length === 0) notFound();

  return (
    <section>
      <h1 className="text-2xl font-bold">
        <span className="text-neutral-500">#</span>
        {decoded}
      </h1>
      <p className="mt-1 text-sm text-neutral-500">
        {articles.length} {articles.length === 1 ? 'story' : 'stories'}
      </p>
      <ul className="mt-6 divide-y divide-neutral-200 dark:divide-neutral-800">
        {articles.map((a) => (
          <li key={a.slug} className="py-5">
            <article>
              <h2 className="text-lg font-semibold leading-snug">
                <Link
                  href={`/article/${a.slug}`}
                  className="hover:underline underline-offset-2"
                >
                  {a.frontMatter.headline}
                </Link>
              </h2>
              <p className="mt-1 text-neutral-700 dark:text-neutral-300">
                {a.frontMatter.dek}
              </p>
              <time
                dateTime={a.frontMatter.published_at}
                className="mt-2 block text-sm text-neutral-500"
              >
                {relativeTime(a.frontMatter.published_at)}
              </time>
            </article>
          </li>
        ))}
      </ul>
    </section>
  );
}
