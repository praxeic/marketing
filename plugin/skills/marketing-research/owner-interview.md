# The owner interview and the three perspectives

The single rule for how `/marketing-research` and `/marketing` start a new map, and for the three perspectives every research page shows. `/practice` and `/marketing-copy` read the saved answers. There is no quick mode: no map is built, and no Offer or Marketing Copy is written, without the research.

## When to run it

Run the interview when the user starts `/marketing` or `/marketing-research` (menu option 1) and no research exists yet: no `empathy-map/*/site/data/bj-01.js`. Skip it when `site/data/owner.js` already exists for that map; reuse those answers. When an existing map has research but no `site/data/owner.js`, offer the interview once ("so every page can show what you said next to what your audience and competitors say"), then add the three perspectives to its pages.

## The opening (say it as written)

> Awesome. I'm going to do a deep dive on your target audience and your industry to find out exactly what drives your customers. But first I need to interview you as the business owner so I know my research is accurate. Ready for a quick interview?

If they say yes (or anything like it), start question 1. If they would rather not, say in one line that every research page compares their view with what their audience and competitors say, so the research starts after the interview, and wait. A reply of `skip` to any single question is fine.

## The questions

Ask ONE question per message, in this order, in plain words. These ask for the owner's own view, not research, so never correct or argue with an answer and never research before the interview ends.

| # | key | question |
|---|---|---|
| 1 | `audience` | Who is your ideal audience? |
| 2 | `know` | What do you already know about them: their day, their world, how they talk about the problem? |
| 3 | `target` | Who do you actually go after today with your marketing, if that's different? |
| 4 | `websites` | What is your business called, and what are its web addresses (site, social pages, listings)? |
| 5 | `offer` | What do you offer them? |
| 6 | `obstacle` | In your view, what's the big obstacle that keeps them from what they want? |
| 7 | `desire` | And what do they want most? |

A one-line acknowledgement before the next question is fine ("Got it."). Never add a question. Record what they say; ask a follow-up only when an answer is empty or unreadable.

## Saving after every answer

- **After question 1**, compute `<audience-slug>` from the audience in two to five words (lowercase ASCII words joined by hyphens, for example `independent-coffee-shop-owners`, at most 40 characters, `my-audience` if empty; append `-2`, `-3` when the folder is taken), create `empathy-map/<audience-slug>/`, unpack the tools and the site template (see "Unpack the template and tools" in `SKILL.md`), and write `site/data/owner.js`.
- **After every answer**, rewrite `site/data/owner.js` and `OWNER.md` so stopping mid-interview loses nothing. A later run that finds fewer than 7 answers resumes at the next question.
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

- `answers` holds all 7 keys in table order once the interview is done. A skipped or empty reply is `"answer": "", "skipped": true`.
- `OWNER.md` is the plain-text mirror: a `# What you said · <business>` title, the line `These are the owner's answers: the owner's view, not evidence.`, then each question as a `##` heading with the answer verbatim (or `Skipped`). Regenerate it from `owner.js`; never edit it separately.
- When the interview ends, continue straight into the research (`SKILL.md`, "How to run it"). `/marketing` continues there too, then builds Offer and Marketing Copy from the finished map. Use the answers for the research brief: `offer` and `websites` say what the business sells, `audience` and `target` say who to research. Research the category, never the owner's own brand, and never quote the owner's own websites as audience or competitor evidence.
- **Older folders from the retired 10-question interview** (`site/data/marketing.js` with `"source": "answers"`): copy the answers it shares into `owner.js` (`audience` to `audience`, `desire` to `desire`, `problem` to `obstacle`, `offer` to `offer`, the business name into `business`), ask only the missing questions, then run the research. Keep its existing pages as they are.

## The three perspectives on every research page

Every Buyer's Journey page (`bj-01`..`bj-14`) and the Customer avatar (`av-01`) shows, in order:

1. **What you said**: the owner's view from the interview (`ownerView`).
2. **What your audience says**: the page's statement, verbatim audience quotes and blocks, exactly as before.
3. **What your competitors say**: how competitors describe and address this audience on this page's question (`competitorView`), with their quotes.

Then a short **Confirmation read** (`confirmation`): where competitors confirm or contradict the audience, and where the owner's view matches or misses. The gaps are the insight, so name them plainly.

Write these after Competitive Analysis (`competitive.md`), because the competitor side cites `ca-*` quotes. Page fields (exact shapes are in `data-format.md`):

- `ownerView`: `{ "text", "answerKeys" }`. One or two sentences in second person ("You said...") from the answers in `answerKeys`. Quote the owner only with words from their answers. Never cite a quote here: the owner's view is never evidence.
- `competitorView`: `{ "text", "quoteRefs", "flag" }`. How competitors frame this page's question, citing `ca-* Qnn` competitor-voice quotes (each has its source URL and date). If a competitor line you need is not saved yet, add it to the matching `ca-*` page first (verbatim, re-checked, fingerprinted, following `browser-fallback.md` when a fetch is blocked), then cite it. When no competitor addresses the question, write that, leave `quoteRefs` empty and use the `silent` verdict.
- `confirmation.competitors`: `{ "verdict": "confirm | contradict | mixed | silent", "text" }`.
- `confirmation.owner`: `{ "verdict": "match | partial | miss | not-said", "text" }`; `not-said` only when every answer behind `ownerView` was skipped.

Which answers feed which page:

| Page | `answerKeys` |
|---|---|
| `av-01`, `bj-01` | `audience`, `target`, `know` |
| `bj-02`, `bj-03`, `bj-04`, `bj-13` | `desire` |
| `bj-05`, `bj-06`, `bj-07`, `bj-08` | `obstacle`, plus `know` when it speaks to the page |
| `bj-09`, `bj-10`, `bj-11` | `know`, `offer` |
| `bj-12`, `bj-14` | `offer`, `websites` |

Add each page's three perspectives to its section in `BUYERS-JOURNEY.md` under `### What you said`, `### What your competitors say` and `### Confirmation read` (verdict word, then text), word for word as in the data.

## The business details (`data/business.js`)

The Business page (`business.html`) holds the owner's own facts so the sales page, the copy and the posts come out ready to use: name, website, phone, email, address, city or service area, hours, license or qualifications, offer name and price, guarantee, landing and booking page links, social profiles, logo and photo paths, and the primary call to action. They are the owner's statements, shown as such, never evidence. There is no second interview.

- **From the interview, never asked again.** When the interview ends, write `site/data/business.js` and `BUSINESS.md`: `name` from question 4, the addresses from question 4 sorted into `website`, `bookingUrl`, `landingUrl` and `social` (a booking or scheduling link is `bookingUrl`; a social profile or listing goes in `social`), and `offerName` from question 5 only if the owner named the offer.
- **One short batch, once, before any copy.** Before `/marketing` writes Offer or Marketing Copy, list only the fields that are still missing and not in `skipped`, in ONE message, and say they can answer any of them or say skip:

> Before I write your sales page, a few business details so it's ready to publish. Answer any you like in one reply, or say skip: [only the missing ones, for example: phone, email, booking or appointment page, hours, your city or service area, license or qualifications, your name and title, offer name and price, any guarantee, the one thing a reader should do (call, book, buy), logo or photo file in the site folder].

  Save what they give in their words; every field they skip or leave out is `""` and listed in `skipped`. Set `asked` to today. Once `asked` is set, never ask again; update a field only when the user gives it.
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

- `BUSINESS.md` is the plain-text mirror: a `# Business · <name>` title, the line `These are the owner's statements, not evidence.`, then each field label from the Business page as a `##` heading with its value (`Skipped` or `Not given yet` when empty; social profiles as `- <label>: <url>` lines). Regenerate it from `business.js`; never edit it separately.
