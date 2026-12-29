---
name: marketing
description: "Turn a saved empathy map—or a short 10-question interview when no map exists—into two complete website areas inside the local site: OFFER (core offer statement and Big Domino, Headline Generator variables with 8–10 hot/warm/cold headlines, benefits and friend-text calls to action, and a 3-message offer drop) and MARKETING COPY (mission statement, elevator pitch, marketing story, call to action, 5-stage buyer's journey messaging, 3-stage story ads funnel, standalone publishable sales page written as one continuous persuasive letter, a week of 7 social posts in six post formats, and 3–5 welcome emails). Cites verbatim map quotes on every claim and flags unproven or answer-sourced items. Use when someone runs /marketing or asks to build their offer, headlines, story ads, landing page, social posts, or welcome emails from an empathy map."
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

1. **Unfinished interview.** A folder whose `site/data/marketing.js` exists, parses cleanly, has `"source": "answers"`, and has fewer than 10 entries in `answers` (counting both answered and skipped questions).
   - Tell the user you found an unfinished interview for that folder and how many questions are saved.
   - Offer two choices: **Resume** from the next unanswered question, or **Restart** from question 1.
   - On **Restart**, keep the folder and site skeleton, rewrite only `answers` back to `[]` in `site/data/marketing.js`, and start at question 1.
2. **Completed interview.** A folder whose `site/data/marketing.js` exists, parses cleanly, has `"source": "answers"` and 10 entries in `answers` (counting both answered and skipped questions), and has no real empathy map (`site/data/map.js` with real collected quotes in `site/data/bj-01.js`..`bj-14.js`).
   - Continue at **Step 3a–3c in interview mode**: skip every existing `of-*`, `mc-*`, and `site/landing.html` untouched, build only missing ones from `answers`, regenerate `OFFER.md` / `MARKETING-COPY.md` for any area where a page was built (see **Markdown mirrors follow the data** in Step 3) (`"source": "answers"`, `answerKeys`, and flags as in Step 2), then report built vs skipped (**Step 5**). A second run writes nothing.
3. **Real empathy map found.** A folder containing `site/data/map.js` with real collected quotes in `site/data/bj-01.js` through `site/data/bj-14.js` (and optionally `site/data/ca-01.js` through `site/data/ca-08.js`), not an empty placeholder with zero quotes.
   - If more than one map or marketing folder exists, list them and ask the user which one to work on before writing anything.
   - If a folder only has older-format step files (`site/data/00.js`..`09.js`) and no `site/data/bj-01.js`, tell the user that folder uses the older layout and offer to run `/empathy-map` first to convert it into the four-area site (preserving old files in `site/_v0.2/`), or run the 10-question interview instead.
   - Continue at **Step 3: Map-found path**.
4. **No map and no saved interview found.**
   - Say clearly that no empathy map was found in `empathy-map/`.
   - Offer two paths and wait for the user's choice:
     - **(a) Run the `empathy-map` skill first (recommended)** so every offer angle, headline, story ad, objection, and email is backed by real public customer quotes and competitive research.
     - **(b) Run a short 10-question interview right now** to build the local website skeleton, all 3 Offer pages, all 9 Marketing Copy pages, and `landing.html` from the user's own answers (clearly labelled `from your answers`, while Buyer's Journey and Competitive Analysis pages stay `Not built yet`).
   - If the user chooses (a), hand off to the `empathy-map` skill. If they choose (b), continue at **Step 2: Interview path**.

## Step 2: Interview path (no map yet)

Ask **ONE question per message**, in this exact order. Never combine multiple questions into one turn.

1. `business` — What is your business name and industry?
2. `audience` — Who do you sell to (your ideal customer)?
3. `desire` — What main outcome or transformation do they want most, and on what rough timeframe if any?
4. `problem` — What main obstacle or roadblock keeps them from getting it?
5. `pain` — How does that obstacle make them feel right now, and what do they fear if nothing changes?
6. `belief` — Why did you start this business — what do you believe should work differently than the usual options?
7. `authority` — What real experience, track record, or qualification earns you the right to help them?
8. `offer` — What is your core offer — the focused thing you sell, or a small low-risk starting slice people can try first?
9. `mechanism` — By what unique method or mechanism does your offer work, and what happens step by step once someone says yes?
10. `contact` — How do people get in touch or take the first step with you?

### Folder slug and saving after EVERY answer

- **Right after question 1**, compute `<slug>` from the business name (before any industry suffix):
  - Lowercase ASCII only; replace every run of non-alphanumeric characters (`[^a-z0-9]+`) with a single hyphen `-`; trim leading and trailing hyphens; truncate to at most 40 characters and trim any trailing hyphen again.
  - If the result is empty (for example the user typed `skip`, left it blank, or used only emoji/symbols), use `my-business`.
  - If `empathy-map/<slug>/` already exists for another project, append `-2`, `-3`, and so on until the folder name is unused.
- **Right after question 1**, create `empathy-map/<slug>/site/` and unpack the tools and the site template into `empathy-map/<slug>/` as in "Unpack the template and tools" in `../empathy-map/SKILL.md` (pass the empathy-map skill's folder, `../empathy-map` relative to this skill's folder, as the skill folder; shells and `assets/` only — Buyer's Journey and Competitive Analysis pages stay unbuilt and render `"Not built yet"`), create `site/data/`, and write `site/data/marketing.js` with `"source": "answers"`, `"created": "YYYY-MM-DD"`, `"areas": { "offer": "", "copy": "" }`, and the first entry in `answers`.
- **Save after every single answer (Q1 through Q10).** Update `site/data/marketing.js` immediately after each reply so stopping mid-interview never loses progress. Update top-level `business`, `industry`, `audience`, `offer`, and `contact` fields as those answers arrive. (If Q1 gave only a business name, infer `industry` from Q2 and Q8 once answered; never ask an 11th question.)
- **Handling `skip`, empty answers, and special characters:**
  - If the user types `skip` (any case) or sends an empty reply, record `{"key": "<key>", "question": "<question>", "answer": "", "skipped": true}` and move to the next question.
  - Store one-character answers, very long names (200+ characters), emoji, quotes, and HTML characters verbatim via `JSON.stringify`. Escaping happens automatically at render time.
- **After question 10**, update `areas.offer` and `areas.copy` one-liners in `site/data/marketing.js`, then build all 3 Offer files (`data/of-01.js`..`data/of-03.js`), all 9 Marketing Copy files (`data/mc-*.js`), `OFFER.md`, `MARKETING-COPY.md`, and `site/landing.html` using `method.md`:
  - Every page uses `"source": "answers"`, `"quotes": []`, `"quoteRefs": []`, and non-empty `"answerKeys"` listing the question keys that fed the page.
  - Items filled straight from a user answer get `"flag": "from your answers"`.
  - Items derived without a direct question get `"flag": "inference"`.
  - Items whose source question was skipped get `"[Not answered yet: <item in plain words>]"` with `"flag": "unproven"`. Never leave a text field empty.
  - Every page still includes 1–3 `"explore"` items (adjacent angles worth testing) and follows every block/stage/count rule in `method.md`.
  - Buyer's Journey (`bj-*`) and Competitive Analysis (`ca-*`) pages are not written; they stay `"Not built yet"`.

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

- Write `site/data/marketing.js` **only if it does not exist** (pulling `business`, `audience`, `industry`, and `offer` from `site/data/map.js`; if how customers contact the business is unknown, ask once or mark it `"[Not answered yet: how people contact you]"` — never invent contact details).
- Check all 12 deliverables in this order — **OFFER first, then MARKETING COPY**:
  - **OFFER:** `of-01`, `of-02`, `of-03` (`site/data/of-01.js` through `site/data/of-03.js`)
  - **MARKETING COPY:** `mc-mission`, `mc-pitch`, `mc-story`, `mc-cta`, `mc-journey`, `mc-story-ads`, `mc-landing`, `mc-posts`, `mc-emails` (`site/data/mc-*.js`)
  - If `site/data/<id>.js` already exists, **skip** it completely (leave it byte-identical) and record it in your skipped list.
  - If `site/data/<id>.js` is missing, build that file following `method.md` and `../empathy-map/data-format.md` — in map mode from `site/data/map.js`, `bj-*.js`, `ca-*.js` (and Markdown files), or in completed-interview mode from `answers` in `site/data/marketing.js` (`"source": "answers"`, `answerKeys`, and flags as in Step 2).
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
5. **Refresh offer:** if any files were skipped or flagged corrupt, tell the user you can refresh any specific file on request (saving a `.bak` backup before overwriting).
