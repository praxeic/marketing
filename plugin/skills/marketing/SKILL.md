---
name: marketing
description: "Build a consistent offer, marketing copy, social content, and publishable sales page from saved customer research. `/marketing` is the starting point and routes research, one-off copy or copy checks, and rehearsals to the best-fit skill. Use for an offer, campaign, sales page, social posts, or emails."
---

# Offer and Marketing Copy (`/marketing`)

You turn a business's saved empathy map into Offer and Marketing Copy content for its local site: **GENERAL** groups the general copy pages, **WEBSITE** has the Business page, Offer and sales-page preview, **ADS** has the story ads, **EMAIL** has Welcome emails, and **SOCIAL MEDIA** keeps its strategy and execution pages. The standalone `landing.html` is the user's unbranded sales page. Every content page opens with one tailored main statement, backs claims with verbatim quotes from the map, and adds 1–3 clearly labelled exploratory angles under "Worth exploring". Every headline leads with the customer's transformation, and anything without a direct quote is flagged honestly.

## Start here and route when another skill fits better

`/marketing` is the starting point for marketing work. When another skill fits better, tell the user which command and why in one line, then read and follow that skill's `SKILL.md` at the path shown:
- Customer research → `/marketing-research` (`../marketing-research/SKILL.md`): it runs the owner interview, Buyer's Journey, Customer avatar, Competitive Analysis, and site build.
- Questions about your customers, one-off copy, or a copy check → `/marketing-copy` (`../marketing-copy/SKILL.md`): it writes or checks ads, emails, headlines, posts, page sections, and other marketing copy against saved research.
- Rehearsal → `/practice` (`../practice/SKILL.md`) to choose or infer a practice; `/practice-customer` (`../practice-customer/SKILL.md`) for an open customer conversation; `/practice-cold-call` (`../practice-cold-call/SKILL.md`) or `/practice-sales-call` (`../practice-sales-call/SKILL.md`) for those specific calls.

For example: “Use `/marketing-research` because you’re asking for customer research, not campaign copy.”

This skill's folder is the directory that contains this `SKILL.md`. It is not the user's project folder. Before writing any deliverable, read `method.md` in this skill's folder (every page structure, the slot-to-source mapping table, and the standalone HTML fallback) and `../marketing-research/data-format.md` (the exact JavaScript page envelope and block shapes). The site template and the landing page builder ship as Markdown inside the marketing-research skill; write them out with the unpacker in `../marketing-research/SKILL.md` ("Unpack the template and tools"), never by retyping them.

If you open any web page while running this skill (for example extra research the user asks for), follow `../marketing-research/browser-fallback.md` whenever a fetch is blocked or returns the wrong content.

## Step 1: Detect what already exists

Look inside `empathy-map/*/` in the current project folder.

**First, parse-check every existing `site/data/*.js` file** in any folder found before classifying it (`node --check` on each file if Node is available; otherwise read each file carefully and confirm it is a single valid function call with valid JSON inside):

- **Corrupt research data (`site/data/map.js`, `site/data/bj-01.js`..`bj-14.js`, `site/data/ca-01.js`..`ca-08.js`):** report the exact file that failed and **stop** for that folder. Offer to rebuild the map website first using the `marketing-research` skill. Never guess or patch around corrupt research data.
- **Corrupt offer or copy data (`site/data/marketing.js`, `site/data/of-01.js`..`of-03.js`, `site/data/mc-*.js`):** report that exact file as `"corrupt, not touched"`, do **not** overwrite it automatically, and offer to refresh it (saving a `.bak` backup first only after the user says yes). Never treat a folder with a corrupt `site/data/marketing.js` as "no map": if the folder has a valid real map, continue at **Step 3** for missing deliverables that do not depend on the broken file; if there is no real map and `site/data/marketing.js` is corrupt, stop and ask whether the user wants to back up and refresh it.

**Social refresh first.** If the folder already has its `site/data/sm-*.js` pages and the user asks for more posts or a new or updated posting calendar ("more posts", "new posts for next week", "plan this month", "update my calendar for January"), do only that: run the parse check above and Step 3b (so the site can show History), then follow "Refresh: more posts or a new month" in `social.md`. No interview, no new research, and no other deliverable unless asked.

Then classify the folder in this exact order:

1. **Owner interview saved, research not done.** A folder with `site/data/owner.js` but no real Buyer's Journey quotes yet: resume the interview at the next unanswered question if it is unfinished, then continue at **Step 2** with the research.
2. **Older quick-interview folder.** A folder whose `site/data/marketing.js` has `"source": "answers"` and no real empathy map. The quick interview is retired: tell the user you will reuse their saved answers as the owner interview and run the research now, then follow "Older folders from the retired 10-question interview" in `../marketing-research/owner-interview.md` and continue at **Step 2**. Keep its existing `of-*`, `mc-*` and `landing.html` files untouched; build only the missing ones afterwards, in map mode.
3. **Real empathy map found.** A folder containing `site/data/map.js` with real collected quotes in `site/data/bj-01.js` through `site/data/bj-14.js` (and optionally `site/data/ca-01.js` through `site/data/ca-08.js`), not an empty placeholder with zero quotes.
   - If more than one map or marketing folder exists, list them and ask the user which one to work on before writing anything.
   - If a folder only has older-format step files (`site/data/00.js`..`09.js`) and no `site/data/bj-01.js`, tell the user that folder uses the older layout and offer to run `/marketing-research` first to convert it into the seven-area site (preserving old files in `site/_v0.2/`).
   - If the map has no `site/data/owner.js`, offer the owner interview once so its research pages can show the three perspectives (`../marketing-research/owner-interview.md`); continue either way.
   - Continue at **Step 3: Map-found path**.
4. **No map and no saved interview found.** Continue at **Step 2**.

## Step 2: No map yet: interview the owner, then research

There is no quick mode. Read `../marketing-research/owner-interview.md` and follow it exactly: open with its message ("Awesome. I'm going to do a deep dive on your target audience and your industry..."), ask its seven questions one per message, and save each answer to `site/data/owner.js` and `OWNER.md` as it arrives. Then run the full research with the `marketing-research` skill (`../marketing-research/SKILL.md`, "How to run it": Buyer's Journey, Customer avatar, Competitive Analysis and the three perspectives). When the map is finished, continue at **Step 3** in map mode. Use the owner's `offer` answer for `data/marketing.js` `offer`, and the business name from question 4 for `business`. The interview's answers also start `site/data/business.js` (the Business page; "The business details" in `../marketing-research/owner-interview.md`).

## Step 3: Map-found path

Work inside `empathy-map/<slug>/` and `empathy-map/<slug>/site/`.

### 3a. Check existing files before writing anything

Before generating or editing anything, verify every existing `.js` file in `site/data/` parses cleanly (`node --check` on each file if Node is available; otherwise read each file carefully and confirm it is a single valid function call with valid JSON inside):

- **Corrupt research data (`map.js`, `bj-01.js`..`bj-14.js`, `ca-01.js`..`ca-08.js`):** report the exact file that failed and **stop** for this map. Offer to rebuild the map website first using the `marketing-research` skill. Never guess or patch around corrupt research data.
- **Corrupt offer or copy data (`marketing.js`, `of-01.js`..`of-03.js`, `mc-*.js`):** report that exact file as `"corrupt, not touched"`, do **not** overwrite it automatically, and offer to refresh it. Continue building any missing deliverables that do not depend on that broken file.
- **Partial map (missing `ca-*` or missing some `bj-*` pages):** proceed cleanly using the pages that exist. Record which research pages were absent in the affected pages' `notes` array, and never invent competitor facts or quotes for missing pages.

### 3b. Refresh template assets and copy missing shells only

- Unpack the tools and the site template exactly as in "Unpack the template and tools" in `../marketing-research/SKILL.md` (write the unpacker into `empathy-map/<slug>/.tools/` first if it is not there). With `--assets`, the unpacker writes `site/assets/site.js` and `site/assets/site.css` **only** when missing or different from the template, saving a differing old copy as `site/assets/<name>.bak` first (for example `site/assets/site.js.bak`), and skips a file that already matches so repeat runs write nothing.
- The same run adds only **missing** `.html` shells to `site/` and never overwrites an existing `.html` file, so user edits survive. Never touch user data files.

### 3c. Business details, once, before any copy

Follow "The business details" in `../marketing-research/owner-interview.md`. If `site/data/business.js` is missing, write it from the owner interview (name, web addresses, offer). Then, if its `asked` date is empty, ask the ONE short batch for the fields still missing, save the replies (skips as `""` in `skipped`), set `asked`, and regenerate `BUSINESS.md`. Never ask for a field the interview or the batch already answered, and never ask twice. A corrupt `business.js` is reported as `"corrupt, not touched"` and the copy is written as if it were absent. When the details were added or changed after `landing.html` was built, offer once to rebuild it (backing up `landing.html.bak` first, then `--force`).

### 3d. Never-overwrite logic (idempotent on repeat runs)

- Write `site/data/marketing.js` only when missing. Use `business`, `audience`, `industry`, and `offer` from `site/data/map.js` plus the owner's wording in `site/data/owner.js`; `contact` comes from `site/data/business.js` (booking page, phone, or email), or exactly `"[Not answered yet: how people contact you]"` when none was given.
- Check the 12 deliverables in this order: **OFFER** `of-01`..`of-03` (`site/data/of-01.js`..`of-03.js`), then **MARKETING COPY** `mc-mission`, `mc-pitch`, `mc-story`, `mc-cta`, `mc-journey`, `mc-story-ads`, `mc-landing`, `mc-posts`, `mc-emails` (`site/data/mc-*.js`), then **SOCIAL MEDIA** `sm-strategy`, `sm-places`, `sm-group-posts`, `sm-profile-posts`, `sm-scripts`, `sm-calendar`, `sm-tracker` (`site/data/sm-*.js`, mirrored in `SOCIAL-MEDIA.md`). Read `social.md` before building social pages. Existing data files are skipped byte-identically and listed; build only missing ones from `site/data/map.js`, `bj-*`, `ca-*`, and Markdown in map mode, following `method.md` and `../marketing-research/data-format.md`.
- Mirrors follow data, never the other way around. If any `of-*` page is built/refreshed, regenerate all of `OFFER.md` from current `of-01.js`..`of-03.js`; likewise any `mc-*` change regenerates all of `MARKETING-COPY.md` from current `mc-*.js`. Include skipped existing pages. Otherwise leave that area's mirror byte-identical. A mirror is stale if it misses a current main statement or changes a cited quote. Regeneration never rewrites data or HTML.
- Skip existing `site/landing.html` byte-identically. If it is missing and `mc-landing.js` exists, generate it in Step 4.
- A second consecutive `/marketing` run writes nothing, adds no duplicate nav links, and reports all existing deliverables as skipped. Social refresh is append-only per `social.md` (`.bak` first, then `node --check`). Any user-requested refresh, including a corrupt file, requires explicit yes and a `<filename>.bak` backup before overwrite.

## Step 4: Build OFFER, MARKETING COPY, Markdown mirrors, and `landing.html`

Follow `method.md` for every page's required blocks, exact headings, exact field labels, exact card titles/tags/counts, slot-to-source mapping, and Markdown mirror layout. Follow `../marketing-research/data-format.md` for the exact `EmpathyMap.marketing(...)` and `EmpathyMap.page(...)` envelopes.

### Shared copy and evidence rules

Read `method.md` in full before writing: it is authoritative for page envelopes and structures, exact labels/counts, offer-before-copy order, slot mapping, quoteRefs and verbatim quote rules, flags, buyer-voice evidence, commitment markers, headlines, posts, sales-page beats, and Markdown mirrors. Keep its rules intact. Read `social.md` before any `sm-*` work; its formats and no-booking-link rule apply.

Build `of-*` before `mc-*`. In map mode, each evidence-claiming block item/card needs `quoteRefs` or a valid `flag`; never leave a text field empty. Write `data/marketing.js`, `data/of-*.js`, and `data/mc-*.js` with `JSON.stringify` (Node) or `json.dumps` (Python), then `node --check` every `.js` file written. Never add promotional wording, pricing, upsells, tracking parameters, or extra links to any data file, Markdown mirror, or page.

**With `site/data/business.js`:** Use owner details only as given: `cta` and the booking or landing link in every non-social CTA (posts, emails, `mc-cta` `CONTACT`, story ads); phone/email wherever contact is invited; `license` for qualifications; and `offerName`, `offerPrice`, and `guarantee` instead of `[Confirm before publishing: ...]` for those facts. Social `sm-*` pages never carry booking links. On rendered `landing.html`, use no bracket placeholders: fill only details provided, omit unsupported assets/claims, and write around missing facts. Without prices keep `elsewhere`, `elsewhereTotal`, and `yourPrice` `""`; without a real reason to act now use `urgency: null`; without an owner guarantee leave `guarantee.paragraphs` empty. Every landing CTA button points to the booking page, or the landing page if no booking page exists; include phone, email, hours, and area as supplied, and the owner photo/logo only when a path is given. Treat owner details as owner statements, not research evidence.

### Generating `site/landing.html`

With Node, use the unpacked builder (from `../marketing-research/SKILL.md`, “Unpack the template and tools,” `tools` mode):
```bash
node "empathy-map/<slug>/.tools/build-landing.mjs" "empathy-map/<slug>/site"
```
It uses the local template/data with no dependencies or network and writes only a missing `landing.html`. Never pass `--force` unless the user explicitly approved a refresh and `landing.html.bak` already exists. Without Node, use the standalone skeleton in `method.md`; escape `&`, `<`, `>`, and `"` in filled values, preserve inline CSS and beat order, and keep zero scripts, external requests, and footer credit.

## Step 5: Report to the user

End with a concise, plain report listing:

1. **Built:** every file created in this run (`data/marketing.js`, each `data/of-*.js`, each `data/mc-*.js`, `OFFER.md`, `MARKETING-COPY.md`, and `landing.html`).
2. **Skipped (preserved untouched):** every existing file you did not overwrite, plus any corrupt files reported untouched.
3. **Where to open:** `empathy-map/<slug>/site/index.html` (browse the seven areas: Research, General, Social Media, Website, Email, Ads, and Funnel), `empathy-map/<slug>/OFFER.md`, `empathy-map/<slug>/MARKETING-COPY.md`, and `empathy-map/<slug>/site/landing.html` (standalone publishable sales page).
4. **Business details:** which details the sales page and copy used from `data/business.js`, and which the owner skipped (the copy reads without them).
5. **Confirm before publishing:** list every `[Confirm before publishing: ...]` suggestion you wrote (trial, setup, contract, timeframe, guarantee, and similar terms) and ask the user to confirm, change, or remove each one before publishing.
6. **Social Media:** the places checked (and any blocked searches), any placeholder still to replace (none when `data/business.js` is saved), and that the user can say when a cover-timeline step is done, report what was posted or skipped and its results, or ask for more posts or next month's calendar.
7. **Refresh offer:** if any files were skipped or flagged corrupt, tell the user you can refresh any specific file on request (saving a `.bak` backup before overwriting).
