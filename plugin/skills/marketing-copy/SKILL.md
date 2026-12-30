---
name: marketing-copy
description: "Write or check marketing copy for any channel—ads, emails, headlines, posts, and page sections—using saved customer research. Cite verbatim research behind claims and never invent promises. Use for a new piece of copy, revisions, or a copy check."
---

# Marketing copy: write or check from saved research

Use the user's saved empathy map from `/marketing-research`; do not research the web unless asked. If a fetch is blocked or wrong, follow `../marketing-research/browser-fallback.md`.

If the user asks for focused audience research for a named channel, topic, or purpose (rather than copy from the saved map), route to `/marketing-research` and follow its “Special research requests” section.

## Find and read the map

1. Find `empathy-map/*/site/data/map.js` or `README.md` in the current project. If there are multiple maps, ask which audience. If none, say so and offer `/marketing-research`, which starts with the owner interview.
2. Read `map.js` and `README.md` first for audience, business, industry, offer, area takeaways, and gaps. Read only the other data the task needs:
   - **Avatar** (`av-01.js`, or the start of `BUYERS-JOURNEY.md`): profile, DISC, money, decision-makers, objections, trust walls, buying behaviour, channels, and (for business buyers) industry avatar. Likelihoods and many fields are `inference`/`estimate`; label them when used.
   - **Buyer's Journey:** `bj-01` profile; `bj-02` surface desire; `bj-03`, `bj-04`, `bj-13` desired identity and transformation; `bj-05`–`bj-08` obstacles, feelings, urgency, and inaction at 6 months/6 years; `bj-09`–`bj-12` current spend, loves, hates, and market gap; `bj-14` USP. Files `bj-01.js`–`bj-14.js` are mirrored in `BUYERS-JOURNEY.md`.
   - **Competitive analysis**, when present: `ca-01` competitors and journey answers; `ca-02` social by stage; `ca-03` hooks; `ca-04` paid-ad words by awareness; `ca-05` offers; `ca-06` funnels; `ca-07` scroll-stopping media; `ca-08` channels. Files `ca-01.js`–`ca-08.js` are mirrored in `COMPETITIVE-ANALYSIS.md`.
   - **Owner interview and perspectives:** `owner.js` or `OWNER.md`, and `ownerView`, `competitorView`, and `confirmation` on `av-01` and `bj-*` (rules in `../marketing-research/owner-interview.md`). Owner answers are the owner's view, not evidence: label them “you said,” never cite them as a quote. State disagreements with audience/competitors using the confirmation read.
   - **Offer and existing copy:** read `of-*.js` and `mc-*.js` when checking consistency; anchor customer claims in `bj-*`/`ca-*` quotes.
   - **Legacy v0.2:** if `00.js`–`09.js` exist but `bj-01.js` does not, use those files and their quote IDs; mention `/marketing-research` can migrate the map to the current seven-area site.

## Answer from the map

1. Answer directly in plain language for the user's industry and offer.
2. Cite every claim with its page and quote ID, such as `(bj-05 Q01)` or `(ca-04 Q02)`.
3. When owner, audience, and competitors disagree, state each view and the page's confirmation read.
4. Explicitly label anything flagged `inference`, `estimate`, `unproven`, `from your answers`, or from `Worth exploring` (not proven).

## Write copy

1. If format is unclear, ask about platform, length, awareness stage, and number of versions. Otherwise choose sensible defaults and state them.
2. Ground claims in the map: lead with transformation (`bj-03`, `bj-04`, `bj-13`); use pain/stakes from `bj-05`–`bj-08`, `bj-11`; position from `bj-09`, `bj-10`, `bj-12`, `bj-14`. When `ca-*.js` exists, avoid clichés in `ca-03`/`ca-04` and differentiate from offers/funnels in `ca-01`, `ca-05`, `ca-06`.
3. After the copy, add a short **Why this works** list: each key phrase/claim, exact citation, and verbatim quote, e.g. `"<verbatim phrase>" — (bj-04 Q02)`.
4. Never promise anything flagged `unproven` or outside the user's offer. If a needed claim lacks evidence, flag it as unproven.
5. For a full Offer, 5-stage messaging, story ads funnel, posts, a drip sequence, broadcasts, and standalone `landing.html`, say `/marketing` builds the full set in the same website.

## Check copy

Read the supplied text (pasted or file), then report in this exact order:
1. **Verdict:** one line on customer-language fit and differentiation.
2. **What lands:** lines matching real pain, desire, urgency, or customer phrases, each cited `(bj-XX QNN)`/`(ca-XX QNN)`.
3. **What misses:** unfamiliar jargon, unasked-for features, unsupported claims, `bj-11` hates (e.g. “easy setup” when setup is hated), or `ca-03`/`ca-04` clichés; show the quote proving why.
4. **Gaps:** owner or competitor framing the confirmation read says the audience does not share; cite page IDs.
5. **Rewrites:** the three most useful changes, each with original line, suggested line, and supporting quote.

Be direct when copy leads with features but customers care about outcomes.

## Rules

- Quote map text verbatim; never alter, combine, or invent a customer quote.
- Cite every point with its page ID and page-local quote ID, e.g. `(bj-11 Q03)`.
- Never invent statistics, percentages, multipliers, dollar figures, customer counts, or testimonials.
- Respect `inference`, `estimate`, `unproven`, `from your answers`, and `Worth exploring`; never present inferred or exploratory content as proven.
- If `ca-*.js` is missing or a `bj-*` page is thin for the task, say so and suggest competitive or targeted research.
- Add no links, offers, or promotions of your own.
- Never install software or packages on the user's computer (pip, npm, brew, apt, cargo, gem, curl|sh or similar) without asking first and getting a yes; if a tool is missing, say what it is and why, then continue without it if they decline.
