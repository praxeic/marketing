---
name: website-audit
description: "Audit my website from page text, screenshots, and my answers, then show me what to fix first."
---

# Website audit (`/website-audit`)

Compare the site to its plan. Locate it via `/marketing` Step 1; use `../marketing/website.md` and `../marketing-research/data-format.md` headings `### Website plan pages (wb-*)`, `### Website audit (wb-audit)`, and `### Website implementation (wb-implement)`. Don't restate keys.

## Evidence only

Use only pasted page text, owner screenshots, or answers to checks (e.g. ask them to tap the phone link and tell you if it calls). Never visit, fetch, scrape, crawl, or log into any site; a URL isn't permission. Ask for missing evidence. If it's someone else's site, explain and stop. Never infer a pass from the plan or page name.

Without plan pages, say run `/marketing` and stop. Score every documented check with a finding, evidence, and source. Use `not-checked` without evidence; distinguish absent pages from missing text.

## Save the audit and turn gaps into work

Rank fixes by impact and evidence. Write `wb-audit`, then one `wb-implement` step per non-doing check, in check order. Update affected plan-page have/need only; preserve other content and order.

Before rerun, back up as `.bak`, append the old run to history without changing prior entries, then write the new run. Don't overwrite corrupt data. Syntax-check changed JS; report states, fixes, and paths.
