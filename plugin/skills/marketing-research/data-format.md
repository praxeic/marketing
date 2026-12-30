# Website data format

The local website in `site/` reads its content from plain JavaScript files in `site/data/`. Browsers load these files straight from disk, so the site works offline with no server and no network requests.

The site template ships only the HTML shells and `assets/` (`site.js` and `site.css`). It ships no `data/` files. A missing data file simply does not register and the page renders a clean `"Not built yet"` notice naming the command that builds it (`/marketing-research` or `/marketing`). A site may also have an optional `data/requests.js` registry for special research areas; older sites without it keep the seven core areas and still render.

## Site map and files

The redesigned site adds **PLAN** first to the existing seven top-menu areas. Its report and implementation plan have optional data files; the daily page reads the plan counters and existing social strategy/calendar. Special research request areas, when registered, appear after RESEARCH. `index.html` (`id: "overview"`) stays the home page, backed by `data/map.js` and `data/marketing.js`; it also shows the practice-customer card from `data/practice-customer.js` when present. The Business page (`business.html`, `id: "business"`, backed by shared `data/business.js`) and the Offer pages are in Website. A missing redesign data file is an ordinary older-site fallback, never a broken page.

| Navigation area | Page ID | HTML shell | Data file | Built by |
|---|---|---|---|---|
| Shared data | owner interview | none | `data/owner.js` | Both commands (`owner-interview.md`) |
| Research | `overview` | `index.html` | `data/map.js`, `data/marketing.js` | Both commands |
| Research | `av-01` | `avatar.html` | `data/av-01.js` | `/marketing-research` |
| Research | `bj-01` | `bj-01-audience.html` | `data/bj-01.js` | `/marketing-research` |
| Research | `bj-02` | `bj-02-surface-desire.html` | `data/bj-02.js` | `/marketing-research` |
| Research | `bj-03` | `bj-03-who-they-become.html` | `data/bj-03.js` | `/marketing-research` |
| Research | `bj-04` | `bj-04-transformation.html` | `data/bj-04.js` | `/marketing-research` |
| Research | `bj-05` | `bj-05-obstacle.html` | `data/bj-05.js` | `/marketing-research` |
| Research | `bj-06` | `bj-06-stuck.html` | `data/bj-06.js` | `/marketing-research` |
| Research | `bj-07` | `bj-07-urgency.html` | `data/bj-07.js` | `/marketing-research` |
| Research | `bj-08` | `bj-08-cost-of-inaction.html` | `data/bj-08.js` | `/marketing-research` |
| Research | `bj-09` | `bj-09-spend.html` | `data/bj-09.js` | `/marketing-research` |
| Research | `bj-10` | `bj-10-loves.html` | `data/bj-10.js` | `/marketing-research` |
| Research | `bj-11` | `bj-11-hates.html` | `data/bj-11.js` | `/marketing-research` |
| Research | `bj-12` | `bj-12-market-gap.html` | `data/bj-12.js` | `/marketing-research` |
| Research | `bj-13` | `bj-13-actually-want.html` | `data/bj-13.js` | `/marketing-research` |
| Research | `bj-14` | `bj-14-usp.html` | `data/bj-14.js` | `/marketing-research` |
| Research | `ca-01` | `ca-01-competitors.html` | `data/ca-01.js` | `/marketing-research` |
| Research | `ca-02` | `ca-02-social.html` | `data/ca-02.js` | `/marketing-research` |
| Research | `ca-03` | `ca-03-hooks.html` | `data/ca-03.js` | `/marketing-research` |
| Research | `ca-04` | `ca-04-ad-words.html` | `data/ca-04.js` | `/marketing-research` |
| Research | `ca-05` | `ca-05-offers.html` | `data/ca-05.js` | `/marketing-research` |
| Research | `ca-06` | `ca-06-funnels.html` | `data/ca-06.js` | `/marketing-research` |
| Research | `ca-07` | `ca-07-media.html` | `data/ca-07.js` | `/marketing-research` |
| Research | `ca-08` | `ca-08-channels.html` | `data/ca-08.js` | `/marketing-research` |
| Plan | `implementation-report` | `implementation-report.html` | `data/implementation-report.js` | Both commands (research report) |
| Plan | `implementation-plan` | `implementation-plan.html` | `data/implementation-plan.js` | `/marketing` |
| Plan | `daily` | `daily.html` | derived from `sm-calendar`, `sm-strategy`, and plan counters | `/marketing` |
| Home card | `practice-customer` | `index.html` card | `data/practice-customer.js` | `/marketing` |
| General | `mc-mission` | `copy-mission.html` | `data/mc-mission.js` | `/marketing` |
| General | `mc-story` | `copy-story.html` | `data/mc-story.js` | `/marketing` |
| General | `mc-pitch` | `copy-pitch.html` | `data/mc-pitch.js` | `/marketing` |
| General | `mc-journey` | `copy-journey.html` | `data/mc-journey.js` | `/marketing` |
| General | `mc-cta` | `copy-cta.html` | `data/mc-cta.js` | `/marketing` |
| Social Media | `sm-strategy`, `sm-places`, `sm-group-posts`, `sm-profile-posts`, `sm-scripts`, `sm-calendar`, `sm-tracker` | `social-strategy.html` .. `social-tracker.html` | `data/sm-*.js` | `/marketing` (shapes in `../marketing/social.md`) |
| Social Media | `mc-posts` | `copy-posts.html` | `data/mc-posts.js` | `/marketing` |
| Website | `website-overview` | `website.html` | — | Template |
| Website | `mc-landing` | `copy-landing.html` | `data/mc-landing.js` | `/marketing` |
| Website | `business` | `business.html` | `data/business.js` | Both commands (`owner-interview.md`, "The business details") |
| Website | `of-01` | `offer-01-statement.html` | `data/of-01.js` | `/marketing` |
| Website | `of-02` | `offer-02-building-blocks.html` | `data/of-02.js` | `/marketing` |
| Website | `of-03` | `offer-03-offer-drop.html` | `data/of-03.js` | `/marketing` |
| Website | `website-homepage` | `homepage.html` | — | Template placeholder |
| Email · Overview | `em-overview` | `email-overview.html` | `data/em-overview.js` | `/marketing` |
| Email · Drip sequence | `em-drip` | `drip-emails.html` | `data/em-drip.js` | `/marketing` |
| Email · Broadcasts | `em-broadcasts` | `broadcast-emails.html` | `data/em-broadcasts.js` | `/marketing` |
| Ads | `mc-story-ads` | `copy-story-ads.html` | `data/mc-story-ads.js` | `/marketing` |
| Funnel | `funnel-placeholder` | `funnel.html` | — | Template placeholder |

There is no separate All quotes page. Every shell loads only `assets/site.js`; `site.js` then adds `data/map.js`, `data/marketing.js`, `data/owner.js`, `data/business.js`, the optional `data/requests.js`, and each registered page's data script before it renders. A missing optional registry means no special areas. A missing page data file just shows "Not built yet". An older shell that still lists data files works the same way: `site.js` adds only the missing ones.

### Special research request registry

`data/requests.js` is the shared navigation registry for focused research beyond the standard map. It contains one `EmpathyMap.requests([...])` call. Request page data still uses the ordinary `EmpathyMap.page({...})` envelope below and the existing generic research renderer—there is no request-specific page renderer.

```js
EmpathyMap.requests([
  {
    slug: "youtube-channel",
    name: "YouTube channel 🎥!",
    label: "YouTube",
    order: 1,
    built: "2026-12-30",
    groups: [["Audience", "rq-youtube-channel-01 rq-youtube-channel-02"], ["Takeaway", "rq-youtube-channel-03"]],
    pages: [
      { "id": "rq-youtube-channel-01", "file": "rq-youtube-channel-01-audience.html", "dataFile": "data/rq-youtube-channel-01.js", "title": "Audience needs", "question": "What does this audience need from a channel?" },
      { "id": "rq-youtube-channel-02", "file": "rq-youtube-channel-02-trust.html", "dataFile": "data/rq-youtube-channel-02.js", "title": "Trust cues", "question": "What earns trust?" },
      { "id": "rq-youtube-channel-03", "file": "rq-youtube-channel-03-takeaway.html", "dataFile": "data/rq-youtube-channel-03.js", "title": "What to do with this", "question": "What should the channel do next?" }
    ]
  }
]);
```

- `slug` is lowercase ASCII words joined by single hyphens, punctuation and emoji dropped, maximum 24 characters; empty normalizes to `request`. `name` is the full request name. `label` is a readable top-menu label, truncated at a word boundary to about 16 characters with an ellipsis; the renderer uses the full `name` in its `title` attribute.
- `slug` is required on every entry. `order` is a positive integer: special areas are sorted by `order` (ties keep array order) and placed directly after RESEARCH; give each new request the next unused integer. The renderer inserts each area as `rq-<slug>` and only accepts 3–7 pages with IDs in the `rq-<slug>-NN` namespace, `rq-<slug>-*.html` shells, and matching `data/rq-<slug>-NN.js` data paths. It skips malformed entries and IDs or paths colliding with core pages or an earlier request.
- `groups` is an ordered array of `[groupTitle, "pageId pageId"]` pairs. Group page IDs must belong to that entry. The current area's sidebar lists only these request pages and their groups; its pages also appear in the site pager and overview.
- `pages` is an ordered array of `{ "id", "file", "dataFile", "title", "question" }`. Use 3–7 pages for a request; the final page is the takeaway and links each recommendation to quote IDs.
- To update the same request, match its full normalized request name and replace that entry and its page list in place. Distinct request names that collide after the 24-character slug cap get stable `-2`, `-3`, … suffixes (shorten the base so the final slug still fits); never add `-v2` pages. On rerun, delete only the exact `file` and `dataFile` paths from that request's previous entry that are missing from its new entry, plus a replaced `rq-<slug>.md` mirror. Never delete by prefix or glob, because `rq-<slug>-*` can match another request's files.
- If `data/requests.js` is absent on an older site, `site.js` continues with the core registry. To add a request to that site, refresh `assets/site.js` and `assets/site.css` from the shipped template with the unpacker's `site --assets` mode before writing the new request files.

### Email (`em-overview`, `em-drip`, `em-broadcasts`)

These three pages are built by `/marketing`; `email.md` defines their data shapes and voice. The overview is method-only; drip and broadcast copy are derived pages with one email-level `quoteRefs` array per item and a top-level `beforePublish` list.

## General text, quote, and flag rules

- **Plain text only:** Every string field is plain text with no HTML and no Markdown. Escape `"` inside JSON strings as `\"`.
- **Page-local quote IDs:** Quote IDs inside a page's `quotes` array are local to that page: `Q01`, `Q02`, `Q03`, and so on.
- **Cross-page references:** Reference a quote from any page using `"<pageId> Q01"` (for example `"bj-05 Q01"`). Inside any text field, writing `(bj-05 Q01)` automatically renders as a clickable link to that quote on its home page.
- **Evidence rule:** Every built page must satisfy `quotes.length + quoteRefs.length >= 1`, unless `source` is `"answers"` (then `answerKeys.length >= 1`) or `statement.flag` is `"unproven"`.
- **Allowed flags:** Any `flag` field is one of `""`, `"inference"`, `"from your answers"`, `"estimate"`, `"unproven"`.
- **Never empty:** Every statement, field, and item text must be non-empty. A skipped interview answer uses `"[Not answered yet: <thing in plain words>]"` with `"flag": "unproven"`.
- **Verbatim quoted phrases:** Text enclosed in double-quote delimiters (`"..."`, `“...”`, `„…“`, `«…»`, `「…」`) must appear verbatim as a substring of a quote cited by that item or page (own `quotes`, page `quoteRefs`, or item `quoteRefs`) after Unicode NFC normalization, collapsing whitespace, and normalizing curly apostrophes to `'`. An odd number of straight double quotes in a field is invalid.
- **Quote voice:** Every quote carries `voice`, saying who is speaking: `"buyer"` (paid for a product or service in the category and talks about it), `"prospect"` (a member of the audience talking about their own life, problem, or wants), `"competitor"` (a competitor's own marketing), or `"data"` (a verbatim line from a cited public source such as official statistics, a trade association, or a licensing body). `bj-*` and `rq-*` quotes are `buyer` or `prospect` only; `ca-*` quotes may also be `competitor`; `av-01` quotes may also be `data` (and `data` is allowed nowhere else). A `data` quote's `context` names the publication, table, or edition it comes from; its card shows a "Public data" label. Journalist narration, editorial lines, and vendor, consultant, or blog advice are none of these and never become quotes. On `of-*` and `mc-*` pages the evidence (page `quoteRefs`, sales-page paragraph/pull-quote/benefit/FAQ `quoteRefs`, and post `quoteRefs`) must resolve to `buyer` or `prospect` quotes; a `competitor` quote may be cited only in an item's own `quoteRefs` or an `explore` item, as competitor context.
- **Confirm before publishing:** In `of-*`, `mc-*` (except `mc-landing` `landing`), and `data/marketing.js` `areas`, any guarantee, risk reversal, trial, price, timeframe, contract or cancellation term, feature, or policy the user did not state (in `data/marketing.js` `business`, `offer`, `contact`, or `answers`) is written inside the marker `[Confirm before publishing: <suggestion>]`, never as fact. The marker text has no `]` inside it. Site pages render it as `<span class="confirm-before-publishing">` with a visible "Confirm before publishing:" label, and the Markdown mirrors keep the bracketed marker word for word. On the sales page (`mc-landing` `landing` and `landing.html`), use short inline bracket placeholders (`[Your guarantee]`, `[Your price]`, `[What others charge]`, `[Owner result]`, `[Your name]`, `[Your city]`, `[Your title]`) instead of long `"Confirm before publishing: ..."` sentences, and list every placeholder or claim to confirm in `landing.beforePublish` so `copy-landing.html` renders ONE short `"Before you publish"` checklist. The validator fails unmarked commitment words unless the user's own words contain them.
- **Counts are derived after verification:** Quote counts in `notes`, `gaps`, and the Markdown mirrors are written from the data after the live re-check, never before it. Phrase them as `"N own quotes"` (or `"N own verbatim quotes"`) and `"N cross-page references"`; the validator compares them with `quotes.length` and `quoteRefs.length`, and checks `"URL re-check: N of N"` against the total research quote count.
- **No invented stats or branding in offer/copy data:** Never place percentages, dollar figures, multipliers (`3x`/`3×`), or customer/user counts outside a verbatim quoted phrase. Never include invented testimonials or personal contact details from source documents.

## Overview files

### `data/map.js`

Written by `/marketing-research`. Registers map-level metadata and one-line summaries for the research areas.

```js
EmpathyMap.overview({
  "audience": "Independent coffee shop owners",
  "business": "What the business offers, in one line",
  "industry": "Specialty coffee / local cafes",
  "offer": "One-line core offer",
  "created": "YYYY-MM-DD",
  "intro": "Short summary of the map and research scope.",
  "areas": {
    "bj": "One-line summary of the Buyer's Journey findings.",
    "ca": "One-line summary of the Competitive Analysis findings."
  },
  "method": "How the public research was conducted and verified.",
  "gaps": [
    "Sources used and any blocked or login-walled sources.",
    "URL re-check: N of N quotes verified on YYYY-MM-DD"
  ]
});
```

### `data/marketing.js`

Written by `/marketing`. Registers business details, mode (`"map"` or `"answers"`), one-line summaries for the offer and copy areas, and interview answers when run in interview mode.

```js
EmpathyMap.marketing({
  "business": "Business name",
  "audience": "Who they sell to",
  "industry": "Industry name",
  "offer": "One-line offer",
  "contact": "How people get in touch",
  "source": "map",
  "created": "YYYY-MM-DD",
  "areas": {
    "offer": "One-line summary of the Offer area.",
    "copy": "One-line summary of the Marketing Copy area."
  },
  "answers": [
    { "key": "business", "question": "What is your business name?", "answer": "...", "skipped": false }
  ]
});
```

### `data/business.js`

The owner's business facts: `EmpathyMap.business({ ... })` with the 21 fields `name`, `website`, `phone`, `email`, `contact`, `address`, `city`, `serviceArea`, `hours`, `license`, `ownerName`, `ownerTitle`, `offerName`, `offerPrice`, `guarantee`, `cta`, `landingUrl`, `bookingUrl`, `social` (`[{ "label", "url" }]`), `logo`, `photo`, plus `skipped`, `asked`, `updated` and an optional `note`. Exact shape, the one batch question and the `BUSINESS.md` mirror are in `owner-interview.md`. Values are plain text in the owner's words with no `[placeholder]`; links are `http(s)`; `logo` and `photo` are local paths inside the site folder. They are the owner's statements, never evidence. With a `name` saved, `landing.html` is built ready to use (no bracket placeholders), and every Marketing Copy page shows the details it uses, linked to `business.html`.

### `data/owner.js`

The owner interview, written by `/marketing-research` or `/marketing` before any research: `EmpathyMap.owner({ "business", "websites", "created", "answers" })`, with `answers` holding the 7 keys `audience`, `know`, `target`, `websites`, `offer`, `obstacle`, `desire` in that order, each `{ "key", "question", "answer", "skipped" }`. The exact shape, the questions and the `OWNER.md` mirror are in `owner-interview.md`. The answers are the owner's view: they show on research pages under "What you said" and never count as evidence.

On the Overview page (`index.html`), the site renders one block per area showing the area's one-line summary and, for each page in that area, its title and main statement linked to the page (or `"Not built yet"` with the command that builds it).

## Page data envelope (`data/<id>.js`)

Every one of the 42 content pages calls `EmpathyMap.page({ ... })` with this envelope:

```js
EmpathyMap.page({
  "id": "bj-05",
  "built": "YYYY-MM-DD",
  "source": "research",
  "statement": {
    "text": "One clear sentence answering the page question, tailored to this business's industry and offer.",
    "flag": ""
  },
  "quotes": [
    {
      "id": "Q01",
      "text": "Verbatim quote as written on the public page.",
      "url": "The public page URL using http or https",
      "platform": "Forum or platform name",
      "author": "Handle or speaker name",
      "voice": "buyer | prospect | competitor",
      "date": "YYYY-MM-DD",
      "context": "Optional thread title or access note",
      "fingerprint": "sha256:<64 hex characters>"
    }
  ],
  "quoteRefs": ["bj-05 Q01"],
  "answerKeys": [],
  "explore": [
    { "text": "Adjacent angle hinted at by the evidence.", "quoteRefs": ["bj-05 Q01"] }
  ],
  "blocks": [],
  "notes": ["Evidence limits, blocked sources, or gaps."]
});
```

Field notes:
- `source` is `"research"` (for `av-01`, `bj-*` and `ca-*`), `"derived"` (for `of-*` and `mc-*` built from a map), or `"answers"` (for `of-*` and `mc-*` built in interview mode).
- `quote.fingerprint` is required on every research quote. Write it only right after you re-opened `url` and saw `text` verbatim on the live page (or, for a user-pasted quote, when you add it exactly as pasted), with `node "empathy-map/<audience-slug>/.tools/fingerprint.mjs" --stamp <site-dir> <page-id> <Qnn>` (or print it with `node "empathy-map/<audience-slug>/.tools/fingerprint.mjs" "<text>" "<url>"`; the tool is unpacked in `tools` mode, see "Unpack the template and tools" in `SKILL.md`). It is `sha256:` plus the SHA-256 of the quote text (curly quotes made straight, whitespace collapsed, wrapping quote marks dropped), a newline, and the trimmed URL. The validator recomputes it, so a quote whose words or URL change after verification fails. Never copy a fingerprint from another quote or stamp a quote you have not just verified. Without Node, compute the same value in Python: normalize the text as described, then `'sha256:' + hashlib.sha256((text + '\n' + url.strip()).encode('utf-8')).hexdigest()`.
- `quote.voice` is required on every quote: `"buyer"` or `"prospect"` on `bj-*` (and on any `of-*` / `mc-*` own quote), and `"buyer"`, `"prospect"`, or `"competitor"` on `ca-*`. Quote cards show it as a small voice label. A verifier that re-opens a quote checks it is verbatim **and** that the voice is allowed on that page; a quote failing either is dropped, never relabelled to pass.
- `quotes` holds verbatim quotes collected on this page. Each quote shows its text, platform, date, optional author/context, and a clickable source link on site pages.
- `quoteRefs` holds `"<pageId> Q01"` references to quotes from other pages (used on `of-*` and `mc-*` pages). They render under `"The evidence"` in the exact same card format as own quotes.
- `answerKeys` lists keys from `data/marketing.js` `answers` shown under `"From your answers"` in interview mode.
- `explore` holds 1 to 3 items always rendered under the heading `"Worth exploring"` with the label `"Exploratory: not proven yet"`.
- `notes` holds optional honesty notes, blocked-source notes, or evidence gaps. Any count in a note is regenerated from the page after verification.

## Optional Plan and practice data

All three files below use `EmpathyMap.page({...})`. Each is optional: old sites keep rendering; when one is absent, the matching page/card shows a friendly `/marketing` fallback. Dates are `YYYY-MM-DD`; owner-facing text contains no internal page IDs or research jargon.

### `data/implementation-report.js`

```js
EmpathyMap.page({
  "id": "implementation-report", "built": "YYYY-MM-DD",
  "thesis": { "t": "Short report title", "d": "Evidence-based summary" },
  "priorities": [{
    "t": "Priority", "s": "Short category", "str": 1,
    "why": "Why it matters", "q": ["Full verbatim quote", "Exact author", "bj-05 Q01"],
    "you": ["partial", "Partly matches", "Owner-facing explanation from confirmation.owner"],
    "comp": ["Open gap", "What ca-* research shows competitors miss"],
    "usp": "Offer answer derived from bj-14", "page": "bj-05",
    "do": [["Owner-facing asset label", "sm-group-posts"]]
  }],
  "right": [{ "t": "What you got right", "d": "Evidence-based explanation" }],
  "stop": [{ "t": "What to stop leading with", "d": "Evidence-based explanation" }],
  "proof": "Unconfirmed proof or offer terms, marked for confirmation"
});
```

`str` is an evidence score from 1–5. `q` is the whole research quote, exact author, and exact quote ref; no excerpts or reconstructed quotes. Its normalized text and source fingerprint must match that research quote. `you[0]` maps `confirmation.owner.verdict` (`match` → `ok`, `partial` → `partial`, `miss` → `bad`; `not-said` → `partial` with a clear label). `comp` comes from `ca-*`, `usp` from `bj-14`, and `page` is the research page. Every `do[][1]` is an existing page id; its label is plain owner-facing language. `right` and `stop` entries use `{t,d}`; `proof` is a string.

### `data/implementation-plan.js`

```js
EmpathyMap.page({
  "id": "implementation-plan", "built": "YYYY-MM-DD", "today": "YYYY-MM-DD",
  "phases": [{ "id": "week-one", "t": "Week 1", "d": "Date range", "goal": "Phase goal",
    "steps": [{ "id": "step-one", "t": "Action", "why": "Why it matters",
      "a": "sm-group-posts", "x": "Group posts", "m": 15, "d": "" }] }],
  "daily": { "counters": [
    { "id": "friend-requests", "t": "Friend requests", "min": 0, "max": 100, "why": "Daily target from sm-strategy Rhythm" }
  ] }
});
```

Use three phases. Each step links `a` to a page that exists in this site, gives the owner-facing asset label in `x`, a positive minutes estimate in `m`, and either its `doneOn` date in `d` or `""`. Seed a completed date only from existing recorded progress, never from a mockup. Counter bounds come from the `sm-strategy` Rhythm block; for example, friend requests are 0–100 and conversations 10–20, always by hand.

### `data/practice-customer.js`

```js
EmpathyMap.page({
  "id": "practice-customer", "built": "YYYY-MM-DD",
  "persona": { "name": "Maya", "role": "Owner-facing role", "situation": "Research-grounded situation",
    "quote": ["Full verbatim buyer quote", "Exact author", "bj-05 Q01"] },
  "lines": [
    ["Exact copy line", "First booster post", "sm-group-posts"],
    ["Exact copy line", "Conversation opener", "sm-scripts"],
    ["Exact copy line", "Elevator pitch", "mc-pitch"]
  ]
});
```

`persona.name` is an invented first name; `situation` is grounded in the map. The quote must fingerprint-match a buyer/prospect quote and its author/ref. `lines` has exactly three strings copied from the cited generated page data (a group booster, DM opener, and elevator pitch); every `lines[][2]` must be an existing page id. `/practice-customer` may reuse this card as its persona seed.

`/marketing-research` writes or refreshes only the report after the owner interview and enough `bj-*`/`ca-*` research exist to support all fields. It does not build the implementation plan or practice card, which require the generated marketing kit. `/marketing` writes all three missing files after building the kit; refresh existing files only on an explicit refresh request and save a `.bak` first. After writing, parse-check each new file and verify quote refs, page links, and practice-line source text.

### The three perspectives (`av-01` and `bj-*`)

When the map has `data/owner.js`, every Buyer's Journey page and the Customer avatar also carry (how to write them: `owner-interview.md`):

```js
"ownerView": { "text": "You said ... (the owner's view, from their answers)", "answerKeys": ["obstacle"] },
"competitorView": { "text": "How competitors frame it (ca-04 Q05).", "quoteRefs": ["ca-04 Q05"], "flag": "" },
"confirmation": {
  "competitors": { "verdict": "confirm", "text": "Where competitors confirm or contradict the audience." },
  "owner": { "verdict": "partial", "text": "Where the owner's view matches or misses." }
}
```

- `ownerView.answerKeys` lists at least one key from `data/owner.js`; `ownerView` never cites a quote, and a quoted phrase in it must come from the owner's answers.
- `competitorView.quoteRefs` resolves only to `competitor`-voice quotes on `ca-*` pages (each with its `url` and `date`); at least one, unless `confirmation.competitors.verdict` is `"silent"` (then none). Quoted phrases must come from those quotes.
- `confirmation.competitors.verdict` is `confirm`, `contradict`, `mixed` or `silent`; `confirmation.owner.verdict` is `match`, `partial`, `miss` or `not-said` (only when every answer behind `ownerView` was skipped). Both `text` fields are non-empty.

The page then renders, after the main statement: "1 · What you said" (labelled "Your view, not evidence", with the owner's answers), "2 · What your audience says" (the evidence and blocks, or on `av-01` the avatar sections and evidence), "3 · What your competitors say" (the text and the cited competitor quote cards), and "Confirmation read" (both verdicts and texts), then Worth exploring and notes. A page without these fields renders as before.

### Render order on every content page

1. Page question (small)
2. Main statement (large) + flag badge
3. `"The evidence"` quotes (own quotes and resolved `quoteRefs`) and/or `"From your answers"`
4. `blocks` (on `mc-landing`, preceded by the link to `landing.html`)
5. `"Worth exploring"` (labelled `"Exploratory: not proven yet"`)
6. `notes`

On `av-01` the order is question, main statement, a "Most likely, at a glance" summary (the `high` likelihood tags of every tagged list), an "On this page" jump list, the `blocks` (each section with its own anchor), then the evidence, Worth exploring and notes: the avatar is read section by section, so its sections come before the quotes they cite.

An unbuilt page renders the exact text `"Not built yet"` along with the command that builds it (`/marketing-research` for `av-01`, `bj-*` and `ca-*`, `/marketing` for `of-*` and `mc-*`).

## The six block types

`blocks` is an array using only these six block types. The renderer escapes every text field, keeps only `http` or `https` URLs (dropping any other protocol), adds `rel="noopener noreferrer"` to external links, and never embeds `img`, `video`, or `iframe` elements.

### 1. `text`

```js
{ "type": "text", "heading": "Optional heading", "text": "Paragraphs separated by a blank line.", "flag": "" }
```

### 2. `fields`

```js
{
  "type": "fields",
  "heading": "Optional heading",
  "items": [
    { "label": "Label", "text": "Plain text value.", "flag": "", "quoteRefs": ["bj-05 Q01"] }
  ]
}
```

### 3. `list`

```js
{
  "type": "list",
  "heading": "Optional heading",
  "items": [
    { "text": "Plain text item.", "tag": "Optional tag", "likelihood": "", "flag": "", "quoteRefs": ["bj-05 Q01"] }
  ]
}
```

`likelihood` is optional on most pages and required on the Customer avatar's tagged lists: `"high"`, `"medium"`, or `"low"`. The site shows it as a `Likely: high` chip next to the tag.

### 4. `cards`

```js
{
  "type": "cards",
  "heading": "Optional heading",
  "items": [
    {
      "title": "Card title",
      "tag": "Optional tag",
      "body": "Body paragraphs separated by a blank line.",
      "meta": "Optional highlighted metadata line",
      "flag": "",
      "quoteRefs": ["bj-05 Q01"],
      "links": [{ "label": "Link label", "url": "The page URL using http or https" }]
    }
  ]
}
```

### 5. `steps`

```js
{
  "type": "steps",
  "heading": "Optional heading",
  "items": [
    {
      "label": "Step label",
      "text": "What happens in this step.",
      "url": "Optional http or https URL",
      "flag": "",
      "quoteRefs": ["bj-05 Q01"]
    }
  ]
}
```

### 6. `table`

```js
{
  "type": "table",
  "heading": "Optional heading",
  "columns": ["Column 1", "Column 2"],
  "rows": [["Cell 1", "Cell 2"]]
}
```

## Required structure per page

When a page's data file exists, the validator enforces these page-specific structures.

### Awareness stages constant (`STAGES`)

```js
["Totally Unaware", "Problem Aware", "Solution Aware", "Niche Aware", "Offer Aware"]
```

### Customer avatar (`av-01`)

The avatar gathers who this buyer is into one page the reader (and `/practice`) can use straight away. It reuses the Buyer's Journey and Competitive Analysis research through `quoteRefs` and adds its own quotes only where those pages leave a gap.

- **`audienceType`** (top level): `"business"` when the buyers are businesses or their owners, `"household"` when they are homeowners, parents, or individuals buying for themselves.
- **`source`**: `"research"`.
- **Reuse, don't duplicate:** at least one `quoteRefs` entry (page level or item level) points to a `bj-*` quote. Never copy a Buyer's Journey quote onto this page.
- **Every item is evidence or a flagged judgment:** each item in the sections below has `quoteRefs` (observed) or `"flag"` set to `"estimate"`, `"inference"`, or `"unproven"`. A percentage, dollar figure, multiplier, or customer count outside a quoted phrase needs one of those flags too; to state a figure as fact, quote it verbatim from a cited quote (usually a `data` quote).
- **Likelihoods:** every item in a tagged list carries `"likelihood": "high" | "medium" | "low"` and a judgment flag (`"inference"` or `"estimate"`, or `"unproven"` when there is nothing to go on), because how likely a trait is stays a judgment even when quotes point to it.
- **`blocks`** holds these 18 sections in this order (other blocks may sit between them). A fields section needs exactly these labels in this order; a tagged list needs exactly one item per tag, in any order.

| # | Heading (exact) | Block | Exact labels or tags |
|---|---|---|---|
| 1 | `Demographics` | `fields` | `Age`, `Gender`, `Household`, `Education`, `Role` |
| 2 | `Geographics` | `fields` | `Where`, `Setting`, `Local factors` |
| 3 | `Psychographics` | `fields` | `Values`, `Beliefs`, `Fears`, `Identity`, `Confidence doing it alone` |
| 4 | `Personality (DISC)` | `list` | `D`, `I`, `S`, `C` |
| 5 | `How they talk and decide` | `fields` | `How they talk`, `How they decide` |
| 6 | `Financial picture` | `fields` | `Gross`, `After payroll or tax`, `After bills`, `Typical budget for this purchase`, `How they pay` |
| 7 | `Money situation` | `list` | `struggling`, `tight`, `comfortable`, `wealthy` |
| 8 | `Time situation` | `list` | `buried`, `stretched`, `has room` |
| 9 | `Where the money sits` | `list` | `cash`, `earmarked`, `credit card`, `401k`, `HELOC`, `loan` |
| 10 | `Who else decides` | `list` | `solo`, `spouse or partner`, `co-founder or business partner`, `exec team or board`, `finance controller` |
| 11 | `Likely objections` | `list` | `Time`, `Finance`, `Decision power`, `Trust` |
| 12 | `Likely trust walls` | `list` | `seller`, `company`, `product works`, `works for me`, `price or value`, `past burn`, `support`, `risk`, `self` |
| 13 | `A to B` | `fields` | `A: where they are now`, `B: where they want to be`, `The gap as they say it`, `The gap as it really is` |
| 14 | `Buying behaviour` | `fields` | `How they research`, `Buying cycle`, `What triggers a purchase`, `What makes them walk away` |
| 15 | `Current alternatives they trust` | `list` | at least 1 item, untagged or tagged freely |
| 16 | `Media and channels` | `fields` | `Where they talk`, `What they read, watch or listen to`, `Who they trust for advice` |
| 17 | `Day in the life` | `steps` | at least 3 steps |
| 18 | `Industry avatar` | `fields` (business) or `text` (household) | business: `Industry size`, `Typical revenue`, `Typical margins`, `Seasonality`, `Regulation and licensing`, `Tech adoption`, `Trends and threats`, `Typical team size`, `Buying cycle`; household: one `text` block saying why there is no industry to profile, and no industry `fields` block |

For households, read `Gross` as gross pay, `After payroll or tax` as take-home pay, and the business-only tags (`co-founder or business partner`, `exec team or board`, `finance controller`) as `low` unless the evidence says otherwise.

Example list item:

```js
{ "tag": "spouse or partner", "likelihood": "high", "text": "Big purchases get talked over at home first (bj-05 Q04).", "flag": "inference", "quoteRefs": ["bj-05 Q04"] }
```

### Buyer's Journey (`bj-01` to `bj-14`)

- **`bj-01`**: `fields` block with item labels exactly `Demographic`, `Geographic`, `Psychographic`, `Financial` (estimates must carry `"flag": "estimate"`).
- **`bj-06`**: `fields` block with item labels `"How it feels"` and `"How long stuck"`.
- **`bj-07`**: at least 1 own quote in `quotes` showing urgency in their own words.
- **`bj-08`**: `fields` block with item labels `"In 6 months"` and `"In 6 years"`.

### Competitive Analysis (`ca-01` to `ca-08`)

Every `ca-*` own quote and external link must record both a public `url` and a `date` (`YYYY-MM-DD`).

- **`ca-01`**: `cards` block with heading `"Competitors"`, one card per real competitor (at least 2), each with at least 1 link (their site), `body` explaining how they answer the Buyer's Journey questions (what they think the audience thinks, feels, and wants).
- **`ca-02`**: `table` block with columns `["Competitor", "Stage", "What they post", "Source"]`.
- **`ca-04`**: `list` block whose items are tagged with a `STAGES` name; verbatim ad text stored in `quotes`. If a competitor has no active ads, record `"No active ads found on YYYY-MM-DD"` plus the ad library URL in `notes`.
- **`ca-06`**: one `steps` block per competitor (`heading` = competitor name) with item labels exactly `Ad`, `Page`, `Opt-in`, `Follow-up`, `Offer`. Any step not found uses text `"Not found: <why>"` with `"flag": "unproven"`.
- **`ca-07`**: `cards` block where each card has at least 1 link and a plain-text description of the media (never downloaded or re-hosted).

### Offer (`of-01` to `of-03`)

- **`of-01`**: `fields` block with labels exactly `Offer`, `Mechanism`, `How it works`; plus a `text` block with heading `"Big Domino"` holding the belief statement (`"If I can make <audience> believe the only way to get <result> is through <new method>, and the only way to do that is through <product>..."`).
- **`of-02`**:
  - `fields` block with heading `"Headline variables"` and labels exactly: `Audience`, `#1 keyword`, `#2 keyword`, `What you sell`, `What it is`, `Curiosity word`, `#1 result`, `#2 result`, `Magic-wand payoff`, `Pain to avoid`, `Roadblock (even if...)`, `Timeframe`.
  - `list` block with heading `"Headlines"`: 8 to 10 items, each with `tag` set to `"hot"`, `"warm"`, or `"cold"`, with all three tags represented.
  - `list` block with heading `"Benefits"`: at least 3 items.
  - `list` block with heading `"Calls to action"`: at least 3 items written to sound like a text to a friend.
- **`of-03`**: `cards` block with exactly 3 items titled `"1. Offer drop"`, `"2. Value drop"`, and `"3. Qualification question"`. The offer drop covers intro, rapport, headline, benefits, offer, and CTA; the value drop gives something useful in under 5 minutes; the qualification question is one easy yes/no where "no" leaves them in control.

### Marketing Copy (`mc-mission` to `mc-posts`)

- **`mc-mission`**, **`mc-pitch`**, **`mc-story`**, **`mc-cta`**: `statement.text` holds the filled workbook template, plus a `fields` block with heading `"Slots"` containing one item per slot:
  - `mc-mission` slots: `PROBLEM`, `AUDIENCE`, `DESIRE`, `EMPATHY`
  - `mc-pitch` slots: `AUDIENCE`, `DESIRE`, `PROBLEM`, `SOLUTION`
  - `mc-story` slots: `COMPANY`, `DESIRE`, `SOLUTION_NEED`, `PROBLEM`, `PAIN`, `FEAR`, `BELIEF`, `AUTHORITY_SOLUTION`
  - `mc-cta` slots: `RESULT`, `CONTACT`, `ACTION`, `DESIRE`, `PAIN`, plus a `steps` block with exactly 3 steps.
- **`mc-journey`**: 5 `fields` blocks whose headings match `STAGES` in order, each with labels exactly: `Mindset`, `Info they need`, `Content to create`, `Content to test`, `Key terms`, `Where to advertise`.
- **`mc-story-ads`**:
  - `fields` block with heading `"The slice"` and labels `Focused slice`, `Low-risk ask`, `Honest exchange`.
  - 3 `cards` blocks with headings exactly `"Stage 1 · Cold: value"`, `"Stage 2 · Warm: lead magnet"`, and `"Stage 3 · Hot: offer"`. Each block has 1 to 2 cards tagged `"Script"` plus 1 card tagged `"Short copy"`. In map mode every card carries `quoteRefs` and opens on a vivid moment from those quotes. Stage 1 has zero pitch; Stage 2 scripts include the suggestion bridge to the lead magnet.
- **`mc-landing`**: optional `blocks` PLUS a top-level `landing` object used to build standalone `landing.html` as ONE continuous, single-column flowing sales letter (with off-page traceability and the `"Before you publish"` checklist rendered automatically on `copy-landing.html`):
  ```js
  "landing": {
    "headline": "Now you can [desire] even if [obstacle]",
    "subhead": "So that you can [result] without [pain]",
    "opener": {
      "paragraphs": [
        { "text": "[Owner result]", "quoteRefs": [] },
        { "text": "Start mid-story with verbatim buyer words woven inline...", "quoteRefs": ["bj-05 Q08"] }
      ],
      "pullQuotes": [
        { "intro": "Short prose lead-in introducing the buyer quote.", "text": "Short verbatim buyer quote.", "who": "A coffee shop owner", "quoteRef": "bj-05 Q07" }
      ]
    },
    "cost": {
      "subhead": "You shouldn't have to choose between ... and ...",
      "paragraphs": [{ "text": "What staying stuck costs, with [Your stat] if needed.", "quoteRefs": ["bj-08 Q01"] }]
    },
    "marketGap": {
      "subhead": "",
      "paragraphs": [{ "text": "Belief, prevailing knowledge, why usual fixes miss, and reassurance.", "quoteRefs": ["bj-11 Q05"] }]
    },
    "betterWay": {
      "subhead": "There's a better way.",
      "paragraphs": [{ "text": "Unlike the usual options, this works because ...", "quoteRefs": ["bj-05 Q07"] }],
      "imagine": [{ "text": "Imagine ...", "quoteRefs": ["bj-04 Q03"] }]
    },
    "clarity": {
      "name": "Offer name",
      "tagline": "Clear one-line tagline.",
      "paragraphs": [{ "text": "Offer name is [what it is] for [who] who want [desire without pain].", "quoteRefs": [] }],
      "perfectFor": ["A", "B", "C"]
    },
    "benefits": [{ "text": "Find ...", "aside": "so you can stop ...", "quoteRefs": ["bj-05 Q07"], "flag": "" }],
    "valueStack": {
      "title": "Everything in [Offer name]",
      "recapLead": "Short second-offer lead line",
      "finalLead": "Short final-offer lead line",
      "items": [{ "item": "...", "elsewhere": "[What others charge]" }],
      "elsewhereTotal": "[Total value]",
      "yourPrice": "[Your price]"
    },
    "features": {
      "subhead": "What arrives every week",
      "mediaPlaceholder": "DEMONSTRATION VIDEO",
      "items": [{ "name": "...", "description": "...", "quoteRefs": [] }],
      "result": "At the end you'll have ..."
    },
    "plan": {
      "subhead": "Here is how it works",
      "steps": [{ "text": "Step 1", "quoteRefs": [] }, { "text": "Step 2", "quoteRefs": [] }, { "text": "Step 3", "quoteRefs": [] }]
    },
    "guarantee": { "subhead": "", "paragraphs": [{ "text": "[Your guarantee]", "quoteRefs": [] }] },
    "urgency": null,
    "faq": [{ "stage": "Problem Aware", "question": "...", "answer": "...", "quoteRefs": ["bj-11 Q03"], "flag": "" }],
    "letter": {
      "from": "[Your name], [Your city]",
      "paragraphs": [{ "text": "Personal closing letter...", "quoteRefs": [] }],
      "signoff": "[Your name], [Your title]"
    },
    "cta": { "button": "YES! I want my ..." },
    "form": { "fields": [{ "name": "name", "label": "Your name", "type": "text" }], "button": "YES! I want my ..." },
    "connectNote": "Plain instructions for connecting the form before publishing.",
    "beforePublish": ["Replace [Your price] with your real price."]
  }
  ```
  `landing.html` renders the major beats in exact order (`headline`, `opener`, `cost`, `market-gap`, `better-way`, `clarity`, `benefits`, `offer-1`, `features`, `plan`, `offer-2`, `guarantee`, optional `urgency`, `faq`, `letter`, `offer-final`), marked with invisible `data-beat="<id>"` attributes, with at least 3 `"YES! I want my ..."` buttons, `[TESTIMONIAL]`, `[IMAGE]`, `[DEMONSTRATION VIDEO]`/`[IMAGE]`, and `[TESTIMONIAL SECTION]` placeholders, and `<form method="post">` (no `action`) with `connectNote` inside an HTML comment only. `landing.html` shows NO framework-label headings, NO platform/source tags, NO quote IDs, NO `"Confirm before publishing"` text, NO visible `"Before you publish"` box, and NO em-dashes or en-dashes used as dashes. Outside `[TESTIMONIAL]`/`[TESTIMONIAL SECTION]` placeholders, never use `"testimonial"`, `"testimonials"`, `"our customers"`, or `"reviews"`. Every quoted phrase in a paragraph must appear verbatim in its `quoteRefs` (buyer or prospect voice), and unstated prices, guarantees, results, and names use short inline bracket placeholders listed in `beforePublish`.
  The rendered `copy-landing.html` page links directly to `landing.html` and shows ONE short `"Before you publish"` checklist plus `"Paragraph-to-quote traceability"` (every paragraph, with clickable quote pills for backed paragraphs and `"No buyer quote: your claim, confirm it"` for unbacked ones); the sidebar has a single `"Sales page"` link under Marketing Copy with no outline sub-links. `landing.html` is standalone with inline CSS, zero scripts, zero external requests, and no footer credit. With `data/business.js` saved it is built ready to use: no bracket placeholders or placeholder blocks, every button goes to the owner's booking page (else landing page), the form is replaced by the owner's contact details, and links out go only to the owner's own pages, `tel:` and `mailto:`.
- **`mc-posts`**: a top-level `"posts"` array of exactly 7 posts: one per `POST_FORMATS` entry plus a second `seven-question` post on a different myth. Each post is `{ "format": "<id>", "title": "...", "outline": [7 strings] (seven-question only; the 4th is a two-line objection and `Yea but` reply), "parts": [{ "part": "<id>", "text": "..." }], "quoteRefs": [...], "flag": "..." }`, with `parts` in the format's exact order. Posts follow the voice checklist in `../marketing/method.md` (no em-dashes, no AI tells, at most 1 emoji and 3 end-of-post hashtags, no paragraph over 2 sentences, Unicode bold only on the hook and one other line), and the owner's own qualifications and stories carry `[Confirm before publishing: ...]` unless stated. `quoteRefs` is non-empty in map mode.


## Pinned site kit API (`assets/site.js`)

`assets/site.js` registers two globals used by browsers, the validator, and the landing page builder in the map's `.tools/` folder:

### `EmpathyMap` (default `MapStore` instance)

- `EmpathyMap.overview(d)` stores `d` on `EmpathyMap.overviewData`.
- `EmpathyMap.marketing(d)` stores `d` on `EmpathyMap.marketingData` (`{}` when absent).
- `EmpathyMap.page(d)` stores `d` on `EmpathyMap.pages[d.id]`.
- `EmpathyMap.business(d)` stores `d` on `EmpathyMap.businessData`; `EmpathyMap.businessInfo()` returns a `BusinessInfo` for it.

### `EmpathySiteKit`

- `AREAS`: the seven top-menu areas in order, each with an ordered `pages` ID list; every shell is assigned exactly once.
- `DATA_AREAS`: the five existing content-data areas (`bj`, `ca`, `offer`, `copy`, and `social`); these stay separate from navigation so research and copy behavior do not change.
- `TOP_AREAS`: `[{ id: 'av', title: 'Customer avatar' }]`, kept for the Customer avatar summary on the Overview page.
- `PAGES`: all site shells as `{ id, area, file, dataFile?, title, question?, placeholder?, placeholderText?, summary? }`; the old content `area` remains independent of the new site navigation map.
- `AVATAR_SECTIONS`: the 18 Customer avatar sections in order as `{ heading, type, labels | tags | minItems, household? }`; `LIKELIHOODS`: `['high', 'medium', 'low']`.
- `STAGES`: the 5 awareness stages in order.
- `POST_FORMATS`: the six social post formats, `[{ id, title, parts }]` (the 7-Question format also has its 7 `outline` questions).
- `CREDIT`: `{ href, text }` for the site footer credit (rendered once on every site page, omitted on `landing.html`).
- `MapStore`: state container class for `overviewData`, `marketingData`, `pages`, and cross-page quote lookup.
- `EmpathySite`: renderer class; `new EmpathySite(store, {}).render(id)` returns the complete HTML body for page `id`, including the wordmark header and seven-area top menu, a sidebar listing only the current area's pages with the current page marked, the narrow-screen Menu drawer with all areas above the current area's pages, and the unchanged footer credit.
- `BUSINESS_FIELDS`: the 21 Business page fields in order as `{ key, label, type? }`; `BusinessInfo`: lookups, safe links and `fill(text)`, which fills the short placeholders in `BusinessInfo.FILLS` (`[Company]`, `[Your name]`, `[Your title]`, `[Your city]`, `[Your price]`, `[Your guarantee]`, `[Your phone]`, `[Your email]` and a few more) and drops any other.
- `LandingPage`: standalone landing-page renderer class; `new LandingPage(store).render()` returns the complete `landing.html` document string.
- `VOICES`: `['buyer', 'prospect', 'competitor', 'data']`.
- `NavDrawer` (internal, not exported): wires the Menu button, Close button, overlay, and Escape key to open and close the sidebar drawer on screens 800px wide or narrower.
- `Html`: static escaping and URL/type sanitization utility (`esc`, `text`, `confirmMarkers`, `voiceLabel`, `likelihood`, `safeUrl`, `safeInputType`, `safeComment`, `slug`, `plural`, `hostOf`, `badge`). `Html.text` escapes a string and then renders `[Confirm before publishing: ...]` markers as `<span class="confirm-before-publishing">`.
