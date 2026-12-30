# The Buyer's Journey research method (`bj-01` through `bj-14`)

Read this before starting Buyer's Journey research. It explains how every page is structured, what each of the 14 questions looks for, the required blocks enforced by the validator, how to verify every URL, and how to write both `site/data/*.js` and the plain-text Markdown mirrors (`BUYERS-JOURNEY.md` and `README.md`).

It also covers the **Customer avatar** (`av-01`, see "The Customer avatar" below), which you build right after `bj-14` from the Buyer's Journey quotes plus a few targeted searches. For Competitive Analysis (`ca-01` through `ca-08`), read `competitive.md` in this skill's folder. For full JavaScript data-format details across every site area, read `data-format.md`.

## Core rule for every page

Use one reader-first flow: the rendered question; one clear statement tailored to the user's industry and offer; cited verbatim evidence; concise structured blocks; 1–3 focused explore items; and honest notes. There is no separate "All quotes" page. Required page structures are listed below.

## Safe research and evidence

Research the category, never the owner's brand. Use first-person buyer/prospect evidence only; journalist narration, editorial lines, vendor advice, and shills aren't audience quotes. For a journalist-quoted named buyer, use only the attributed words inside quotation marks and set platform to "quoted by <outlet>". A former practitioner who now sells advice may be used for their first-hand story; disclose the conflict in context. Drop vendor/staff promotion, affiliate/referral posts, and reviews with no reason. Keep typos and original language; if a fetch summarizes or shortens a page, confirm the exact words in its raw or rendered text or drop the quote.

For relative dates, use approximate YYYY-MM or YYYY with "approx." in context; never guess a day. Search varied public source types, report source concentration and sample limits, and describe counts as excerpts/speakers, not survey percentages. Never invent a feeling, duration, profile, projection, statistic, money detail, or result; use the appropriate estimate, inference, or unproven flag. data-format.md is the single source for quote metadata, voice eligibility, field/envelope rules, quote integrity, references, counts, and fingerprints. browser-fallback.md is the single source for blocked pages, browser quotes, and user-pasted quotes.

## Re-checking every URL (required)

Before finalizing the mirrors and site/data/map.js, re-open every quote URL in av-01 and bj-01 through bj-14; re-open browser-sourced quotes in the browser. User-pasted quotes are exempt and counted separately. Confirm exact text and allowed voice (buyer/prospect; data only for avatar public-source quotes); drop or correct failures. Stamp a live quote only just after confirming it, with node "empathy-map/<audience-slug>/.tools/fingerprint.mjs" --stamp <site-dir> <page-id> <Qnn>; add a user-pasted quote exactly as pasted and stamp it then. Re-check and re-stamp after changing text or URL. If a quote is removed or renumbered, update every quoteRefs, inline (bj-XX QNN) reference, and mirror. Each mirror quote must match its data quote and URL. Record "URL re-check: N of N verified on YYYY-MM-DD" in data/map.js gaps and README.md. Generate all counts after verification, as "N own quotes" / "N own verbatim quotes" and "N cross-page references".

## Page data envelope (data/bj-01.js through data/bj-14.js)

Write one EmpathyMap.page({...}) call per file, site/data/bj-01.js through bj-14.js. Use the canonical envelope and six block schemas in data-format.md; the page-specific requirements below add to that format.

## What each of the 14 questions looks for

Aim for strong, varied verbatim evidence across the Buyer's Journey (typically 40+ quotes total across the 14 pages, spread across multiple platforms and speakers). Research pages (`bj-01`..`bj-11`) should carry their own fresh verbatim quotes; synthesis pages (`bj-04`, `bj-12`, `bj-13`, `bj-14`) combine own quotes (when found) with `quoteRefs` pointing back to earlier `bj-*` pages.

### `bj-01` · Audience profile (`bj-01-audience.html`, `data/bj-01.js`)
**Question:** Who are they: demographic, geographic, psychographic and financial?
- **Look for:** Public self-descriptions, owner interviews, forum intros, and trade discussions revealing who buys or decides, where they operate, what they value and how they think, and their financial reality (revenue, margins, cash flow, budget pressure).
- **Statement:** One sentence profiling who this buyer is for the user's industry and offer.
- **Required block (enforced):** A `fields` block whose `items` have these **exact four `label` values**:
  - `Demographic`
  - `Geographic`
  - `Psychographic`
  - `Financial`
  Mark any estimated field with `"flag": "estimate"`. Back observed facts with `quoteRefs` (such as `["bj-01 Q01"]`).
- **Worth exploring:** 1–3 adjacent audience segments or sub-niches hinted at by the quotes.

### `bj-02` · Surface desire (`bj-02-surface-desire.html`, `data/bj-02.js`)
**Question:** What do they say they want?
- **Look for:** The explicit, immediate outcome they ask for out loud in forums, reviews, and Q&A threads—the surface-level wish before digging into identity or deeper meaning.
- **Statement:** One sentence stating what they ask for most often, tailored to the user's industry and offer.
- **Helpful block:** An optional `list` block of the top stated desires with `quoteRefs`.
- **Worth exploring:** 1–3 secondary stated wishes that recur in the threads.

### `bj-03` · Who they want to become (`bj-03-who-they-become.html`, `data/bj-03.js`)
**Question:** Who do they want to become, and how would that feel?
- **Look for:** Identity and emotional aspiration—the person or operator they want to be on the other side, and the feeling they attach to it (freedom, pride, calm, relief, respect, presence with family).
- **Statement:** One sentence naming who they want to become and how that would feel, grounded in the quotes.
- **Helpful block:** A `fields` block separating `Who they want to become` and `How that would feel`, with `quoteRefs` (flag any unstated feeling `"inference"`).
- **Worth exploring:** 1–3 adjacent identity drivers hinted at by the quotes.

### `bj-04` · The transformation (`bj-04-transformation.html`, `data/bj-04.js`)
**Question:** What transformation do they want, in their words?
- **Look for:** The concrete shift **FROM** where they are now (and how it feels) **TO** where they want to be (and how that will feel), anchored in their own exact language. Combine own transformation quotes with `quoteRefs` from `bj-02`, `bj-03`, `bj-05`, and `bj-06`.
- **Statement:** One sentence stating the FROM → TO transformation tailored to the user's industry and offer.
- **Helpful block:** A `fields` block with `From` and `To` (citing the quotes behind each side).
- **Worth exploring:** 1–3 secondary before-and-after shifts suggested by the evidence.

### `bj-05` · The obstacle (`bj-05-obstacle.html`, `data/bj-05.js`)
**Question:** What is preventing it?
- **Look for:** The real-world blockers stopping them from reaching the transformation—time, staffing, setup complexity, cash constraints, unreliable tools, trust, or the market itself.
- **Statement:** One sentence naming the primary obstacle tailored to the user's industry and offer.
- **Helpful block:** A `list` block ranking the main obstacles with `quoteRefs`.
- **Worth exploring:** 1–3 upstream or hidden blockers hinted at by the quotes.

### `bj-06` · How it feels, how long (`bj-06-stuck.html`, `data/bj-06.js`)
**Question:** How does the obstacle feel, and how long have they been stuck?
- **Look for:** Two concrete things: (1) quotes expressing emotional pain—exhaustion, guilt, fear, shame, overwhelm, loneliness, frustration, resentment; and (2) quotes mentioning duration—months, years, seasons, or repeated failed attempts.
- **Statement:** One sentence capturing both the emotional weight of being stuck and how long it drags on.
- **Required block (enforced):** A `fields` block whose `items` have these **exact two `label` values**:
  - `How it feels`
  - `How long stuck`
  Back both with verbatim quotes; flag any inferred feeling as `"inference"` and any estimated duration as `"estimate"`.
- **Worth exploring:** 1–3 emotional triggers or recurring seasonal breaking points hinted at by the evidence.

### `bj-07` · Why now (`bj-07-urgency.html`, `data/bj-07.js`)
**Question:** Why is it urgent right now, in their words?
- **Look for:** Breaking points, rising costs, immediate deadlines, burnout thresholds, market shifts, or sudden triggers that make solving this urgent today rather than "someday".
- **Statement:** One sentence explaining why this feels urgent right now, tailored to the user's industry and offer.
- **Required evidence (enforced):** **At least 1 own verbatim quote** in `quotes` (`quotes.length >= 1`) expressing urgency in the audience's own words.
- **Worth exploring:** 1–3 upcoming catalysts or seasonal spikes that intensify urgency.

### `bj-08` · Cost of inaction (`bj-08-cost-of-inaction.html`, `data/bj-08.js`)
**Question:** Where will they be in 6 months and in 6 years if nothing changes?
- **Look for:** Both short-term drift and long-term compounding damage—quotes describing what happens after another season stuck (burnout, missed margins, staff churn) and stories from peers who stayed stuck for years (closing down, health toll, debt, permanent plateau).
- **Statement:** One sentence stating what inaction costs them in the short run and the long run.
- **Required block (enforced):** A `fields` block whose `items` have these **exact two `label` values**:
  - `In 6 months`
  - `In 6 years`
  Cite quotes for both. When extrapolating beyond what a quote states directly, set `"flag": "inference"`.
- **Worth exploring:** 1–3 ripple effects on family, staff, or reputation hinted at by the quotes.

### `bj-09` · What they spend on now (`bj-09-spend.html`, `data/bj-09.js`)
**Question:** What do they spend money on now to get past the obstacle?
- **Look for:** Real money leaving their account today—software, subscriptions, contractors, agencies, staff hours, hardware, courses, workarounds, and double-paying. Prefer quotes stating real dollar figures, plans, and switching stories (keep figures strictly inside verbatim quotes; never invent amounts outside quotes).
- **Statement:** One sentence summarizing what they already pay for in this category.
- **Helpful block:** A `list` or `table` block grouping current spend categories with `quoteRefs`.
- **Worth exploring:** 1–3 hidden or indirect costs (lost hours, churn, rework) hinted at by the quotes.

### `bj-10` · What they love (`bj-10-loves.html`, `data/bj-10.js`)
**Question:** What do they love about those purchases?
- **Look for:** Praise tied to a real outcome—time saved, stress lifted, errors avoided, revenue kept, "it just works". Outcomes beat bare feature lists.
- **Statement:** One sentence naming what wins their loyalty in current solutions.
- **Helpful block:** A `list` block of the top loved outcomes with `quoteRefs`.
- **Worth exploring:** 1–3 delight moments that drive word-of-mouth referrals.

### `bj-11` · What they hate (`bj-11-hates.html`, `data/bj-11.js`)
**Question:** What do they hate about those purchases?
- **Look for:** Concrete frustration—hidden fees, surprise hikes, clunky setup, poor support, broken promises, lock-in, or extra manual work. This is usually the richest source of vivid voice-of-customer language.
- **Statement:** One sentence naming what breaks their trust or drives them away from current purchases.
- **Helpful block:** A `list` block of the top hated failures with `quoteRefs`.
- **Worth exploring:** 1–3 emerging frustrations showing up in newer reviews or threads.
- **Also collect: the cold calls they get.** Search for what this audience says in public about the cold calls, cold emails, and walk-in pitches they receive from sellers: what they are tired of or hate (for example scripted openers, fake familiarity, calls at the busiest hour, pushy follow-ups) and what they like or respect (for example getting to the point, knowing their business, asking a real question). Save each one as an own verbatim quote on this page (same quote rules; put `cold call` in its `context`), then add one `list` block with the heading exactly `Cold calls they get`, one item per finding, each item `tag` either `Hate` or `Like`, each with `quoteRefs`. Keep the page statement about their purchases. If you find nothing usable, skip the block and add one `notes` line and one `gaps` line saying no public quotes about cold calls were found. `/practice` reads this block to play a cold-call prospect and to grade the call.

### `bj-12` · Market gap (`bj-12-market-gap.html`, `data/bj-12.js`)
**Question:** How do competing solutions fail to deliver the transformation?
- **Look for:** Synthesis grounded in `bj-04`, `bj-05`, `bj-09`, `bj-10`, and `bj-11` (plus any own quotes where buyers explicitly say "nothing on the market does X"). Pinpoint the structural gap between what they pay for and the transformation they want.
- **Statement:** One sentence stating how existing solutions fail to deliver the transformation for this industry.
- **Helpful block:** A `list` or `fields` block contrasting what existing options do vs. what buyers actually need, citing `quoteRefs`.
- **Worth exploring:** 1–3 adjacent gaps competitors ignore.

### `bj-13` · What they actually want (`bj-13-actually-want.html`, `data/bj-13.js`)
**Question:** What do they actually want?
- **Look for:** The real, deeper outcome underneath the surface desire (`bj-02`) plus their non-negotiable conditions ("without losing control", "without babysitting another system", "without hidden fees"). Draw on own quotes and `quoteRefs` from `bj-02`, `bj-03`, `bj-04`, `bj-10`, and `bj-11`.
- **Statement:** One sentence stating what they truly want—and on what terms—tailored to the user's industry and offer.
- **Helpful block:** A `fields` block for `Core outcome` and `Non-negotiable conditions`, backed by `quoteRefs`.
- **Worth exploring:** 1–3 unspoken conditions hinted at by the evidence.

### `bj-14` · Our USP (`bj-14-usp.html`, `data/bj-14.js`)
**Question:** How do we deliver the transformation when nobody else can?
- **Look for:** Synthesis connecting the user's actual offer to the transformation (`bj-04`), market gap (`bj-12`), and true desire (`bj-13`). Do **not** invent product features, guarantees, stats, or testimonials the user did not confirm; flag unproven or proposed product claims as `"unproven"` or `"inference"`.
- **Statement:** One clear, plain sentence stating how this business delivers the transformation where competing options fall short.
- **Helpful block:** A `fields` block laying out `The gap we close`, `How our offer delivers it`, and `What still needs proof` (flagged `"unproven"` where proof is missing), citing `quoteRefs`.
- **Worth exploring:** 1–3 sharpest differentiation angles to test with buyers.

## Core rule: the owner's view is not evidence

The owner interview (`owner-interview.md`) comes first and tells you what the business sells and who to research. It never steers the evidence: research the category, never quote the owner's answers or their own websites as audience or competitor evidence, and report plainly where the audience disagrees with the owner. Each `av-01` and `bj-*` page gets its three perspectives after Competitive Analysis.

## The Customer avatar (`av-01`)

**File:** `avatar.html`, `data/av-01.js`. **Question:** Who exactly is this buyer: profile, personality, money, who else decides, and what stops them buying?

The one page that says who the buyer is, in full. It sits right under Overview in the sidebar, and `/practice` reads it first to set the odds for each persona. Build it after `bj-14` and before the URL re-check, so its own quotes are re-checked with the rest. Exact sections, labels, tags and flag rules: `data-format.md`, "Customer avatar (`av-01`)".

1. **Reuse first.** Most of it is already in the Buyer's Journey: `bj-01` (profile, money pressure), `bj-03`/`bj-04` (A to B), `bj-05`/`bj-06` (obstacles, time, feelings), `bj-09`/`bj-10` (spend, trusted alternatives), `bj-11` (past burns), and each quote's `platform` (where they talk); after Competitive Analysis, `ca-01` and `ca-08` too. Cite them in `quoteRefs`; never copy them onto `av-01`.
2. **Research only the gaps,** saving finds as `av-01` own quotes under the usual verbatim, source, privacy and vendor rules:
   - **DISC, how they talk and decide:** read existing quotes for style (blunt D, story-led I, reassurance-seeking S, proof-first C); search comparison threads ("how did you choose", "what made you switch"). The style stays `inference`.
   - **Who else decides:** their posts about buying in this category mentioning "my wife", "my husband", "my partner", "my business partner", "our accountant", "the board", "ran it by". Count speakers, never percentages.
   - **Where the money sits, how they pay, typical budget:** "put it on a credit card", "line of credit", "SBA loan" or a local equivalent, "HELOC", "401k", "savings", "payroll money", "financing", and buyers' own price talk (`bj-09`). Amounts stay inside quotes or are `estimate`.
   - **Financial picture and industry avatar:** official statistics, trade associations and licensing bodies (never vendor blogs) for revenue, margins, industry size, team size, seasonality, regulation, tech adoption, trends and buying cycle. Save the exact sentence as a `data` quote (`platform` = publisher, `context` = table or report and year). Households: official income and spending figures; set `"audienceType": "household"` and replace the industry fields with one `text` block headed `Industry avatar` saying why it is skipped.
   - **Buying behaviour, media and channels, day in the life:** where they ask for advice, the publications, podcasts, groups and associations they name, who they trust, what makes them walk away, and 3 or more day steps from `bj-05`/`bj-06`.
3. **Judge, then flag.** Every tagged item gets a `likelihood` (`high`, `medium`, `low`) and `inference` or `estimate` (`unproven` with nothing to go on). Untagged items are quote-backed or flagged. Never write a guess as a fact.
4. **Write it.** Statement: one sentence naming the most likely buyer, their money and time shape, who else decides, and the objection most likely to stop them (flag `inference` unless all of it is quoted). 1 to 3 Worth exploring buyer types. Notes: which sections rest on quotes, public data or estimates, gap searches that found nothing, and `"N own quotes"` / `"N cross-page references"` after the re-check.

## Overview data (site/data/map.js)

Write one EmpathyMap.overview({...}) call using the data/map.js shape in data-format.md; include the audience, business, industry, offer, date, intro, one-line areas.bj and areas.ca summaries (leave areas.ca empty until competitive research runs), method, and honest gaps. Generate it with JSON.stringify/json.dumps and syntax-check it.

## Markdown mirrors (BUYERS-JOURNEY.md and README.md)

Write readable plain-text mirrors in empathy-map/<audience-slug>/, synced exactly to site/data/.

### BUYERS-JOURNEY.md

Start with "# Buyer's Journey · <Audience>" and "Tailored to: <business> — <offer> (<industry>). Built <YYYY-MM-DD>." Put av-01 first as "## av-01 · Customer avatar", then bj-01 through bj-14 in order; each bj heading is "## bj-XX · <title>" and includes its italicized exact question.

Each section has "**Statement:**" with the exact data text; the human-readable structured fields/blocks; "**Quotes**" using "- **Q01** · <Platform> · <author> · <YYYY-MM-DD> — \"<verbatim quote>\" ([Source](<url>))"; "**Worth exploring** *(Exploratory: not proven yet)*"; and "**Notes**". The avatar's tagged items use "- **<label or tag>** (Likely: <likelihood>) [<flag>]: <text> (<refs>)". With an owner interview, add "### What you said", "### What your competitors say", and "### Confirmation read" on av-01 and each bj page; show both verdict/text pairs. Quote IDs, text, and URLs must match data exactly.

### README.md

Include "# <Audience> Empathy Map"; **Business:**, **Industry:**, **Offer:**, **Built:**, and **Website:** (site/index.html) lines; the intro; "## Areas" with Customer avatar, Buyer's Journey, Competitive Analysis, and Offer & Marketing Copy links/summaries; "## Buyer's Journey at a glance" as a table of id, page, statement, own quotes, with av-01 then bj-01..bj-14; "## Method"; and "## Gaps and honesty notes" with URL re-check count/date, sources reached or skipped, geography, and sample skews.
