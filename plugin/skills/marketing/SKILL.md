---
name: marketing
description: "Build a consistent offer, marketing copy, social content, and publishable sales page from saved customer research. `/marketing` is the starting point and routes research, one-off copy or copy checks, and rehearsals to the best-fit skill. Use for an offer, campaign, sales page, social posts, or emails."
---

# Offer and Marketing Copy (`/marketing`)

You turn a business's saved empathy map into Offer and Marketing Copy content for its local site: **GENERAL** groups the general copy pages, **WEBSITE** has the Business page, Offer and sales-page preview, **ADS** has the story ads, **EMAIL** has an overview, a 5-email drip sequence, and broadcast emails, and **SOCIAL MEDIA** keeps its strategy and execution pages. The standalone `landing.html` is the user's unbranded sales page. Every content page opens with one tailored main statement, backs claims with verbatim quotes from the map, and adds 1–3 clearly labelled exploratory angles under "Worth exploring". Every headline leads with the customer's transformation, and anything without a direct quote is flagged honestly.

## Start here and route when another skill fits better

`/marketing` is the entry point. Route in one line, then read and follow the linked `SKILL.md`:
- Customer research or a named-purpose research request → `/marketing-research` (`../marketing-research/SKILL.md`).
- Customer questions, one-off copy, or copy check → `/marketing-copy` (`../marketing-copy/SKILL.md`).
- Owner wants their own social accounts checked against the 7-step method → `/social-audit` (`../social-audit/SKILL.md`).
- Rehearsal → `/practice`, `/practice-customer`, `/practice-cold-call`, or `/practice-sales-call` and their adjacent `SKILL.md` files.

Before deliverables, read this skill's `method.md` (structures, slot-source map, standalone fallback) and `../marketing-research/data-format.md` (data envelope/block shapes). Use the research skill's unpacker for template/tools; never retype them. If opening web pages, follow `../marketing-research/browser-fallback.md` for blocked/wrong content. Never install software/packages on the user's computer without asking and getting yes; if unavailable, explain and continue without it if declined.

## Step 1: Detect what already exists

Inspect `empathy-map/*/`. Parse-check every existing `site/data/*.js` (`node --check`, or manually verify one valid function call with valid JSON if Node is absent).

- **Corrupt research** (`map.js`, `bj-01.js`..`bj-14.js`, `ca-01.js`..`ca-08.js`): report the exact file, stop for that folder, and offer `/marketing-research` rebuild; never guess/patch. **Corrupt offer/copy/email** (`marketing.js`, `of-*`, `mc-*`, `em-*`): report it as `corrupt, not touched`; never overwrite automatically. Refresh only after user yes, with `.bak`. If `marketing.js` is corrupt, don't call it a no-map folder: with a real map, continue only on deliverables independent of it; without one, stop and ask whether to back up/refresh it.
- **Social refresh first:** if `sm-*.js` exists and the request is more posts or a new/updated calendar, do the parse check and Step 3b, then only follow `social.md`'s refresh path. No interview/research/other deliverable unless asked.
- **Owner interview saved, no research:** resume the next unanswered question if unfinished, then Step 2.
- **Retired 10-question folder:** `marketing.js` has `source: "answers"` and no real map. Reuse answers as owner interview, follow `owner-interview.md`'s legacy conversion, then Step 2. Keep existing `of-*`, `mc-*`, `landing.html`; build only missing deliverables afterward in map mode.
- **Real map:** `map.js` plus real quotes in `bj-01.js`..`bj-14.js` (optional `ca-*`). If multiple maps, ask which before edits. For v0.2 (`00.js`..`09.js`, no `bj-01.js`), offer `/marketing-research` migration and follow its preservation rules. If `owner.js` is missing, offer the interview once; continue either way, then Step 3.
- **No map or saved interview:** Step 2.

## Step 2: No map yet: interview the owner, then research

No quick mode. Follow `../marketing-research/owner-interview.md`, then complete `/marketing-research`; seed `marketing.js` and `business.js` from those answers per `data-format.md`, then continue at Step 3.

## Step 3: Map-found path

Work inside `empathy-map/<slug>/` and `empathy-map/<slug>/site/`.

### 3a. Check existing files before writing anything

For partial maps, note missing research in affected data; never invent facts or quotes. Apply Step 1's corrupt-file rules.

### 3b. Refresh template assets and copy missing shells only

Use the unpacker in `../marketing-research/SKILL.md` (`tools`, then `site --assets`). Refresh differing `site/assets/site.js`/`site.css` from template with `.bak`; add only missing HTML shells, never overwrite edited shells or data. Leave superseded `copy-emails.html`/`data/mc-emails.js` in place; regenerate `MARKETING-COPY.md` once without its old Welcome emails section.

### 3c. Business details, once, before any copy

Before writing copy, follow "The business details" in `../marketing-research/owner-interview.md`: initialize from the interview, batch-ask only missing fields once, and never re-ask or guess. Report a corrupt `business.js` untouched and write copy as if it were absent. If details change after `landing.html` exists, offer a rebuild only after backing it up to `landing.html.bak`.

### 3d. Never-overwrite logic (idempotent on repeat runs)

- Write `site/data/marketing.js` only when missing. Take `business`, `audience`, `industry`, `offer` from `map.js`/owner wording; `contact` from `business.js` booking page, phone, or email, else exactly `"[Not answered yet: how people contact you]"`.
- Build missing Offer, Marketing Copy, Email, then Social Media pages in the exact order and with the IDs listed in `../marketing-research/data-format.md`. Read `email.md` and `social.md` before their areas. Preserve existing data byte-identically and list it as skipped; build missing pages from saved research using `method.md` and those area guides.
- Data is authoritative over mirrors. When `of-*`, `mc-*`, or `em-*` changes, regenerate the full matching mirror (`OFFER.md`, `MARKETING-COPY.md`, `EMAIL.md`), including skipped pages; otherwise preserve mirror bytes. Never regenerate data/HTML from a mirror.
- Preserve existing `landing.html` byte-identically. If missing and `mc-landing.js` exists, create it in Step 4.
- A second consecutive run writes nothing, duplicates no nav, and reports existing deliverables skipped. Social refresh is append-only per `social.md` (`.bak`, then `node --check`). Any requested refresh, including corrupt data, needs explicit yes and `<filename>.bak` before overwrite.

## Step 4: Build OFFER, MARKETING COPY, EMAIL, SOCIAL MEDIA, mirrors, and `landing.html`

`method.md` owns Copy/mirrors; `../marketing-research/data-format.md` owns IDs, envelopes, and fields; `email.md`/`social.md` own area rules. Build Offer → Copy → Email → Social. Fill all text, serialize with `JSON.stringify`/`json.dumps`, and syntax-check new `.js`. Add no plugin promotion, pricing, upsells, tracking parameters, or extra links to data, mirrors, or pages.

Use only saved owner facts (`license` for qualifications; `offerName`, price, guarantee, and results only when stated). Email CTAs ask for a reply or use supplied `landingUrl`/`website`, never `bookingUrl`; social has no booking links; other CTAs follow `method.md`'s owner-supplied booking/landing rule. `landing.html` has no bracket placeholders: omit unsupported claims/assets; include phone/email/hours/area and photos/logos only when supplied local paths exist; write around gaps. Without prices, `elsewhere`, `elsewhereTotal`, and `yourPrice` stay empty; without true urgency use `urgency: null`; without an owner guarantee leave guarantee paragraphs empty. Owner details are statements, never research evidence.

### Generating `site/landing.html`

With Node, use the unpacked builder (from `../marketing-research/SKILL.md`, “Unpack the template and tools,” `tools` mode):
```bash
node "empathy-map/<slug>/.tools/build-landing.mjs" "empathy-map/<slug>/site"
```
It uses the local template/data with no dependencies or network and writes only a missing `landing.html`. Never pass `--force` unless the user explicitly approved a refresh and `landing.html.bak` already exists. Without Node, use the standalone skeleton in `method.md`; escape `&`, `<`, `>`, and `"` in filled values, preserve inline CSS and beat order, and keep zero scripts, external requests, and footer credit.

### Build the Plan data

After research-backed copy and the social kit exist, use `../marketing-research/data-format.md` to create missing report, plan, and practice files. `/marketing-research` owns only the report after interview, verified research, and linked assets; `/marketing` creates these files after the kit. Refresh only on request after `.bak`. Keep prose owner-facing; invent no quotes, results, prices, guarantees, or completed actions. Apply data-format safeguards and parse-check each new file, verifying shape, fingerprints/refs, registry links, dates, and exact practice-line source matches (manually if Node is unavailable).

## Step 5: Report to the user

End with a concise report: **Built** (all created data, mirrors, and `landing.html`); **Skipped** (existing and corrupt untouched files); **Where to open** (`site/index.html`, implementation report/plan, `daily.html`, `OFFER.md`, `MARKETING-COPY.md`, `EMAIL.md`, `landing.html`); **Business details** used/skipped; every **Confirm before publishing** marker and ask to confirm/change/remove it; **Social Media** places, blocks, placeholders, and how to report completion/results or request posts/calendar; and the **Refresh offer** for any skipped/corrupt file (specific file, `.bak` before overwrite).
