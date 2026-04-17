---
story_id: meta-0001
status: published
headline: "Welcome \u2014 first published story"
dek: "Placeholder seed article so the build has something to render. Replace with real copy from the editorial pipeline."
tags:
  - meta
sources:
  - https://example.com/f1-news-placeholder
word_count: 120
written_at: "2026-04-17T09:00:00+00:00"
published_at: "2026-04-17T10:00:00+00:00"
canonical: "https://89d311a5d1.apps.osaas.io/article/example-welcome"
---

This is a **placeholder** article. It exists only so the static export has at least one article route to render while the editorial pipeline is being wired up.

The real content pipeline works like this:

1. The scout sweeps sources and returns candidates.
2. The editor ranks and briefs the top ones.
3. The writer produces a draft under `content/drafts/`.
4. The fact-checker verifies every claim against the listed sources.
5. The publisher moves the vetted draft to `content/published/<YYYY>/<MM>/` and adds `published_at`, `canonical`, and `status: published`.

Delete this file once the first real story ships.
