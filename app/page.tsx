import Link from 'next/link';
import { getAllArticles } from '@/lib/articles';
import { relativeTime } from '@/lib/format';

export const dynamic = 'force-static';

export default function HomePage() {
  const articles = getAllArticles().slice(0, 20);

  if (articles.length === 0) {
    return (
      <section>
        <p className="text-neutral-500">No stories published yet.</p>
      </section>
    );
  }

  return (
    <section>
      <h1 className="sr-only">Latest</h1>
      <ul className="divide-y divide-neutral-200 dark:divide-neutral-800">
        {articles.map((a) => (
          <li key={a.slug} className="py-6">
            <article>
              <h2 className="text-xl font-semibold leading-snug">
                <Link
                  href={`/article/${a.slug}`}
                  className="hover:underline underline-offset-2"
                >
                  {a.frontMatter.headline}
                </Link>
              </h2>
              <p className="mt-2 text-neutral-700 dark:text-neutral-300">
                {a.frontMatter.dek}
              </p>
              <div className="mt-3 flex flex-wrap items-center gap-2 text-sm text-neutral-500">
                <time dateTime={a.frontMatter.published_at}>
                  {relativeTime(a.frontMatter.published_at)}
                </time>
                <span aria-hidden>·</span>
                <ul className="flex flex-wrap gap-1.5">
                  {a.frontMatter.tags.map((tag) => (
                    <li key={tag}>
                      <Link
                        href={`/tag/${encodeURIComponent(tag)}`}
                        className="inline-block rounded-full border border-neutral-300 dark:border-neutral-700 px-2 py-0.5 text-xs hover:bg-neutral-100 dark:hover:bg-neutral-800"
                      >
                        {tag}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          </li>
        ))}
      </ul>
    </section>
  );
}
