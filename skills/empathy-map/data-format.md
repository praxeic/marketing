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
