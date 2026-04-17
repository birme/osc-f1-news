import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="py-12">
      <h1 className="text-2xl font-semibold">Not found</h1>
      <p className="mt-2 text-neutral-600 dark:text-neutral-400">
        That page doesn&rsquo;t exist, or it was spiked before publishing.
      </p>
      <p className="mt-6">
        <Link href="/" className="underline underline-offset-2">
          Back to the front page
        </Link>
      </p>
    </section>
  );
}
