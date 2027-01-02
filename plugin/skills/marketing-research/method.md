# The Buyer's Journey research method (`bj-01` through `bj-14`)

Read before Buyer's Journey research for page structure, all 14 questions, required blocks, URL verification, `site/data/*.js`, and the plain-text mirrors `BUYERS-JOURNEY.md` and `README.md`.

It also covers the **Customer avatar** (`av-01`), built after `bj-14` from Journey quotes and targeted searches. For `ca-01`–`ca-08`, read `competitive.md`; for shared JavaScript formats, read `data-format.md`.

## Core rule for every page

Every page follows the reader-first order: question, one tailored statement, cited verbatim evidence, concise blocks, 1–3 focused explore items, and honest notes. Never add an "All quotes" page.

## Safe research and evidence

Research the category, not the owner's brand. Use first-person buyer/prospect evidence, not journalist narration, editorial lines, vendor advice, or shills; for a named buyer quoted by a journalist, use only attributed words and set platform to `quoted by <outlet>`. Disclose first-hand stories from former practitioners now selling advice. Drop vendor/staff promotion, affiliates/referrals, and reviews without a reason. Preserve typos/original language; verify exact text if fetches summarize or shorten, or drop it.

For relative dates use approximate `YYYY-MM` or `YYYY` plus `approx.`; never guess a day. Vary sources; report concentration/sample limits and count excerpts/speakers, never survey percentages. Never invent feelings, duration, profiles, projections, statistics, money details, or results; flag `estimate`, `inference`, or `unproven`. `data-format.md` owns quote metadata, voice, fields, integrity, refs, counts, and fingerprints; `browser-fallback.md` owns blocked pages and browser/user-pasted quotes.

## Re-checking every URL (required)

Before final mirrors and `site/data/map.js`, reopen every quote URL in `av-01` and `bj-01`–`bj-14`; recheck browser-sourced quotes in the browser. User-pasted quotes are exempt and counted separately. Confirm exact text and allowed voice (buyer/prospect; avatar public-source quotes may be data); drop or correct failures. `data-format.md` owns fingerprinting and count rules. On removal or renumbering, update all `quoteRefs`, inline `(bj-XX QNN)` refs, and mirrors. Record `URL re-check: N of N verified on YYYY-MM-DD` in `data/map.js` gaps and `README.md`.

## Page data envelope (data/bj-01.js through data/bj-14.js)

Write one `EmpathyMap.page({...})` call per `site/data/bj-01.js`–`bj-14.js`; `data-format.md` owns the envelope and block schemas, with research guidance below.

## What each of the 14 questions looks for

Aim for strong, varied verbatim evidence (typically 40+ quotes across multiple platforms and speakers). Research pages (`bj-01`–`bj-11`) use fresh own quotes; synthesis pages (`bj-04`, `bj-12`, `bj-13`, `bj-14`) combine own quotes when found with refs to earlier `bj-*` pages.

### `bj-01` · Audience profile
**Question:** Who are they: demographic, geographic, psychographic and financial?
- **Look for:** Public self-descriptions, interviews, forum intros, and trade discussions showing who buys/decides, location, values, mindset, and financial reality (revenue, margins, cash flow, budget pressure).
- **Statement:** One tailored sentence profiling the buyer.
- **Required block:** Use `data-format.md`'s exact `bj-01` labels and estimate flags; cite observed facts with `quoteRefs`.
- **Worth exploring:** Adjacent segments or sub-niches hinted by quotes.

### `bj-02` · Surface desire
**Question:** What do they say they want?
- **Look for:** Immediate outcomes asked for in forums, reviews, and Q&A—the surface wish before deeper meaning.
- **Statement:** Tailored sentence stating their most common ask.
- **Helpful block:** Optional `list` of top stated desires with `quoteRefs`.
- **Worth exploring:** Recurring secondary wishes.

### `bj-03` · Who they want to become
**Question:** Who do they want to become, and how would that feel?
- **Look for:** Desired identity and attached feeling (for example freedom, pride, calm, relief, respect, or family presence).
- **Statement:** Quote-grounded sentence naming both.
- **Helpful block:** `fields` labeled exactly `Who they want to become` and `How that would feel`, with `quoteRefs`; flag unstated feelings `inference`.
- **Worth exploring:** Adjacent identity drivers.

### `bj-04` · The transformation
**Question:** What transformation do they want, in their words?
- **Look for:** The concrete **FROM** state/feeling to desired **TO** state/feeling in their words; combine own quotes with refs to `bj-02`, `bj-03`, `bj-05`, and `bj-06`.
- **Statement:** Tailored sentence stating the FROM → TO shift.
- **Helpful block:** `fields` labeled `From` and `To`, each citing its evidence.
- **Worth exploring:** Secondary shifts suggested by evidence.

### `bj-05` · The obstacle
**Question:** What is preventing it?
- **Look for:** Real blockers to transformation: time, staffing, setup, cash, unreliable tools, trust, or the market.
- **Statement:** Tailored sentence naming the primary obstacle.
- **Helpful block:** `list` ranking obstacles with `quoteRefs`.
- **Worth exploring:** Hidden or upstream blockers.

### `bj-06` · How it feels, how long
**Question:** How does the obstacle feel, and how long have they been stuck?
- **Look for:** Quotes expressing pain (exhaustion, guilt, fear, shame, overwhelm, loneliness, frustration, resentment) and duration (months, years, seasons, repeated attempts).
- **Statement:** One sentence capturing emotional weight and duration.
- **Required block:** Use `data-format.md`'s exact `bj-06` labels; cite both with verbatim quotes and flag inferred feelings or estimated durations.
- **Worth exploring:** Emotional triggers or seasonal breaking points.

### `bj-07` · Why now
**Question:** Why is it urgent right now, in their words?
- **Look for:** Breaking points, rising costs, deadlines, burnout thresholds, market shifts, and sudden triggers making it urgent now.
- **Statement:** Tailored sentence explaining why.
- **Required evidence:** At least one own verbatim urgency quote, as required in `data-format.md`.
- **Worth exploring:** Catalysts or seasonal spikes.

### `bj-08` · Cost of inaction
**Question:** Where will they be in 6 months and in 6 years if nothing changes?
- **Look for:** Short- and long-term consequences: another season stuck (burnout, missed margins, staff churn) and peers stuck for years (closure, health toll, debt, plateau).
- **Statement:** One sentence stating both costs.
- **Required block:** Use `data-format.md`'s exact `bj-08` labels; cite both costs and flag extrapolation as `inference`.
- **Worth exploring:** Evidence-hinted effects on family, staff, or reputation.

### `bj-09` · What they spend on now
**Question:** What do they spend money on now to get past the obstacle?
- **Look for:** Current spend—software, subscriptions, contractors, agencies, staff hours, hardware, courses, workarounds, and double-paying. Prefer quotes with amounts, plans, or switching stories; amounts stay inside verbatim quotes.
- **Statement:** Summarize current category spend.
- **Helpful block:** `list` or `table` grouping spend with `quoteRefs`.
- **Worth exploring:** Evidence-hinted indirect costs (lost hours, churn, rework).

### `bj-10` · What they love
**Question:** What do they love about those purchases?
- **Look for:** Praise tied to outcomes (time saved, stress lifted, errors avoided, revenue kept, "it just works"); outcomes beat bare features.
- **Statement:** Name what earns loyalty.
- **Helpful block:** `list` of loved outcomes with `quoteRefs`.
- **Worth exploring:** Delight moments driving referrals.

### `bj-11` · What they hate
**Question:** What do they hate about those purchases?
- **Look for:** Concrete frustration (hidden fees, hikes, clunky setup, poor support, broken promises, lock-in, manual work), often rich buyer language.
- **Statement:** Name what breaks trust or drives them from current purchases.
- **Helpful block:** `list` of hated failures with `quoteRefs`.
- **Worth exploring:** Emerging frustrations in newer reviews or threads.
- **Also collect: the cold calls they get.** Search public comments about cold calls, emails, and walk-ins: what they hate (scripted openers, fake familiarity, busy-hour calls, pushy follow-ups) and like (getting to the point, knowing their business, asking a real question). Save each as an own verbatim quote here with `cold call` in `context`, then add one `list` headed exactly `Cold calls they get`, one item per finding, tagged `Hate` or `Like` with `quoteRefs`. Keep the page statement about purchases. If none are usable, omit the block and add a `notes` line and `gaps` line saying no public cold-call quotes were found. `/practice` uses this block to play and grade a cold-call prospect.

### `bj-12` · Market gap
**Question:** How do competing solutions fail to deliver the transformation?
- **Look for:** Synthesize `bj-04`, `bj-05`, `bj-09`–`bj-11` and own quotes explicitly naming a market absence. Pinpoint the structural gap between spend and desired transformation.
- **Statement:** State how existing solutions fail to deliver the transformation.
- **Helpful block:** `list` or `fields` contrasting options and buyer needs, with `quoteRefs`.
- **Worth exploring:** Adjacent gaps competitors ignore.

### `bj-13` · What they actually want
**Question:** What do they actually want?
- **Look for:** Deeper outcome beneath `bj-02` plus non-negotiable terms (control, no babysitting, no hidden fees); use own quotes and refs to `bj-02`–`bj-04`, `bj-10`, and `bj-11`.
- **Statement:** Tailored sentence stating what they want and on what terms.
- **Helpful block:** `fields` labeled `Core outcome` and `Non-negotiable conditions`, with `quoteRefs`.
- **Worth exploring:** Evidence-hinted unspoken conditions.

### `bj-14` · Our USP
**Question:** How do we deliver the transformation when nobody else can?
- **Look for:** Connect the actual offer to transformation (`bj-04`), gap (`bj-12`), and true desire (`bj-13`). Do **not** invent unconfirmed features, guarantees, stats, or testimonials; flag unproven/proposed claims `unproven` or `inference`.
- **Statement:** Plain sentence on how this business delivers the transformation where options fall short.
- **Helpful block:** A `fields` block laying out `The gap we close`, `How our offer delivers it`, and `What still needs proof` (flagged `"unproven"` where proof is missing), citing `quoteRefs`.
- **Worth exploring:** Sharp differentiation angles to test.

## Core rule: the owner's view is not evidence

Follow `owner-interview.md`: research the category, never owner answers/sites as audience or competitor evidence, and report audience disagreements plainly. After Competitive Analysis, add the three perspectives to each `av-01`/`bj-*`.

## The Customer avatar (`av-01`)

**File:** `avatar.html`, `data/av-01.js`. **Question:** Who exactly is this buyer: profile, personality, money, who else decides, and what stops them buying?

This full buyer profile sits under Overview; `/practice` reads it first to set persona odds. Build after `bj-14`, before URL re-check. Exact sections, labels, tags, and flags: `data-format.md`, "Customer avatar (`av-01`)".

1. **Reuse first.** Cite, don't copy, Journey evidence: `bj-01` profile/money; `bj-03`/`bj-04` A-to-B; `bj-05`/`bj-06` obstacles/time/feelings; `bj-09`/`bj-10` spend/alternatives; `bj-11` past burns; quote `platform` for where they talk. Add `ca-01`/`ca-08` after Competitive Analysis.
2. **Research only gaps** as `av-01` own quotes under the usual verbatim/source/privacy/vendor rules:
   - **DISC, how they talk and decide:** infer style from existing quotes (blunt D, story-led I, reassurance-seeking S, proof-first C); search comparison threads ("how did you choose", "what made you switch"). Style stays `inference`.
   - **Who else decides:** category-buying posts mentioning spouse, partner, business partner, accountant, board, or "ran it by". Count speakers, never percentages.
   - **Where money sits, payment, budget:** credit/line of credit, SBA/local loans, HELOC, 401k, savings, payroll, financing, and buyer price talk (`bj-09`). Amounts stay in quotes or are `estimate`.
   - **Financial picture/industry avatar:** official statistics, trade associations, licensing bodies (never vendor blogs) for revenue, margins, industry/team size, seasonality, regulation, tech adoption, trends, and buying cycle. Save exact sentence as `data` quote (`platform` publisher; `context` report/table and year). For households, use official income/spending; set `audienceType: "household"` and replace industry fields with a `text` block headed `Industry avatar` explaining why skipped.
   - **Buying behaviour, media/channels, day in life:** advice sources, named publications/podcasts/groups/associations, trusted voices, walk-away triggers, and 3+ day steps from `bj-05`/`bj-06`.
3. **Judge, then flag.** Follow `data-format.md`'s avatar likelihood/flag rules. Untagged items must be quote-backed or flagged; never state guesses as facts.
4. **Write it.** Statement names likely buyer, money/time shape, other decision-makers, and likely stopping objection; use `inference` unless all is quoted. Add 1–3 buyer types to Worth exploring. Notes identify quote/public-data/estimate sections and empty gap searches, then `N own quotes`/`N cross-page references` after re-check.

## Overview data (site/data/map.js)

Use `data-format.md`'s `data/map.js` contract; summarize `areas.bj` and leave `areas.ca` empty until competitive research. Serialize with `JSON.stringify`/`json.dumps` and syntax-check it.

## Markdown mirrors (BUYERS-JOURNEY.md and README.md)

Write readable plain-text mirrors in empathy-map/<audience-slug>/, synced exactly to site/data/.

### BUYERS-JOURNEY.md

Start `# Buyer's Journey · <Audience>` and `Tailored to: <business> — <offer> (<industry>). Built <YYYY-MM-DD>.`; list `av-01` first (`## av-01 · Customer avatar`), then `bj-01`–`bj-14` as `## bj-XX · <title>` with each exact question italicized.

Each section includes exact data `**Statement:**`, readable blocks, `**Quotes**` in `- **Q01** · <Platform> · <author> · <YYYY-MM-DD> — "<verbatim>" ([Source](<url>))` form, `**Worth exploring** *(Exploratory: not proven yet)*`, and `**Notes**`. Avatar tagged items use `- **<label/tag>** (Likely: <likelihood>) [<flag>]: <text> (<refs>)`. With interview data, add `### What you said`, `### What your competitors say`, and `### Confirmation read` on avatar/every bj page with both verdict/text pairs. Quote IDs/text/URLs must match data.

### README.md

Include `# <Audience> Empathy Map`; business/industry/offer/built/website (`site/index.html`) lines; intro; `## Areas` with links/summaries for avatar, Journey, Competitive Analysis, Marketing messaging, Website build-out, and Social media plan; `## Buyer's Journey at a glance` table (ID, page, statement, own quotes; avatar then bj-01–bj-14); `## Method`; and `## Gaps and honesty notes` with URL re-check count/date, sources reached/skipped, geography, and sample skews.
