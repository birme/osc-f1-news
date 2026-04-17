import { z } from 'zod';

// The front-matter contract for articles under content/published/<YYYY>/<MM>/<slug>.md.
// This is the SINGLE SOURCE OF TRUTH shared with the f1-writer and site-publisher agents.
// If you change a field, bump the contract and announce it in the project MEMORY.md.
export const ArticleFrontMatterSchema = z.object({
  // Stable identifier assigned by the editor; survives slug renames.
  story_id: z.string().min(1),

  // Lifecycle. Only 'published' articles surface on the site.
  status: z.enum(['draft', 'fact_check', 'ready', 'published', 'spiked']),

  // Headline and deck (sub-headline). Both required, trimmed.
  headline: z.string().min(1).max(200),
  dek: z.string().min(1).max(400),

  // Taxonomy. At least one tag; used for /tag/[tag] archives.
  tags: z.array(z.string().min(1)).min(1),

  // Provenance. Every claim in the body should trace to one of these URLs.
  sources: z.array(z.string().url()).min(1),

  // Editorial discipline — writer sets this, publisher verifies.
  word_count: z.number().int().positive(),

  // ISO-8601 timestamps. written_at = writer finished; published_at = publisher shipped.
  written_at: z.string().datetime({ offset: true }),
  published_at: z.string().datetime({ offset: true }),

  // Absolute canonical URL for this article. Publisher sets to SITE_URL + /article/<slug>.
  canonical: z.string().url(),
});

export type ArticleFrontMatter = z.infer<typeof ArticleFrontMatterSchema>;

export interface Article {
  slug: string;
  frontMatter: ArticleFrontMatter;
  body: string; // raw markdown, pre-render
  filePath: string; // absolute, for debugging
}
