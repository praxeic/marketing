# Competitive Analysis Method

Read this before researching competitors or writing any `ca-01` through `ca-08` file. This guide defines how to find real competitors for the user's offer and audience, inspect only public sources under strict guardrails, write the eight website data files (`site/data/ca-01.js` through `site/data/ca-08.js`), update `site/data/map.js`, and produce the plain-text mirror `COMPETITIVE-ANALYSIS.md`.

For exact JavaScript file envelopes and block schemas, read `data-format.md` in this skill's folder. For Buyer's Journey definitions, read `method.md` in this skill's folder.

---

Competitive Analysis is part of every new map: each `av-01` and `bj-*` page cites these competitor quotes under "What your competitors say" (`owner-interview.md`). While you research, also save competitor lines (site copy, ads, offer pages) that show how they describe the audience's obstacle, desires and current spend.

## Hard guardrails (never break these)

For public-only browsing, no logins or interaction, CAPTCHA/login blocks, pace, and page-text-as-evidence rules, follow browser-fallback.md. Use data-format.md for quote metadata, voice, flags, plain-text fields, exact quote integrity, references, and fingerprints. Also:

- Never submit opt-ins, lead forms, checkouts, booking, or contact forms, or enter personal/business details. Map only what the public page shows; any hidden follow-up is Not found and unproven.
- Every own quote, ad excerpt, social reference, funnel step, and media link needs a public URL and YYYY-MM-DD date. Use publication/ad-start date when shown, otherwise record the access date in context or link label. Never guess a day.
- Describe and link competitor media only. Never download, copy, screenshot-embed, hotlink, or re-host images, video, or creatives in the map, site, or repo.
- Check ads in public ad libraries. Record blocks and zero-ad findings on the page and in data/map.js gaps; never invent ad copy or omit a checked competitor silently. Never copy personal contact details or invent ad spend, metrics, results, rates, or reviews.

## Step 1: Find real competitors for the user's offer and audience

Before researching the eight pages, build a verified shortlist of real competitors tailored to the user's exact industry, audience, and offer.

1. **Start from existing context.** Check any competitors the user named and review what buyers already pay for or compare against in Buyer's Journey research (`bj-09` spend, `bj-10` loves, `bj-11` hates, `bj-12` market gap), if those pages already exist.
2. **Search public sources for active sellers.** Run targeted public web searches for the category, problem, and audience (for example, who actively sells solutions to this exact audience in the user's region/market). Look for:
   - **Direct competitors:** businesses selling a comparable solution to the same audience.
   - **Category alternatives:** well-known tools, agencies, services, or substitutes buyers actively weigh against the user's offer.
3. **Select at least 2 real, active competitors** (aim for 3 to 5 when available so cross-competitor patterns in hooks, ads, offers, funnels, and channels are clear). Never pad the list with inactive, made-up, or unrelated companies.
4. **Verify each competitor's public footprint.** For every shortlisted competitor, locate and record:
   - Official business name and public website URL
   - Public ad library entries (starting with Meta's public Ad Library, plus any other public ad transparency library relevant to the market)
   - Public social profiles where this audience spends time (short-video feeds, photo/carousel feeds, professional networks, video channels, public communities, blogs)
   - Public offer pages, landing pages, and lead-magnet opt-in pages

### Public sources to inspect (generic list)

- **Meta's public Ad Library** — public search by advertiser page name or category keyword, filtered by region and active/all ads.
- **Other public ad transparency libraries** — search-engine ad transparency centers, professional-network ad libraries, or short-video ad libraries where publicly accessible without login.
- **Competitors' public social profiles** — public posts, pinned posts, captions, reels/shorts, carousels, bios, and public link-in-bio directories.
- **Competitors' public websites and landing pages** — homepages, product/service pages, sales pages, lead-magnet/opt-in pages, public package or tier pages, FAQs, and public case-study pages.
- **Public funnel paths** — following public links from an ad library entry or social bio to the landing page, opt-in page, and any publicly linked offer or booking page (without submitting any form).

When any fetch, API, web tool, or script is blocked or returns the wrong content, read `browser-fallback.md` in this skill's folder and follow it (switch to the user's real browser, the guardrails, and how browser and user-pasted quotes are marked and counted).

---

### Cost: cheaper helpers for page reading

Follow the "Cost" section in `SKILL.md`: when your host supports sub-agents or sub-tasks, delegate public page fetching, ad and quote extraction, and the live re-checks in Step 5 to helpers on the cheapest capable model, in parallel where allowed, and keep the main model for choosing competitors, judging evidence, and writing every page. Every guardrail above still applies to each helper. Without sub-agents, do the reading yourself as written.

## Step 2: Shared rules for every page (`ca-01` through `ca-08`)

Every Competitive Analysis page follows the same page structure and data envelope as the rest of the site.

### Page map (pinned IDs, files, titles, questions)

| id | HTML shell | Data file | Title | Page question |
|---|---|---|---|---|
| `ca-01` | `ca-01-competitors.html` | `data/ca-01.js` | Competitors | Who are the competitors, and how do they answer the Buyer's Journey questions? |
| `ca-02` | `ca-02-social.html` | `data/ca-02.js` | Social by stage | What do they post for each buyer's-journey stage? |
| `ca-03` | `ca-03-hooks.html` | `data/ca-03.js` | Hooks and angles | What hooks and angles do they use? |
| `ca-04` | `ca-04-ad-words.html` | `data/ca-04.js` | Ad words by stage | What words do their paid ads use at each awareness stage? |
| `ca-05` | `ca-05-offers.html` | `data/ca-05.js` | Their offers | What offers do they make? |
| `ca-06` | `ca-06-funnels.html` | `data/ca-06.js` | Funnels mapped | How do their funnels work, step by step? |
| `ca-07` | `ca-07-media.html` | `data/ca-07.js` | Scroll-stopping media | What media stops the scroll? |
| `ca-08` | `ca-08-channels.html` | `data/ca-08.js` | Distribution channels | Where do they distribute? |

### Page envelope and field rules

Use the EmpathyMap.page({...}) envelope and six block schemas in data-format.md for every ca-* file; keep all fields plain text. Each page needs one tailored sentence; evidence (quotes + quoteRefs) unless the statement is unproven; 1–3 focused explore items; and honest notes. Set statement.flag to empty when directly backed, inference when synthesized indirectly, and unproven only if all sources are blocked or empty. Own quote IDs are page-local Q01, Q02, ...; cross-page refs use "<pageId> Q01" (for example ca-04 Q01 or bj-05 Q02); inline refs use (ca-04 Q01). Every statement, field/item, and table cell must be non-empty.

Competitor marketing is voice=competitor; audience comments are buyer or prospect; never quote journalist narration or third-party advice. /marketing never uses competitor quotes as Offer or Marketing Copy evidence. Use only these exact awareness-stage names: Totally Unaware, Problem Aware, Solution Aware, Niche Aware, Offer Aware. Notes cover access date, sources, browser use, login/CAPTCHA blocks, zero-ad findings, and sample limits.

## Step 3: How to answer each of the 8 pages

### `ca-01` — Competitors (`data/ca-01.js`)
**Question:** *Who are the competitors, and how do they answer the Buyer's Journey questions?*

- **What to research:** Each competitor's homepage, about page, primary product/service pages, and public social bios. Look at what they assume about the buyer: who they think the buyer is, what surface desire and deeper transformation they promise, what obstacle they name, what emotion they tap into, and how they position their mechanism.
- **Required block:** A `cards` block with `"heading": "Competitors"` containing **one card per real competitor (at least 2)**.
  - `"title"`: Competitor name.
  - `"tag"`: Competitor type (for example `"Direct competitor"` or `"Category alternative"`).
  - `"body"`: Plain-text summary of how they answer the Buyer's Journey questions — what they assume the audience thinks, feels, wants, and struggles with, plus how that compares to what buyers actually want (cite `bj-*` quotes in `quoteRefs` when Buyer's Journey pages exist).
  - `"meta"`: Date checked and market scope (for example `"Checked YYYY-MM-DD · US market"`).
  - `"flag"`: `""` when directly supported by cited quotes, or `"inference"` when reading between the lines of their positioning.
  - `"quoteRefs"`: Own quote IDs from `ca-01` (and relevant `bj-*` quote IDs if available).
  - `"links"`: **At least 1 link** to their public website (include the access date in the label, for example `{"label": "Official website (accessed YYYY-MM-DD)", "url": "<public URL>"}`).
- **Quotes:** Verbatim hero headlines, positioning lines, or mission/value copy from each competitor's public site (`Q01..`), each with `url` and `date`.
- **Main statement:** One sentence naming the main competitors and the shared blind spot or pattern in how they frame the buyer's journey compared to the user's offer.

### `ca-02` — Social by stage (`data/ca-02.js`)
**Question:** *What do they post for each buyer's-journey stage?*

- **What to research:** Recent public posts across each competitor's accessible public social profiles (short-video feeds, photo/carousel feeds, professional pages, video channels, public blogs/communities). Classify each observed post pattern into one of the five exact `STAGES` (`Totally Unaware`, `Problem Aware`, `Solution Aware`, `Niche Aware`, `Offer Aware`).
- **Required block:** A `table` block with `"columns"` **exactly** `["Competitor", "Stage", "What they post", "Source"]`.
  - Every row's `Stage` cell MUST be one of the five exact stage names.
  - `What they post` states concrete formats and topics observed on their public feed (not guesses).
  - `Source` names the platform, includes the public post or profile URL, and states the post or access date (`YYYY-MM-DD`).
- **Optional second block:** A `list` or `text` block summarizing which awareness stages are crowded and which stages competitors neglect.
- **Quotes:** Verbatim captions, post openers, or titles from representative public posts (`Q01..`), each with `url` and `date`. If a social platform forces a login wall or blocks viewing, note it in `notes` and report only the publicly readable platforms.
- **Main statement:** One sentence stating which buyer's-journey stages competitors focus on in social posts and where the opening is for the user's offer.

### `ca-03` — Hooks and angles (`data/ca-03.js`)
**Question:** *What hooks and angles do they use?*

- **What to research:** Opening lines, headlines, video first-line hooks, social captions, and core persuasive angles across competitors' websites, social posts, and ads. Identify the specific triggers they lean on (pain agitation, status/identity, speed/convenience, fear of loss, contrarian claim, authority/proof, founder story, myth-busting).
- **Recommended blocks:**
  - A `cards` or `list` block (for example `"heading": "Hooks and angles"`) listing each recurring hook or angle, tagged by angle type or competitor, explaining why it is used, citing `quoteRefs`, and linking public examples with URL and date.
  - An optional `list` block (for example `"heading": "Overused vs open angles"`) contrasting saturated hooks with angles competitors rarely touch that fit the user's offer.
- **Quotes:** Verbatim opening hooks and headlines (`Q01..`), copied character for character, each with `url` and `date`.
- **Main statement:** One sentence summarizing the dominant hooks and angles competitors rely on and what angle stands open for the user's offer.

### `ca-04` — Ad words by stage (`data/ca-04.js`)
**Question:** *What words do their paid ads use at each awareness stage?*

- **What to research:** Search each competitor in Meta's public Ad Library (and any other publicly readable ad transparency library). Read the actual ad copy running for each competitor and classify each ad into the awareness stage it speaks to (`Totally Unaware`, `Problem Aware`, `Solution Aware`, `Niche Aware`, `Offer Aware`).
- **Required quotes:** Copy actual **paid ad text verbatim as own quotes** in `quotes` (`Q01..`). Each quote must include:
  - `"text"`: Verbatim ad copy (headline and/or primary text, exactly as printed in the ad library).
  - `"url"`: Public ad library entry permalink or advertiser ad library URL.
  - `"platform"`: Name of the public ad library (for example `"Meta Ad Library"`).
  - `"author"`: Advertiser page name.
  - `"date"`: `YYYY-MM-DD` (ad launch date shown in the library, or access date if no start date is shown).
  - `"context"`: Active/inactive status, ad library ID if shown, and `accessed YYYY-MM-DD` (plus `via browser` if opened in a browser).
- **Required block:** A `list` block (for example `"heading": "Ad words by awareness stage"`) where each item has:
  - `"tag"`: One of the exact five stage names (`Totally Unaware`, `Problem Aware`, `Solution Aware`, `Niche Aware`, `Offer Aware`).
  - `"text"`: The exact language patterns, recurring phrases, and vocabulary competitors use at that stage (keep any double-quoted phrase verbatim from the cited ad quotes).
  - `"quoteRefs"`: The corresponding `ca-04 Q01`.. quote IDs.
  - `"flag"`: `""` when backed by verbatim ad quotes, or `"unproven"` if no ads were found for that stage.
- **Competitor with no active ads (mandatory):** For every competitor checked that has no active ads running, add an explicit entry in `notes` containing the exact string `No active ads found on YYYY-MM-DD` followed by the public ad library search URL you checked (for example: `"Acme Roasters: No active ads found on 2026-12-27 (<public ad library URL>)."`). Never invent or guess ad words.
- **Blocked or login-walled ad library:** If the ad library blocks access, shows a CAPTCHA, or requires login, stop immediately, log the exact block and date in `notes` and in `data/map.js` (`gaps`). If no paid ads could be verified for any competitor, set `statement.flag` to `"unproven"` and state honestly why no ad copy could be collected.
- **Main statement:** One sentence summarizing the language competitors actually use in paid ads across awareness stages (or honestly reporting that competitors run few/no active ads) and what that means for the user's offer.

### `ca-05` — Their offers (`data/ca-05.js`)
**Question:** *What offers do they make?*

- **What to research:** Each competitor's public offer pages, sales pages, package/tier pages, lead-magnet pages, and ad-linked landing pages. Capture what they offer, the entry mechanism (no-cost guide, audit, demo, test drive, starter bundle, direct purchase), core deliverables, risk-reversal terms or guarantees, and publicly posted terms. Never guess private or unlisted figures — write `"Not published publicly"` when a competitor hides terms behind a sales call.
- **Recommended blocks:**
  - A `cards` block (for example `"heading": "Competitor offers"`), one card per competitor, detailing entry offer, core offer, mechanism, guarantee/risk reversal, and public terms, with `"links"` to the public offer pages (with accessed date) and `"quoteRefs"`.
  - An optional `table` block comparing competitors side by side (`["Competitor", "Entry offer", "Core offer", "Risk reversal", "Source"]`).
- **Quotes:** Verbatim offer headlines, promise lines, guarantee wording, or CTA text from public pages (`Q01..`), each with `url` and `date`.
- **Main statement:** One sentence summarizing how competitors structure and position their offers and how the user's offer can differentiate cleanly.

### `ca-06` — Funnels mapped (`data/ca-06.js`)
**Question:** *How do their funnels work, step by step?*

- **What to research:** Trace each competitor's publicly observable customer acquisition path from first touch to offer without ever submitting a form or logging in.
- **Required blocks:** **One `steps` block per competitor** (at least 2 competitors).
  - Block `"heading"` MUST be the competitor's name.
  - `items` MUST contain the 5 steps in order with `"label"` **exactly**:
    1. `"Ad"` — Paid ad (or primary top-of-funnel organic entry if noted) linking into the funnel.
    2. `"Page"` — The public landing page the ad or social link sends visitors to (headline, promise, layout focus).
    3. `"Opt-in"` — Mapped strictly from the public page itself (what lead magnet, quiz, demo request, or list join is offered, and what fields the form displays). **Never submit the form.**
    4. `"Follow-up"` — Only what is publicly stated on the page (for example, "promises a 5-day email guide" or a publicly linked confirmation/calendar page). If hidden behind the opt-in form, mark it `Not found`.
    5. `"Offer"` — The publicly visible core offer or purchase/booking page reached from the funnel or site.
  - **Missing or gated step rule (mandatory):** Whenever a step does not exist or cannot be seen without violating guardrails (no active ads, login wall, email sequence behind an unsubmitted form), write:
    - `"text"`: `"Not found: <specific plain reason>"` (for example `"Not found: no active ads found on YYYY-MM-DD"` or `"Not found: follow-up sits behind an opt-in form, not submitted per public-only guardrail"`).
    - `"flag"`: `"unproven"`
    - Omit `"url"` if no public URL exists for that step.
  - For every publicly observable step, include its `"url"` (public URL) and cite `"quoteRefs"` where applicable, plus date accessed in `notes` or quote context.

Example `steps` block structure:

```js
{
  "type": "steps",
  "heading": "Competitor Name",
  "items": [
    { "label": "Ad", "text": "Problem-aware video ad in Meta's public Ad Library (ca-04 Q01).", "url": "<public ad library URL>", "flag": "", "quoteRefs": ["ca-04 Q01"] },
    { "label": "Page", "text": "Dedicated landing page promising a checklist with one form above the fold (ca-06 Q01).", "url": "<public landing page URL>", "flag": "", "quoteRefs": ["ca-06 Q01"] },
    { "label": "Opt-in", "text": "Public form asks for first name and email to receive the checklist; form not submitted.", "url": "<public opt-in page URL>", "flag": "", "quoteRefs": ["ca-06 Q01"] },
    { "label": "Follow-up", "text": "Not found: email follow-up is behind the opt-in form, not submitted per public-only guardrail.", "flag": "unproven", "quoteRefs": [] },
    { "label": "Offer", "text": "Public core package page linked from the main navigation (ca-05 Q01).", "url": "<public offer page URL>", "flag": "", "quoteRefs": ["ca-05 Q01"] }
  ]
}
```

- **Quotes:** Verbatim landing-page headlines, opt-in promises, button labels, or stated follow-up copy (`Q01..`), each with `url` and `date`.
- **Main statement:** One sentence summarizing how competitors move strangers toward a sale and where friction or gaps exist in their funnels relative to the user's offer.

### `ca-07` — Scroll-stopping media (`data/ca-07.js`)
**Question:** *What media stops the scroll?*

- **What to research:** Notable public ad creatives (from public ad libraries) and public social posts/videos/carousels/visuals that stand out visually or structurally in the first three seconds.
- **Required block:** A `cards` block (for example `"heading": "Scroll-stopping media"`), one card per notable public media piece.
  - `"title"`: Competitor name plus short creative label (for example `"Competitor A — Over-the-shoulder bar rush reel"`).
  - `"tag"`: Format tag (for example `"Short video"`, `"Carousel"`, `"Static ad"`, `"Founder talking head"`, `"Split-screen demo"`).
  - `"body"`: Concrete, observable visual and verbal description — opening frame, text overlay, movement/pacing, setting, and why it interrupts the scroll for this audience.
  - `"meta"`: Competitor, platform, and publish or access date (`YYYY-MM-DD`).
  - `"links"`: **At least 1 link** pointing directly to the public ad library entry or public social post (with access date in the label).
  - `"quoteRefs"`: Citing verbatim caption, overlay, or opening hook quotes (`Q01..`).
  - `"flag"`: `""` when describing observed public media backed by quotes, or `"inference"` when noting why the visual pattern works.
- **Hard media rule:** **Never download, save, embed, or re-host competitor images or videos.** Describe and link only.
- **Quotes:** Verbatim captions, on-screen text overlays, or opening lines read from the public post or ad library card (`Q01..`), each with `url` and `date`.
- **Main statement:** One sentence summarizing what visual formats and opening frames competitors use to stop the scroll and what media style fits the user's offer.

### `ca-08` — Distribution channels (`data/ca-08.js`)
**Question:** *Where do they distribute?*

- **What to research:** Every public channel where each competitor actively publishes or advertises: paid ad libraries, organic social platforms, video platforms, search/blog content, podcasts, public communities/forums, review directories, newsletters (only as publicly described), partnerships, and local listings.
- **Recommended blocks:**
  - A `table` block (for example `"heading": "Channel distribution"`) comparing competitors across channels (columns such as `["Channel", "Competitors active", "How they use it", "Source"]`, including public URLs and `YYYY-MM-DD` dates in `Source`).
  - A `list` block (for example `"heading": "Crowded vs open channels"`) distinguishing saturated channels from places the buyer actually talks (referencing `bj-*` platforms where available) that competitors underuse.
- **Quotes:** Verbatim public bio statements, channel descriptions, or content positioning lines from public profiles (`Q01..`), each with `url` and `date`.
- **Main statement:** One sentence naming where competitors concentrate their distribution and which channels remain under-served for the user's offer.

---

## Step 4: Write `COMPETITIVE-ANALYSIS.md`

Save a plain-text Markdown mirror at `empathy-map/<audience-slug>/COMPETITIVE-ANALYSIS.md` alongside `README.md` and `BUYERS-JOURNEY.md`.

Structure `COMPETITIVE-ANALYSIS.md` cleanly in page order (`ca-01` through `ca-08`):

```markdown
# Competitive Analysis — <Audience>

Tailored to: <user's business and offer>. Competitors analyzed: <list of real competitors>. Collected <YYYY-MM-DD> from public sources only.

## Method and guardrails
- Public pages only; no logins, no CAPTCHA solving, no form submissions, no posting or messaging, slow pace.
- Media described and linked only, never downloaded or re-hosted.
- Blocked sources, login walls, and zero-ad checks: <concise honest summary>.

## ca-01 — Competitors
**Question:** Who are the competitors, and how do they answer the Buyer's Journey questions?
**Main statement:** <exact statement text> (flag if any)

### The evidence
- **Q01** (<Platform>, <YYYY-MM-DD>): "<verbatim quote>" — [Source](<public URL>)

### Details
<human-readable mirror of the page's blocks: competitor cards, tables, lists, steps>

### Worth exploring (Exploratory: not proven yet)
- <item 1>
- <item 2>

### Notes
- <evidence limits, access dates, blocks, gaps>
```

Repeat the section pattern for `ca-02` through `ca-08`. Every quote ID (`Q01..`), verbatim quote text, URL, platform, and date in `COMPETITIVE-ANALYSIS.md` must match the corresponding `site/data/ca-0X.js` file exactly.

---

## Step 5: Write the data files, update map.js, and verify

1. Generate site/data/ca-01.js through ca-08.js with JSON.stringify/json.dumps, not hand-escaped. If Node is available, run node --check on each ca file and map.js; otherwise confirm each is one valid call with valid JSON.
2. Set areas.ca to a concise landscape summary. Add sources checked, browser reads, blocks/login walls, zero-ad findings, and "Competitive URL re-check: N of N URLs verified on YYYY-MM-DD" to gaps without erasing areas.bj or existing Journey gaps. Write counts only after re-checking, as "N own quotes" and "N cross-page references".
3. Leave bj-*.js, of-*.js, mc-*.js, marketing.js, and landing.html untouched. If CA shells are missing, add them with the unpacker in SKILL.md.
4. Re-open at least 5 competitive URLs across competitors and source types, or all when fewer than 5; include a browser-sourced URL when used. User-pasted quotes are exempt and counted separately in gaps. Verify every other kept quote's verbatim text and voice; fix or drop failures and update data plus mirror. Fingerprint live quotes after verification and user-pasted quotes when added exactly as pasted, per data-format.md; re-check and re-stamp any corrected quote. Every quote in COMPETITIVE-ANALYSIS.md must match its data text and URL.
5. Verify no competitor media was downloaded. Check every page has its statement, evidence or an honest unproven flag, 1–3 explore items, notes, and its required block structure from Step 3. Check quoted phrases against cited quotes, no odd straight quotes, and close tabs.
6. Report competitors analyzed, cross-page takeaways, reached/blocked sources, zero-ad findings, URL re-check result, and site/index.html path; note that /marketing can use both research areas.
