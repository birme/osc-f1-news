import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import { remark } from 'remark';
import remarkGfm from 'remark-gfm';
import remarkHtml from 'remark-html';
import {
  ArticleFrontMatterSchema,
  type Article,
  type ArticleFrontMatter,
} from './article-schema';

const PUBLISHED_DIR = path.join(process.cwd(), 'content', 'published');

function walk(dir: string): string[] {
  if (!fs.existsSync(dir)) return [];
  const out: string[] = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      out.push(...walk(full));
    } else if (entry.isFile() && entry.name.endsWith('.md')) {
      out.push(full);
    }
  }
  return out;
}

function slugFromFile(filePath: string): string {
  return path.basename(filePath, '.md');
}

function loadOne(filePath: string): Article {
  const raw = fs.readFileSync(filePath, 'utf8');
  const { data, content } = matter(raw);
  const parsed = ArticleFrontMatterSchema.safeParse(data);
  if (!parsed.success) {
    const issues = parsed.error.issues
      .map((i) => `  - ${i.path.join('.') || '(root)'}: ${i.message}`)
      .join('\n');
    throw new Error(
      `Invalid article front matter at ${filePath}:\n${issues}\n` +
        `See lib/article-schema.ts for the contract.`,
    );
  }
  return {
    slug: slugFromFile(filePath),
    frontMatter: parsed.data,
    body: content,
    filePath,
  };
}

let cache: Article[] | null = null;

export function getAllArticles(): Article[] {
  if (cache) return cache;
  const files = walk(PUBLISHED_DIR);
  const articles = files
    .map(loadOne)
    .filter((a) => a.frontMatter.status === 'published')
    .sort(
      (a, b) =>
        new Date(b.frontMatter.published_at).getTime() -
        new Date(a.frontMatter.published_at).getTime(),
    );
  cache = articles;
  return articles;
}

export function getArticleBySlug(slug: string): Article | undefined {
  return getAllArticles().find((a) => a.slug === slug);
}

export function getAllTags(): string[] {
  const tags = new Set<string>();
  for (const a of getAllArticles()) for (const t of a.frontMatter.tags) tags.add(t);
  return [...tags].sort();
}

export function getArticlesByTag(tag: string): Article[] {
  return getAllArticles().filter((a) => a.frontMatter.tags.includes(tag));
}

export async function renderMarkdown(md: string): Promise<string> {
  const file = await remark().use(remarkGfm).use(remarkHtml).process(md);
  return String(file);
}

export type { Article, ArticleFrontMatter };
