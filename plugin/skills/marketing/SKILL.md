---
name: marketing
description: "Use /marketing as the single first-run path for customer research, Marketing messaging, Website build-out, Social media plan, the Plan/Report, and both audits. Use standalone skills for focused reruns."
---

# Marketing (`/marketing`)

`/marketing` is the one first-run entry point. Read `method.md`, `../marketing-research/data-format.md`, the area guides, and `../marketing-research/browser-fallback.md` before writing. Never invent evidence, facts, claims, results, prices, or guarantees.

## First run and routing

1. Find `empathy-map/<audience-slug>/site/data/`; ask which map only when several exist. If no saved research map exists, run the full `../marketing-research/SKILL.md` flow first: the owner interview, all 14 Buyer's Journey pages (`bj-01`–`bj-14`), Customer Avatar (`av-01`), and all 8 Competitor pages (`ca-01`–`ca-08`). When research finishes, continue directly through this skill in the same run; do not stop and ask the owner to invoke `/marketing` again.
2. Resume an unfinished interview. On every existing research map, check for `data/av-01.js`; if it is missing, backfill the Customer Avatar following `../marketing-research/SKILL.md`'s **"No avatar"** path, reusing saved Journey quotes and researching only gaps. Preserve existing work and use `map.js`, `owner.js`, `business.js`, `av-01.js`, `bj-*`, `ca-*`, and relevant current Marketing messaging pages. Keep existing user folders' legacy `of-*.js`, `mc-landing.js`, `OFFER.md`, and `landing.html` files untouched: never delete, move, or overwrite them, and do not create new ones.
3. Before writing, follow **"The business details"** in `../marketing-research/owner-interview.md`: reuse saved owner answers and ask once for missing business facts. Owner answers are not research evidence.
4. Build Marketing messaging with `method.md`; build Website build-out with `website.md`, including the complete, research-grounded sales copy and wireframe in `wb-sales`; build the full Social media plan with `social.md` on the first run; then build the Plan/Report from `../marketing-research/data-format.md`. Every first run must build all Social media plan deliverables (`sm-strategy`, `sm-places`, `sm-group-posts`, `sm-profile-posts`, `sm-scripts`, `sm-calendar`, `sm-tracker`, `mc-posts`, and `SOCIAL-MEDIA.md`) and backfill any missing social pages on existing maps; never defer any part of the Social media plan to a later command. Apply the Human critic pass to every generated line. Create or update only missing/current deliverables; preserve edited user files.
5. On a first run, also run both evidence-only audits. For Website audit, follow `../website-audit/SKILL.md` and ask only for pasted page text, screenshots, or owner answers. Never visit, fetch, scrape, crawl, or log into a site; a URL is not permission. If the owner has no site or skips, do not write empty or stub `wb-audit.js` or `wb-implement.js`; state the skip in the final summary and leave the site's built-in “Not built yet” fallback. For Social audit, follow `../social-audit/SKILL.md`; ask for screenshots of recent posts and profiles and the seven short social assessment answers (groups joined, group posts per day, friend requests per day, new conversations per day, reply time, how a call is booked, and what is sent before it). Never fetch, scrape, crawl, log into, or audit another person's account. If the owner answers without screenshots, still write a truthful answers-only assessment: set `basis.screenshots` to `0`, `basis.answers` to `true`, `posts` to `[]`, and `blind` to explain that no screenshots were provided; mark only answer-supported steps checked with `src: "Your answer"`, and mark unchecked steps `not-checked` with blank counts, units, aim, and evidence. Update `sm-strategy.js` ticks for `doing` steps. If the owner truly has no social accounts and skips all answers, do not write an empty or stub `sm-audit.js`; leave the built-in fallback. This is the only case to skip writing it. Do not rewrite posts without post evidence or create empty rewrite sections.
6. Finish the first run without handing the owner back a list of commands or asking them to restart `/marketing`. Report what was built, what evidence was missing, and any audit skipped without writing data.

Standalone `/marketing-research`, `/website-audit`, `/social-audit`, `/marketing-copy`, and `/practice*` remain available for targeted reruns.

## Preserve the site

Parse-check existing data before reading or changing it. Corrupt research stops work in that folder; name it and never repair it. Leave corrupt `marketing.js` untouched and do independent work only; report other corrupt deliverables. Refresh only with owner approval and a `.bak`; never overwrite edited shells/data. Repeats build only missing deliverables. Never write empty audit stubs.

For a social-only refresh, follow `social.md` and the social audit rules. Website audit evidence is limited to owner-provided text, screenshots, and answers; social evidence is limited to the owner's screenshots and answers. Research uses only its documented public-source/browser fallback rules.

## Report

State file status, missing facts, confirmation needs, audit skips, and verified paths. Claim no unverified work.
