---
name: marketing
description: "Build an offer, marketing copy, a website plan, and social content from saved customer research. `/marketing` routes research, one-off copy, website planning, social, and practice to the right skill."
---

# Marketing (`/marketing`)

Build the local site from saved research. Website has plan, audit, and implementation pages. Use `method.md` and data-format; invent no facts/evidence/claims/results/prices/guarantees.

## Route first

- Research → `../marketing-research/SKILL.md`; one-off copy/check → `../marketing-copy/SKILL.md`.
- Website plan → `website.md`; owner-supplied audit → `../website-audit/SKILL.md`.
- Social audit → `../social-audit/SKILL.md`; social plan/posts → `social.md`; rehearsal → matching `/practice*` skill.

Before writing, read `method.md`, data-format, and the area guide. Use the research unpacker and `browser-fallback.md` before page access.

## Find the site and preserve existing work

Inspect `empathy-map/*/site/data/` and ask which map if several. Use relevant `map.js`, `bj-*`, optional `ca-*`, owner answers, offer/General pages, and `business.js`. With no map/interview, route to research; resume an unfinished interview there; offer migration for v0.2 or legacy interview-only folders. For a social refresh, follow `social.md` only.

Parse-check first. Corrupt research stops that folder; name it, never repair it. Leave corrupt `marketing.js` untouched and do only independent work; report other corrupt deliverables. Refresh only with owner approval and `.bak`; never overwrite edited shells/data. Repeats build only missing files.

Before copy, follow "The business details" in `../marketing-research/owner-interview.md`: use saved answers, ask once for missing facts, never guess. Owner facts aren't evidence.

## Build order

For a fresh map:

1. Unpack template assets and add missing shells; leave an existing `landing.html` unchanged.
2. Build Offer (`of-*`) and General messaging (`mc-*`) with `method.md`; Website sales reuses `mc-landing`.
3. Follow `website.md` to fill all eight `wb-*` pages (`website-overview` has no data) from owner, audience, competitor, offer, General, and business sources. Data contract: `data-format.md` → `### Website plan pages (wb-*)`.
4. Build Social Media with `social.md`; apply the critic to all generated copy.
5. Create missing plan/report data from its `data-format.md` contract. Build a missing standalone sales page only when `mc-landing.js` exists; never force-replace without approval and `.bak`.

Write valid JavaScript page calls and syntax-check changed files. Data is authoritative; refresh a mirror only when its source changes. Follow area backup/append-only rules. Create `marketing.js` only when missing, from confirmed owner/map data; flag unsupported claims for confirmation.

## Local sales page fallback

Build only a missing sales page with the local tool; without Node, skip it and point the owner to `copy-landing.html` (see `method.md`). No external requests, tracking, or unowned links.

## Report

Report file status, missing facts, confirmation needs, and verified paths; claim no unverified work.
