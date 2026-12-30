# Changelog

## 0.7.0 — 2026-12-29

- **Marketing toolkit commands.** `/marketing` is the general starting point and router; it keeps building the Offer, Marketing Copy, Social Media, and standalone sales page, and routes research, copy, and practice to the best-fit skill.
- Renamed: `/empathy-map` -> `/marketing-research`, `/empathy-map-ask` -> `/marketing-copy`; practice modes are now `/practice-customer`, `/practice-cold-call`, `/practice-sales-call` with `/practice` as router.
- `/marketing-copy` writes or checks ads, emails, headlines, posts, page sections, and other marketing copy against saved research, with cited evidence and no invented promises.

## 0.6.5 — 2026-12-29

- Generated site pages now have a Praxeic header, seven-area top menu (Research, General, Social Media, Website, Email, Ads, Funnel; Offer pages now under Website, story ads under Ads), area-only sidebar with labelled groups for Research (Customer, Empathy map, Spending, Market gap & USP, Competitors) and Social Media (Strategy, Posts, Conversations, Planning), and Website, Email and Funnel pages/placeholders.
- The header is one slim full-width row above the sidebar: praxeıc wordmark, the top menu, and a "Get support" button (praxeic.com/services, new tab). The business blurb is gone from the header. Not on `landing.html`.
- Sites and sample output never carry a "not a real business" disclaimer; `scripts/validate.mjs` fails that wording in shipped skill text, the template and the sample.
- CSS-drawn wordmark uses installed/local fonts only; the site stays fully offline, with zero network requests and no font files shipped.
- Fixed doubled quote marks in the sample.

## 0.6.4 — 2026-12-29

- **Booking DMs use SPIN:** Situation, Pain, Implication and Need questions, one short message each (1 to 2 other wordings, then wait for their reply), then a day and time for a call you book by hand. `scripts/validate.mjs` checks the order, the questions and the close. Sample regenerated.

## 0.6.3 — 2026-12-29

- **Social cover timeline = your 7 steps.** Join groups; post in each group daily (value and booster posts); up to 100 connections a day; 1 to 2 personal profile posts a day (solution, results and offer); 10 to 20 new Messenger conversations a day with friends only; in those conversations find the pain, suggest a time for a quick call and book it yourself; after booking, send the landing page video. The old "trigger emotions" step is gone; pain hooks stay only in group posts.
- **Profile posts are solution-focused:** they lead with what you're working on, a result or the offer, never the pain. Offers ask for a comment or a message.
- **No booking or scheduling links in the Social area.** DM scripts find the pain, then suggest a specific call time; you book it by hand.
- `scripts/validate.mjs` checks the 7 steps by meaning (timeline and method block), pain-first profile posts, offer and booking-reply wording, 1 to 2 profile posts a day on the calendar, and fails any booking or scheduling URL in `sm-*` data. Coffee-shop sample regenerated.

Older release notes (0.6.2 and earlier): `docs/CHANGELOG-ARCHIVE.md` in the repository.
