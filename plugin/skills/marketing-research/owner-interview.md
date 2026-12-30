# The owner interview and the three perspectives

Use this when `/marketing-research` or `/marketing` starts a map. `/practice` and `/marketing-copy` read saved answers. No quick mode: research precedes the map, Offer, and Copy.

## When to run it

Run when `/marketing` or `/marketing-research` starts (menu option 1) and there is no `empathy-map/*/site/data/bj-01.js`. Skip and reuse answers if that map has `site/data/owner.js`. For an existing researched map without it, offer the interview once ("so every page can show what you said next to what your audience and competitors say"), then add the perspectives.

## The opening (say it as written)

> Awesome. I'm going to do a deep dive on your target audience and your industry to find out exactly what drives your customers. But first I need to interview you as the business owner so I know my research is accurate. Ready for a quick interview?

If yes, start question 1. If not, say in one line that each page compares their view with audience and competitors and research starts after the interview; wait. `skip` is allowed for any question.

## The questions

Ask ONE plain-language question per message, in order. These ask for the owner's view: don't correct or argue, and don't research before the interview ends.

| # | key | question |
|---|---|---|
| 1 | `audience` | Who is your ideal audience? |
| 2 | `know` | What do you already know about them: their day, their world, how they talk about the problem? |
| 3 | `target` | Who do you actually go after today with your marketing, if that's different? |
| 4 | `websites` | What is your business called, and what are its web addresses (site, social pages, listings)? |
| 5 | `offer` | What do you offer them? |
| 6 | `obstacle` | In your view, what's the big obstacle that keeps them from what they want? |
| 7 | `desire` | And what do they want most? |

One-line acknowledgement is fine ("Got it."). Don't add questions. Record answers; follow up only if empty or unreadable.

## Saving after every answer

- **After question 1**, make `<audience-slug>` from 2–5 lowercase ASCII words joined by hyphens (max 40 chars; `my-audience` if empty; append `-2`, `-3` if taken), create `empathy-map/<audience-slug>/`, unpack tools/template per `SKILL.md` "Unpack the template and tools", and write `site/data/owner.js`.
- **After every answer**, rewrite `site/data/owner.js` and `OWNER.md`; a later run resumes at the next question when fewer than 7 answers exist.
- `site/data/owner.js` (exact shape; strings stored verbatim with `JSON.stringify`):

```js
EmpathyMap.owner({
  "business": "Business name from question 4",
  "websites": ["The web addresses from question 4"],
  "created": "YYYY-MM-DD",
  "answers": [
    { "key": "audience", "question": "Who is your ideal audience?", "answer": "The owner's words", "skipped": false }
  ]
});
```

- `answers` holds all 7 table keys in order when complete. Skipped/empty replies use `"answer": "", "skipped": true`.
- `OWNER.md` mirrors owner.js: `# What you said · <business>`, `These are the owner's answers: the owner's view, not evidence.`, then each question as a `##` with its verbatim answer or `Skipped`. Regenerate; don't edit separately.
- When complete, go straight to research (`SKILL.md`, "How to run it"); `/marketing` then builds Offer/Copy from the map. Use `offer`/`websites` for what the business sells and `audience`/`target` for who to research. Research the category, never the owner brand or its sites as audience/competitor evidence.
- **Retired 10-question folders** (`site/data/marketing.js`, `"source": "answers"`): transfer shared answers (`audience`, `desire`, `problem`→`obstacle`, `offer`, business name), ask only missing questions, then research. Keep existing pages unchanged.

## The three perspectives on every research page

Every Buyer's Journey page (`bj-01`–`bj-14`) and Customer avatar (`av-01`) shows, in order:

1. **What you said**: the owner's view from the interview (`ownerView`).
2. **What your audience says**: the page's statement, verbatim audience quotes and blocks, exactly as before.
3. **What your competitors say**: how competitors describe and address this audience on this page's question (`competitorView`), with their quotes.

Then a short **Confirmation read** (`confirmation`) states where competitors confirm/contradict buyers and where the owner matches/misses; name the gaps plainly.

Write these after Competitive Analysis (`competitive.md`) so competitor views can cite `ca-*` quotes. Exact shapes: `data-format.md`.

- `ownerView`: `{ "text", "answerKeys" }`; 1–2 second-person sentences ("You said...") from those answers. Quote only their words; never cite quotes because owner views aren't evidence.
- `competitorView`: `{ "text", "quoteRefs", "flag" }`; frame the question with dated/URL-backed competitor-voice `ca-* Qnn` quotes. If needed text is missing, add/recheck/fingerprint it in its `ca-*` page first, following `browser-fallback.md` on fetch blocks. If competitors are silent, say so, use empty refs, and set the verdict `silent`.
- `confirmation.competitors`: `{ "verdict": "confirm | contradict | mixed | silent", "text" }`.
- `confirmation.owner`: `{ "verdict": "match | partial | miss | not-said", "text" }`; `not-said` only if all `ownerView` answers were skipped.

Which answers feed which page:

| Page | `answerKeys` |
|---|---|
| `av-01`, `bj-01` | `audience`, `target`, `know` |
| `bj-02`, `bj-03`, `bj-04`, `bj-13` | `desire` |
| `bj-05`, `bj-06`, `bj-07`, `bj-08` | `obstacle`, plus `know` when it speaks to the page |
| `bj-09`, `bj-10`, `bj-11` | `know`, `offer` |
| `bj-12`, `bj-14` | `offer`, `websites` |

In each `BUYERS-JOURNEY.md` section, mirror `### What you said`, `### What your competitors say`, and `### Confirmation read` (verdict then text) word for word from data.

## The business details (`data/business.js`)

The Business page (`business.html`) stores owner facts used by sales page/copy/posts. They are statements, never evidence; don't run a second interview. Its exact fields are below.

- **From the interview, never ask again.** On completion write `site/data/business.js` and `BUSINESS.md`: question 4's name and URLs sorted into `website`, `bookingUrl`, `landingUrl`, and `social` (booking/scheduling link → `bookingUrl`; profile/listing → `social`); question 5's `offerName` only if named.
- **One short batch, once, before any copy.** Before `/marketing` writes Offer or Marketing Copy, list only missing fields not in `skipped` in ONE message; say they may answer any or say skip:

> Before I write your sales page, share any missing details you'd like: [missing field names]. Answer any in one reply, or say skip.

  Save their words; unanswered/skipped fields are `""` and listed in `skipped`. Set `asked` to today. Never ask again after `asked` is set; update only on user-provided changes.
- **Never invent a detail.** No made-up phone, address, price, guarantee, qualification or link. Images are file paths inside the site folder (for example a file the owner put in `site/assets/`), never a web address.
- `site/data/business.js` (exact shape; strings verbatim with `JSON.stringify`; every field a string except `social`):

```js
EmpathyMap.business({
  "name": "", "website": "", "phone": "", "email": "", "contact": "", "address": "", "city": "", "serviceArea": "", "hours": "",
  "license": "", "ownerName": "", "ownerTitle": "", "offerName": "", "offerPrice": "", "guarantee": "", "cta": "",
  "landingUrl": "", "bookingUrl": "", "social": [{ "label": "Instagram", "url": "the profile link" }], "logo": "", "photo": "",
  "skipped": ["license"], "asked": "YYYY-MM-DD", "updated": "YYYY-MM-DD", "note": ""
});
```

- `BUSINESS.md` mirrors `business.js`: `# Business · <name>`, `These are the owner's statements, not evidence.`, then each Business-page field as a `##` and its value (`Skipped`/`Not given yet` if empty; social as `- <label>: <url>`). Regenerate; don't edit separately.
