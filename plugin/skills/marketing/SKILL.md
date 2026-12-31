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
- Rehearsal → `/practice`, `/practice-customer`, `/practice-cold-call`, or `/practice-sales-call` and their adjacent `SKILL.md` files.

Before deliverables, read this skill's `method.md` (structures, slot-source map, standalone fallback) and `../marketing-research/data-format.md` (data envelope/block shapes). Use the research skill's unpacker for template/tools; never retype them. If opening web pages, follow `../marketing-research/browser-fallback.md` for blocked/wrong content. Never install software/packages on the user's computer without asking and getting yes; if unavailable, explain and continue without it if declined.

## Step 1: Detect what already exists

Inspect `empathy-map/*/`. Parse-check every existing `site/data/*.js` (`node --check`, or manually verify one valid function call with valid JSON if Node is absent).

- **Corrupt research** (`map.js`, `bj-01.js`..`bj-14.js`, `ca-01.js`..`ca-08.js`): report the exact file, stop for that folder, and offer `/marketing-research` rebuild; never guess/patch. **Corrupt offer/copy/email** (`marketing.js`, `of-*`, `mc-*`, `em-*`): report it as `corrupt, not touched`; never overwrite automatically. Refresh only after user yes, with `.bak`. If `marketing.js` is corrupt, don't call it a no-map folder: with a real map, continue only on deliverables independent of it; without one, stop and ask whether to back up/refresh it.
- **Social refresh first:** if `sm-*.js` exists and the request is more posts or a new/updated calendar, do the parse check and Step 3b, then only follow `social.md`'s refresh path. No interview/research/other deliverable unless asked.
- **Owner interview saved, no research:** resume the next unanswered question if unfinished, then Step 2.
- **Retired 10-question folder:** `marketing.js` has `source: "answers"` and no real map. Reuse answers as owner interview, follow `owner-interview.md`'s legacy conversion, then Step 2. Keep existing `of-*`, `mc-*`, `landing.html`; build only missing deliverables afterward in map mode.
- **Real map:** `map.js` plus real quotes in `bj-01.js`..`bj-14.js` (optional `ca-*`). If multiple maps, ask which before edits. For a v0.2 folder (`00.js`..`09.js`, no `bj-01.js`), offer `/marketing-research` conversion, preserving old files in `site/_v0.2/`. If `owner.js` is missing, offer the interview once; continue either way, then Step 3.
- **No map or saved interview:** Step 2.

## Step 2: No map yet: interview the owner, then research

No quick mode. Follow `../marketing-research/owner-interview.md` exactly: use its opening, ask seven questions one per message, and save each answer to `site/data/owner.js` and `OWNER.md`. Then run `/marketing-research` fully (Buyer’s Journey, avatar, Competitive Analysis, three perspectives). Use the owner's offer answer for `data/marketing.js` `offer` and question 4's business name for `business`; start `site/data/business.js` from interview answers. Continue in map mode at Step 3.

## Step 3: Map-found path

Work inside `empathy-map/<slug>/` and `empathy-map/<slug>/site/`.

### 3a. Check existing files before writing anything

Apply Step 1's parse check to every existing `site/data/*.js`. Corrupt research data stops this map; corrupt offer/copy/email stays untouched and is reported. For partial maps, proceed with available pages, note missing research pages in affected data, and never invent facts/quotes.

### 3b. Refresh template assets and copy missing shells only

Use the unpacker in `../marketing-research/SKILL.md` (`tools`, then `site --assets`). Refresh differing `site/assets/site.js`/`site.css` from template with `.bak`; add only missing HTML shells, never overwrite edited shells or data. Leave superseded `copy-emails.html`/`data/mc-emails.js` in place; regenerate `MARKETING-COPY.md` once without its old Welcome emails section.

### 3c. Business details, once, before any copy

Follow "The business details" in `../marketing-research/owner-interview.md`. If `business.js` is missing, initialize it from owner interview (name, web addresses, offer). If `asked` is empty, ask one short batch only for still-missing fields, save replies (skips as `""` in `skipped`), set `asked`, and regenerate `BUSINESS.md`; never re-ask answered fields. Report corrupt `business.js` untouched and write copy as if absent. If details change after `landing.html` exists, offer one rebuild; back up `landing.html.bak` before `--force`.

### 3d. Never-overwrite logic (idempotent on repeat runs)

- Write `site/data/marketing.js` only when missing. Take `business`, `audience`, `industry`, `offer` from `map.js`/owner wording; `contact` from `business.js` booking page, phone, or email, else exactly `"[Not answered yet: how people contact you]"`.
- Build missing Offer, Marketing Copy, Email, then Social Media pages in the exact order and with the IDs listed in `../marketing-research/data-format.md`. Read `email.md` and `social.md` before their areas. Preserve existing data byte-identically and list it as skipped; build missing pages from saved research using `method.md` and those area guides.
- Data is authoritative over mirrors. When `of-*`, `mc-*`, or `em-*` changes, regenerate the full matching mirror (`OFFER.md`, `MARKETING-COPY.md`, `EMAIL.md`), including skipped pages; otherwise preserve mirror bytes. Never regenerate data/HTML from a mirror.
- Preserve existing `landing.html` byte-identically. If missing and `mc-landing.js` exists, create it in Step 4.
- A second consecutive run writes nothing, duplicates no nav, and reports existing deliverables skipped. Social refresh is append-only per `social.md` (`.bak`, then `node --check`). Any requested refresh, including corrupt data, needs explicit yes and `<filename>.bak` before overwrite.

## Step 4: Build OFFER, MARKETING COPY, EMAIL, SOCIAL MEDIA, mirrors, and `landing.html`

`method.md` is the canonical copy method and mirror contract; `../marketing-research/data-format.md` owns the data envelopes and field contract. Read `email.md` and `social.md` for their area-specific rules; build Offer before Marketing Copy, then Email and Social.

### Shared copy and evidence rules

Use `method.md`/`data-format.md` for quote refs, verbatim buyer evidence, flags, owner-confirmation markers, and exact page content. Map-mode emails cite resolved buyer/prospect quotes. Never leave text empty. Serialize data with `JSON.stringify`/`json.dumps`, then `node --check` each written `.js`. Add no promo, pricing, upsells, tracking parameters, or extra links to data, mirrors, or pages.

With `business.js`, use only owner-provided details: non-email CTAs may use supplied booking/landing links; email asks for a reply or uses supplied `landingUrl`/`website`, never `bookingUrl`; social has no booking links. Use phone/email for contact, `license` for qualifications, and `offerName`/`offerPrice`/`guarantee` only when stated. `landing.html` has no bracket placeholders: fill only supplied facts, omit unsupported claims/assets, and write around gaps. Without prices, `elsewhere`, `elsewhereTotal`, and `yourPrice` are `""`; without real urgency use `urgency: null`; without an owner guarantee leave `guarantee.paragraphs` empty. Landing CTAs use booking page or, absent one, landing page; include supplied phone/email/hours/area and owner photo/logo only when their paths exist. Owner details are statements, never research evidence.

### Generating `site/landing.html`

With Node, use the unpacked builder (from `../marketing-research/SKILL.md`, “Unpack the template and tools,” `tools` mode):
```bash
node "empathy-map/<slug>/.tools/build-landing.mjs" "empathy-map/<slug>/site"
```
It uses the local template/data with no dependencies or network and writes only a missing `landing.html`. Never pass `--force` unless the user explicitly approved a refresh and `landing.html.bak` already exists. Without Node, use the standalone skeleton in `method.md`; escape `&`, `<`, `>`, and `"` in filled values, preserve inline CSS and beat order, and keep zero scripts, external requests, and footer credit.

### Build the Plan data

After research-backed copy and the social kit exist, write only missing Plan files. Use `../marketing-research/data-format.md` for the full report, plan, and practice-card contracts, including source fields, steps/counters, and exact lines. `/marketing-research` may create or refresh only the report after interview, verified research, and linked assets; refresh only on request with `.bak`.

`/marketing` creates missing report, plan, and practice files after the kit. Refresh existing only on explicit request after `.bak`. Keep prose owner-facing; invent no quotes, results, prices, guarantees, or completed actions. Apply `data-format.md`'s claim/owner-confirmation safeguards to every field. Parse-check each new file and verify shape, fingerprints/refs, registry links, recorded dates, and exact practice-line source matches (manually if Node is unavailable).

## Step 5: Report to the user

End with a concise, plain report listing:

1. **Built:** every file created in this run (`data/marketing.js`, `data/of-*.js`, `data/mc-*.js`, `data/em-*.js`, `data/sm-*.js`, the optional Plan data files, matching mirrors, and `landing.html`).
2. **Skipped (preserved untouched):** every existing file you did not overwrite, plus any corrupt files reported untouched.
3. **Where to open:** `empathy-map/<slug>/site/index.html` (Plan, the customer practice card, and the page library), `site/implementation-report.html`, `site/implementation-plan.html`, `site/daily.html`, `OFFER.md`, `MARKETING-COPY.md`, `EMAIL.md`, and `site/landing.html` (standalone sales page).
4. **Business details:** which details the sales page and copy used from `data/business.js`, and which the owner skipped (the copy reads without them).
5. **Confirm before publishing:** list every `[Confirm before publishing: ...]` suggestion you wrote (trial, setup, contract, timeframe, guarantee, and similar terms) and ask the user to confirm, change, or remove each one before publishing.
6. **Social Media:** the places checked (and any blocked searches), any placeholder still to replace (none when `data/business.js` is saved), and that the user can say when a cover-timeline step is done, report what was posted or skipped and its results, or ask for more posts or next month's calendar.
7. **Refresh offer:** if any files were skipped or flagged corrupt, tell the user you can refresh any specific file on request (saving a `.bak` backup before overwriting).
