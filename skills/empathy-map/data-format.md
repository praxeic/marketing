# Website data format

The website in `site/` reads its content from plain JavaScript files in `site/data/`. Browsers load these straight from disk, so the site works with no server. Write one file per part of the map, replacing the placeholder files you copied from the template. Keep the file names exactly as they are.

| File | Contents |
|---|---|
| `data/map.js` | The overview (README) |
| `data/00.js` | ICP |
| `data/01.js` | Category spend |
| `data/02.js` | Loves |
| `data/03.js` | Hates |
| `data/04.js` | Wants and meaning |
| `data/05.js` | Obstacle and emotional pain |
| `data/05b.js` | Transformation |
| `data/07.js` | Market gap |
| `data/08.js` | USP, topic and offer |
| `data/09.js` | Content topics |

Each file is one call with a JSON object. Text fields are plain text: no HTML, no Markdown. Write `(03 H04)`-style references in text and the site turns them into links to the quote. Use straight JSON quoting (escape `"` inside strings as `\"`).

## data/map.js

```js
EmpathyMap.overview({
  "audience": "Independent coffee shop owners",
  "business": "What the user offers, in one line",
  "category": "The category researched, in plain words",
  "created": "YYYY-MM-DD",
  "intro": "One paragraph summary of the whole map.",
  "essence": "One or two sentences.",
  "topThree": ["Finding one, with a short quote (03 H01)", "Finding two ...", "Finding three ..."],
  "chain": [
    { "step": "01", "text": "They already pay for ... (01 S03)" },
    { "step": "02", "text": "..." }
  ],
  "usp": "The USP in one line.",
  "topic": "The topic statement.",
  "offer": "The offer statement.",
  "fiveSecond": "The five-second test sentence.",
  "method": "How the research was done and which rules were followed.",
  "gaps": ["Sources used and not used ...", "URL re-check: 10 of 10 quotes found on the page on YYYY-MM-DD", "..."]
});
```

## data/00.js to data/09.js

```js
EmpathyMap.step({
  "id": "02",
  "status": "",
  "essence": "One or two sentences.",
  "topThree": ["Theme one (13 excerpts). \"Short quote\" (02 L01)", "...", "..."],
  "summary": ["One line per finding, citing quote IDs.", "Evidence limits: 44 excerpts from 43 speakers ..."],
  "sections": [
    { "heading": "How to read this", "text": "Plain text. Separate paragraphs with a blank line." }
  ],
  "themes": [
    {
      "title": "It acts inside my apps",
      "note": "Optional one-line note about the theme.",
      "quotes": [
        {
          "id": "L01",
          "text": "The verbatim quote, exactly as on the page.",
          "url": "The page URL",
          "platform": "Reddit r/smallbusiness",
          "author": "u/handle",
          "date": "YYYY-MM-DD",
          "context": "thread: the thread or review title; via browser, accessed YYYY-MM-DD (only when the page was read in a browser)"
        }
      ]
    }
  ],
  "table": {
    "columns": ["#", "Topic idea", "Category", "Evidence"],
    "rows": [["T1", "Topic", "Pain point", "03 H11, 04 W36"]]
  }
});
```

### The emotional layer

In `data/04.js` add `meanings`, one per want theme, and in `data/05.js` add `pains`, one per obstacle theme. `desire` and `obstacle` must equal the theme `title` exactly. `quotes` lists bare quote IDs like `"W03"`, without the step number, that already appear in the map. Set `inference` to `true` only when no quote states the feeling.

```js
  "meanings": [
    { "desire": "A business that runs without me", "meaning": "Family time and freedom: they want to be present at home without the shop falling apart.", "quotes": ["W03", "W07"], "inference": false }
  ],
```

```js
  "pains": [
    { "obstacle": "Everything runs through the owner", "pain": "Exhaustion and loneliness: nobody else can catch what breaks.", "quotes": ["O02", "O12"], "inference": false }
  ],
```

### data/05b.js (transformation)

```js
EmpathyMap.step({
  "id": "05b",
  "essence": "One or two sentences.",
  "transformation": {
    "from": { "situation": "Everything runs through me", "feeling": "Exhausted and alone", "quotes": ["O02", "O35"] },
    "to": { "situation": "I can take a Tuesday off and nothing breaks", "feeling": "Free, and proud of a business that works", "quotes": ["W03"] },
    "statement": "From \"everything runs through me\" to \"if I can take a Tuesday off and nothing breaks, that is success.\""
  },
  "sections": [],
  "themes": []
});
```

Put any quotes that are new in this step (IDs T01, T02 ...) in `themes`, like a research step. The overview shows the transformation at the top, so you don't repeat it in `map.js`.

### Notes

- Research steps (01 to 05) fill `themes` with every quote. `sections` holds "How to read this" and anything else worth saying.
- ICP (00) and the synthesis steps (07, 08, 09) leave `themes` empty and use `sections`. Step 08 can put its claims table in `table`; step 09 puts its topic list in `table`. `table` is optional everywhere.
- `status` is optional, for example "PROPOSED" on the ICP.
- Every quote ID is unique across the whole map.

## Marketing kit data files

The `/marketing` skill writes its own data files into the same `site/data/` folder. The site template ships the ten `marketing-*.html` shells, not these data files — a missing marketing data file renders a clean "Not built yet" notice.

| File | Page shell | Contents |
|---|---|---|
| `data/marketing.js` | loaded by all `marketing-*.html` | Kit overview & interview answers |
| `data/mk-mission.js` | `marketing-mission.html` | Mission statement (owner-facing) |
| `data/mk-pitch.js` | `marketing-pitch.html` | Elevator pitch |
| `data/mk-story.js` | `marketing-story.html` | Marketing story / About Us |
| `data/mk-cta.js` | `marketing-cta.html` | Call to action |
| `data/mk-icp.js` | `marketing-icp.html` | ICP description |
| `data/mk-journey.js` | `marketing-journey.html` | Buyer's journey (5 stages × 6 fields) |
| `data/mk-ad.js` | `marketing-ad.html` | Problem-aware ad copy |
| `data/mk-landing.js` | `marketing-landing.html` | Sales landing page (also builds `landing.html`) |
| `data/mk-social.js` | `marketing-social.html` | A week of social posts (7 posts) |
| `data/mk-emails.js` | `marketing-emails.html` | Email welcome sequence (3–5 emails) |

### Slot, citation, and flag rules

Every slot object has the shape:

```js
{ "slot": "PROBLEM", "text": "Plain text", "quotes": ["H04", "O02"], "flag": "" }
```

- `flag` is one of: `""` (backed by the cited map quotes), `"inference"`, `"from your answers"`, `"estimate"`, `"unproven"`.
- `quotes` must contain at least one bare quote ID that exists in the map (e.g. `"H04"`, no step prefix) unless `flag` is non-empty.
- `text` is never empty. A skipped interview answer uses `"[Not answered yet: <slot in plain words>]"` with `"flag": "unproven"` and `"quotes": []`.
- Any phrase inside quotation marks (`"..."`, `“...”`, `„…“`, `«…»`, `「…」`) in a marketing text field must appear verbatim in one of that item's cited quotes.
- In interview mode (`"source": "answers"`), items straight from an answer use `"flag": "from your answers"` and `"quotes": []`; derived items use `"flag": "inference"` and `"quotes": []`.

### data/marketing.js

```js
EmpathyMap.marketing({
  "business": "Business name",
  "audience": "Who they sell to",
  "offer": "One line offer",
  "contact": "How people contact you",
  "source": "map",
  "created": "YYYY-MM-DD",
  "answers": []
});
```

`source` is `"map"` or `"answers"`. In interview mode, `answers` records each question as it is answered: `[{ "key": "business", "question": "What is your business name?", "answer": "...", "skipped": false }]`.

### data/mk-*.js

Every deliverable file calls `EmpathyMap.marketingPage({ ... })` with common fields `{ "id": "<id>", "built": "YYYY-MM-DD", "intro": "Optional one line", "notes": ["Optional note"] }` plus the page-specific fields below:

- **`mission`** (`id: "mission"`): `slots` (`PROBLEM`, `AUDIENCE`, `DESIRE`, `EMPATHY`), `statement`.
- **`pitch`** (`id: "pitch"`): `slots` (`AUDIENCE`, `DESIRE`, `PROBLEM`, `SOLUTION`), `statement`.
- **`story`** (`id: "story"`): `slots` (`COMPANY`, `DESIRE`, `SOLUTION_NEED`, `PROBLEM`, `PAIN`, `FEAR`, `BELIEF`, `AUTHORITY_SOLUTION`), `statement`.
- **`cta`** (`id: "cta"`): `slots` (`RESULT`, `CONTACT`, `ACTION`, `DESIRE`, `PAIN`), `steps` (array of 3 strings), `statement` (closing line).
- **`icp`** (`id: "icp"`): `slots` (`NAME`, `GEO`, `AGE`, `INCOME`, `JOB`, `EXPERIENCE`, `SITUATION`, `PROBLEM`, `CONVERSION_INFO`), `statement`. Use `"flag": "estimate"` on `GEO`, `AGE`, and `INCOME` unless a quote states them.
- **`journey`** (`id: "journey"`): `stages` — array of exactly 5 objects in this order: `"Totally Unaware"`, `"Problem Aware"`, `"Solution Aware"`, `"Niche Aware"`, `"Offer Aware"`. Each object has `stage` plus 6 fields (`mindset`, `info`, `create`, `test`, `terms`, `where`), each `{ "text": "...", "quotes": ["..."], "flag": "" }`.
- **`ad`** (`id: "ad"`): `slots` (`PROBLEM`, `LOSS`, `PAIN`, `BELIEF`, `SOLUTION`), `statement`, `script` (the CTA script).
- **`landing`** (`id: "landing"`): `headline` (customer transformation, not a feature), `subhead`, `story` (array of paragraph strings), `proof` (array of bare quote IDs shown verbatim with platform only), `objections` (`[{ "stage": "...", "objection": "...", "answer": "...", "quotes": ["..."], "flag": "" }]`), `cta` (`{ "heading": "...", "steps": ["...", "...", "..."], "button": "..." }`), `form` (`{ "fields": [{ "name": "name", "label": "Your name", "type": "text" }], "button": "..." }`), `connectNote` (how to connect the form to a form service or email tool).
- **`social`** (`id: "social"`): `posts` — array of exactly 7 items: `[{ "day": 1, "stage": "Problem Aware", "text": "...", "quotes": ["..."], "flag": "" }]`.
- **`emails`** (`id: "emails"`): `emails` — array of 3 to 5 items: `[{ "n": 1, "stage": "Problem Aware", "subject": "...", "body": "...", "cta": "...", "quotes": ["..."], "flag": "" }]`. First email must be `"Problem Aware"`, last must be `"Offer Aware"`, and stages must never go backwards.
