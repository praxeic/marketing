# Changelog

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

## 0.6.2 — 2026-12-29

- **Social refresh mode.** Run `/marketing` again and ask for more posts or this or next month's calendar: it goes straight to refresh (no re-interview, no re-research), asks once what was posted or skipped, and appends new posts with new ids and new calendar dates. Nothing already written is deleted or rewritten; the tracker keeps every row. Rules in `skills/marketing/social.md`.
- The posting calendar shows the current month first, then what's coming up, then History by month with each entry's status (scheduled, posted or skipped) and its post link.
- `scripts/validate.mjs` checks statuses, the current month, unique hooks and titles, and that posts, days and tracker rows are append-only versus the `.bak` backup. The plugin README is shorter; the full guide moved to `docs/GUIDE.md`.

## 0.6.1 — 2026-12-29

- **Social strategy is the SOCIAL MEDIA cover page.** Goal: book more appointments, with positive, value-first outreach, not reposted content. A 7-step timeline to tick (join groups, post in each group daily, up to 100 connections a day, 1 to 2 profile posts a day, 10 to 20 new Messenger conversations a day with friends only, book the appointment, send them to the sales page before the call), each linked to its page or script. Ticks live in `data/sm-strategy.js` (`plan.steps`); the AI ticks a step when you say it's done.
- Merges the Business page (0.5.1): with `data/business.js` saved, social posts and scripts have no `[...]` placeholders; missing details are written around.
- Generated site only: the Prospecting tracker opens with a note linking Praxeic's free AI employee setup; every footer keeps the credit and that link and adds Support, Contact and Privacy Policy.
- Places research follows the browser-fallback rule, with a Facebook caution (read only, slow, never automate, stop at any checkpoint). `scripts/validate.mjs` checks the ticks, ready-mode social text, footer, note and `#anchor` links.

Older notes (0.6.0 and earlier) are in `docs/CHANGELOG-ARCHIVE.md`.
