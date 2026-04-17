# osc-f1-news — F1 news aggregation site

This project runs an agent team that produces and ships a Formula 1 news aggregation site. The main Claude Code session acts as **team lead / editor-in-chief's desk** — it coordinates specialists, it doesn't do their work.

## The team (`.claude/agents/`)

Editorial pipeline (runs in sequence each cycle):

1. **f1-news-scout** (haiku, read-only) — sweeps sources, returns story candidates
2. **f1-editor** (sonnet) — ranks candidates, writes briefs, spikes the rest
3. **f1-writer** (sonnet) — turns briefs into draft articles under `content/drafts/`
4. **f1-fact-checker** (sonnet, read-only) — verifies claims against sources, pass/fail report
5. **site-publisher** (sonnet) — gates, metadata, move to `content/published/`, deploy, verify

Platform (runs on demand):

6. **site-engineer** (sonnet) — site code, ingestion pipeline, CI, infra

## Editorial cycle — the default handoff

```
scout → editor → writer → fact-checker → publisher
                                   ↑         |
                                   └── fail ─┘  (bounce back to writer)
```

Each agent writes its own `MEMORY.md` in its project-scoped memory dir. They don't read each other's memory — handoffs are explicit, via files under `content/` or structured YAML returned to the lead.

## Data contract

- `content/drafts/<YYYY-MM-DD>-<slug>.md` — writer's output, fact-checker's input
- `content/fact-checks/<slug>.yaml` — fact-checker's report
- `content/published/<YYYY>/<MM>/<slug>.md` — publisher's output

Front-matter fields on drafts: `story_id`, `status`, `headline`, `dek`, `tags`, `sources`, `word_count`, `written_at`. The publisher adds `published_at`, `canonical`, and updates `status: published`.

## How the team lead should work

- **Run a cycle:** "Start an editorial cycle" → spawn scout, then feed its output to editor, then iterate through writer → fact-checker → publisher per lineup item. Run writer jobs in parallel when multiple stories are independent.
- **Ad-hoc platform work:** delegate to site-engineer directly.
- **Never bypass a specialist.** If a draft needs a fact fixed, bounce it back to f1-writer — don't edit copy from the lead session. If SEO metadata is wrong, the publisher re-does it, not the lead.
- **Parallelism:** scout is sequential (one sweep per cycle). Writer jobs are parallel across unrelated stories. Fact-checks are parallel. Publisher is serialized (one publish at a time to avoid deploy races).

## Not yet built

The site itself doesn't exist yet. First real task for site-engineer is to choose a stack and scaffold it — static site generator (e.g. Astro / Next.js) with file-based content from `content/published/` is the natural fit given the pipeline above.
