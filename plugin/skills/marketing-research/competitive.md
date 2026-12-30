# Competitive Analysis Method

Read before competitor research or writing `ca-01`–`ca-08`.

For exact JavaScript file envelopes and block schemas, read `data-format.md` in this skill's folder. For Buyer's Journey definitions, read `method.md` in this skill's folder.

---

Competitive Analysis is part of every new map. Save public competitor lines about the audience's obstacle, desires, and current spend; `av-01` and `bj-*` later cite them under "What your competitors say" (`owner-interview.md`).

## Hard guardrails (never break these)

Follow `browser-fallback.md` for public-only browsing, blocks, pacing, and page-text evidence; follow `data-format.md` for quote metadata, voice, flags, plain-text fields, quote integrity, references, and fingerprints. Also:

- Never submit opt-ins, lead forms, checkouts, booking, or contact forms, or enter personal/business details. Map only what the public page shows; any hidden follow-up is Not found and unproven.
- Every own quote, ad excerpt, social reference, funnel step, and media link needs a public URL and YYYY-MM-DD date: use its publication/ad-start date when shown, otherwise the access date in context or link label. Never guess a day.
- Describe and link competitor media only. Never download, copy, screenshot-embed, hotlink, or re-host images, video, or creatives in the map, site, or repo.
- Check ads in public ad libraries. Record blocks and zero-ad findings on the page and in data/map.js gaps; never invent ad copy or omit a checked competitor silently. Never copy personal contact details or invent ad spend, metrics, results, rates, or reviews.

## Step 1: Find real competitors for the user's offer and audience

Before the eight pages, verify a shortlist of real competitors for the user's exact industry, audience, and offer.

1. **Start from existing context.** Check user-named competitors and existing `bj-09` spend, `bj-10` loves, `bj-11` hates, and `bj-12` market gap.
2. **Search public sources for active sellers.** Search the category, problem, audience, and relevant region/market. Look for:
   - **Direct competitors:** businesses selling a comparable solution to the same audience.
   - **Category alternatives:** well-known tools, agencies, services, or substitutes buyers actively weigh against the user's offer.
3. **Select at least 2 real, active competitors** (aim for 3–5 when available to compare hooks, ads, offers, funnels, and channels). Never pad with inactive, made-up, or unrelated companies.
4. **Verify each public footprint.** For every shortlisted competitor, locate and record:
   - Official business name and public website URL
   - Public ad library entries (starting with Meta's public Ad Library, plus any other public ad transparency library relevant to the market)
   - Public social profiles where this audience spends time (short-video feeds, photo/carousel feeds, professional networks, video channels, public communities, blogs)
   - Public offer pages, landing pages, and lead-magnet opt-in pages

### Public sources to inspect (generic list)

- **Meta Ad Library:** search advertiser/category, region, and active/all ads.
- **Other ad libraries:** public search-engine, professional-network, and short-video transparency libraries, no login.
- **Social:** public posts, pins, captions, reels/shorts, carousels, bios, and link-in-bio directories.
- **Sites:** public home/product/service/sales/lead-magnet/package/tier/FAQ/case-study pages.
- **Funnels:** follow public ad/social links to landing, opt-in, and linked offer/booking pages; never submit forms.

If a fetch, API, web tool, or script is blocked or wrong, follow `browser-fallback.md` for switching to the user's browser and marking/counting browser and user-pasted quotes.

---

### Cost: cheaper helpers for page reading

Follow `SKILL.md`'s "Cost" rules: delegate page reads, ad/quote extraction, and Step 5 URL rechecks to the cheapest capable helpers, in parallel where allowed. Keep competitor selection, evidence judgments, and page writing in the main model. Helpers follow the guardrails above; without helpers, read pages yourself.

## Step 2: Shared rules for every page (`ca-01` through `ca-08`)

### Page map (pinned IDs, files, and titles)

| id | HTML shell | Data file | Title |
|---|---|---|---|
| `ca-01` | `ca-01-competitors.html` | `data/ca-01.js` | Competitors |
| `ca-02` | `ca-02-social.html` | `data/ca-02.js` | Social by stage |
| `ca-03` | `ca-03-hooks.html` | `data/ca-03.js` | Hooks and angles |
| `ca-04` | `ca-04-ad-words.html` | `data/ca-04.js` | Ad words by stage |
| `ca-05` | `ca-05-offers.html` | `data/ca-05.js` | Their offers |
| `ca-06` | `ca-06-funnels.html` | `data/ca-06.js` | Funnels mapped |
| `ca-07` | `ca-07-media.html` | `data/ca-07.js` | Scroll-stopping media |
| `ca-08` | `ca-08-channels.html` | `data/ca-08.js` | Distribution channels |

### Page envelope and field rules

For each `ca-*`, use `data-format.md`'s `EmpathyMap.page({...})` envelope and six schemas. Fields are plain, non-empty text; each page needs a tailored statement, evidence unless unproven, 1–3 focused explore items, and honest notes. `statement.flag`: `""` for direct evidence, `inference` for synthesis, `unproven` only when all sources are blocked or empty. Own IDs are local `Q01...`; cross-page refs are `"<pageId> Q01"` (e.g. `ca-04 Q01`, `bj-05 Q02`); inline refs use `(ca-04 Q01)`.

Competitor marketing is `competitor` voice; audience comments are `buyer` or `prospect`. Never quote journalist narration or third-party advice, or use competitor quotes as `/marketing` Offer/Copy evidence. Use only these stages: Totally Unaware, Problem Aware, Solution Aware, Niche Aware, Offer Aware. Notes include dates, sources, browser use, blocks, zero-ad findings, and sample limits.

## Step 3: How to answer each of the 8 pages

### `ca-01` — Competitors (`data/ca-01.js`)
**Question:** *Who are the competitors, and how do they answer the Buyer's Journey questions?*

- **Research:** Homepage/about, primary product/service pages, and public social bios for buyer assumptions, surface desire, promised transformation, obstacle, emotion, mechanism, and verbatim hero/positioning/mission/value lines.
- **Required block:** `cards`, heading `Competitors`, one per real competitor (at least 2). Each card has competitor `title`, type `tag`, a plain-text body covering those Buyer Journey assumptions and comparison with buyer evidence (cite existing `bj-*` quotes), checked date and market `meta`, `flag` (`""` when directly supported; otherwise `"inference"`), own and relevant `bj-*` `quoteRefs`, and at least one public website `link` labeled with access date.
- **Main statement:** Name the competitors and shared buyer-journey blind spot or pattern versus the user's offer.

### `ca-02` — Social by stage (`data/ca-02.js`)
**Question:** *What do they post for each buyer's-journey stage?*

- **Research:** Recent public short-video, photo/carousel, professional, video, blog, and community posts; classify patterns by exact stage and capture representative captions/openers/titles verbatim.
- **Required block:** `table` columns exactly `["Competitor", "Stage", "What they post", "Source"]`. Stage must be one of the five exact names; describe observed formats/topics, not guesses; Source names platform, public post/profile URL, and post or access date (`YYYY-MM-DD`).
- **Optional second block:** `list` or `text` on crowded and neglected stages.
- Note login/block limits and report only readable platforms.
- **Main statement:** Name the stages competitors focus on and the opening for the user's offer.

### `ca-03` — Hooks and angles (`data/ca-03.js`)
**Question:** *What hooks and angles do they use?*

- **Research:** Verbatim opening lines, headlines, video hooks, and captions plus persuasive angles across sites/social/ads. Identify triggers such as pain, status/identity, speed, fear of loss, contrarian claims, authority/proof, founder stories, and myth-busting.
- **Recommended blocks:** `cards` or `list` of recurring hooks/angles, tagged by type or competitor, explaining use, citing quotes, and linking dated public examples; optionally contrast overused and open angles relevant to the user's offer.
- **Main statement:** Summarize dominant hooks and angles and the opening angle for the user's offer.

### `ca-04` — Ad words by stage (`data/ca-04.js`)
**Question:** *What words do their paid ads use at each awareness stage?*

- **Research:** Check each competitor in Meta's public Ad Library and any other readable ad library. Classify actual copy by the exact awareness stages.
- **Required quotes:** Own, verbatim paid-ad text with `text` (exact headline and/or primary text), public library permalink or advertiser URL, library `platform`, advertiser-page `author`, `date` (`YYYY-MM-DD`; launch date shown or access date), and `context` (active/inactive, library ID if shown, `accessed YYYY-MM-DD`, plus `via browser` when applicable).
- **Required block:** `list` of stage-tagged language patterns/phrases (any double-quoted phrase stays verbatim), with corresponding `ca-04 Qnn` `quoteRefs`; `flag` is empty with ad evidence or `unproven` when no ads were found for that stage.
- **No active ads:** For each checked competitor with none, add `No active ads found on YYYY-MM-DD` and the public search URL to `notes`. Never invent ad words.
- **Blocked library:** On block, CAPTCHA, or login wall, stop and record exact block/date in `notes` and `data/map.js` `gaps`. If no competitor ads can be verified, mark the statement `unproven` and say why.
- **Main statement:** Summarize verified ad language by stage, or honestly report few/no ads, and its meaning for the user's offer.

### `ca-05` — Their offers (`data/ca-05.js`)
**Question:** *What offers do they make?*

- **Research:** Public offer/sales/package/tier, lead-magnet, and ad-linked pages. Record entry mechanism, core offer/deliverables, risk reversal/guarantee, public terms, and verbatim headlines, promises, guarantee wording, or CTAs. Use `"Not published publicly"` for sales-call-hidden terms; never guess.
- **Recommended blocks:** One `cards` item per competitor for entry/core offer, mechanism, guarantee/risk reversal, terms, dated public links, and `quoteRefs`; optionally compare them in a table with columns `["Competitor", "Entry offer", "Core offer", "Risk reversal", "Source"]`.
- **Main statement:** Summarize offer structure/positioning and a clean differentiation opportunity.

### `ca-06` — Funnels mapped (`data/ca-06.js`)
**Question:** *How do their funnels work, step by step?*

- **Research:** Trace each public customer-acquisition path from first touch to offer. Never submit forms or log in.
- **Required blocks:** One `steps` block per competitor (at least 2), headed by its name, with exactly five ordered labels: `Ad` (paid or noted primary organic entry), `Page` (public landing page, headline/promise/layout), `Opt-in` (public offer and displayed fields; never submit), `Follow-up` (publicly stated only; hidden follow-up is not found), `Offer` (public core/purchase/booking page).
- For a missing or gated step, use `text: "Not found: <specific reason>"`, `flag: "unproven"`, and omit `url` if none exists. For observed steps include public `url`, applicable `quoteRefs`, and access date in notes or quote context.
- **Quotes:** Verbatim public landing headlines, opt-in promises, button labels, or stated follow-up copy.
- **Main statement:** Summarize how competitors move strangers toward a sale and where their funnel friction or gaps sit.

### `ca-07` — Scroll-stopping media (`data/ca-07.js`)
**Question:** *What media stops the scroll?*

- **Research:** Public ad creatives and public social posts/videos/carousels that stand out in the first three seconds.
- **Required block:** `cards`, one per notable piece: title with competitor/creative label; format `tag`; observed opening frame, overlay, movement/pacing, setting, and why it interrupts (`body`); competitor/platform/publish or access date (`meta`); direct public link labeled with access date; `quoteRefs` for verbatim caption/overlay/hook; `flag` empty for cited observation or `inference` for why it works.
- **Hard media rule:** Never download, save, embed, or re-host competitor media; describe and link only.
- **Main statement:** Summarize observed stopping formats/opening frames and a fit for the user's offer.

### `ca-08` — Distribution channels (`data/ca-08.js`)
**Question:** *Where do they distribute?*

- **Research:** Public ad/social/video/search/blog/podcast/community/review-directory, publicly described newsletter, partnership, and local-listing use; capture dated verbatim bios, channel descriptions, or positioning lines.
- **Recommended blocks:** A comparison `table` with channels, active competitors, usage, public URL, and date; optionally a `list` contrasting crowded channels with underused places buyers talk (use `bj-*` platforms where available).
- **Main statement:** Name competitors' concentrated channels and those under-served for the user's offer.

---

## Step 4: Write `COMPETITIVE-ANALYSIS.md`

Save a plain-text Markdown mirror at `empathy-map/<audience-slug>/COMPETITIVE-ANALYSIS.md` alongside `README.md` and `BUYERS-JOURNEY.md`.

Structure `COMPETITIVE-ANALYSIS.md` cleanly in page order (`ca-01` through `ca-08`):

```markdown
# Competitive Analysis — <Audience>

Tailored to: <business and offer>. Competitors: <real competitor list>. Collected <YYYY-MM-DD> from public sources.

## Method and guardrails
- Public only; no logins/CAPTCHAs/forms/posts/messages; slow pace. Describe/link media only.
- Blocks, login walls, and zero-ad checks: <honest summary>.

## ca-01 — Competitors
**Question:** <page question>
**Main statement:** <exact data statement> (flag if any)

### The evidence
- **Q01** (<Platform>, <YYYY-MM-DD>): "<verbatim quote>" — [Source](<public URL>)

### Details
<human-readable mirror of page blocks>

### Worth exploring (Exploratory: not proven yet)
- <1–3 items>

### Notes
- <limits, dates, blocks, gaps>
```

Repeat the section pattern for `ca-02` through `ca-08`. Every quote ID (`Q01..`), verbatim quote text, URL, platform, and date in `COMPETITIVE-ANALYSIS.md` must match the corresponding `site/data/ca-0X.js` file exactly.

---

## Step 5: Write the data files, update map.js, and verify

1. Write `ca-01.js`–`ca-08.js` with `JSON.stringify`/`json.dumps`, not hand-escaped; `node --check` each and `map.js`, or validate each single call as JSON.
2. Set concise `areas.ca`; add checked sources, browser reads, blocks, zero-ad findings, and `Competitive URL re-check: N of N URLs verified on YYYY-MM-DD` to `gaps`, preserving `areas.bj`/Journey gaps. Count only after re-check: `N own quotes`, `N cross-page references`.
3. Leave `bj-*.js`, `of-*.js`, `mc-*.js`, `marketing.js`, and `landing.html` untouched. Add missing CA shells with the `SKILL.md` unpacker.
4. Re-open at least 5 URLs across competitors/source types (or all if fewer); include a browser-sourced URL when used. Count user-pasted quotes separately. Verify every other kept quote's exact text/voice; fix/drop failures in data and mirror. Fingerprint live quotes after verification, user-pasted quotes exactly as supplied, and re-check/re-stamp corrections per `data-format.md`. Mirror quote text/URL must match data.
5. Confirm no media was downloaded. Check each page's statement, evidence or honest `unproven`, 1–3 explore items, notes, required blocks, quote integrity, and closed tabs.
6. Report competitors, cross-page takeaways, reached/blocked sources, zero-ad findings, URL re-check, and `site/index.html`; note `/marketing` can use both research areas.
