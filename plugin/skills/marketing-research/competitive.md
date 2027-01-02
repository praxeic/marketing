# Competitive Analysis Method

Read before competitor research or writing `ca-01`–`ca-08`.

For exact JavaScript file envelopes and block schemas, read `data-format.md` in this skill's folder. For Buyer's Journey definitions, read `method.md` in this skill's folder.

---

Competitive Analysis is part of every new map. Save public competitor lines about the audience's obstacle, desires, and current spend; `av-01` and `bj-*` later cite them under "What your competitors say" (`owner-interview.md`).

## Hard guardrails (never break these)

Follow `browser-fallback.md` for public-only browsing, blocks, pacing, and page-text evidence; follow `data-format.md` for quote metadata, voice, flags, plain-text fields, quote integrity, references, and fingerprints. Also:

- Never submit opt-ins, lead forms, checkouts, booking, or contact forms, or enter personal/business details. Map only what the public page shows; any hidden follow-up is Not found and unproven.
- Describe and link competitor media only. Never download, copy, screenshot-embed, hotlink, or re-host images, video, or creatives in the map, site, or repo.
- Check ads in public ad libraries. Record blocks and zero-ad findings on the page and in data/map.js gaps; never invent ad copy or omit a checked competitor silently. Never copy personal contact details or invent ad spend, metrics, results, rates, or reviews.

## Step 1: Find real competitors for the user's offer and audience

Before the eight pages, verify a shortlist of real competitors for the user's exact industry, audience, and offer.

1. **Start from existing context.** Check user-named competitors and existing `bj-09` spend, `bj-10` loves, `bj-11` hates, and `bj-12` market gap.
2. **Search public sources for active sellers.** Search the category, problem, audience, and relevant region/market. Look for:
   - **Direct competitors:** businesses selling a comparable solution to the same audience.
   - **Category alternatives:** well-known tools, agencies, services, or substitutes buyers actively weigh against the user's offer.
3. **Select at least 2 real, active competitors** (aim for 3–5 when available to compare hooks, ads, offers, funnels, and channels). Never pad with inactive, made-up, or unrelated companies.
4. **Verify each public footprint:** record its official name and public site; inspect public ad libraries, social profiles, offer/landing pages, and lead magnets listed below.

### Public sources to inspect (generic list)

- **Meta Ad Library:** search advertiser/category, region, and active/all ads.
- **Other ad libraries:** public search-engine, professional-network, and short-video transparency libraries, no login.
- **Social:** public posts, pins, captions, reels/shorts, carousels, bios, and link-in-bio directories.
- **Sites:** public home/product/service/sales/lead-magnet/package/tier/FAQ/case-study pages.
- **Funnels:** follow public ad/social links to landing, opt-in, and linked offer/booking pages; never submit forms.

If a fetch, API, web tool, or script is blocked or wrong, follow `browser-fallback.md` for switching to the user's browser and marking/counting browser and user-pasted quotes.

---

### Cost: cheaper helpers for page reading

Follow `SKILL.md`'s Cost rules for page reads, ad/quote extraction, and URL rechecks; keep competitor selection, evidence judgments, and page writing in the main model.

## Step 2: Shared rules for every page (`ca-01` through `ca-08`)

### Page map and data rules

Use `data-format.md` for pinned IDs/files/titles and envelope, block, field, flag, ref, and stage contracts. Competitor marketing is `competitor` voice; audience comments are `buyer` or `prospect`. Never quote journalist narration or third-party advice, or use competitor quotes as `/marketing` messaging or Website copy evidence. Record dates, sources, browser use/limits, blocks, zero-ad findings, and sample limits in notes.

## Step 3: How to answer each of the 8 pages

### `ca-01` — Competitors (`data/ca-01.js`)
**Question:** *Who are the competitors, and how do they answer the Buyer's Journey questions?*

- **Research:** Homepage/about, primary product/service pages, and public social bios for buyer assumptions, surface desire, promised transformation, obstacle, emotion, mechanism, and verbatim hero/positioning/mission/value lines.
- **Required block:** Follow the `ca-01` contract in `data-format.md`: one dated public-link card per real competitor (at least 2), titled and tagged by type. Contrast Journey assumptions with buyer evidence; cite the card's own and relevant `bj-*` quotes, record checked date/market, and use `inference` when unsupported.
- **Main statement:** Name the competitors and shared buyer-journey blind spot or pattern versus the user's offer.

### `ca-02` — Social by stage (`data/ca-02.js`)
**Question:** *What do they post for each buyer's-journey stage?*

- **Research:** Recent public short-video, photo/carousel, professional, video, blog, and community posts; classify patterns by exact stage and capture representative captions/openers/titles verbatim.
- **Required block:** Use the `ca-02` contract in `data-format.md`; describe observed formats/topics, not guesses. `Source` names the platform, public post/profile URL, and post or access date (`YYYY-MM-DD`).
- **Optional second block:** `list` or `text` on crowded and neglected stages.
- Report only readable platforms.
- **Main statement:** Name the stages competitors focus on and the opening for the user's offer.

### `ca-03` — Hooks and angles (`data/ca-03.js`)
**Question:** *What hooks and angles do they use?*

- **Research:** Verbatim opening lines, headlines, video hooks, and captions plus persuasive angles across sites/social/ads. Identify triggers such as pain, status/identity, speed, fear of loss, contrarian claims, authority/proof, founder stories, and myth-busting.
- **Recommended blocks:** `cards` or `list` of recurring hooks/angles, tagged by type or competitor, explaining use, citing quotes, and linking dated public examples; optionally contrast overused and open angles relevant to the user's offer.
- **Main statement:** Summarize dominant hooks and angles and the opening angle for the user's offer.

### `ca-04` — Ad words by stage (`data/ca-04.js`)
**Question:** *What words do their paid ads use at each awareness stage?*

- **Research:** Check each competitor in Meta's public Ad Library and any other readable ad library. Classify actual copy by the exact awareness stages.
- **Quotes and block:** Follow the quote metadata and stage-tagged `ca-04` list in `data-format.md`. Keep paid-ad text verbatim; note active/inactive status, library ID if shown, access date, and browser use. Cite matching `ca-04 Qnn` in `quoteRefs`; use an empty flag with ad evidence or `unproven` for a stage with none.
- **No active ads:** Follow `data-format.md`'s exact note for each checked competitor with none.
- **Blocked library:** On block, CAPTCHA, or login wall, stop and record exact block/date in `notes` and `data/map.js` `gaps`. If no competitor ads can be verified, mark the statement `unproven` and say why.
- **Main statement:** Summarize verified ad language by stage, or honestly report few/no ads, and its meaning for the user's offer.

### `ca-05` — Their offers (`data/ca-05.js`)
**Question:** *What offers do they make?*

- **Research:** Public offer/sales/package/tier, lead-magnet, and ad-linked pages. Record entry mechanism, core offer/deliverables, risk reversal/guarantee, public terms, and verbatim headlines, promises, guarantee wording, or CTAs. Use `"Not published publicly"` for sales-call-hidden terms; never guess.
- **Recommended blocks:** One `cards` item per competitor for entry/core offer, mechanism, guarantee/risk reversal, terms, dated public links, and `quoteRefs`; optionally compare them in a table with columns `["Competitor", "Entry offer", "Core offer", "Risk reversal", "Source"]`.
- **Main statement:** Summarize offer structure/positioning and a clean differentiation opportunity.

### `ca-06` — Funnels mapped (`data/ca-06.js`)
**Question:** *How do their funnels work, step by step?*

- **Research:** Trace each public customer-acquisition path from first touch to offer.
- **Required blocks:** Follow `data-format.md`'s `ca-06` contract to map public steps.
- **Quotes:** Verbatim public landing headlines, opt-in promises, button labels, or stated follow-up copy.
- **Main statement:** Summarize how competitors move strangers toward a sale and where their funnel friction or gaps sit.

### `ca-07` — Scroll-stopping media (`data/ca-07.js`)
**Question:** *What media stops the scroll?*

- **Research:** Public ad creatives and public social posts/videos/carousels that stand out in the first three seconds.
- **Required block:** `cards`, one per notable piece: title with competitor/creative label; format `tag`; observed opening frame, overlay, movement/pacing, setting, and why it interrupts (`body`); competitor/platform/publish or access date (`meta`); direct public link labeled with access date; `quoteRefs` for verbatim caption/overlay/hook; `flag` empty for cited observation or `inference` for why it works.
- **Media:** Follow the hard guardrail above; describe and link only.
- **Main statement:** Summarize observed stopping formats/opening frames and a fit for the user's offer.

### `ca-08` — Distribution channels (`data/ca-08.js`)
**Question:** *Where do they distribute?*

- **Research:** Public ad/social/video/search/blog/podcast/community/review-directory, publicly described newsletter, partnership, and local-listing use; capture dated verbatim bios, channel descriptions, or positioning lines.
- **Recommended blocks:** A comparison `table` with channels, active competitors, usage, public URL, and date; optionally a `list` contrasting crowded channels with underused places buyers talk (use `bj-*` platforms where available).
- **Main statement:** Name competitors' concentrated channels and those under-served for the user's offer.

---

## Step 4: Write `COMPETITIVE-ANALYSIS.md`

Save `COMPETITIVE-ANALYSIS.md` beside `README.md`/`BUYERS-JOURNEY.md`. Start with audience, business/offer, competitors, date, and public-only method (no logins/CAPTCHAs/forms/posts/messages; slow pace; describe/link media only), plus honest block/zero-ad notes. For each `ca-01`–`ca-08`, include exact question/statement, evidence, readable details, 1–3 exploratory items, and notes. Quote ID/text/URL/platform/date must match its data file.

---

## Step 5: Write the data files, update map.js, and verify

1. Write `ca-01.js`–`ca-08.js` with `JSON.stringify`/`json.dumps`; syntax-check them and `map.js` (or validate each single call as JSON). The research unpacker writes missing shells. Leave all `bj-*` and `marketing.js` data untouched; existing user legacy `of-*.js`, `mc-landing.js`, `OFFER.md`, and `landing.html` files are never deleted, moved, or overwritten.
2. Set concise `areas.ca`; preserve `areas.bj` and existing Journey gaps. Add checked sources, browser reads, blocks, zero-ad findings, `Competitive URL re-check: N of N URLs verified on YYYY-MM-DD`, and (after re-check) `N own quotes`/`N cross-page references` to `gaps`.
3. Re-open at least 5 URLs across competitors/source types (all if fewer, including a browser-sourced URL when used). Count user-pasted quotes separately; verify all other kept quotes' exact text/voice, fix or drop failures, and fingerprint live and pasted quotes. Re-check/re-stamp corrections; sync the mirror per Step 4.
4. Check each page's statement, evidence or honest `unproven`, 1–3 explore items, notes, required blocks, quote integrity, and closed tabs. Report competitors, takeaways, reached/blocked sources, zero-ad findings, URL re-check, and `site/index.html`; note `/marketing` can use both research areas.
