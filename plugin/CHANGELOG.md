# Changelog

## 0.6.1 — 2026-12-29

- **Social strategy is the SOCIAL MEDIA cover page.** Goal: book more appointments, with positive, value-first outreach, not reposted content. A 7-step timeline to tick (join groups, post in each group daily, up to 100 connections a day, 1 to 2 profile posts a day, 10 to 20 new Messenger conversations a day with friends only, book the appointment, send them to the sales page before the call), each linked to its page or script. Ticks live in `data/sm-strategy.js` (`plan.steps`); the AI ticks a step when you say it's done.
- Merges the Business page (0.5.1): with `data/business.js` saved, social posts and scripts have no `[...]` placeholders; missing details are written around.
- Generated site only: the Prospecting tracker opens with a note linking Praxeic's free AI employee setup; every footer keeps the credit and that link and adds Support, Contact and Privacy Policy.
- Places research follows the browser-fallback rule, with a Facebook caution (read only, slow, never automate, stop at any checkpoint). `scripts/validate.mjs` checks the ticks, ready-mode social text, footer, note and `#anchor` links. Older notes moved to `docs/CHANGELOG-ARCHIVE.md`.

## 0.6.0 — 2026-12-29

- **New SOCIAL MEDIA area** (7 pages, rules in `skills/marketing/social.md`, mirror `SOCIAL-MEDIA.md`): strategy, verified places to post, booster and value group posts, profile posts, DM and pre-call scripts, a posting calendar and a prospecting tracker. Full notes in `docs/CHANGELOG-ARCHIVE.md`.
