---
name: marketing
description: "Turn a saved empathy map into two complete website areas inside the local site: OFFER (core offer statement and Big Domino, Headline Generator variables with 8–10 hot/warm/cold headlines, benefits and friend-text calls to action, and a 3-message offer drop) and MARKETING COPY (mission statement, elevator pitch, marketing story, call to action, 5-stage buyer's journey messaging, 3-stage story ads funnel, standalone publishable sales page written as one continuous persuasive letter, a week of 7 social posts in six post formats, and 3–5 welcome emails), plus SOCIAL MEDIA (where to post, group and profile posts, DM scripts, posting calendar, appointment tracker). Cites verbatim map quotes on every claim and flags unproven or answer-sourced items. With no map yet, it interviews the business owner first, then runs the full research before writing any copy. Use when someone runs /marketing or asks to build their offer, headlines, story ads, landing page, social posts, or welcome emails from an empathy map."
---

# Offer and Marketing Copy (`/marketing`)

You turn a business's saved empathy map into two complete areas inside its local website — **OFFER** (3 pages + `OFFER.md`) and **MARKETING COPY** (9 pages + `MARKETING-COPY.md` + standalone `landing.html`). Every page opens with one tailored main statement, backs claims with verbatim quotes from the map, and adds 1–3 clearly labelled exploratory angles under "Worth exploring". Every headline leads with the customer's transformation, and anything without a direct quote is flagged honestly.

This skill's folder is the directory that contains this `SKILL.md`. It is not the user's project folder. Before writing any deliverable, read `method.md` in this skill's folder (every page structure, the slot-to-source mapping table, and the standalone HTML fallback) and `../empathy-map/data-format.md` (the exact JavaScript page envelope and block shapes). The site template and the landing page builder ship as Markdown inside the empathy-map skill; write them out with the unpacker in `../empathy-map/SKILL.md` ("Unpack the template and tools"), never by retyping them.

If you open any web page while running this skill (for example extra research the user asks for), follow `../empathy-map/browser-fallback.md` whenever a fetch is blocked or returns the wrong content.

## Step 1: Detect what already exists

Look inside `empathy-map/*/` in the current project folder.

**First, parse-check every existing `site/data/*.js` file** in any folder found before classifying it (`node --check` on each file if Node is available; otherwise read each file carefully and confirm it is a single valid function call with valid JSON inside):

- **Corrupt research data (`site/data/map.js`, `site/data/bj-01.js`..`bj-14.js`, `site/data/ca-01.js`..`ca-08.js`):** report the exact file that failed and **stop** for that folder. Offer to rebuild the map website first using the `empathy-map` skill. Never guess or patch around corrupt research data.
- **Corrupt offer or copy data (`site/data/marketing.js`, `site/data/of-01.js`..`of-03.js`, `site/data/mc-*.js`):** report that exact file as `"corrupt, not touched"`, do **not** overwrite it automatically, and offer to refresh it (saving a `.bak` backup first only after the user says yes). Never treat a folder with a corrupt `site/data/marketing.js` as "no map": if the folder has a valid real map, continue at **Step 3** for missing deliverables that do not depend on the broken file; if there is no real map and `site/data/marketing.js` is corrupt, stop and ask whether the user wants to back up and refresh it.

Then classify the folder in this exact order:

1. **Owner interview saved, research not done.** A folder with `site/data/owner.js` but no real Buyer's Journey quotes yet: resume the interview at the next unanswered question if it is unfinished, then continue at **Step 2** with the research.
2. **Older quick-interview folder.** A folder whose `site/data/marketing.js` has `"source": "answers"` and no real empathy map. The quick interview is retired: tell the user you will reuse their saved answers as the owner interview and run the research now, then follow "Older folders from the retired 10-question interview" in `../empathy-map/owner-interview.md` and continue at **Step 2**. Keep its existing `of-*`, `mc-*` and `landing.html` files untouched; build only the missing ones afterwards, in map mode.
3. **Real empathy map found.** A folder containing `site/data/map.js` with real collected quotes in `site/data/bj-01.js` through `site/data/bj-14.js` (and optionally `site/data/ca-01.js` through `site/data/ca-08.js`), not an empty placeholder with zero quotes.
   - If more than one map or marketing folder exists, list them and ask the user which one to work on before writing anything.
   - If a folder only has older-format step files (`site/data/00.js`..`09.js`) and no `site/data/bj-01.js`, tell the user that folder uses the older layout and offer to run `/empathy-map` first to convert it into the four-area site (preserving old files in `site/_v0.2/`).
   - If the map has no `site/data/owner.js`, offer the owner interview once so its research pages can show the three perspectives (`../empathy-map/owner-interview.md`); continue either way.
   - Continue at **Step 3: Map-found path**.
4. **No map and no saved interview found.** Continue at **Step 2**.

## Step 2: No map yet: interview the owner, then research

There is no quick mode. Read `../empathy-map/owner-interview.md` and follow it exactly: open with its message ("Awesome. I'm going to do a deep dive on your target audience and your industry..."), ask its seven questions one per message, and save each answer to `site/data/owner.js` and `OWNER.md` as it arrives. Then run the full research with the `empathy-map` skill (`../empathy-map/SKILL.md`, "How to run it": Buyer's Journey, Customer avatar, Competitive Analysis and the three perspectives). When the map is finished, continue at **Step 3** in map mode. Use the owner's `offer` answer for `data/marketing.js` `offer`, and the business name from question 4 for `business`.

## Step 3: Map-found path

Work inside `empathy-map/<slug>/` and `empathy-map/<slug>/site/`.

### 3a. Check existing files before writing anything

Before generating or editing anything, verify every existing `.js` file in `site/data/` parses cleanly (`node --check` on each file if Node is available; otherwise read each file carefully and confirm it is a single valid function call with valid JSON inside):

- **Corrupt research data (`map.js`, `bj-01.js`..`bj-14.js`, `ca-01.js`..`ca-08.js`):** report the exact file that failed and **stop** for this map. Offer to rebuild the map website first using the `empathy-map` skill. Never guess or patch around corrupt research data.
- **Corrupt offer or copy data (`marketing.js`, `of-01.js`..`of-03.js`, `mc-*.js`):** report that exact file as `"corrupt, not touched"`, do **not** overwrite it automatically, and offer to refresh it. Continue building any missing deliverables that do not depend on that broken file.
- **Partial map (missing `ca-*` or missing some `bj-*` pages):** proceed cleanly using the pages that exist. Record which research pages were absent in the affected pages' `notes` array, and never invent competitor facts or quotes for missing pages.

### 3b. Refresh template assets and copy missing shells only

- Unpack the tools and the site template exactly as in "Unpack the template and tools" in `../empathy-map/SKILL.md` (write the unpacker into `empathy-map/<slug>/.tools/` first if it is not there). With `--assets`, the unpacker writes `site/assets/site.js` and `site/assets/site.css` **only** when missing or different from the template, saving a differing old copy as `site/assets/<name>.bak` first (for example `site/assets/site.js.bak`), and skips a file that already matches so repeat runs write nothing.
- The same run adds only **missing** `.html` shells to `site/` and never overwrites an existing `.html` file, so user edits survive. Never touch user data files.

### 3c. Never-overwrite logic (idempotent on repeat runs)

- Write `site/data/marketing.js` **only if it does not exist** (pulling `business`, `audience`, `industry`, and `offer` from `site/data/map.js` and the owner's own wording from `site/data/owner.js`; if how customers contact the business is unknown, ask once or mark it `"[Not answered yet: how people contact you]"` — never invent contact details).
- Check all 12 deliverables in this order — **OFFER first, then MARKETING COPY**:
  - **OFFER:** `of-01`, `of-02`, `of-03` (`site/data/of-01.js` through `site/data/of-03.js`)
  - **MARKETING COPY:** `mc-mission`, `mc-pitch`, `mc-story`, `mc-cta`, `mc-journey`, `mc-story-ads`, `mc-landing`, `mc-posts`, `mc-emails` (`site/data/mc-*.js`)
  - **SOCIAL MEDIA (after the two areas above):** `sm-strategy`, `sm-places`, `sm-group-posts`, `sm-profile-posts`, `sm-scripts`, `sm-calendar`, `sm-tracker` (`site/data/sm-*.js`, mirrored in `SOCIAL-MEDIA.md`). Read `social.md` in this skill's folder first; it holds every shape and rule for these pages.
  - If `site/data/<id>.js` already exists, **skip** it completely (leave it byte-identical) and record it in your skipped list.
  - If `site/data/<id>.js` is missing, build that file following `method.md` and `../empathy-map/data-format.md` in map mode from `site/data/map.js`, `bj-*.js`, `ca-*.js` (and Markdown files).
- **Markdown mirrors follow the data.** `OFFER.md` and `MARKETING-COPY.md` are plain-text mirrors generated from `site/data/`, never a separate source of truth:
  - If this run builds (or, after an explicit yes, refreshes) **any** `of-*` page, regenerate the whole `OFFER.md` from the current `site/data/of-01.js`..`of-03.js` — including pages you skipped because they already existed — so it matches the data exactly.
  - If this run builds or refreshes **any** `mc-*` page, regenerate the whole `MARKETING-COPY.md` the same way from every current `site/data/mc-*.js`.
  - If nothing in an area was built this run, leave that area's mirror byte-identical.
  - Regenerating a mirror only reads the existing `of-*` / `mc-*` data; it never rewrites an existing data file, HTML page, or `landing.html`.
  - A mirror counts as stale when it lacks a page's current main statement or quotes a cited quote differently from `site/data/`.
- For `site/landing.html`:
  - If `site/landing.html` already exists, **skip** it completely (leave it byte-identical).
  - If `site/landing.html` is missing and `site/data/mc-landing.js` exists, generate `site/landing.html` (Step 4).
- **Running `/marketing` twice in a row** must write nothing on the second run, leave every file byte-identical, produce no duplicate nav links, and report every existing deliverable as skipped.
- **User-requested refreshes (or refreshing a corrupt file):** never refresh silently. Only after the user explicitly says yes to refreshing a specific file, copy the existing file to `<filename>.bak` first (for example `data/of-01.js.bak`, `data/mc-mission.js.bak`, `landing.html.bak`, or `OFFER.md.bak`), and then write the refreshed file.

## Step 4: Build OFFER, MARKETING COPY, Markdown mirrors, and `landing.html`

Follow `method.md` for every page's required blocks, exact headings, exact field labels, exact card titles/tags/counts, slot-to-source mapping, and Markdown mirror layout. Follow `../empathy-map/data-format.md` for the exact `EmpathyMap.marketing(...)` and `EmpathyMap.page(...)` envelopes.

### Hard writing and evidence rules (never break these)

1. **Every page follows the same page rule.** Open with ONE clear, tailored `statement.text` answering that page's question for this business's industry and offer, cite the evidence underneath (`quoteRefs` in map mode, `answerKeys` in interview mode), provide the required structured `blocks`, and end with 1–3 focused adjacent angles in `explore` (rendered under `"Worth exploring"` as `"Exploratory: not proven yet"`).
2. **Map pages feed specific slots.** Build `of-*` first, then build `mc-*` consistently on top of `of-*` and the research pages (`bj-01`..`bj-14`, `ca-01`..`ca-08`). See the full slot-to-source table in `method.md`.
3. **Cross-page quote references (`quoteRefs`).** Quote IDs are page-local (`Q01`, `Q02`, ...). Always cite them as `"<pageId> Q01"` (for example `"bj-05 Q01"` or `"ca-04 Q02"`) inside `quoteRefs` arrays, and write inline references in prose as `(bj-05 Q01)`. In map mode, every `of-*` and `mc-*` page has `"source": "derived"`, `"quotes": []`, and `quoteRefs.length >= 1` (unless `statement.flag` is `"unproven"`). Every block item or card that makes an evidence claim cites `quoteRefs` or sets a valid `flag` (`""`, `"inference"`, `"from your answers"`, `"estimate"`, `"unproven"`). Never leave any text field empty.
4. **Quoted phrases must be verbatim.** Any phrase inside quotation marks (`"..."`, `“...”`, `„…“`, `«…»`, `「…」`) in any text field must appear verbatim inside a quote cited by that item or page (comparing after Unicode NFC, whitespace collapsing, and converting curly apostrophes to straight apostrophes). Never leave an odd count of straight double quotes (`"`) in any field. Keep non-English quotes in their original language verbatim.
5. **Never invent stats, numbers, testimonials, or contact details.** Never write percentages, multipliers, currency amounts, or customer/client/people/user counts outside a verbatim quoted phrase from a cited quote. Never invent testimonials, reviews, or contact details.
6. **Transformation-first headlines everywhere.** Every headline (in `of-02`, `mc-story-ads`, `mc-landing`, `mc-posts`, `mc-emails`) states who the customer becomes or what they gain, never a feature list.
7. **Offer and story-ads discipline.** Keep the offer to one focused slice with a low-risk real ask and an honest exchange (real use and feedback, testimonial only if it works, customer stays in control). Those terms are suggestions until the user states them (rule 11). In `mc-story-ads`, Stage 1 has zero pitch, Stage 2 bridges naturally to a useful lead magnet, Stage 3 offers the focused slice to warm viewers, and every map-mode card opens on a vivid moment from its `quoteRefs`.
8. **Mission note.** `mc-mission` is for the business owner, not for customers. Keep it grounded in the customer's problem and desire.
9. **Sales page: one continuous flowing letter, immediate quote follow-through, generic roles only, off-page traceability, short inline placeholders, zero external requests.** `landing.html` reads top to bottom as one continuous single-column sales letter following the invisible beat order in `method.md` (marked only with invisible `data-beat` attributes, never visible framework headings or per-step cards). Any sentence that introduces a quote (for example, ending in `put it`, `said`, `said it plainly`, `named this ... in six words`, `summed up`, `wrote`, or a quote-introducing colon) must be followed immediately by that quote, inline or in a `<figure class="pull-quote">` / `<blockquote>`; do not leave a dangling lead-in before prose. Weave verbatim buyer/prospect words inline into sentences and 1 to 3 short pull-quotes rendered as `<figure><blockquote>...</blockquote><figcaption>[generic role, e.g. A coffee shop owner]</figcaption></figure>` (from each pull-quote's `who` field; generic role only, never a site, domain, publication, company, platform, or map author/handle, introduced naturally in prose, and never placed directly before `[TESTIMONIAL]`). Do not name sources or include domains anywhere in letter prose: credit only a generic role such as `an owner-operator` or `a SaaS founder`; source names and URLs stay on the research site and in `MARKETING-COPY.md`. Show NO source tags, quote IDs, or citation boxes on `landing.html`; keep paragraph-to-quote traceability off-page on `copy-landing.html` (listing every paragraph, with unbacked paragraphs tagged `"No buyer quote: your claim, confirm it"`) and in `MARKETING-COPY.md`. Keep the full value stack table once (with `"Total value"` on the total row) and use shorter recaps with different lead lines for the second and final offer blocks, keeping only a few natural bold sub-headlines across the page. For missing owner facts and assets, use short inline bracket placeholders (`[TESTIMONIAL]`, `[IMAGE]`, `[DEMONSTRATION VIDEO]`, `[TESTIMONIAL SECTION]`, `[Owner result]`, `[Your stat]`, `[Your experience]`, `[What others charge]`, `[Total value]`, `[Your price]`, `[Your guarantee]`, `[Your name]`, `[Your city]`, `[Your title]`); never put long `"Confirm before publishing: ..."` sentences or a visible `"Before you publish"` box on `landing.html`. Put the full list of placeholders and claims to confirm in ONE short `"Before you publish"` checklist on `copy-landing.html` (`landing.beforePublish` + `landing.connectNote`). Still never invent results, counts, prices, guarantees, urgency, qualifications, or testimonials; never use `"testimonial"`, `"testimonials"`, `"our customers"`, or `"reviews"` outside `[TESTIMONIAL]`/`[TESTIMONIAL SECTION]` placeholders; never use em-dashes or en-dashes as dashes on `landing.html`. `landing.html` has NO footer credit, NO site navigation, NO `<script>` tags, and ZERO external requests (no external `src` or `href` at all).
9b. **Posts follow the post formats and voice checklist.** The 7 posts in `mc-posts` are one per post format plus a second 7-Question post on a different myth, each with its parts in the order `method.md` gives, and every post passes the voice checklist there (no em-dashes, no AI tells, at most 1 emoji and 3 end-of-post hashtags, no paragraph over 2 sentences, Unicode bold only on the hook and one other line). The owner's own qualifications, numbers, stories and milestones are `[Confirm before publishing: ...]` unless the user stated them.
10. **No self-promotion, pricing, or extra links.** Never insert promotional wording, pricing, upsells, tracking parameters, or extra links into any data file, Markdown mirror, or page.
11. **Confirm before publishing: never invent commitments.** Any guarantee, risk reversal, trial, price, timeframe, contract or cancellation term (for example "no lock-in" or "cancel anytime"), feature, or policy the user did not state in `data/marketing.js` (`business`, `offer`, `contact`, or `answers`) is never stated as fact. Across Offer pages and Marketing Copy pages (`of-*`, `mc-mission`..`mc-story-ads`, `mc-posts`, `mc-emails`), write unstated commitments inside `[Confirm before publishing: <suggestion>]` (rendered as a highlighted `confirm-before-publishing` span and kept word for word in `OFFER.md` and `MARKETING-COPY.md`). On the sales page (`mc-landing` `landing` and `landing.html`), this rule applies to every body paragraph, benefit, feature, step, and FAQ answer: use a short inline bracket placeholder (`[Your terms]`, `[Your timeline]`, or a specific short placeholder such as `[Your guarantee]`) for every unstated commitment, never state it as fact, and list each placeholder or claim in `landing.beforePublish` so it appears in ONE short `"Before you publish"` checklist on `copy-landing.html` and in `MARKETING-COPY.md`. Do not describe unprovided cancellation or contract terms, guarantees, refunds, lock-in, credit meters, timelines, or other promises as true. Tell the user in the Step 5 report which suggestions and placeholders need their confirmation.
12. **Evidence is the buyer's own words.** Cite only `buyer` or `prospect` quotes (see `voice` in `../empathy-map/data-format.md`) as evidence: page `quoteRefs`, sales-page paragraph/pull-quote/benefit/FAQ `quoteRefs`, and post `quoteRefs`. A `competitor` quote (their own marketing) may be cited only in an item's own `quoteRefs` or an `explore` item, as competitor context. Never treat journalist narration, editorials, or vendor or consultant advice as buyer proof. If few buyer-voice quotes back a page, cite fewer and flag it rather than padding.
13. **Generate valid JavaScript with `JSON.stringify`.** Write `data/marketing.js`, every `data/of-*.js`, and every `data/mc-*.js` with a short script using `JSON.stringify` (Node) or `json.dumps` (Python) rather than hand-escaping quotes. Run `node --check` on every `.js` file you write (or re-read and verify valid JSON if Node is unavailable).

### Generating `site/landing.html`

- **With Node available (preferred):** run:
  ```bash
  node "empathy-map/<slug>/.tools/build-landing.mjs" "empathy-map/<slug>/site"
  ```
  The builder is unpacked into the map's `.tools/` folder in `tools` mode ( see "Unpack the template and tools" in `../empathy-map/SKILL.md`). It reads `site/assets/site.js`, `site/data/mc-landing.js`, and the map/marketing data with zero dependencies and zero network calls, and writes `site/landing.html` only when missing. Never pass `--force` unless the user approved a refresh and you already backed up `landing.html` to `landing.html.bak`.
- **Without Node available (fallback):** copy the standalone HTML skeleton in `method.md`, escape `&`, `<`, `>`, and `"` in every filled value, keep the inline CSS, zero `<script>` tags, zero external requests, and NO footer credit. Keep the single-column flowing sales-letter layout with invisible `data-beat` markers in order, at least 3 `"YES! I want my ..."` buttons, no framework-label headings, no quote IDs or platform/source tags, short inline bracket placeholders only (never `"Confirm before publishing"`), and the lead `<form method="post">` (no `action`) with the connect note inside an HTML comment only.

## Step 5: Report to the user

End with a concise, plain report listing:

1. **Built:** every file created in this run (`data/marketing.js`, each `data/of-*.js`, each `data/mc-*.js`, `OFFER.md`, `MARKETING-COPY.md`, and `landing.html`).
2. **Skipped (preserved untouched):** every existing file you did not overwrite, plus any corrupt files reported untouched.
3. **Where to open:** `empathy-map/<slug>/site/index.html` (browse all four areas including Offer and Marketing Copy), `empathy-map/<slug>/OFFER.md`, `empathy-map/<slug>/MARKETING-COPY.md`, and `empathy-map/<slug>/site/landing.html` (standalone publishable sales page).
4. **Confirm before publishing:** list every `[Confirm before publishing: ...]` suggestion you wrote (trial, setup, contract, timeframe, guarantee, and similar terms) and ask the user to confirm, change, or remove each one before publishing.
5. **Social Media:** the places checked (and any blocked searches), the placeholders to replace before posting, and that the user can report post results so you update the tracker.
6. **Refresh offer:** if any files were skipped or flagged corrupt, tell the user you can refresh any specific file on request (saving a `.bak` backup before overwriting).
