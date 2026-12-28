---
name: marketing
description: Turn a saved empathy map—or a short 10-question interview when no map exists—into a complete 10-page marketing kit and a standalone publishable sales landing page inside the local website. Writes a mission statement, elevator pitch, marketing story, call to action, ICP description, 5-stage buyer's journey messaging, problem-aware ad copy, sales landing page, a week of social posts, and a 3–5 email welcome sequence, citing map quotes for every claim and flagging unproven or answer-sourced items. Use when someone runs /marketing or asks to build their marketing kit, messaging, landing page, ad copy, social posts, or welcome emails from an empathy map.
---

# Marketing Kit

You turn a business's saved empathy map into ten ready-to-use marketing pages and a standalone sales landing page (`landing.html`), saved inside the same local website folder. Every headline leads with the customer's transformation, every claim cites verbatim quotes from the map, and anything without a direct quote is flagged honestly.

This skill's folder is the directory that contains this `SKILL.md`. It is not the user's project folder. Before writing any deliverable, read `method.md` in this skill's folder (the ten structures, slot-to-source table, and HTML fallback) and `../empathy-map/data-format.md` (the exact JavaScript data shapes).

## Step 1: Detect what already exists

Look inside `empathy-map/*/` in the current project folder and check in this exact order:

1. **Unfinished interview.** A folder whose `site/data/marketing.js` exists, has `"source": "answers"`, and has fewer than 10 entries in `answers` (counting both answered and skipped questions).
   - Tell the user you found an unfinished interview for that folder and how many questions are saved.
   - Offer two choices: **Resume** from the next unanswered question, or **Restart** from question 1.
   - On **Restart**, keep the folder and site skeleton, rewrite only `answers` back to `[]` in `site/data/marketing.js`, and start at question 1.
2. **Real empathy map found.** A folder containing `README.md` or `site/data/map.js` with real collected quotes in `site/data/01.js` through `site/data/05b.js` (not just the empty template placeholder `"Your audience"` with zero quotes).
   - If more than one map or marketing folder exists, list them and ask the user which one to work on before writing anything.
   - Continue at **Step 3: Map-found path**.
3. **No map and no unfinished interview found.**
   - Say clearly that no empathy map was found in `empathy-map/`.
   - Offer two paths and wait for the user's choice:
     - **(a) Run the `empathy-map` skill first (recommended)** so every headline, objection, and claim is backed by real public customer quotes.
     - **(b) Run a short 10-question interview right now** to build the local website skeleton and all ten marketing pages from the user's own answers (clearly labelled `from your answers`).
   - If the user chooses (a), hand off to the `empathy-map` skill. If they choose (b), continue at **Step 2: Interview path**.

## Step 2: Interview path (no map yet)

Ask **ONE question per message**, in this exact order. Never combine multiple questions into one turn.

1. `business` — What is your business name?
2. `audience` — Who do you sell to (your customer)?
3. `desire` — What outcome or transformation do they want most?
4. `problem` — What main problem keeps them from getting it?
5. `pain` — How does that problem make them feel?
6. `fear` — What do they fear will happen if nothing changes?
7. `belief` — Why did you start this business (what do you believe should be different)?
8. `authority` — What proof, experience, or authority do you have to help them?
9. `solution` — What is your solution or offer, in one or two sentences?
10. `contact` — How do people contact you or get started?

### Folder slug and saving after EVERY answer

- **Right after question 1**, compute `<slug>` from the business name:
  - Lowercase ASCII only; replace every run of non-alphanumeric characters (`[^a-z0-9]+`) with a single hyphen `-`; trim leading and trailing hyphens; truncate to at most 40 characters and trim any trailing hyphen again.
  - If the result is empty (for example the user typed `skip`, left it blank, or used only emoji/symbols), use `my-business`.
  - If `empathy-map/<slug>/` already exists for another project, append `-2`, `-3`, and so on until the folder name is unused.
- **Right after question 1**, create `empathy-map/<slug>/site/`, copy the template from `../empathy-map/site-template/.` into `empathy-map/<slug>/site/` (shells, `assets/`, and placeholder step data), and write `site/data/marketing.js` with `"source": "answers"`, `"created": "YYYY-MM-DD"`, and the first entry in `answers`.
- **Save after every single answer (Q1 through Q10).** Update `site/data/marketing.js` immediately after each reply so stopping mid-interview never loses progress. Also update top-level `business`, `audience`, `offer`, and `contact` fields as those answers arrive.
- **Handling `skip`, empty answers, and special characters:**
  - If the user types `skip` (any case) or sends an empty reply, record `{"key": "<key>", "question": "<question>", "answer": "", "skipped": true}` and move to the next question.
  - Store one-character answers, very long names (200+ characters), emoji, quotes, and HTML characters verbatim via `JSON.stringify`. Escaping happens automatically at render time.
- **After question 10**, build all ten `site/data/mk-*.js` files and `site/landing.html` using the slot rules in `method.md`:
  - Slots filled straight from a user answer get `"flag": "from your answers"` and `"quotes": []`.
  - Slots derived without a direct question get `"flag": "inference"` and `"quotes": []`.
  - Slots whose source question was skipped get `"[Not answered yet: <slot in plain words>]"` with `"flag": "unproven"` and `"quotes": []`. Never leave a text field empty.
  - Posts and emails carry a valid awareness stage and `"flag": "from your answers"` or `"inference"` with `"quotes": []`.

## Step 3: Map-found path

Work inside `empathy-map/<slug>/site/`.

### 3a. Check existing files before writing anything

Before generating or editing anything, verify every existing `.js` file in `site/data/` parses cleanly (`node --check` on each file if Node is available; otherwise read each file carefully and confirm it is a single valid function call with valid JSON inside):

- **Corrupt step data (`map.js`, `00.js` through `09.js`):** report the exact file that failed and **stop** for this map. Offer to rebuild the map website first using the `empathy-map` skill (step 11). Never guess or patch around corrupt map step data.
- **Corrupt marketing data (`marketing.js` or `mk-*.js`):** report that exact file as `"corrupt, not touched"`, do **not** overwrite it automatically, and offer to refresh it. Continue building any missing deliverables that do not depend on that broken file.

### 3b. Refresh template assets and copy missing shells only

- Refresh code assets from the empathy-map template (never user data): copy `../empathy-map/site-template/assets/site.js` and `site.css` into `site/assets/`.
- Copy only **missing** `.html` shells from `../empathy-map/site-template/` into `site/` (check each filename before copying, or use `cp -n`). Never overwrite an existing `.html` file so user edits survive.

### 3c. Never-overwrite logic (idempotent on repeat runs)

- Write `site/data/marketing.js` **only if it does not exist**.
- Check each of the 10 deliverables (`mission`, `pitch`, `story`, `cta`, `icp`, `journey`, `ad`, `landing`, `social`, `emails`):
  - If `site/data/mk-<id>.js` already exists, **skip** it completely (leave it byte-identical) and record it in your skipped list.
  - If `site/data/mk-<id>.js` is missing, read the map's Markdown and `site/data/*.js` files and build that file following `method.md` and `../empathy-map/data-format.md`.
- For `landing.html`:
  - If `site/landing.html` already exists, **skip** it completely (leave it byte-identical).
  - If `site/landing.html` is missing and `site/data/mk-landing.js` exists, generate `site/landing.html` (Step 4).
- **Running `/marketing` twice in a row** must write nothing on the second run, leave every file byte-identical, produce no duplicate nav links, and report all 10 deliverables as skipped.
- **User-requested refreshes (or refreshing a corrupt file):** never refresh silently. Only after the user explicitly says yes to refreshing a specific file, copy the existing file to `<filename>.bak` first (for example `data/mk-mission.js.bak` or `landing.html.bak`), and then write the refreshed file.

## Step 4: Build the ten deliverables and `landing.html`

Follow `method.md` for every template sentence, slot-to-source mapping, stage order, and count, and follow `../empathy-map/data-format.md` for the exact JS call and field names.

### Hard writing and evidence rules (never break these)

1. **Map steps feed specific slots.** Pull PROBLEM and LOSS from 03 (hates) and 05 (obstacle); DESIRE and RESULT from 04 (wants and meanings); PAIN and FEAR from 05 (emotional pain); transformation headlines from 05b; BELIEF, AUTHORITY, and SOLUTION from 07 (market gap) and 08 (USP/offer); stage mindsets and landing objections from the doubts and frustrations in the quotes; content and channel ideas from 00, 01, 02, and 09. See the full slot-to-source table in `method.md`.
2. **Cite bare quote IDs on every map-backed claim.** Put bare IDs like `["H04", "O02"]` that exist in the map's quotes in every `quotes` array. Every slot, journey field, objection, post, and email must have non-empty `quotes` OR a non-empty `flag` (`""`, `"inference"`, `"from your answers"`, `"estimate"`, `"unproven"`). Never leave any text field empty.
3. **Quoted phrases must be verbatim.** Any phrase inside quotation marks (`"..."`, `“...”`, `„…“`, `«…»`, `「…」`) in any marketing text field must appear character-for-character inside one of that item's cited quotes (ignoring whitespace normalization and curly/straight apostrophes). Never leave an unmatched straight double quote (`"`) in a text field. Keep non-English quotes in their original language verbatim.
4. **Never invent stats, numbers, or testimonials.** Never write percentages (`%`), multipliers (`3x`), dollar amounts (`$500`), customer counts (`500 owners`), or made-up results unless that exact figure is inside a verbatim quoted phrase from a cited quote. Never invent customer testimonials or reviews.
5. **Transformation-first headlines everywhere.** State who the customer becomes or what they gain, never a feature list.
6. **Mission note.** The mission statement is for the business owner, not for customers. Keep it grounded in the customer's problem and desire; the page template displays the owner notice automatically.
7. **Landing page proof heading and privacy.** Public map quotes are audience quotes, not this business's customers. The proof section is titled `"In their own words"` (never "testimonials", "our customers", or "reviews") and displays quote text and platform only — no source link and no author handle.
8. **No self-promotion, pricing, or extra links.** Never insert your own links, promotional wording, pricing, or offers into any data file or page.
9. **Generate valid JavaScript with `JSON.stringify`.** Write `data/marketing.js` and every `data/mk-*.js` with a short script using `JSON.stringify` (Node) or `json.dumps` (Python) rather than hand-escaping quotes. Run `node --check` on every file you write (or re-read and verify valid JSON if Node is unavailable).

### Generating `site/landing.html`

- **With Node available (preferred):** run:
  ```bash
  node "<skill folder>/build-landing.mjs" "empathy-map/<slug>/site"
  ```
  This reads `site/assets/site.js` and `site/data/*.js` with zero dependencies and zero network calls, writes `site/landing.html` only when missing (never pass `--force` unless the user approved a refresh and you already backed up `landing.html` to `landing.html.bak`), and keeps the unchanged footer credit once at the bottom (the owner may delete it before publishing).
- **Without Node available (fallback):** copy the fixed standalone HTML skeleton in `method.md`, escape `&`, `<`, `>`, and `"` in every filled value, keep the inline CSS and zero `<script>` tags, include the lead `<form>` with no `action`, include the connect note as both a visible owner note and an HTML comment, render `"In their own words"` with quote text and platform only, and copy the single footer credit text and link verbatim from `site/assets/site.js` into the footer slot.

## Step 5: Report to the user

End with a concise, plain report listing:

1. **Built:** every file created in this run (including `data/marketing.js`, each `data/mk-*.js`, and `landing.html`).
2. **Skipped (preserved untouched):** every existing file you did not overwrite, plus any corrupt files reported untouched.
3. **Where to open:** `empathy-map/<slug>/site/index.html` (browse the full map and all ten Marketing pages) and `empathy-map/<slug>/site/landing.html` (standalone publishable sales page).
4. **Refresh offer:** if any pages were skipped or flagged corrupt, tell the user you can refresh any specific page on request (saving a `.bak` backup before overwriting).
