---
name: marketing
description: "Build an offer, marketing copy, a website plan, and social content from saved customer research. `/marketing` routes research, one-off copy, website planning, social, and practice to the right skill."
---

# Marketing (`/marketing`)

Build a research-grounded local site in `empathy-map/<slug>/`. Website has plan, audit, and implementation pages. Use `method.md` for copy/critic rules and `../marketing-research/data-format.md` for data. Never invent facts, evidence, claims, results, prices, or guarantees.

## Route first

- Research or named-purpose research → `../marketing-research/SKILL.md`.
- A single copy request or copy check → `../marketing-copy/SKILL.md`.
- Website plan pages → `website.md`; an owner-supplied website audit → `../website-audit/SKILL.md`.
- Social account audit → `../social-audit/SKILL.md`; social plan/posts → `social.md`.
- A rehearsal → the matching `/practice*` skill.

Read `method.md`, data-format, and the selected area guide before writing. Use the research unpacker for templates/tools and `browser-fallback.md` before page access; don't retype tools.

## Find the site and preserve existing work

Inspect `empathy-map/*/site/data/`; ask which map if there are several. Use saved `map.js`, `bj-*`, optional `ca-*`, owner answers, offer/General pages, and `business.js` as relevant. With no map/interview, route to research; resume an unfinished owner interview there. Offer migration for v0.2 or legacy interview-only folders. A social refresh follows `social.md` only.

Parse-check data first. Corrupt research stops that folder; name it, never repair it. Leave corrupt `marketing.js` untouched and build only independent work; report other corrupt deliverables untouched. Refresh only with owner approval and `.bak`. Never overwrite edited shells/data; repeat runs build only missing files.

Before copy, follow the "The business details" section in `../marketing-research/owner-interview.md`: use saved answers, ask once for missing facts, never guess. Owner facts aren't research evidence.

## Build order

For a fresh map:

1. Refresh template assets and add missing shells with the research skill's unpacker. Keep the standalone `landing.html` unchanged if it exists.
2. Build the Offer pages (`of-*`) and General messaging pages (`mc-*`) using `method.md`; the landing-page copy is the source reused by the Website sales page.
3. Build the Website plan using `website.md`. It writes `website-overview` and the eight `wb-*` plan pages from the owner, audience, competitor, offer, General messaging, and business-detail sources. The exact data shapes are in `data-format.md` under `### Website plan pages (wb-*)`.
4. Build the Social Media area using `social.md`. All generated copy uses the human critic pass in `method.md` before it is saved.
5. Build missing plan/report data and other page data only from the matching `data-format.md` contracts. If the standalone sales page is missing and `mc-landing.js` exists, build it with the local template tool; never force-replace it without owner approval and a backup.

Write valid JavaScript page calls and syntax-check changed files. Data is authoritative; refresh a mirror only when its source changes. Follow area backup/append-only rules. Create `marketing.js` only when missing, from confirmed owner/map data; flag unsupported claims for confirmation.

## Local sales page fallback

Use the local builder for a missing sales page; without Node, follow `method.md`'s escaped HTML fallback. No external requests, tracking, or unowned links.

## Report

Report built/skipped/untouched files, missing owner facts, confirmation needs, and verified paths. Don't claim unverified work.
