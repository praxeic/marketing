# Website data format

The offline site reads plain JavaScript from `site/data/`; the template ships only HTML shells and `assets/` (`site.js`, `site.css`). Missing data renders `"Not built yet"` with its build command. `data/requests.js` is optional; older sites keep the seven core areas.

## Site map and files

PLAN precedes the seven areas; report and plan are optional; `daily.html` derives from plan counters and the social strategy/calendar. Registered special research areas follow RESEARCH. `index.html` (`overview`) uses `map.js`/`marketing.js` and optionally shows the `practice-customer` card. Business and Offer are in Website.

Menu order: PLAN (`implementation-report`, `implementation-plan`, `daily`); RESEARCH (`overview`, `av-01`, `bj-*`, `ca-*`, requests); GENERAL (`mc-mission`, `mc-story`, `mc-pitch`, `mc-journey`, `mc-cta`); SOCIAL MEDIA (the seven `sm-*` pages and `mc-posts`); WEBSITE (`website-overview`, `mc-landing`, `business`, `of-01`..`of-03`, `website-homepage`); EMAIL (three `em-*` pages); ADS (`mc-story-ads`); FUNNEL (`funnel-placeholder`).

| Page ID | HTML shell | Data file |
|---|---|---|
| owner interview | — | `data/owner.js` |
| `overview` | `index.html` | `data/map.js`, `data/marketing.js` |
| `av-01` | `avatar.html` | `data/av-01.js` |
| `bj-01` | `bj-01-audience.html` | `data/bj-01.js` |
| `bj-02` | `bj-02-surface-desire.html` | `data/bj-02.js` |
| `bj-03` | `bj-03-who-they-become.html` | `data/bj-03.js` |
| `bj-04` | `bj-04-transformation.html` | `data/bj-04.js` |
| `bj-05` | `bj-05-obstacle.html` | `data/bj-05.js` |
| `bj-06` | `bj-06-stuck.html` | `data/bj-06.js` |
| `bj-07` | `bj-07-urgency.html` | `data/bj-07.js` |
| `bj-08` | `bj-08-cost-of-inaction.html` | `data/bj-08.js` |
| `bj-09` | `bj-09-spend.html` | `data/bj-09.js` |
| `bj-10` | `bj-10-loves.html` | `data/bj-10.js` |
| `bj-11` | `bj-11-hates.html` | `data/bj-11.js` |
| `bj-12` | `bj-12-market-gap.html` | `data/bj-12.js` |
| `bj-13` | `bj-13-actually-want.html` | `data/bj-13.js` |
| `bj-14` | `bj-14-usp.html` | `data/bj-14.js` |
| `ca-01` | `ca-01-competitors.html` | `data/ca-01.js` |
| `ca-02` | `ca-02-social.html` | `data/ca-02.js` |
| `ca-03` | `ca-03-hooks.html` | `data/ca-03.js` |
| `ca-04` | `ca-04-ad-words.html` | `data/ca-04.js` |
| `ca-05` | `ca-05-offers.html` | `data/ca-05.js` |
| `ca-06` | `ca-06-funnels.html` | `data/ca-06.js` |
| `ca-07` | `ca-07-media.html` | `data/ca-07.js` |
| `ca-08` | `ca-08-channels.html` | `data/ca-08.js` |
| `implementation-report` | `implementation-report.html` | `data/implementation-report.js` |
| `implementation-plan` | `implementation-plan.html` | `data/implementation-plan.js` |
| `daily` | `daily.html` | derived from `sm-calendar`, `sm-strategy`, plan counters |
| `practice-customer` | `index.html` card | `data/practice-customer.js` |
| `mc-mission` | `copy-mission.html` | `data/mc-mission.js` |
| `mc-story` | `copy-story.html` | `data/mc-story.js` |
| `mc-pitch` | `copy-pitch.html` | `data/mc-pitch.js` |
| `mc-journey` | `copy-journey.html` | `data/mc-journey.js` |
| `mc-cta` | `copy-cta.html` | `data/mc-cta.js` |
| `sm-strategy`, `sm-places`, `sm-group-posts`, `sm-profile-posts`, `sm-scripts`, `sm-calendar`, `sm-tracker` | `social-strategy.html` .. `social-tracker.html` | `data/sm-*.js` |
| `mc-posts` | `copy-posts.html` | `data/mc-posts.js` |
| `website-overview` | `website.html` | — |
| `mc-landing` | `copy-landing.html` | `data/mc-landing.js` |
| `business` | `business.html` | `data/business.js` |
| `of-01` | `offer-01-statement.html` | `data/of-01.js` |
| `of-02` | `offer-02-building-blocks.html` | `data/of-02.js` |
| `of-03` | `offer-03-offer-drop.html` | `data/of-03.js` |
| `website-homepage` | `homepage.html` | — |
| `em-overview` | `email-overview.html` | `data/em-overview.js` |
| `em-drip` | `drip-emails.html` | `data/em-drip.js` |
| `em-broadcasts` | `broadcast-emails.html` | `data/em-broadcasts.js` |
| `mc-story-ads` | `copy-story-ads.html` | `data/mc-story-ads.js` |
| `funnel-placeholder` | `funnel.html` | — |

`sm-audit.js`: `{id,built,source,basis:{screenshots,answers,on,next},gap,blind,steps:[{id,state,you,unit,aim,fix,saw,src}],reply:{you,ok},fixes:[{title,steps,quote|seen,shot:{n,label,box},why,do,pages}],posts:[{verdict,platform,on,shot,before,bad,after,words,ref,where}],platforms:[{name,saw,change,shots}],order,answers:[[question,answer]],history:[{on,steps:{S1..S7}}]}` (the page ignores `business`); each non-empty `posts[].words` phrase is verbatim in its buyer/prospect quote `ref`.

Build ownership: `/marketing-research` writes `av-01`, `bj-*`, `ca-*`; `/marketing` writes `implementation-plan`, `daily`, `practice-customer`, `mc-*`, `sm-*`, `of-*`, `em-*`. Both commands write owner interview, overview, `implementation-report`, and Business data. The Email overview is method-only; drip/broadcast are derived; `email.md` defines shape/voice. Social shapes are in `../marketing/social.md`; `sm-strategy` steps may add optional `key` and `unit`.

No separate All quotes page. Each shell loads only `assets/site.js`, which adds `map.js`, `marketing.js`, `owner.js`, `business.js`, optional `requests.js`, then registered page data before rendering. No registry means no special areas. Older shells that list files still work; `site.js` adds only missing scripts.

### Special research request registry

`data/requests.js` contains one `EmpathyMap.requests([...])` call for focused research. Its page data uses the ordinary `EmpathyMap.page({...})` envelope and generic renderer.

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

- Normalize `slug` to lowercase ASCII words joined by single hyphens (drop punctuation/emoji), max 24 characters; empty becomes `request`. `name` keeps the full request name. `label` is readable, truncated at a word boundary to about 16 characters with an ellipsis; the full `name` is its title.
- Each entry needs `slug` and positive-integer `order`; sort by order (ties keep array order), directly after RESEARCH, assigning the next unused integer. The renderer uses area ID `rq-<slug>` and accepts only 3–7 pages with IDs `rq-<slug>-NN`, shell paths `rq-<slug>-*.html`, and matching `data/rq-<slug>-NN.js`; malformed entries and collisions with core or earlier request IDs/paths are skipped.
- `groups` is ordered `[groupTitle, "pageId pageId"]` pairs whose IDs belong to that request. The area sidebar shows only its grouped pages; pages also appear in the pager and overview. `pages` is ordered `{ "id", "file", "dataFile", "title", "question" }` objects. The final page is the takeaway and links each recommendation to quote IDs.
- Update by matching the full normalized name and replacing that entry/page list in place. Slug collisions use stable `-2`, `-3`, … suffixes with a shortened base; never add `-v2` pages. Delete only exact old `file`/`dataFile` paths absent from the new entry and a replaced `rq-<slug>.md`; never prefix/glob-delete (`pricing` can match `rq-pricing-2026-*`).
- On older sites without `data/requests.js`, the core registry still works. Before adding a request, refresh `assets/site.js` and `assets/site.css` with unpacker `site --assets` mode.

### Email (`em-overview`, `em-drip`, `em-broadcasts`)

These three pages are built by `/marketing`; `email.md` defines their data shapes and voice. The overview is method-only; drip and broadcast copy are derived pages with one email-level `quoteRefs` array per item and a top-level `beforePublish` list.

## General text, quote, and flag rules

- Strings are plain text (no HTML/Markdown); escape `"` inside JSON strings as `\"`.
- Quote IDs are page-local (`Q01`, `Q02`, …); cross-page refs are `"<pageId> Q01"` (e.g. `"bj-05 Q01"`). `(bj-05 Q01)` inside text renders as a clickable link.
- Evidence: `quotes.length + quoteRefs.length >= 1`, except `source: "answers"` needs `answerKeys.length >= 1`, or `statement.flag: "unproven"`.
- Allowed `flag`: `""`, `"inference"`, `"from your answers"`, `"estimate"`, `"unproven"`. Statements, fields and items are non-empty. A skipped interview answer is `"[Not answered yet: <thing in plain words>]"` with `flag: "unproven"`.
- Text between straight, curly, German, guillemet, or Japanese double-quote delimiters must be a verbatim substring of a quote cited by the page/item (own quote, page `quoteRefs`, or item `quoteRefs`), after NFC, whitespace collapse, and curly-apostrophe normalization to `'`. Odd straight-double-quote counts are invalid.
- Every quote has `voice`: `buyer` (paid in this category and talks about it), `prospect` (audience member discussing own life/problem/wants), `competitor` (competitor's own marketing), or `data` (verbatim public source such as official stats, trade association, or licensing body). `bj-*`/`rq-*` permit buyer/prospect; `ca-*` also permits competitor; only `av-01` permits data. A data quote's `context` names publication/table/edition and renders “Public data.” Journalist/editorial/vendor/consultant/blog advice is never a quote. Offer/copy evidence (`of-*`, `mc-*`, sales-page paragraph/pull-quote/benefit/FAQ, posts) resolves only to buyer/prospect; competitor quotes can appear only in an item's own refs or `explore` as competitor context.
- In `of-*`, `mc-*` (except `mc-landing` `landing`), and `data/marketing.js` `areas`, any guarantee, risk reversal, trial, price, timeframe, contract/cancellation term, feature, or policy not stated in `data/marketing.js` `business`, `offer`, `contact`, or `answers` must be `[Confirm before publishing: <suggestion>]`, never fact. Marker text cannot contain `]`; pages render it as `<span class="confirm-before-publishing">` with visible label; mirrors preserve it verbatim. On `mc-landing`/`landing.html`, use short inline placeholders (`[Your guarantee]`, `[Your price]`, `[What others charge]`, `[Owner result]`, `[Your name]`, `[Your city]`, `[Your title]`) instead of long confirm text; list every placeholder/claim in `landing.beforePublish` for the single checklist on `copy-landing.html`. Validator rejects unmarked commitments unless the user's words supply them.
- Write quote counts in `notes`, `gaps`, mirrors only after live re-check: `N own quotes` (or `N own verbatim quotes`), `N cross-page references`; validator compares array lengths and `URL re-check: N of N` with all research quotes.
- No percentages, dollar figures, multipliers (`3x`/`3×`) or customer/user counts outside a verbatim quote; never invent testimonials, branding, or personal contact details from sources.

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

The owner's business facts: `EmpathyMap.business({ ... })` with the 21 fields `name`, `website`, `phone`, `email`, `contact`, `address`, `city`, `serviceArea`, `hours`, `license`, `ownerName`, `ownerTitle`, `offerName`, `offerPrice`, `guarantee`, `cta`, `landingUrl`, `bookingUrl`, `social` (`[{ "label", "url" }]`), `logo`, `photo`, plus `skipped`, `asked`, `updated` and optional `note`. Every field is a string except `social`, a `{ "label", "url" }` array. `owner-interview.md` owns the one-batch questions and `BUSINESS.md` mirror. Values are the owner's plain-text statements, never evidence or `[placeholder]`; links are `http(s)` and `logo`/`photo` paths are local to the site. With `name` saved, `landing.html` has no bracket placeholders, and Marketing Copy pages show the used details linked to `business.html`.

### `data/owner.js`

The owner interview, written by `/marketing-research` or `/marketing` before any research: `EmpathyMap.owner({ "business", "websites", "created", "answers" })`, with `answers` holding the 7 keys `audience`, `know`, `target`, `websites`, `offer`, `obstacle`, `desire` in that order, each `{ "key", "question", "answer", "skipped" }`. `owner-interview.md` holds the questions and `OWNER.md` mirror. The answers are the owner's view: they show on research pages under "What you said" and never count as evidence.

On the Overview page (`index.html`), the site renders one block per area showing the area's one-line summary and, for each page in that area, its title and main statement linked to the page (or `"Not built yet"` with the command that builds it).

## Page data envelope (`data/<id>.js`)

Every one of the 42 content pages calls `EmpathyMap.page({...})` with this envelope:

```js
EmpathyMap.page({
  "id": "bj-05", "built": "YYYY-MM-DD", "source": "research",
  "statement": { "text": "One clear sentence answering the page question, tailored to this business.", "flag": "" },
  "quotes": [{ "id": "Q01", "text": "Verbatim quote as written on the public page.", "url": "Public URL using http or https", "platform": "Forum or platform", "author": "Shown handle or speaker", "voice": "buyer | prospect | competitor", "date": "YYYY-MM-DD", "context": "Optional thread/access note", "fingerprint": "sha256:<64 hex characters>" }],
  "quoteRefs": ["bj-05 Q01"], "answerKeys": [],
  "explore": [{ "text": "Adjacent angle hinted at by evidence.", "quoteRefs": ["bj-05 Q01"] }],
  "blocks": [], "notes": ["Evidence limits, blocked sources, or gaps"]
});
```

- `source`: `research` (`av-01`, `bj-*`, `ca-*`), `derived` (`of-*`, `mc-*` from map), or `answers` (`of-*`, `mc-*` in interview mode).
- Research quotes require fingerprints. Stamp only after reopening the URL and seeing exact text (or adding exact user-pasted text): `node "empathy-map/<audience-slug>/.tools/fingerprint.mjs" --stamp <site-dir> <page-id> <Qnn>`; print with `node "empathy-map/<audience-slug>/.tools/fingerprint.mjs" "<text>" "<url>"`. A fingerprint is `sha256:` + SHA-256 of normalized quote text, newline, trimmed URL (curly quotes straightened, whitespace collapsed, outer quote marks dropped). Validator recomputes it; never copy one or stamp unverified text. Without Node, use Python `hashlib.sha256((text + '\n' + url.strip()).encode('utf-8')).hexdigest()` after the same normalization.
- `voice` is required: `buyer`/`prospect` on `bj-*` (and own `of-*`/`mc-*` quotes); `buyer`/`prospect`/`competitor` on `ca-*`. Reopened quotes must be verbatim and page-allowed; drop failures, never relabel.
- `quotes` are verbatim and render text, platform, date, optional author/context, and clickable source. `quoteRefs` are `"<pageId> Q01"` refs to other pages, used by `of-*`/`mc-*` and rendered under “The evidence.” `answerKeys` are `data/marketing.js` answer keys shown under “From your answers.”
- `explore`: 1–3 items under “Worth exploring,” labelled “Exploratory: not proven yet.” `notes` are optional honesty/blocked-source/gap notes; regenerate counts after verification.

## Optional Plan and practice data

All three files below use `EmpathyMap.page({...})`. Each is optional; when absent, its page/card shows a `/marketing` fallback. Dates are `YYYY-MM-DD`; owner-facing text contains no internal page IDs or research jargon.

### `data/implementation-report.js`

```js
EmpathyMap.page({
  "id": "implementation-report", "built": "YYYY-MM-DD",
  "thesis": { "t": "Short title", "lede": "Paragraph", "insight": "Home headline", "sub": "One sentence" },
  "priorities": [{
    "t": "Priority", "s": "Short subtitle", "str": 1, "why": "Plain reason",
    "q": ["Full verbatim quote", "Exact author", "bj-05 Q01"],
    "you": ["partial", "Partly matches", "Owner-facing explanation with ~~only these words~~ struck through"],
    "comp": ["Gap label", "Research-backed competitor gap"], "usp": "Offer answer from bj-14",
    "page": "bj-05", "do": [["Owner-facing asset label", "sm-group-posts"]]
  }],
  "right": [["Title", "Evidence-backed explanation"]],
  "stop": [["Title", "Evidence-backed explanation"]],
  "proof": "Unconfirmed proof or terms, stated plainly"
});
```

Use five ranked priorities from full research. `q` is the unchanged full quote, author and exact ref of a fingerprinted `bj-*`/`ca-*` research quote. `you[0]` maps `confirmation.owner.verdict` (`match`→`ok`, `partial`/`not-said`→`partial` with a clear label, `miss`→`bad`). `comp` comes from `ca-*`, `usp` from `bj-14`, `page` is a research page, and every `do[][1]` is a registered page ID. `right`/`stop` are `[title, explanation]`; `proof` is a string; `str` is evidence 1–5. Markup: `*highlight*` only in `thesis.t`/`insight`, `~~strike~~` only in `you[2]`. Store no report totals or quote/competitor counts; the page derives them.

`thesis.insight` is the home headline: one plain claim about the buyer (who, and what goes wrong or what they want), max 14 words; no list, colon list, parentheses or "N priorities". Good: "Coffee shop owners find out *too late* that the shop stopped paying them." Bad: "Five priorities, in order: set up for them, done-for-you (not credit-metered), human-in-the-loop, one recurring job, and after-hours urgency."

### `data/implementation-plan.js`

```js
EmpathyMap.page({
  "id": "implementation-plan", "built": "YYYY-MM-DD", "today": "YYYY-MM-DD",
  "phases": [{ "id": "week-one", "t": "Week 1", "d": "Date range", "goal": "Phase goal",
    "steps": [{ "id": "step-one", "t": "Action", "why": "Why it matters", "a": "sm-group-posts", "x": "Group posts", "m": 15, "d": "" }] }],
  "daily": { "counters": [{ "id": "friend-requests", "t": "Friend requests", "min": 0, "max": 100, "why": "Target from sm-strategy Rhythm" }] }
});
```

Generate three phases and about 18 one-time steps. Each `a` is a registered asset-page ID (`overview` links to the home practice card); `x` is its owner-facing label, `m` is positive minutes, and step `d` is a recorded `doneOn` date or `""`. Never seed completion from a mockup or store read time (the page computes it). Counter `id`, `t`, `min`, `max`, `why` come from `sm-strategy` Rhythm; `min: 0` is tick-only, otherwise reaching `min` completes the count. Keep IDs stable: `px-day` stores owner counts by counter ID as an overlay, not a rewrite of this file. Friend requests max 100; conversations 10–20, by hand.

### `data/practice-customer.js`

```js
EmpathyMap.page({
  "id": "practice-customer", "built": "YYYY-MM-DD",
  "persona": { "name": "Maya", "role": "Owner-facing role", "situation": "Research-grounded situation", "quote": ["Full verbatim buyer quote", "Exact author", "bj-05 Q01"] },
  "lines": [["Exact copy", "First booster post", "sm-group-posts"], ["Exact copy", "Conversation opener", "sm-scripts"], ["Exact copy", "Elevator pitch", "mc-pitch"]]
});
```

Use an invented first name, research-grounded situation, and one fingerprint-matching buyer/prospect quote with its exact author/ref. `lines` has exactly three strings copied verbatim from cited page data: first group booster, DM opener, and elevator pitch; every `lines[][2]` is a registered page ID. `/practice-customer` may reuse this card as its persona seed.

`/marketing-research` writes/refreshes only the report after the owner interview and enough verified `bj-*`/`ca-*` research. `/marketing` writes missing report, plan, and practice files after the kit exists. Refresh only on explicit request and after `.bak`. Parse-check each new file and verify quote fingerprints/refs, registry links, and practice-line source text.

### Website audit (wb-audit)

`/website-audit` writes `data/wb-audit.js` only from what the owner pastes, screenshots or answers; it never opens the site.

```js
EmpathyMap.page({ "id": "wb-audit", "built": "YYYY-MM-DD", "source": "audit",
  "basis": { "on": "YYYY-MM-DD", "sources": "4 screenshots and your answers", "next": "YYYY-MM-DD" },
  "gap": "Short phrase", "blind": "What we could not see",
  "checks": [{ "id": "hero", "state": "partly", "saw": "One evidence line", "src": "Screenshot 1", "fix": 1 }],
  "fixes": [{ "title": "Fix", "checks": ["hero"], "why": "What it costs you", "do": "Exact action" }],
  "history": [{ "on": "YYYY-MM-DD", "checks": { "hero": "not-yet" } }] });
```

Check ids in page order: `hero` `start` `phone` `how` `testimonials` `steps` `guarantee` `plain` `feedback` `faq` `results` `sales` `policies` `contact` `services` `about` `team` `human` `pages` `brand` `badges`. `state`: `doing|partly|not-yet|not-checked` (missing = not checked). `fixes`: 1–3, biggest first; `fix` is its 1-based number. `history` is append-only, oldest first: on a re-run push the old `basis.on` and states, then rewrite the rest.

### Website implementation (wb-implement)

```js
EmpathyMap.page({ "id": "wb-implement", "built": "YYYY-MM-DD", "audit": "YYYY-MM-DD",
  "steps": [{ "id": "guarantee", "t": "Pick one guarantee you can honor", "do": "Exact action and where it goes" }] });
```

One step per audit check that is not `doing`, in the order to do them; `id` is that check id (the page links its plan page). Ticks are a browser overlay (`px-web`), never written here.

### Practice pages (pr-*)

```js
EmpathyMap.page({ "id": "pr-cold", "built": "YYYY-MM-DD",
  "sessions": [{ "on": "YYYY-MM-DD", "folder": "YYYY-MM-DD-HHMM-cold-call", "outcome": "Overview outcome line", "turns": 18,
    "style": "question-led", "cause": "Biggest cause", "talk": "Seller 58%, estimated",
    "scores": [["Opener", 7, "Reason (turn 2)"]], "keep": ["Line (turn 3)"], "next": ["Action"] }] });
EmpathyMap.page({ "id": "pr-customer", "built": "YYYY-MM-DD",
  "sessions": [{ "on": "YYYY-MM-DD", "file": "YYYY-MM-DD-HHMM-interview.md", "persona": "Name, role", "tested": ["What was practiced"], "learned": ["From the session notes"] }] });
```

`pr-sales` matches `pr-cold` (folder ends `-sales-call`). After each session append one entry; never edit or drop older ones. `scores` are the `report-format.md` Overview scorecard rows in order (no Talk ratio row): integer 0–10, or `"n/a"` only for Objection isolation. `folder`/`file` name the `practice/` entry. Role-play answers never appear as quotes.

### The three perspectives (`av-01` and `bj-*`)

When `data/owner.js` exists, every `bj-*` and `av-01` includes these fields (writing details: `owner-interview.md`):

```js
"ownerView": { "text": "You said ...", "answerKeys": ["obstacle"] },
"competitorView": { "text": "Competitor framing (ca-04 Q05).", "quoteRefs": ["ca-04 Q05"], "flag": "" },
"confirmation": { "competitors": { "verdict": "confirm", "text": "..." }, "owner": { "verdict": "partial", "text": "..." } }
```

`ownerView.answerKeys` has ≥1 `data/owner.js` key; it never cites quotes and any quoted text comes from owner answers. `competitorView.quoteRefs` resolves only to linked, dated `competitor` quotes on `ca-*`; require ≥1 unless verdict is `silent`, then none. Quoted phrases come from those quotes. `confirmation.competitors.verdict`: `confirm|contradict|mixed|silent`; `confirmation.owner.verdict`: `match|partial|miss|not-said` (last only if every answer behind `ownerView` was skipped); both texts are non-empty.

After the statement, render: “1 · What you said” (owner answers, “Your view, not evidence”); “2 · What your audience says” (evidence/blocks, or avatar sections/evidence); “3 · What your competitors say” (text/cited cards); “Confirmation read” (both verdicts/texts); then exploration/notes. Without these fields, render as before.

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

The avatar puts buyer profile/money, decision-makers, objections/trust walls, behavior, alternatives, channels, daily life, DISC, and business industry on one reusable page. Reuse Journey/Competitive quotes via refs; research only gaps.

- `audienceType`: `business` (businesses/owners) or `household` (homeowners, parents, individuals buying for themselves); `source: "research"`.
- Reuse, don't duplicate: at least one page/item `quoteRefs` to `bj-*`; never copy a Journey quote. Each item is observed (`quoteRefs`) or flagged `estimate`, `inference`, or `unproven`. Percentages, dollar figures, multipliers, and customer counts outside quotes also need a judgment flag; factual figures must be verbatim cited quotes (usually `data` voice).
- Every tagged-list item has likelihood `high|medium|low` and judgment flag `inference|estimate`, or `unproven` without evidence.
- `blocks` has these 18 sections in order (other blocks may intervene). Fields use exactly the ordered labels; tagged lists have exactly one per tag in any order:

| # | Heading | Block | Exact labels or tags |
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
| 15 | `Current alternatives they trust` | `list` | ≥1 item, untagged or freely tagged |
| 16 | `Media and channels` | `fields` | `Where they talk`, `What they read, watch or listen to`, `Who they trust for advice` |
| 17 | `Day in the life` | `steps` | ≥3 steps |
| 18 | `Industry avatar` | `fields` (business) or `text` (household) | business: `Industry size`, `Typical revenue`, `Typical margins`, `Seasonality`, `Regulation and licensing`, `Tech adoption`, `Trends and threats`, `Typical team size`, `Buying cycle`; household: one `text` explaining no industry to profile, no industry `fields` |

For households, interpret `Gross` as gross pay and `After payroll or tax` as take-home pay. Business-only decision tags (`co-founder or business partner`, `exec team or board`, `finance controller`) are `low` unless evidence says otherwise.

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

Every `ca-*` own quote and external link must record both a public `url` and a `date` (`YYYY-MM-DD`); use the publication/ad-start date when shown, else the access date; never guess a day.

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
    "headline": "...", "subhead": "...",
    "opener": { "paragraphs": [{ "text": "...", "quoteRefs": [] }, { "text": "...", "quoteRefs": ["bj-05 Q08"] }], "pullQuotes": [{ "intro": "...", "text": "...", "who": "...", "quoteRef": "bj-05 Q07" }] },
    "cost": { "subhead": "...", "paragraphs": [{ "text": "...", "quoteRefs": ["bj-08 Q01"] }] },
    "marketGap": { "subhead": "...", "paragraphs": [{ "text": "...", "quoteRefs": ["bj-11 Q05"] }] },
    "betterWay": { "subhead": "...", "paragraphs": [{ "text": "...", "quoteRefs": ["bj-05 Q07"] }], "imagine": [{ "text": "...", "quoteRefs": ["bj-04 Q03"] }] },
    "clarity": { "name": "...", "tagline": "...", "paragraphs": [{ "text": "...", "quoteRefs": [] }], "perfectFor": ["A", "B", "C"] },
    "benefits": [{ "text": "...", "aside": "...", "quoteRefs": [], "flag": "" }],
    "valueStack": { "title": "...", "recapLead": "...", "finalLead": "...", "items": [{ "item": "...", "elsewhere": "..." }], "elsewhereTotal": "...", "yourPrice": "..." },
    "features": { "subhead": "...", "mediaPlaceholder": "DEMONSTRATION VIDEO", "items": [{ "name": "...", "description": "...", "quoteRefs": [] }], "result": "..." },
    "plan": { "subhead": "...", "steps": [{ "text": "...", "quoteRefs": [] }, { "text": "...", "quoteRefs": [] }, { "text": "...", "quoteRefs": [] }] },
    "guarantee": { "subhead": "...", "paragraphs": [{ "text": "...", "quoteRefs": [] }] },
    "urgency": null,
    "faq": [{ "stage": "Problem Aware", "question": "...", "answer": "...", "quoteRefs": [], "flag": "" }],
    "letter": { "from": "...", "paragraphs": [{ "text": "...", "quoteRefs": [] }], "signoff": "..." },
    "cta": { "button": "..." }, "form": { "fields": [{ "name": "name", "label": "...", "type": "text" }], "button": "..." },
    "connectNote": "...", "beforePublish": ["..."]
  }
  ```
  `landing.html` renders these beats in order: `headline`, `opener`, `cost`, `market-gap`, `better-way`, `clarity`, `benefits`, `offer-1`, `features`, `plan`, `offer-2`, `guarantee`, optional `urgency`, `faq`, `letter`, `offer-final`. Each has invisible `data-beat="<id>"`. Require ≥3 `"YES! I want my ..."` buttons; `[TESTIMONIAL]`, `[IMAGE]`, `[DEMONSTRATION VIDEO]`/`[IMAGE]`, and `[TESTIMONIAL SECTION]` placeholders; and `<form method="post">` without `action`, with `connectNote` only in an HTML comment. It has no framework-label headings, platform/source tags, quote IDs, "Confirm before publishing" text, visible "Before you publish" box, or em/en dashes used as dashes. Outside testimonial placeholders never say `testimonial(s)`, `our customers`, or `reviews`. Each quoted paragraph phrase is verbatim in its buyer/prospect `quoteRefs`; unstated price, guarantee, result, or name uses a short bracket placeholder listed in `beforePublish`.

  `copy-landing.html` links directly to `landing.html` and shows one short "Before you publish" checklist plus "Paragraph-to-quote traceability" for every paragraph (clickable quote pills when backed; "No buyer quote: your claim, confirm it" when not). Sidebar has one "Sales page" link under Marketing Copy, no outline links. `landing.html` is standalone, inline CSS, zero scripts/external requests/footer credit. With `data/business.js`, it has no bracket placeholders or placeholder blocks; buttons use owner's booking page (else landing page), form becomes owner contact details, and outgoing links go only to owner's pages, `tel:`, or `mailto:`.
- **`mc-posts`**: a top-level `"posts"` array of exactly 7 posts: one per `POST_FORMATS` entry plus a second `seven-question` post on a different myth. Each post is `{ "format": "<id>", "title": "...", "outline": [7 strings] (seven-question only; the 4th is a two-line objection and `Yea but` reply), "parts": [{ "part": "<id>", "text": "..." }], "quoteRefs": [...], "flag": "..." }`, with `parts` in the format's exact order. Posts follow the voice checklist in `../marketing/method.md` (no em-dashes, no AI tells, at most 1 emoji and 3 end-of-post hashtags, no paragraph over 2 sentences, Unicode bold only on the hook and one other line), and the owner's own qualifications and stories carry `[Confirm before publishing: ...]` unless stated. `quoteRefs` is non-empty in map mode.




## Pinned site kit API (`assets/site.js`)

`assets/site.js` registers globals used by browsers, validator, and the `.tools/` landing builder:

### `EmpathyMap` (default `MapStore` instance)
- `overview(d)`, `marketing(d)`, `page(d)`, and `business(d)` store `overviewData`, `marketingData` (`{}` if absent), `pages[d.id]`, and `businessData`; `businessInfo()` returns its `BusinessInfo`.

### `EmpathySiteKit`
- `AREAS`: seven top-menu areas/order; each shell assigned once. `DATA_AREAS`: `bj`, `ca`, `offer`, `copy`, `social`, separate from navigation. `TOP_AREAS`: `[{ id: 'av', title: 'Customer avatar' }]` for overview.
- `PAGES`: shells as `{ id, area, file, dataFile?, title, question?, placeholder?, placeholderText?, summary? }`; old content `area` remains independent of nav.
- `AVATAR_SECTIONS`: 18 ordered sections `{ heading, type, labels | tags | minItems, household? }`; `LIKELIHOODS`: `['high','medium','low']`; `STAGES`: five ordered awareness stages; `POST_FORMATS`: six formats `{ id, title, parts }` (7-Question also has seven `outline` questions).
- `CREDIT`: `{ href, text }`, shown once per site page, not `landing.html`.
- `MapStore`: stores `overviewData`, `marketingData`, `pages`, and cross-page quote lookup. `EmpathySite`: `new EmpathySite(store, {}).render(id)` returns full body with wordmark/header, seven-area menu, current-area sidebar/current marker, narrow-screen Menu drawer (all areas then current pages), and unchanged footer credit.
- `BUSINESS_FIELDS`: 21 ordered `{ key, label, type? }` fields. `BusinessInfo`: safe lookups/links and `fill(text)`, which fills short placeholders (e.g. `[Company]`, `[Your name]`, `[Your title]`, `[Your city]`, `[Your price]`, `[Your guarantee]`, `[Your phone]`, `[Your email]`) and drops others.
- `LandingPage`: `new LandingPage(store).render()` returns standalone `landing.html`. `VOICES`: `['buyer','prospect','competitor','data']`.
- Internal `NavDrawer` (not exported) wires Menu, Close, overlay, and Escape to toggle sidebar at widths ≤800px.
- `Html`: static `esc`, `text`, `confirmMarkers`, `voiceLabel`, `likelihood`, `safeUrl`, `safeInputType`, `safeComment`, `slug`, `plural`, `hostOf`, `badge`; `text` escapes then renders `[Confirm before publishing: ...]` as `<span class="confirm-before-publishing">`.
