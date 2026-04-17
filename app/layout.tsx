import type { Metadata } from 'next';
import Link from 'next/link';
import './globals.css';
import { SITE_NAME, SITE_DESCRIPTION, SITE_URL } from '@/lib/site-config';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_NAME,
    template: `%s — ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  alternates: {
    types: {
      'application/rss+xml': `${SITE_URL}/rss.xml`,
    },
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header className="border-b border-neutral-200 dark:border-neutral-800">
          <div className="mx-auto max-w-3xl px-4 py-4 flex items-center justify-between">
            <Link href="/" className="font-semibold text-lg tracking-tight">
              {SITE_NAME}
            </Link>
            <nav className="text-sm text-neutral-600 dark:text-neutral-400">
              <a href="/rss.xml" className="hover:text-neutral-900 dark:hover:text-neutral-100">
                RSS
              </a>
            </nav>
          </div>
        </header>
        <main className="mx-auto max-w-3xl px-4 py-8">{children}</main>
        <footer className="mx-auto max-w-3xl px-4 py-8 text-sm text-neutral-500 border-t border-neutral-200 dark:border-neutral-800 mt-12">
          <p>
            {SITE_NAME} — aggregated F1 reporting. Every story links to its original sources.
          </p>
        </footer>
      </body>
    </html>
  );
}
