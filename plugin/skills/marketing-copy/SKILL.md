---
name: marketing-copy
description: "Write or check marketing copy for any channel—ads, emails, headlines, posts, and page sections—using saved customer research. Cite verbatim research behind claims and never invent promises. Use for a new piece of copy, revisions, or a copy check."
---

# Marketing copy: write or check from saved research

Use the saved `/marketing-research` map; do not browse unless asked. For blocked/wrong fetches, follow `../marketing-research/browser-fallback.md`. Named-purpose audience research routes to `/marketing-research` → “Special research requests.”

## Find and read the map

1. Find `empathy-map/*/site/data/map.js` or `README.md`. With multiple maps, ask which audience; with none, offer `/marketing-research` (starts with owner interview).
2. Read `map.js`/`README.md` for audience, business, industry, offer, summaries, gaps. Read only relevant details:
   - **Avatar:** `av-01.js` or start of `BUYERS-JOURNEY.md`: profile, DISC, finances, decision-makers, objections/trust walls, buying behavior, channels, business industry. Label `inference`/`estimate` fields.
   - **Journey:** `bj-01` profile; `bj-02` desire; `bj-03`/`04`/`13` identity/transformation; `bj-05`–`08` obstacle/feelings/urgency/inaction; `bj-09`–`12` spend/loves/hates/market gap; `bj-14` USP. Mirrors are in `BUYERS-JOURNEY.md`.
   - **Competition:** if present, `ca-01` competitors/journey answers; `ca-02` social by stage; `ca-03` hooks; `ca-04` ads; `ca-05` offers; `ca-06` funnels; `ca-07` media; `ca-08` channels. Mirror: `COMPETITIVE-ANALYSIS.md`.
   - **Owner/perspectives:** `owner.js`/`OWNER.md`, plus `ownerView`, `competitorView`, `confirmation` on avatar/Journey pages (rules in `../marketing-research/owner-interview.md`). Owner answers are not evidence: call them “you said,” never cite as quotes; state disagreements using confirmation read.
   - **Offer/copy:** read `of-*.js`/`mc-*.js` for consistency; customer claims need `bj-*`/`ca-*` evidence.
   - **Legacy:** if `00.js`–`09.js` exist without `bj-01.js`, use their files/quote IDs; mention `/marketing-research` can migrate to current seven-area site.

## Answer from the map

1. Answer directly in plain language for the user's industry/offer.
2. Cite every claim by page and quote ID (for example `(bj-05 Q01)`).
3. If owner, audience, and competitors differ, state each view and confirmation read.
4. Label every `inference`, `estimate`, `unproven`, `from your answers`, or `Worth exploring` item as not proven.

## Write copy

1. If format is unclear, ask platform, length, awareness stage, and number of versions; otherwise choose sensible defaults and state them.
2. Ground transformation in `bj-03`/`04`/`13`; pain/stakes in `bj-05`–`08`/`11`; positioning in `bj-09`/`10`/`12`/`14`. If `ca-*` exists, avoid `ca-03`/`04` clichés and differentiate from `ca-01`/`05`/`06` offers/funnels.
3. Add a short **Why this works** list after copy: key phrase/claim, exact citation, and verbatim quote (e.g. `"<verbatim phrase>" — (bj-04 Q02)`).
4. Never promise `unproven` claims or anything outside the user's offer; flag needed unsupported claims.
5. For a full Offer, five-stage messaging, story-ad funnel, posts, drip, broadcasts, or standalone `landing.html`, say `/marketing` builds the set in the same site.

## Check copy

Read supplied text and report exactly in this order:
1. **Verdict:** one line on customer-language fit and differentiation.
2. **What lands:** lines matching real pain/desire/urgency/customer phrases, each cited `(bj-XX QNN)`/`(ca-XX QNN)`.
3. **What misses:** jargon, unasked features, unsupported claims, `bj-11` hates (e.g. “easy setup” if setup is hated), or `ca-03`/`ca-04` clichés; show proof quote.
4. **Gaps:** owner/competitor framing the confirmation read says the audience doesn't share; cite page IDs.
5. **Rewrites:** three most useful changes with original, suggested line, supporting quote.

Be direct when copy leads with features while customers care about outcomes.

## Rules

- Quote map text verbatim; never alter, merge, or invent quotes. Cite every point with page and local quote ID (for example `(bj-11 Q03)`).
- Invent no stats, percentages, multipliers, dollar amounts, customer counts, or testimonials. Respect `inference`, `estimate`, `unproven`, `from your answers`, and `Worth exploring`; never present inference/exploration as proven.
- If `ca-*.js` is missing or a relevant `bj-*` page is thin, say so and suggest competitive/targeted research. Add no links, offers, or promotion of your own.
- Never install software/packages on the user's computer without asking and getting yes. If a tool is missing, explain what/why and continue without it if declined.
