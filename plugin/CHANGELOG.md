# Changelog

## 0.10.3 — 2026-12-31

- **Social strategy page polish.** A step shows a number only from its own optional `key` (and `unit`), never one guessed from its text, and never a unit without a number. Ticks are saved per site folder, so two sites no longer share them; daily rhythm ticks follow their line's text.

## 0.10.2 — 2026-12-31

- **Social strategy page redesign.** The social strategy page shows a progress ring, the group-to-booked-call path, a daily rhythm checklist, the seven steps as tickable rows with their key number and full text behind "How to do it", per-platform cards, rules and an idea worth testing. The duplicated cover timeline is gone. Group posts are one per group per day: the booster today, its value post tomorrow.

## 0.10.1 — 2026-12-31

- **Sharp home headline.** The home insight is one plain buyer claim, 14 words max; the validator fails lists, parentheses and priority counts.

## 0.10.0 — 2026-12-30

- **Research site redesign.** The skills generate the focus report from verified research, a three-phase implementation plan from the generated marketing kit, and a research-grounded customer practice card. The validator checks cited quotes, page links, copy-line provenance, and existing no-invented-promise rules; `/practice-customer` can reuse the saved persona.

## 0.9.1 — 2026-12-30

- **Prospecting tracker.** The tracker page notice now also links to the free Praxeic Social Media Tracker in Google Sheets ("Get the Google Sheets tracker: Make your own copy"), for owners who prefer a spreadsheet.

## 0.9.0 — 2026-12-30

- **Research homepage.** Show the client's business name followed by “Audience” in the overview heading and browser tab title; keep the audience description as the subtitle.
- **Special research requests.** Focused channel, topic, and purpose research reuses the existing empathy map method and generic page renderer, with an optional data-driven registry, namespaced pages, grouped navigation, and an evidence-linked takeaway page.
- **Research site.** Added optional registry loading with legacy-site fallback, responsive horizontal top navigation, empty-evidence honesty, and safe request labels and slugs.
- **Routing and safeguards.** `/marketing` and `/marketing-copy` route focused research requests to `/marketing-research`; every tool-running skill states the install-with-consent rule.

## 0.8.0 — 2026-12-30

- **Email area.** Added a method overview, five-email drip sequence, and six broadcast types, with quote-backed copy rules, placeholders, a Markdown mirror, and validation. The welcome sequence now lives in the drip.
- **Marketing Copy.** Removed the welcome-email page; EMAIL now owns drip and broadcast content.
- **Local site.** Replaced the Email placeholders with three data-backed pages and grouped navigation.

## 0.7.0 — 2026-12-29

- **Marketing toolkit commands.** `/marketing` is the general starting point and router; it keeps building the Offer, Marketing Copy, Social Media, and standalone sales page, and routes research, copy, and practice to the best-fit skill.
- Renamed: `/empathy-map` -> `/marketing-research`, `/empathy-map-ask` -> `/marketing-copy`; practice modes are now `/practice-customer`, `/practice-cold-call`, `/practice-sales-call` with `/practice` as router.
- `/marketing-copy` writes or checks ads, emails, headlines, posts, page sections, and other marketing copy against saved research, with cited evidence and no invented promises.

Older release notes (0.6.5 and earlier): `docs/CHANGELOG-ARCHIVE.md` in the repository.
