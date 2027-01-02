# Marketing messaging and sales-page method

Use this before writing Marketing messaging or Website sales-page content. `../marketing-research/data-format.md` owns IDs and schemas; the source map below connects each claim to research or owner facts.

## Human critic pass (all generated copy)

Before saving copy, take a human critic's perspective and ask, **“How would a real person object to this copy?”** Read it aloud; rewrite until it sounds human. Remove list-dumping, stacked audience types or traits, robotic phrasing, and jargon; name who the business helps once, in the plain words a customer would use about themselves. Fill templates in order but smooth their joins; never repeat a phrase, and pick the strongest feeling instead of listing three. Keep every surviving claim grounded and honest. Apply this to `/marketing-copy`, all Marketing messaging, Website copy, and social posts.

## Marketing messaging pages

Use saved `map.js`, `business.js`, buyer/prospect quotes, and the page contracts in `data-format.md`. Never turn owner answers into research evidence. If a business detail or commitment is not owner-confirmed, mark it for confirmation rather than stating it as fact.

### Mission statement (`mc-mission`)

- **Question:** `Why does this business exist, in the customer's words?`
- **Owner-facing only:** this is for the business owner, not for customers.
- **`statement.text`:** fill the workbook template: “A world without (PROBLEM). One day (AUDIENCE) will get (DESIRE). (EMPATHY) so they can achieve (DESIRE).” Reword the second DESIRE; never repeat it.
- Use the `Slots` fields/labels defined in `../marketing-research/data-format.md`.

### Elevator pitch (`mc-pitch`)

- **Question:** `How do you explain what you do in one sentence?`
- **`statement.text`:** “I help (AUDIENCE) get (DESIRE) without (PROBLEM) by (SOLUTION).” Keep it to one breath (about 25 words): AUDIENCE is one plain group, never a list; SOLUTION is everyday language and agrees with the confirmed business facts and `wb-sales`.

### Marketing story (`mc-story`)

- **Question:** `What story earns trust?`
- **`statement.text`:** fill the workbook: “At (COMPANY), we know you want (DESIRE). In order to do that, (SOLUTION NEED). The problem is (PROBLEM). Which makes you feel (PAIN). Nobody wants to (FEAR). We believe (BELIEF). Which is why we (AUTHORITY / SOLUTION).” Use owner-stated company facts and research-backed buyer language.

### Call to action (`mc-cta`)

- **Question:** `What are the three simple steps to get started?`
- **`statement.text`:** fill the workbook in plain language: result, how to contact the business, the next action, and the buyer's desired outcome without the pain they described.
- Use the exact `steps` and `Slots` blocks from `data-format.md`; show three simple actions and match the real contact path in `business.js` and `wb-sales`.

### Buyer's journey messaging (`mc-journey`)

- **Question:** `What do they think and need at each of the five stages?`
- **`statement.text`:** one sentence summarizing how messaging shifts from unaware recognition to a clear next step.
- Use the exact five `fields` blocks, stage order, and labels in `data-format.md`. For each stage, write its actual mindset/doubts, one next truth or proof, tailored stories/guides/demos, testable hooks/angles, audience wording, and places they spend time.

### Story ads (`mc-story-ads`)

- **Question:** `Which story ads move them from cold to hot?`
- **`statement.text`:** explain how cold value earns permission for useful warm help and a clear hot next step.
- Earn permission at each stage; don't pitch cold strangers. Open each script and short copy on a vivid, concrete quote-grounded moment, not a slogan. Name the real enemy (broken workflow, hidden second shift, lock-in, leaky process), never blame the buyer, and contrast the old way with the relieving new mechanism.
- Use the exact page shape in `data-format.md`: one `The slice` fields block and three stage cards, each with 1–2 `Script` cards and one `Short copy`. Cold gives value only; warm offers useful help with an insight-to-resource bridge; hot uses confirmed owner details and the offer in `wb-sales`, then ends with a natural CTA. Mark unstated terms for confirmation.
- In map mode every card has non-empty `quoteRefs` to buyer/prospect evidence supporting its moment, enemy, and desire.

### A week of posts (`mc-posts`)

- **Question:** `What seven posts, one per format, speak to them?`
- **`statement.text`:** one sentence naming the week's prevailing-knowledge myths and audience.
- Fill slots from the map (buyer/prospect quotes for pain and objections) and owner facts. Owner qualifications, numbers, clients, struggles, stories, and milestones use `[Confirm before publishing: ...]` unless the owner stated them. The exact seven-post contract is in `data-format.md`.
- **Formats** (`EmpathySiteKit.POST_FORMATS`; each post lists its `parts` in exactly this order):
  1. **7-Question post** (`seven-question`): store/show `outline`: audience want; wrong prevailing knowledge; why wrong; objection exchange (their words, then a line starting `Yea but`); proper solution; benefits/desires; CTA. Then parts in order: `hook` (bold promise/contrarian claim); `credibility` (owner-supplied only); `problem` (research-grounded want and problem); `fix` (2–4 CAPS words, own line); `benefits` (2–4 benefit lines each with one-line elaboration); `perfect-for`; `spacer` (lines of `.`); `switch` (three short headings with 2–4 lines each); `close` (casual + CTA).
  2. **I had it backwards** (`backwards`): parts `hook`; owner-supplied `authority`; owner-supplied or marked `struggle`; `turning-point`; `reveal`; `prevailing` (what “they” tell you plus a blunt warning containing `RUN`); `instead`; `cta` (offer help in comments or send a resource).
  3. **Problem / Solution / Story** (`problem-solution-story`): `lesson`; `rollback` exactly `Let's roll back the clock..`; `moment` (specific early mistake ending in someone else's punchline; owner story or marker); `realization`; `from-then` (what the business now does differently, tied to its real work).
  4. **Here's exactly how I do it** (`tactical`): `hook`; `why-fail`; paired `wants` / `DO NOT want` lists; `process` (numbered 4–6 steps, include `I'll break this down in a minute` and explain a key step); `signoff` (sign-off and engagement-twist `P.S.`).
  5. **If you had to...** (`question-hook`): `hook` stakes question; 2–3 research-based bad-option `questions`; short `principle` lines; bold comment-invitation `ask`.
  6. **Life-update proof** (`life-update`): `headline` owner milestone (supplied or marker); 3–6 short `story` lines showing method's result (marker unless supplied); reflective `close`, no CTA or a soft CTA.
- **Voice checklist:** one sentence per line, blank lines between; max 2 sentences/paragraph, mostly short. Use spoken punctuation (`..`, `…`), max 2 fillers (`Haha`, `Yea`, `Ok`, `lol`) per post, one spoken aside, and a casual sign-off. Posts may style a hook and one key reveal in Unicode math sans-serif bold/italic. Use concrete research/owner specifics only; admit struggle before advising; blame prevailing knowledge, never the reader. Avoid em/en dashes used as dashes, AI tells, tidy recap lines, more than one emoji, or more than three hashtags; hashtags go only on the final line. Cite quotes behind pain/objections in `quoteRefs` and notes, never in post text.

## Website sales page (`wb-sales`)

`wb-sales.js` is the only current source for the full primary sales-page copy and wireframe. Keep its complete `landing` object and `sections[]` together, using the frozen section IDs and order in `data-format.md`. Do not create a separate sales-page source.

Write the page in one continuous flow: clear headline/subhead; buyer-grounded opening; honest cost of inaction; market gap; better way; offer clarity; concrete benefits; full confirmed value stack and CTA; real deliverables; three-step plan; optional repeated offer; confirmed guarantee; optional real urgency; answers to 3–5 map-based objections; a closing letter in the owner's voice; and the final offer/CTA. Do not use fake scarcity, manufactured proof, or unsupported terms. Every quote, Imagine line, benefit, feature, plan step, and FAQ answer keeps its own exact `quoteRefs`; explain any unsupported owner claim as needing confirmation. Pull quotes use role-only attribution. Use `business.js` for owner-confirmed contact, price, guarantee, timeline, credentials, and policies. Never claim a promise, result, price, or detail the owner did not provide.

`wb-home` and `wb-services` may reuse the sales page's FAQ, features, and clarity; reference the canonical parts in `frame.reuse` or `from` instead of rewriting conflicting terms. `sm-strategy` S7 points to `wb-sales`.

## Slot-to-source map

Trace each field, block, and buyer claim to exact `quoteRefs`. Keep retired answer-mode pages unchanged; build new pages from the saved map. Owner facts come from `owner.js`/`business.js`; flags are `from your answers`, `inference`, `estimate`, and `unproven`.

| Page / content | Source IDs |
|---|---|
| `mc-mission`: problem, audience, desire, empathy | `bj-01`, `bj-03`–`bj-06`, `bj-12`–`bj-14`, `map.js` |
| `mc-pitch`: audience, desire, problem, solution | `map.js`, `business.js`, `bj-03`–`bj-06`, `bj-12`, `bj-14`, `wb-sales` |
| `mc-story`: company, desire, solution need, problem, pain, fear, belief, authority | `map.js`, `business.js`, `bj-03`–`bj-08`, `bj-12`–`bj-14`, `wb-sales` |
| `mc-cta`: result, contact, action, desire, pain, three steps | `business.js`, `bj-03`–`bj-07`, `bj-13`, `bj-14`, `wb-sales` |
| `mc-journey`: mindset, proof, content, terms, channels | `bj-01`–`bj-14`, `ca-01`–`ca-08`, `map.js`, `business.js`, `wb-sales` |
| `mc-story-ads`: focused slice, low-risk ask, exchange, stage scripts | `map.js`, `business.js`, `bj-11`, `bj-12`, `bj-14`, `ca-03`–`ca-07`, `wb-sales` |
| `mc-posts`: myths, objections, pain, questions, fixes, process, benefits, CTA | `bj-01`–`bj-14`, `ca-*`, `map.js`, `business.js`, `bj-14`, `wb-sales`, `mc-cta` |
| `wb-sales`: sales letter, terms, contact, offer, proof and FAQs | `bj-*`, `ca-*`, `map.js`, `business.js`, relevant `mc-*` |

## Markdown mirror

Write `MARKETING-COPY.md` in the map folder for current Marketing messaging only. Skip an existing mirror unless refresh is approved and `.bak` exists. Keep its statements, evidence, deliverables, exploratory angles, owner-confirmation markers, and notes consistent with source pages.
