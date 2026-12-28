# Offer and Marketing Copy Method

Read this before writing `data/marketing.js`, any `data/of-*.js` or `data/mc-*.js` file, `OFFER.md`, `MARKETING-COPY.md`, or `landing.html`. For the exact JavaScript envelope and block schemas, read `../empathy-map/data-format.md`.

## Shared page envelope and rules (every `of-*` and `mc-*` page)

Every file in `site/data/of-*.js` and `site/data/mc-*.js` makes one `EmpathyMap.page({...});` call using plain text only (no HTML, no Markdown inside JSON strings):

- `id`: exact page ID (`of-01`..`of-03`, `mc-mission`..`mc-emails`, including `mc-page-review`)
- `built`: `"YYYY-MM-DD"`
- `source`: `"derived"` in map mode; `"answers"` in interview mode
- `statement`: `{ "text": "ONE clear sentence answering the page question, tailored to this business's industry and offer.", "flag": "" }` (in interview mode, set `flag` to `"from your answers"` or `"inference"`, or `"unproven"` if required answers were skipped)
- `quotes`: `[]` (own quotes; Offer and Marketing Copy pages cite quotes from research pages via `quoteRefs` instead of copying them)
- `quoteRefs`: cross-page quote references formatted `"<pageId> Q01"` (for example `["bj-05 Q01", "bj-14 Q02"]`). Required to have at least one valid reference in map mode (unless `statement.flag` is `"unproven"`). Set to `[]` in interview mode.
- `answerKeys`: `[]` in map mode. In interview mode, list every question key from `data/marketing.js` `answers` that fed this page (at least 1 key).
- `explore`: **1 to 3 items**, each `{ "text": "Focused adjacent angle hinted at by the evidence", "quoteRefs": [] }`. Rendered automatically under `"Worth exploring"` with the label `"Exploratory: not proven yet"`. Keep them sharp and relevant — never a rabbit hole.
- `blocks`: structured content using **only** the 6 block types (`text`, `fields`, `list`, `cards`, `steps`, `table`).
- `notes`: plain-language notes on evidence limits, missing research pages (for instance when `ca-*` pages have not been built yet), or assumptions.

### `data/marketing.js`

```js
EmpathyMap.marketing({
  "business": "Business name",
  "audience": "Who they sell to",
  "industry": "Industry in plain words",
  "offer": "Core offer in one line",
  "contact": "How people get in touch",
  "source": "map",
  "created": "YYYY-MM-DD",
  "areas": {
    "offer": "One-line summary of the core offer and mechanism.",
    "copy": "One-line summary of the messaging angle and sales flow."
  },
  "answers": []
});
```

### Evidence, flag, and honesty rules

- **Allowed `flag` values anywhere:** `""`, `"inference"`, `"from your answers"`, `"estimate"`, `"unproven"`.
- **Never-empty rule:** never leave any statement, field, card, step, or item text empty. When an interview question was skipped, write `"[Not answered yet: <missing detail in plain words>]"` with `"flag": "unproven"`.
- **Inline citations:** write `(bj-05 Q01)` or `(ca-04 Q02)` in prose to link directly to that quote.
- **Verbatim quoted phrases:** any phrase wrapped in `"..."`, `“...”`, `„…“`, `«…»`, or `「…」` in any text field MUST appear verbatim inside a quote cited by that item or page (own `quotes`, page `quoteRefs`, or item `quoteRefs`), compared after Unicode NFC normalization, whitespace collapsing, and converting curly apostrophes to straight apostrophes. Never leave an odd count of straight double quotes (`"`) in any text field. Keep non-English quotes in their original language.
- **Evidence is buyer voice.** Every quote you cite as evidence (page `quoteRefs`, `landing.proof`, landing section `quoteRefs`, `landing.objections[].quoteRefs`) must be a `buyer` or `prospect` quote: first-person words of someone in the audience. Never use a `competitor` quote, a journalist's narration, an editorial line, or vendor, consultant, or blog advice as proof of what buyers think. A `competitor` quote may be cited only in an item's own `quoteRefs` (or an `explore` item) as competitor context, for example where competitors advertise. If too few buyer-voice quotes back a page, cite fewer and flag the statement rather than padding it.
- **Confirm before publishing.** Never state a guarantee, risk reversal, trial, price, timeframe, contract or cancellation term, feature, or policy the user did not give you (in `data/marketing.js` `business`, `offer`, `contact`, or `answers`). Write it as a suggestion inside `[Confirm before publishing: <suggestion>]`, for example `[Confirm before publishing: a four-week trial, cancel anytime]`. Never put `]` inside the marker. Use the identical marker in the site data, in `OFFER.md` / `MARKETING-COPY.md`, and in `landing` data (so `landing.html` shows it too); the site renders it as a highlighted `confirm-before-publishing` span. The validator fails commitment words outside a marker unless they appear in the user's own words.
- **Counts come from the data.** Any count in `notes` (quotes cited, pages used) is written from the finished data, never estimated beforehand.
- **No invented numbers or fake proof:** outside a verbatim quoted phrase from a cited quote, never write percentages, multipliers, currency amounts, or customer/client/people/user counts. Never invent testimonials, reviews, or contact details.
- **Transformation-first headlines:** lead with who the customer becomes or what changes in their life/work, never a feature list.
- **Tailor every page:** anchor every sentence in this specific business's industry, audience, and offer — never generic marketing boilerplate.

### Quick reference: research pages that feed `/marketing`

| ID | Research page | What it supplies |
|---|---|---|
| `bj-01` | Audience profile | Demographic, geographic, psychographic, financial profile; self-identity |
| `bj-02` | Surface desire | What they say they want; #1/#2 search keywords |
| `bj-03` | Who they want to become | Identity shift and desired feeling; magic-wand payoff |
| `bj-04` | The transformation | Before-to-after transformation in their words; #1/#2 results |
| `bj-05` | The obstacle | Core roadblock and real enemy preventing the transformation |
| `bj-06` | How it feels, how long | Emotional pain, vivid day-in-the-life moments, duration stuck |
| `bj-07` | Why now | Urgency triggers in their own words |
| `bj-08` | Cost of inaction | Fear and stakes at 6 months and 6 years |
| `bj-09` | What they spend on now | Current spend, workarounds, existing budget categories |
| `bj-10` | What they love | Features, experiences, and moments they already value |
| `bj-11` | What they hate | Frustrations, broken promises, lock-in, and hidden costs |
| `bj-12` | Market gap | How competing options fail to deliver the real transformation |
| `bj-13` | What they actually want | Deeper core desire under the surface ask |
| `bj-14` | Our USP | How this business delivers the transformation when nobody else can |
| `ca-01` | Competitors | Named competitors and their assumptions about the audience |
| `ca-02` | Social by stage | What competitors post at each awareness stage |
| `ca-03` | Hooks and angles | Proven hooks/angles in the market and overused angles to beat |
| `ca-04` | Ad words by stage | Verbatim competitor ad phrasing by awareness stage |
| `ca-05` | Their offers | Competitor offers, terms, and gaps your focused slice beats |
| `ca-06` | Funnels mapped | Competitor funnel steps and friction points |
| `ca-07` | Scroll-stopping media | Visual/story formats that earn attention in this category |
| `ca-08` | Distribution channels | Exact platforms and communities where buyers already gather |

---

## Area 3: OFFER (3 pages — build these first)

Build `of-01`, `of-02`, and `of-03` before Marketing Copy so every ad, email, and landing page pulls from one consistent offer.

### Design principles for any industry's offer

Apply these principles generically to whatever business and industry the user runs:
- **One focused slice, not the whole suite:** carve out the single highest-relief, easiest-to-deliver slice of the solution that solves the loudest obstacle first, rather than pitching an overwhelming all-in-one package.
- **Low-risk, real ask:** lower the barrier with a concrete, believable starting path — such as a no-cost setup, a time-boxed pilot, a capped small cohort, or a short reviewed application instead of an open sales calendar. Unless the user already told you the terms, propose them as `[Confirm before publishing: ...]` suggestions, never as fact.
- **Honest exchange:** be plain about what both sides give — real use and candid feedback, with a testimonial only if it genuinely works. Never fabricate testimonials or promise guaranteed numbers. The exchange terms are a suggestion to confirm unless the user stated them.
- **Customer stays in control:** suggest how the customer keeps control (for example no lock-in and an easy exit), as a `[Confirm before publishing: ...]` suggestion unless the user stated it.

### 1. Core offer (`data/of-01.js`, `offer-01-statement.html`)

- **Question:** `What do we offer, by what mechanism, and how does it work?`
- **`statement.text`:** ONE clear sentence combining what we offer, the mechanism that makes it work, and the customer outcome, tailored to this industry and audience (the Power Offer "Offer" step).
- **Required blocks:**
  1. `fields` block with **exact labels**:
     - `Offer` — the concrete focused slice being offered, plus its suggested low-risk ask, honest exchange, and customer control, each inside `[Confirm before publishing: ...]` unless the user stated it.
     - `Mechanism` — the distinct new method or vehicle that overcomes the market gap (`bj-12`) where existing options fail.
     - `How it works` — plain-language walkthrough of what happens step by step once someone says yes.
  2. `text` block with **exact heading** `"Big Domino"`:
     - Fill the Offer Crafting Big Domino belief statement for this business:
       > "If I can make (AUDIENCE) believe the only way to get (DESIRED RESULT) is through (NEW METHOD / MECHANISM), and the only way to do that is through (OUR OFFER / PRODUCT), then every other objection falls away."
     - Make every slot concrete and specific to this business so the statement names the exact belief that unlocks the sale.

### 2. Headlines and benefits (`data/of-02.js`, `offer-02-building-blocks.html`)

- **Question:** `What headlines, benefits and calls to action sell it?`
- **`statement.text`:** ONE sentence naming the primary transformation promise and angle that ties the headlines, benefits, and CTAs together.
- **Required blocks:**
  1. `fields` block with **exact heading** `"Headline variables"`, containing all 12 items with **exact labels**:
     - `Audience` — who the buyer calls themselves (`bj-01` / Q2)
     - `#1 keyword` — top phrase they use for their goal or category (`bj-02`, `bj-04`, `ca-04`)
     - `#2 keyword` — second high-signal phrase from their vocabulary (`bj-02`, `bj-05`, `bj-13`)
     - `What you sell` — plain-language name of the focused offer (`of-01`, Q8)
     - `What it is` — simple category/format of the deliverable (`of-01`, Q8/Q9)
     - `Curiosity word` — a fresh, grounded label for the mechanism that sparks interest without hype (`bj-14`, `of-01`, `ca-03`)
     - `#1 result` — primary concrete transformation they want (`bj-04`, `bj-13`, Q3)
     - `#2 result` — secondary payoff they care about (`bj-03`, `bj-04`, Q3)
     - `Magic-wand payoff` — who they become and how it feels once solved (`bj-03`, `bj-04`, Q3)
     - `Pain to avoid` — the daily drain, annoyance, or waste they want gone (`bj-05`, `bj-06`, `bj-11`, Q4/Q5)
     - `Roadblock (even if...)` — the constraint they think stops them, written as `"even if..."` (`bj-05`, `bj-06`, `bj-11`, Q4)
     - `Timeframe` — honest qualitative horizon for the first win (`bj-07`, `bj-08`, Q3/Q9; never invent numeric guarantees; flag `"estimate"` or `"inference"` when inferred)
  2. `list` block with **exact heading** `"Headlines"`: **8 to 10 items**, each with `tag` set to `"hot"`, `"warm"`, or `"cold"`. **All three tags MUST be present.** Compose headlines from the 12 variables above, always transformation-first:
     - `cold` (2–4 headlines): lead with `Pain to avoid`, `Magic-wand payoff`, `#1 result`, or `Curiosity word` + `Roadblock (even if...)` — zero product jargon.
     - `warm` (2–4 headlines): pair `#1 result` with `Curiosity word` or `What it is` plus `Roadblock (even if...)` to contrast the new mechanism against old frustrations.
     - `hot` (2–4 headlines): pair `Audience`, `What you sell`, `#1 result` / `#2 result`, `Timeframe`, and the low-risk starting slice.
  3. `list` block with **exact heading** `"Benefits"`: **at least 3 items** (recommended 4–6), each turning a part of the mechanism into a felt customer win backed by `quoteRefs` or `flag`.
  4. `list` block with **exact heading** `"Calls to action"`: **at least 3 items** (recommended 3–5) that **sound like a text to a friend** — short, natural, low-pressure conversation starters tailored to the business's real contact path (never stiff corporate button copy or pushy slogans).

### 3. Offer drop (`data/of-03.js`, `offer-03-offer-drop.html`)

- **Question:** `What three messages introduce the offer?`
- **`statement.text`:** ONE sentence explaining how these three short messages open a low-pressure conversation that leads with value and keeps the prospect in control.
- **Required block:**
  - `cards` block with **exactly 3 items**, titles **exactly**:
    1. `"1. Offer drop"` — conversational message covering all six beats in order: **intro** (warm, human opener), **rapport** (recognition of their exact situation), **headline** (transformation-first line from `of-02`), **benefits** (2–3 tight wins from `of-02`), **offer** (the focused slice + low-risk ask + honest exchange from `of-01`), and **CTA** (a friend-text ask from `of-02`).
    2. `"2. Value drop"` — a standalone useful gift, quick check, template, or fix they can apply in **under 5 minutes** to relieve part of their obstacle right now, with zero pitch.
    3. `"3. Qualification question"` — **one easy yes/no question** checking whether the problem is active for them right now, worded so saying **"no" leaves them completely in control** with zero guilt or pressure.

---

## Area 4: MARKETING COPY (10 pages + `landing.html`)

### 4. Mission statement (`data/mc-mission.js`, `copy-mission.html`)

- **Question:** `Why does this business exist, in the customer's words?`
- **Owner-facing only:** this is for the business owner, not for customers.
- **`statement.text`:** filled workbook template:
  > "A world without (PROBLEM). One day (AUDIENCE) will get (DESIRE). (EMPATHY) so they can achieve (DESIRE)."
- **Required block:** `fields` block with **exact heading** `"Slots"`, containing 4 items with labels `PROBLEM`, `AUDIENCE`, `DESIRE`, `EMPATHY`.

### 5. Elevator pitch (`data/mc-pitch.js`, `copy-pitch.html`)

- **Question:** `How do you explain what you do in one sentence?`
- **`statement.text`:** filled workbook template:
  > "I help (AUDIENCE) get (DESIRE) without (PROBLEM) by (SOLUTION)."
- **Required block:** `fields` block with **exact heading** `"Slots"`, containing 4 items with labels `AUDIENCE`, `DESIRE`, `PROBLEM`, `SOLUTION`.

### 6. Marketing story (`data/mc-story.js`, `copy-story.html`)

- **Question:** `What story earns trust?`
- **`statement.text`:** filled workbook template:
  > "At (COMPANY), we know you want (DESIRE). In order to do that, (SOLUTION NEED). The problem is (PROBLEM). Which makes you feel (PAIN). Nobody wants to (FEAR). We believe (BELIEF). Which is why we (AUTHORITY / SOLUTION)."
- **Required block:** `fields` block with **exact heading** `"Slots"`, containing 8 items with labels `COMPANY`, `DESIRE`, `SOLUTION_NEED`, `PROBLEM`, `PAIN`, `FEAR`, `BELIEF`, `AUTHORITY_SOLUTION`.

### 7. Call to action (`data/mc-cta.js`, `copy-cta.html`)

- **Question:** `What are the three simple steps to get started?`
- **`statement.text`:** filled workbook template:
  > "Here's how to (RESULT): 1. (contact) 2. (action to get results) 3. (enjoy the desire). So, (contact), and get (RESULTS), so that you can (DESIRE) without (PAIN)."
- **Required blocks:**
  1. `steps` block with **exactly 3 items** (each with `label`, `text`, `flag`, `quoteRefs`) laying out the three simple steps to start.
  2. `fields` block with **exact heading** `"Slots"`, containing 5 items with labels `RESULT`, `CONTACT`, `ACTION`, `DESIRE`, `PAIN`.

### 8. Buyer's journey messaging (`data/mc-journey.js`, `copy-journey.html`)

- **Question:** `What do they think and need at each of the five stages?`
- **`statement.text`:** ONE sentence summarizing how messaging shifts from unaware recognition to a clear offer across the five stages.
- **Required blocks:** **5 `fields` blocks**, whose headings are the exact 5 awareness stages in this exact order:
  1. `Totally Unaware`
  2. `Problem Aware`
  3. `Solution Aware`
  4. `Niche Aware`
  5. `Offer Aware`
- Every one of the 5 `fields` blocks MUST contain **6 items** with **exact labels**:
  - `Mindset` — where they are mentally and the doubts/objections they hold
  - `Info they need` — the single next truth or proof point that moves them forward
  - `Content to create` — specific stories, guides, or demonstrations tailored to this stage
  - `Content to test` — concrete hooks, angles, or lead magnets to test first
  - `Key terms` — exact words and phrases the audience uses at this stage
  - `Where to advertise` — specific communities, platforms, and channels where they spend time

### 9. Story ads funnel (`data/mc-story-ads.js`, `copy-story-ads.html`)

- **Question:** `Which story ads move them from cold to hot?`
- **`statement.text`:** ONE sentence explaining how this three-stage story-ad sequence earns permission from cold value to warm lead magnet to hot offer.
- **Core method (encode for ANY industry):**
  - Each stage earns permission for the next; never skip straight to pitching cold strangers.
  - Open every script and short copy on a **vivid, concrete moment** straight from the customer quotes (time of day, setting, exact frustration) — never a vague slogan.
  - **Name the real enemy** (the broken workflow, hidden second shift, lock-in contract, or leaky process keeping them stuck), never blame the customer.
  - **Contrast the old way with the new mechanism** so the shift feels obvious and relieving.
  - Build around **one focused slice**, a **low-risk real ask**, an **honest exchange** (real use + feedback; testimonial only if it works, never fake ones), and **customer control** (for example no lock-in). Terms the user never stated go inside `[Confirm before publishing: ...]`.
- **Required blocks:**
  1. `fields` block with **exact heading** `"The slice"`, containing 3 items with **exact labels**:
     - `Focused slice` — the one narrow, high-relief wedge this funnel promotes (not the whole suite)
     - `Low-risk ask` — the real, low-friction way in (no-cost setup, time-boxed pilot, capped cohort, or reviewed application instead of an open sales calendar), marked `[Confirm before publishing: ...]` unless the user stated it
     - `Honest exchange` — what both sides agree to (real use + honest feedback; testimonial only if it earns one; easy exit), marked `[Confirm before publishing: ...]` unless the user stated it
  2. `cards` block with **exact heading** `"Stage 1 · Cold: value"`:
     - **1–2 cards tagged `"Script"`** + **1 card tagged `"Short copy"`**
     - Pure "what and why" value — **ZERO pitch** (do not pitch the product, price, or offer). Viewers self-qualify on both the pain and the desire. Opens on a vivid moment from cited quotes and names the real enemy.
  3. `cards` block with **exact heading** `"Stage 2 · Warm: lead magnet"`:
     - **1–2 cards tagged `"Script"`** + **1 card tagged `"Short copy"`**
     - Offers something genuinely useful they can use right away (for example tonight or in minutes). Every `"Script"` card MUST include a **natural suggestion bridge** into the lead magnet (a smooth conversational pivot from the insight to trying the quick resource). Contrasts the old way with the new mechanism.
  4. `cards` block with **exact heading** `"Stage 3 · Hot: offer"`:
     - **1–2 cards tagged `"Script"`** + **1 card tagged `"Short copy"`**
     - Presents the focused-slice offer (`of-01`) to warm viewers who already engaged. States the low-risk ask, honest exchange, and customer control (as `[Confirm before publishing: ...]` suggestions unless the user stated them), ending with a friend-text CTA.
- **Map-mode evidence rule:** EVERY card across all three stage blocks MUST have non-empty `quoteRefs` pointing to the `bj-*` / `ca-*` quotes that supply its vivid moment, enemy, and desire.

### 10. Sales landing page (`data/mc-landing.js`, `copy-landing.html`, and `landing.html`)

- **Question:** `How does the page turn a visitor into a lead?`
- **`statement.text`:** ONE sentence stating the transformation-first headline promise and how the page moves through the framework to the form.
- **Framework:** the page follows the Perfect Product Descriptions framework (Byrdziak Media). Write it in story order, but you may draft it the framework's shortcut way: midway first (clarity announcement, benefits, features), then the ending (3-step plan, guarantee, urgency, FAQ, closing letter), then the USP (prevailing knowledge, market gap, agitation, USP, "Imagine..."), then the sprinkles (proof, placeholders, value stacks, calls to action), then the emotional anchoring at the top (others' results, painful situation, desired solution, cost of inaction, empathy, headline).
- **Section guidance (fill-in prompts):**
  - **Headline** (not the product name): `Now you can [desire] even if [obstacle]` / subhead `So that you can [result] without [pain]`.
  - **Others' results:** `[result] using [mechanism] within [timeframe], even if...`. Real customer results only, so in practice a `[Confirm before publishing: ...]` slot until the owner has them.
  - **Painful situation:** start in the middle of the story with the exact situation and feeling (bj-05, bj-06). **Desired solution:** the surface want, how it fits who they are, how it would feel (bj-02, bj-03, bj-04).
  - **Cost of inaction:** `You shouldn't have to choose between [this] and [that]`, then what staying stuck costs (bj-07, bj-08). Any statistic is a `[Confirm before publishing: ...]` slot.
  - **Empathy and authority:** `At [business], we believe [belief]` (Q6 or bj-14); authority is conveyed, not claimed, and unstated credentials are markers.
  - **Prevailing knowledge / market gap / agitation:** `Ask anybody how to [x] and they will tell you [y]`; `The reality is you cannot get [desire] with [y] because [gap]`; then reassure them it is not their fault (bj-09, bj-11, bj-12, ca-01, ca-05).
  - **USP:** `There's a better way. Unlike [others], this works because [mechanism]` (bj-14, of-01), then 2–3 `Imagine...` lines.
  - **Clarity announcement:** `Your offer is [what it is] for [who] that want [desire without pain]. Perfect for [A], [B] and [C].`
  - **Benefits:** `You'll be able to:` lines, each with a parenthetical `(so you can stop ...)`, `(without ...)` or `(perfect for people who ...)`. Benefit verbs such as find, create, build, stop, start, grow, simplify, track.
  - **Value stack + CTA** (three times: after benefits, after the 3-step plan, and at the end): offer title, each item against its competitor price, competitor's total, your price, then `YES! I want my [offer]`. Prices the user did not state are markers.
  - **Features:** name, description, and `At the end you'll have [result]`. **3-step plan:** what doing business with you looks like (`cta.steps`).
  - **Guarantee:** only the risk reversal the owner will honour (marker unless stated). **Urgency and scarcity:** authentic only (first-round access, limited places or pricing, season, single run); never a countdown or clock deadline, and unstated limits are markers.
  - **FAQ:** the logical close: real objections from the map (time needed, how fast, will it work for me, support, what if it is not what I expect).
  - **Closing letter:** `From the desk of [name], [city]`, remind them who they are, why now and what waiting costs, signed `[name], [title]` (markers unless stated).
  - **Sprinkled proof:** "In their own words" audience quotes after the desired solution, plus `[TESTIMONIAL]`, `[TESTIMONIAL SECTION]`, `[IMAGE]` and `[DEMONSTRATION VIDEO]` placeholders where the owner has no real asset yet. The renderer places them; never invent a testimonial, image description or result to fill them.
- **Required structure in `data/mc-landing.js`:**
  - `blocks`: clean on-site preview blocks summarizing the landing page flow (hero promise, page flow by framework part, before-you-publish note). The page renderer links directly to `landing.html` and shows the framework Page outline.
  - Top-level `"landing"` object with exact shape:
  ```js
  "landing": {
    "headline": "Now you can [desire] even if [obstacle]",
    "subhead": "So that you can [result] without [pain]",
    "results": { "heading": "...", "text": "[Confirm before publishing: real results from your customers: result, method, timeframe]", "quoteRefs": [], "flag": "unproven" },
    "pain": { "heading": "...", "paragraphs": ["Start in the middle of their story..."], "quoteRefs": ["bj-05 Q01"] },
    "desire": { "heading": "...", "paragraphs": ["..."], "quoteRefs": ["bj-03 Q01"] },
    "proof": ["bj-05 Q01", "bj-04 Q02"],
    "cost": { "heading": "You shouldn't have to choose between ... and ...", "paragraphs": ["..."], "quoteRefs": ["bj-08 Q01"] },
    "empathy": { "heading": "...", "paragraphs": ["At ..., we believe ...", "[Confirm before publishing: what earns you the right to help]"], "quoteRefs": [] },
    "gap": { "prevailing": "Ask anybody how to ... and they will tell you ...", "marketGap": "The reality is ...", "agitation": "It is not your fault ...", "quoteRefs": ["bj-12 Q01"] },
    "usp": { "heading": "There's a better way", "paragraphs": ["Unlike ..., this works because ..."], "imagine": ["Imagine dramatically reducing ...", "Imagine never having to ... again."], "quoteRefs": [] },
    "clarity": { "name": "Offer name", "tagline": "What it does", "announcement": "Your offer is ... for ... that want ...", "perfectFor": ["A", "B", "C"] },
    "benefits": [{ "text": "Find ...", "aside": "so you can stop ...", "quoteRefs": ["bj-04 Q01"], "flag": "" }],
    "valueStack": { "title": "Everything in ...", "items": [{ "item": "...", "competitorPrice": "[Confirm before publishing: ...]" }], "competitorPrice": "[Confirm before publishing: ...]", "yourPrice": "[Confirm before publishing: ...]" },
    "features": { "heading": "What's inside", "items": [{ "name": "...", "description": "..." }], "result": "At the end you'll have ..." },
    "cta": { "heading": "The 3-step plan heading", "steps": ["Step 1", "Step 2", "Step 3"], "button": "YES! I want my ..." },
    "guarantee": { "heading": "...", "text": "[Confirm before publishing: the risk reversal you will honour]" },
    "urgency": { "heading": "Why now", "text": "A real reason only. [Confirm before publishing: any real limit]" },
    "objections": [
      { "stage": "Problem Aware", "objection": "...", "answer": "...", "quoteRefs": ["bj-05 Q01"], "flag": "" }
    ],
    "letter": { "from": "[Confirm before publishing: your name, your city]", "paragraphs": ["Are you ready? ..."], "signoff": "[Confirm before publishing: your name, your title]" },
    "form": { "fields": [{ "name": "name", "label": "Your name", "type": "text" }], "button": "YES! I want my ..." },
    "connectNote": "Plain instructions for connecting the form before publishing."
  }
  ```
  `objections` is the FAQ. `cta.steps` is the 3-step plan and `cta.button` is the call to action every value stack repeats. `landing.html` renders the sections in this exact order, each marked `data-ppd="<id>"` (the `id` in `EmpathySiteKit.LANDING_SECTIONS`): `headline`, `results`, `pain`, `desire`, `proof`, `cost`, `empathy`, `gap`, `usp`, `clarity`, `benefits`, `offer-1` (value stack + CTA, with an `[IMAGE]` placeholder), `features` (with a `[DEMONSTRATION VIDEO]` placeholder), `plan`, `offer-2`, `guarantee`, `testimonial` (`[TESTIMONIAL]` placeholder), `urgency`, `faq`, `letter`, `testimonials` (`[TESTIMONIAL SECTION]` placeholder), `offer-final` (value stack, CTA, `<form>` with no `action` attribute, and the connect note as both an HTML comment and a visible `"Before you publish"` note). The `proof` section shows `"In their own words"` (quote text and platform only, no link, no author) and a `[TESTIMONIAL]` placeholder. Placeholders are owner notes rendered as `<div class="asset-placeholder">`; outside them, never use the words `"testimonial"`, `"testimonials"`, `"our customers"`, or `"reviews"` in landing data. In map mode `pain`, `desire`, `cost` and `gap` cite `quoteRefs` (buyer or prospect voice). `results.text`, `guarantee.text`, `urgency.text`, `valueStack.competitorPrice`, `valueStack.yourPrice`, `letter.from` and `letter.signoff` carry a `[Confirm before publishing: ...]` marker unless the user stated them. Urgency is authentic only: never a countdown, timer, clock deadline, or "only N left" the user did not state.

- **Standalone `landing.html` requirements:**
  - Inline CSS only, no site navigation, **zero `<script>` tags**, **zero external requests (no external `src` or `href` at all)**, and **NO footer credit**.
  - The 22 sections above, each marked `data-ppd`, in exact framework order; lead `<form method="post">` with no `action` attribute inside `offer-final`; `connectNote` shown as BOTH an HTML comment AND a visible `"Before you publish"` note the owner deletes before going live.
  - Responsive from 390px to 1440px with zero horizontal scroll.

### 10b. Your page vs the framework (`data/mc-page-review.js`, `copy-page-review.html`)

- **Question:** `How does your current sales page compare with the framework?`
- **Ask first:** before building Marketing Copy, ask once whether the business already has a sales page or funnel, and for its public URL. Store it in `"review": { "url": "..." }` (empty string when the user says none).
- **With a URL:** read that one public page (plain fetch first; if it is blocked, use the browser fallback in `../empathy-map/SKILL.md`, including `claude --chrome` in Claude Code; public pages only, no logins, never solve CAPTCHAs). When your host supports sub-agents, hand the fetch to a helper on the cheapest capable model. Map what the page says onto each framework section and mark it `present`, `weak` or `missing`. For every `weak` or `missing` section, write suggested copy from the research (same quote, voice and confirm rules as every page). Quote the existing page only inside the table; it is the user's own page, not buyer evidence.
- **With no URL:** still write the page. The main statement says no existing sales page or funnel URL was given, and every row has status `not reviewed` with the matching line from the new `landing.html` draft as suggested copy.
- **Either way** the full framework `landing.html` is written as a test variant.
- **Required block:** `table` with heading `"Your page vs the framework"`, columns exactly `["Framework section", "Status", "Suggested copy"]`, one row per `LANDING_SECTIONS` entry in order (first cell = section title).

### 11. A week of posts (`data/mc-posts.js`, `copy-posts.html`)

- **Question:** `What seven posts, one per format, speak to them?`
- **`statement.text`:** ONE sentence naming the prevailing-knowledge myths the week takes on and who it speaks to.
- **The seven posts:** one post in each of the six formats below, plus a second 7-Question post on a **different** prevailing-knowledge myth. Fill every slot from the empathy map (buyer or prospect quotes for pain and objections, same voice rules as every page) and from what the user stated. The owner's own credentials, numbers, clients, struggles, stories and milestones appear only as `[Confirm before publishing: ...]` unless the user stated them.
- **Formats** (`EmpathySiteKit.POST_FORMATS`; each post lists its `parts` in exactly this order):
  1. **7-Question post** (`seven-question`). Answer the outline first (stored as `outline`, shown on the page as the Outline): what the audience wants; the prevailing knowledge that is wrong; why it is wrong; how people will object (a two-line exchange: their objection in their words, then a line starting `Yea but`); the proper solution; the benefits and desires; the call to action. Then the post: `hook` (styled bold, the promise or contrarian claim) → `credibility` (`I spent [N years] doing [X]...` only if the user gave it) → `problem` (`Everybody wants [Q1].` / `The problem is [Q2/Q3].`) → `fix` (2–4 words in CAPS on its own line) → `benefits` (`Once you start doing this you'll...` then 2–4 benefit lines, each followed by a one-line elaboration) → `perfect-for` (`This is perfect for people who [identity/pain].`) → `spacer` (lines of just `.`) → `switch` (`Here's how you make the switch` then `#1`, `#2`, `#3`, each a short heading and 2–4 lines) → `close` (casual close + the call to action).
  2. **I had it backwards** (`backwards`): `hook` (styled bold contrarian headline: `[Common thing] is a waste of time, but if you're set on it, do this..`) → `authority` (years, notable results; user-supplied only) → `struggle` (the owner's own struggle; user-supplied or a marker) → `turning-point` (a short punchy line) → `reveal` (styled bold) → `prevailing` (what "they" tell you, with a blunt warning that includes RUN) → `instead` (what to do instead, a short list or 3 lines) → `cta` (generous: help in the comments or send a resource).
  3. **Problem / Solution / Story** (`problem-solution-story`): `lesson` (the lesson as a title plus a one-line plain definition) → `rollback` (exactly `Let's roll back the clock..`) → `moment` (one specific early mistake, ending on a punchline someone else said; the owner's story, so a marker unless stated) → `realization` (1–2 lines) → `from-then` (`From that point on I...` what the business does differently now, tied to the offer).
  4. **Here's exactly how I do it** (`tactical`): `hook` (`Here's how to [result]..`) → `why-fail` (why most people fail, explained by how the system or platform works) → `wants` (paired lists `Here's what [X] wants:` / `Here's what they DO NOT want:`) → `process` (a numbered process of 4–6 steps with `I'll break this down in a minute` and a breakdown of the key step) → `signoff` (sign-off plus a `P.S.` with an engagement twist).
  5. **If you had to...** (`question-hook`): `hook` (a stakes question as the first line, `If you...?`) → `questions` (2–3 follow-up questions naming the bad options buyers actually try, from the research) → `principle` (short one-line sentences) → `ask` (styled bold: ask readers to answer in the comments).
  6. **Life-update proof** (`life-update`): `headline` (plain news about the owner's milestone; user-supplied, otherwise a fill-in marker) → `story` (3–6 short lines showing the result of the method without selling; marker unless stated) → `close` (a reflective close, no CTA or a soft one).
- **Voice checklist (every post; the validator checks the mechanical ones):**
  - One sentence per line with a blank line between lines; no paragraph longer than 2 sentences. Keep most lines short.
  - Spoken punctuation (`..`, `…`) and at most 2 fillers (`Haha`, `Yea`, `Ok`, `lol`) per post. One talk-out-loud aside. A casual sign-off (`Hope this helps.`, `Good luck!`, `Do you agree?`).
  - Unicode math sans-serif bold or italic only on the hook line and at most one key reveal line; CAPS for single emphasis words or the short fix.
  - Concrete specifics from the research or the user, never invented. Admit a struggle before advising, and blame the prevailing knowledge or "the experts", never the reader.
  - Never: em-dashes (`—`) or an en-dash used as a dash; AI tells (delve, game-changer, unlock, unleash, elevate, landscape, "in today's fast-paced", "it's not just X, it's Y", "let's dive in", "here's the thing:", tapestry, "navigate the complexities", seamless, robust, leverage, "I hope this finds you"); a tidy recap or "In summary" / "In conclusion" ending; more than 1 emoji; more than 3 hashtags, and hashtags only on the last line.
  - Cite the quotes that fed each pain or objection line in the post's `quoteRefs` and in the page `notes`, never inside the post text.
- **Required structure:** top-level `"posts"` array of exactly 7 objects `{ "format": "<format id>", "title": "Post N: <short name>", "outline": [7 answers] (7-Question posts only), "parts": [{ "part": "<part id>", "text": "..." }], "quoteRefs": ["bj-05 Q01"], "flag": "inference" }`. `quoteRefs` is non-empty in map mode; in interview mode use `[]` with a flag. `blocks` holds a short how-to-use note.

### 12. Welcome emails (`data/mc-emails.js`, `copy-emails.html`)

- **Question:** `How do we move a new contact from Problem Aware to Offer Aware?`
- **`statement.text`:** ONE sentence describing how the welcome sequence earns trust from Problem Aware to Offer Aware.
- **Required block:** `cards` block with **3 to 5 items**:
  - `title`: `"Email N: <subject>"` (for example `"Email 1: ..."`, `"Email 2: ..."`, ...)
  - `tag`: one of the 5 awareness stages (`STAGES`). The **first email MUST be `"Problem Aware"`**, the **last email MUST be `"Offer Aware"`**, and **stages MUST NEVER move backwards**.
  - `body`: helpful plain-text email grounded in the map or answers, leading with recognition and practical help before presenting the focused offer.
  - `meta`: **the one CTA line** (single line, no newline; conversational tone from `of-02`).
  - `quoteRefs` / `flag`: cited `<pageId> Qnn` references in map mode, or an explicit flag in interview mode.

---

## Slot-to-source mapping table (every `of-*` and `mc-*` page)

Trace every slot, block, and field to its evidence in map mode (`quoteRefs`) or interview mode (`answerKeys`).

| Page | Slot / Block / Field | Map mode source (`bj-*` / `ca-*` pages; cite `quoteRefs`) | Interview mode source (Q1–Q10; set `answerKeys`) | Default flag when indirect |
|---|---|---|---|---|
| **`of-01`** | `Offer` | `bj-12` (market gap), `bj-14` (USP), `ca-05` (competitor offers), `map.js` offer | Q8 (`offer`), Q1 (`business`) | `inference` (map proposal), `from your answers` |
| | `Mechanism` | `bj-12` (market gap), `bj-14` (USP), `bj-10` (loves), `bj-11` (hates) | Q9 (`mechanism`), Q6 (`belief`) | `inference` (map), `from your answers` |
| | `How it works` | `bj-14` (USP), `ca-06` (competitor friction to avoid), `map.js` offer | Q9 (`mechanism`), Q8 (`offer`), Q10 (`contact`) | `inference` (map), `from your answers` |
| | `Big Domino` | `bj-01` (audience), `bj-04`/`bj-13` (result), `bj-12`/`bj-14` (new method) | Q2 (`audience`), Q3 (`desire`), Q6 (`belief`), Q8 (`offer`), Q9 (`mechanism`) | `inference` |
| **`of-02`** | `Audience` | `bj-01` (audience profile), `map.js` audience | Q2 (`audience`) | `from your answers` |
| | `#1 keyword`, `#2 keyword` | `bj-02` (surface desire), `bj-04` (transformation), `bj-05` (obstacle), `ca-04` (ad words) | Q3 (`desire`), Q4 (`problem`), Q1 (`business`) | `inference` |
| | `What you sell`, `What it is` | `of-01` (`Offer`, `Mechanism`), `bj-14` (USP) | Q8 (`offer`), Q9 (`mechanism`) | `from your answers` |
| | `Curiosity word` | `bj-14` (USP), `ca-03` (hooks), `of-01` (`Mechanism`) | Q9 (`mechanism`), Q6 (`belief`) | `inference` |
| | `#1 result`, `#2 result` | `bj-04` (transformation), `bj-13` (actually want), `bj-02` (surface desire) | Q3 (`desire`) | `from your answers` |
| | `Magic-wand payoff` | `bj-03` (who they become), `bj-04` (transformation) | Q3 (`desire`) | `from your answers` |
| | `Pain to avoid` | `bj-05` (obstacle), `bj-06` (how it feels), `bj-11` (hates) | Q4 (`problem`), Q5 (`pain`) | `from your answers` |
| | `Roadblock (even if...)` | `bj-05` (obstacle), `bj-06` (stuck), `bj-11` (hates), `ca-05` (offer friction) | Q4 (`problem`), Q5 (`pain`) | `from your answers` |
| | `Timeframe` | `bj-07` (urgency), `bj-08` (cost of inaction) | Q3 (`desire`), Q9 (`mechanism`) | `estimate` or `inference` |
| | `Headlines` (8–10, `hot`/`warm`/`cold`) | Built from the 12 variables + `bj-03`..`bj-07`, `bj-13`, `bj-14`, `ca-03`, `ca-04` | Built from Q2–Q9 variables | `inference` / `from your answers` |
| | `Benefits` (>=3) | `bj-03`, `bj-04`, `bj-10` (loves), `bj-13`, `bj-14` | Q3 (`desire`), Q8 (`offer`), Q9 (`mechanism`) | `from your answers` / `inference` |
| | `Calls to action` (>=3) | `bj-07` (urgency), `of-01` (low-risk ask), `marketing.js` contact | Q10 (`contact`), Q8 (`offer`) | `from your answers` / `inference` |
| **`of-03`** | `1. Offer drop` | `bj-05`, `bj-06`, `bj-13`, `bj-14`, `of-01`, `of-02` | Q1, Q2, Q3, Q4, Q8, Q9, Q10 | `inference` / `from your answers` |
| | `2. Value drop` | `bj-05` (obstacle), `bj-12` (market gap), `of-01` (`Mechanism`) | Q4 (`problem`), Q9 (`mechanism`), Q7 (`authority`) | `inference` |
| | `3. Qualification question` | `bj-05`, `bj-07` (urgency), `bj-11` (dislike of pressure) | Q4 (`problem`), Q5 (`pain`), Q10 (`contact`) | `inference` |
| **`mc-mission`** | `PROBLEM` | `bj-05` (obstacle), `bj-11` (hates) | Q4 (`problem`) | `from your answers` |
| | `AUDIENCE` | `bj-01` (audience), `map.js` audience | Q2 (`audience`) | `inference` (map if no quote), `from your answers` |
| | `DESIRE` | `bj-03` (who they become), `bj-04` (transformation), `bj-13` (actually want) | Q3 (`desire`) | `from your answers` |
| | `EMPATHY` | `bj-06` (how it feels), `bj-03`, `bj-12`, `bj-14` | Q5 (`pain`) + Q6 (`belief`) | `inference` |
| **`mc-pitch`** | `AUDIENCE` | `bj-01`, `map.js` audience | Q2 (`audience`) | `from your answers` |
| | `DESIRE` | `bj-04`, `bj-13` | Q3 (`desire`) | `from your answers` |
| | `PROBLEM` | `bj-05`, `bj-11` | Q4 (`problem`) | `from your answers` |
| | `SOLUTION` | `bj-12`, `bj-14`, `of-01` | Q8 (`offer`) + Q9 (`mechanism`) | `inference` (map proposal), `from your answers` |
| **`mc-story`** | `COMPANY` | `map.js` business / user input | Q1 (`business`) | `from your answers` |
| | `DESIRE` | `bj-03`, `bj-04`, `bj-13` | Q3 (`desire`) | `from your answers` |
| | `SOLUTION_NEED` | `bj-12` (market gap), `bj-13` (actually want), `of-01` (`Mechanism`) | Q3 (`desire`) + Q4 (`problem`) + Q9 (`mechanism`) | `inference` |
| | `PROBLEM` | `bj-05`, `bj-11` | Q4 (`problem`) | `from your answers` |
| | `PAIN` | `bj-06` (how it feels, how long) | Q5 (`pain`) | `from your answers` |
| | `FEAR` | `bj-08` (cost of inaction), `bj-06`, `bj-07` | Q5 (`pain` / fear) | `inference` (if no explicit fear quote), `from your answers` |
| | `BELIEF` | `bj-12` (market gap), `bj-14` (USP) | Q6 (`belief`) | `inference` (map), `from your answers` |
| | `AUTHORITY_SOLUTION` | `bj-14` (USP), `bj-10` (loves), `of-01` | Q7 (`authority`) + Q8 (`offer`) + Q9 (`mechanism`) | `inference` (map proposal), `from your answers` |
| **`mc-cta`** | `RESULT` | `bj-04`, `bj-13`, `bj-14` | Q3 (`desire`) + Q8 (`offer`) | `from your answers` |
| | `CONTACT` | `marketing.js` contact / user input | Q10 (`contact`) | `from your answers` or `unproven` |
| | `ACTION` | `of-01` (`How it works`), `bj-14` | Q9 (`mechanism`) + Q10 (`contact`) | `inference` / `from your answers` |
| | `DESIRE` | `bj-03`, `bj-04`, `bj-13` | Q3 (`desire`) | `from your answers` |
| | `PAIN` | `bj-06`, `bj-05` | Q5 (`pain`) | `from your answers` |
| | 3 `steps` | `of-01` (`How it works`) + `CONTACT` + `DESIRE` | Q10 (`contact`) + Q9 (`mechanism`) + Q3 (`desire`) | `from your answers` / `inference` |
| **`mc-journey`** | `Mindset` | `bj-05`, `bj-06`, `bj-09`, `bj-11` (doubts/objections by stage), `ca-01` | Q4 (`problem`), Q5 (`pain`) | `inference` |
| | `Info they need` | `bj-07`, `bj-08`, `bj-12`, `bj-13`, `bj-14` | Q3 (`desire`), Q6 (`belief`), Q7 (`authority`) | `inference` |
| | `Content to create` | `bj-02`..`bj-08`, `ca-02` (social by stage), `ca-07` (media) | Q3, Q4, Q6, Q9 | `inference` |
| | `Content to test` | `of-02` (headlines), `ca-03` (hooks), `ca-04` (ad words), `ca-06` (funnels) | Q3, Q8, Q9 | `inference` |
| | `Key terms` | Verbatim phrasing from `bj-02`..`bj-13`, `ca-04` | Q2, Q3, Q4 | `inference` |
| | `Where to advertise` | `bj-01`, quote platforms across `bj-*`, `ca-08` (distribution channels) | Q2 (`audience`), Q1 (`business`) | `inference` |
| **`mc-story-ads`** | `Focused slice`, `Low-risk ask`, `Honest exchange` | `of-01`, `bj-11` (lock-in hates), `bj-12`, `bj-14`, `ca-05` | Q8 (`offer`), Q9 (`mechanism`), Q6 (`belief`) | `inference` / `from your answers` |
| | `Stage 1 · Cold: value` (scripts + short copy) | Vivid moments & enemy from `bj-05`, `bj-06`, `bj-07`, `bj-08`, `bj-03`, `bj-04`; hooks from `ca-03`, `ca-04`, `ca-07` | Q2, Q3, Q4, Q5, Q6 | `inference` / `from your answers` |
| | `Stage 2 · Warm: lead magnet` (scripts + short copy) | Old-way pain from `bj-09`, `bj-11`, `bj-12`; mechanism & quick win from `bj-14`, `of-01`, `of-03` | Q3, Q4, Q6, Q9 | `inference` / `from your answers` |
| | `Stage 3 · Hot: offer` (scripts + short copy) | Offer & low-risk slice from `of-01`, `of-02`, `bj-13`, `bj-14`, `ca-05` | Q3, Q7, Q8, Q9, Q10 | `inference` / `from your answers` |
| **`mc-landing`** | `headline`, `subhead` | `bj-03`, `bj-04`, `bj-13`, `bj-14`, `of-02` | Q3 (`desire`), Q4 (`problem`), Q8 (`offer`) | `from your answers` |
| | `pain`, `desire` | `bj-02`..`bj-06`, `mc-story` | Q3 (`desire`), Q4 (`problem`), Q5 (`pain`) | `from your answers` |
| | `cost` | `bj-07`, `bj-08` | Q5 (`pain`) | `from your answers` / `inference` |
| | `empathy` | `bj-14`, `mc-mission` | Q6 (`belief`), Q7 (`authority`) | `from your answers` or marker |
| | `gap` | `bj-09`, `bj-11`, `bj-12`, `ca-01`, `ca-05` | Q4 (`problem`), Q6 (`belief`) | `inference` |
| | `usp`, `clarity`, `benefits`, `features` | `bj-13`, `bj-14`, `of-01`, `of-02` | Q2, Q3, Q8 (`offer`), Q9 (`mechanism`) | `from your answers` / `inference` |
| | `proof` | Best verbatim `quoteRefs` from `bj-03`, `bj-04`, `bj-05`, `bj-06`, `bj-10`, `bj-13` | `[]` (none until map exists) | `from your answers` |
| | `objections` (FAQ) | Doubts/frustrations from `bj-09`, `bj-11`, `bj-12`, `ca-05`, `mc-journey` | Q4 (`problem`), Q5 (`pain`), Q7 (`authority`), Q9 (`mechanism`) | `inference` |
| | `results`, `valueStack` prices, `guarantee`, `urgency`, `letter.from` / `signoff` | the user's own words only | Q7, Q8, Q10 when stated | `[Confirm before publishing: ...]` otherwise |
| | `cta` (3-step plan + button), `form`, `connectNote` | `mc-cta`, `of-01` (`How it works`), `of-02` CTAs, `marketing.js` contact | Q10 (`contact`), Q8 (`offer`), Q9 (`mechanism`) | `from your answers` |
| **`mc-page-review`** | table rows | the user's existing page (URL) + `mc-landing` | the existing page URL, if given | `inference` |
| **`mc-posts`** | `outline`, myths (`prevailing`, `problem`), objections (`Yea but`) | `bj-09`, `bj-11`, `bj-12`, `ca-01`, `ca-03`, `ca-04` | Q4 (`problem`), Q6 (`belief`) | `inference` |
| | pain, `questions`, `perfect-for` | `bj-05`..`bj-08`, `bj-01` | Q2 (`audience`), Q5 (`pain`) | `from your answers` / `inference` |
| | `fix`, `switch`, `process`, `benefits` | `bj-13`, `bj-14`, `of-01`, `of-02` | Q3 (`desire`), Q8 (`offer`), Q9 (`mechanism`) | `from your answers` / `inference` |
| | `credibility`, `authority`, `struggle`, `moment`, `headline`, `story` | the user's own words only | Q7 (`authority`) when stated | `[Confirm before publishing: ...]` otherwise |
| | `close`, `cta`, `ask` | `mc-cta`, `of-02` CTAs | Q10 (`contact`) | `inference` |
| **`mc-emails`** | `Email 1`..`Email N` (`Problem Aware` → `Offer Aware`) | `bj-05`..`bj-14`, `of-01`..`of-03`, `mc-cta`, `mc-journey` | Q3–Q10 moving `Problem Aware` → `Offer Aware` | `inference` / `from your answers` |

---

## Markdown mirror layout (`OFFER.md` and `MARKETING-COPY.md`)

Write plain-text Markdown mirrors in `empathy-map/<slug>/` (skipping either file if it already exists unless the user explicitly requested a refresh with a `.bak` backup):

- `OFFER.md` covers `of-01`, `of-02`, `of-03` in order.
- `MARKETING-COPY.md` covers `mc-mission`, `mc-pitch`, `mc-story`, `mc-cta`, `mc-journey`, `mc-story-ads`, `mc-landing`, `mc-page-review`, `mc-posts`, `mc-emails` in order.

For each page section, include in this exact order:
1. Heading (`## <Page title>`) and the page question.
2. **Main statement** (with any non-empty flag noted in brackets).
3. **The evidence:** in map mode, each cited quote from `quoteRefs` with verbatim quote text, source link, date, and platform; in interview mode, the relevant answers under `"From your answers"`.
4. **Deliverable content:** the blocks in clean plain Markdown (fields, lists, cards, steps, Big Domino, scripts, posts, emails, or landing summary). Keep every `[Confirm before publishing: ...]` marker word for word; the validator checks the mirror carries each one.
5. **Worth exploring (Exploratory: not proven yet):** the 1–3 `explore` items.
6. **Notes** (when present).

---

## Fallback HTML skeleton for `landing.html` (when Node is unavailable)

When Node is available, run `build-landing.mjs` instead of filling this by hand. When Node is unavailable, copy this skeleton into `site/landing.html` and replace every `{{PLACEHOLDER}}` with HTML-escaped plain text (`&` → `&amp;`, `<` → `&lt;`, `>` → `&gt;`, `"` → `&quot;`, `'` → `&#39;`). Keep inline CSS only, zero `<script>` tags, zero external requests (no external `src` or `href` at all), NO footer credit, and every `data-ppd` section in this order. Repeat list items (quotes, benefits, stack rows, features, FAQ, paragraphs) as needed. Omit the "In their own words" heading and quotes if `landing.proof` is empty (interview mode) but keep the `[TESTIMONIAL]` placeholder. Outside the placeholders, never write `"testimonial"`, `"testimonials"`, `"our customers"`, or `"reviews"`. Render each `[Confirm before publishing: <suggestion>]` marker as `<span class="confirm-before-publishing"><strong>Confirm before publishing:</strong> <suggestion></span>` (escape the suggestion like any other value).

```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>{{HEADLINE}} · {{BUSINESS}}</title>
  <link rel="icon" href="data:,">
  <style>:root{--ink:#0c1015;--ink-2:#334155;--muted:#64748b;--paper:#ffffff;--bg:#f6f7f8;--line:#e1e3e5;--lime:#ccf541;--lime-soft:#f3fccf;--radius:14px;--font:system-ui,-apple-system,"Segoe UI",Roboto,"Helvetica Neue",Arial,sans-serif;--display:"Archivo","Helvetica Neue",Arial,system-ui,sans-serif}
*{box-sizing:border-box}
html{scroll-behavior:smooth}
body{margin:0;background:var(--bg);color:var(--ink);font:17px/1.6 var(--font);overflow-x:clip}
.wrap{max-width:780px;margin:0 auto;padding:0 20px}
a{color:var(--ink);text-decoration:underline;text-decoration-color:var(--lime);text-decoration-thickness:3px;text-underline-offset:3px}
a:hover{background:var(--lime-soft)}
a:focus-visible,input:focus-visible,textarea:focus-visible,button:focus-visible{outline:3px solid var(--lime);outline-offset:2px}
.hero{background:var(--paper);border-bottom:1px solid var(--line);padding:56px 0 48px}
.kicker,.label{font-size:12px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:var(--muted)}
h1{font-family:var(--display);font-size:clamp(30px,6vw,48px);line-height:1.1;letter-spacing:-.03em;margin:10px 0 16px;overflow-wrap:anywhere}
h2{font-family:var(--display);font-size:clamp(22px,4vw,28px);line-height:1.2;letter-spacing:-.02em;margin:0 0 14px;overflow-wrap:anywhere}
h3{font-size:18px;line-height:1.35;margin:0 0 6px;overflow-wrap:anywhere}
.subhead{font-size:19px;color:var(--ink-2);margin:0 0 24px;max-width:640px;overflow-wrap:anywhere}
.btn{display:inline-block;background:var(--lime);color:var(--ink);text-decoration:none;font-weight:700;font-size:16px;padding:12px 22px;border-radius:999px;border:1px solid var(--ink);cursor:pointer}
.btn:hover{background:#bfe92f}
main{padding:28px 0 48px}
.section{background:var(--paper);border:1px solid var(--line);border-radius:var(--radius);padding:24px;margin:18px 0;overflow-wrap:anywhere}
.section p{margin:0 0 12px}
.section p:last-child{margin-bottom:0}
.proof-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(240px,100%),1fr));gap:14px;margin-top:12px}
.quote{background:var(--bg);border:1px solid var(--line);border-radius:10px;padding:16px;margin:0}
.quote blockquote{margin:0 0 8px;font-size:16px;line-height:1.55}
.quote blockquote::before{content:"\201C"}
.quote blockquote::after{content:"\201D"}
.quote cite{display:block;font-style:normal;font-size:13px;font-weight:600;color:var(--muted)}
.objection{padding:14px 0;border-top:1px solid var(--line)}
.objection:first-of-type{border-top:0;padding-top:4px}
.offer-box{background:var(--paper);border:2px solid var(--ink)}
.cta-box{background:var(--lime-soft);border-color:#dcef9c}
.steps{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;list-style:none;margin:16px 0 22px;padding:0;counter-reset:step}
.steps li{background:var(--paper);border:1px solid var(--line);border-radius:10px;padding:14px 16px;counter-increment:step}
.steps li::before{content:"Step " counter(step);display:block;font-size:12px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:var(--muted);margin-bottom:4px}
form{display:grid;gap:14px;margin-top:14px}
.field{display:flex;flex-direction:column;gap:6px;font-size:15px;font-weight:600}
.field input,.field textarea{width:100%;font:inherit;font-weight:400;padding:11px 12px;border:1px solid var(--line);border-radius:10px;background:var(--paper);color:var(--ink)}
.confirm-before-publishing{background:#fffbeb;border-bottom:2px dashed #f59e0b;padding:0 3px;border-radius:3px}
.connect-note{margin-top:18px;padding:12px 14px;border-radius:10px;background:#fffbeb;border:1px solid #fde68a;border-left:4px solid #f59e0b;font-size:14px;color:var(--ink-2)}
.asset-placeholder{margin:12px 0;padding:14px;border:2px dashed var(--line);border-radius:10px;background:var(--bg);font-size:14px;color:var(--ink-2)}
.imagine,.benefits,.features{margin:12px 0 0;padding-left:20px}
.imagine li,.benefits li,.features li{margin:0 0 8px}
.aside{color:var(--ink-2)}
.tagline{font-size:19px;font-weight:600}
.clarity-box{border:2px solid var(--lime)}
.stack{width:100%;border-collapse:collapse;margin:8px 0 12px;font-size:15px}
.stack th,.stack td{text-align:left;padding:8px 0;border-bottom:1px solid var(--line)}
.stack .price,.stack th:last-child{text-align:right;padding-left:12px}
.stack-line{display:flex;justify-content:space-between;gap:12px;font-weight:600}
.stack-yours{font-size:19px}
.letter .signoff{font-style:italic}
@media (max-width:640px){.wrap{padding:0 16px}.hero{padding:36px 0 32px}.section{padding:18px 16px}.steps{grid-template-columns:1fr}}</style>
</head>
<body>
  <header class="hero" data-ppd="headline" id="ppd-headline"><div class="wrap">
    <div class="kicker">{{BUSINESS}}</div>
    <h1>{{HEADLINE}}</h1>
    <p class="subhead">{{SUBHEAD}}</p>
    <a class="btn" href="#get-started">YES! I want my {{OFFER_NAME}}</a>
  </div></header>
  <main class="wrap">
<section class="section" data-ppd="results" id="ppd-results">
<h2>{{RESULTS_HEADING}}</h2>
<p>{{RESULTS_PARAGRAPH}}</p>
</section>
<section class="section" data-ppd="pain" id="ppd-pain">
<h2>{{PAIN_HEADING}}</h2>
<p>{{PAIN_PARAGRAPH}}</p>
</section>
<section class="section" data-ppd="desire" id="ppd-desire">
<h2>{{DESIRE_HEADING}}</h2>
<p>{{DESIRE_PARAGRAPH}}</p>
</section>
<section class="section" data-ppd="proof" id="ppd-proof">
<h2>In their own words</h2>
<div class="proof-grid"><figure class="quote"><blockquote>{{QUOTE_TEXT}}</blockquote><cite>{{QUOTE_PLATFORM}}</cite></figure></div>
<div class="asset-placeholder" data-placeholder="TESTIMONIAL"><strong>[TESTIMONIAL]</strong> Add a real customer&#39;s words here, with their permission, before you publish.</div>
</section>
<section class="section" data-ppd="cost" id="ppd-cost">
<h2>{{COST_HEADING}}</h2>
<p>{{COST_PARAGRAPH}}</p>
</section>
<section class="section" data-ppd="empathy" id="ppd-empathy">
<h2>{{EMPATHY_HEADING}}</h2>
<p>{{EMPATHY_PARAGRAPH}}</p>
</section>
<section class="section" data-ppd="gap" id="ppd-gap">
<p>{{PREVAILING_KNOWLEDGE}}</p>
<p>{{MARKET_GAP}}</p>
<p>{{AGITATION}}</p>
</section>
<section class="section" data-ppd="usp" id="ppd-usp">
<h2>There&#39;s a better way</h2>
<p>{{USP}}</p>
<ul class="imagine"><li>Imagine {{IMAGINE_1}}</li></ul>
</section>
<section class="section clarity-box" data-ppd="clarity" id="ppd-clarity">
<h2>{{OFFER_NAME}}</h2>
<p class="tagline">{{TAGLINE}}</p>
<p>Your offer is {{WHAT}} for {{WHO}} that want {{DESIRE}}.</p>
<p class="perfect-for"><strong>Perfect for</strong> {{A}}, {{B}}, {{C}}</p>
</section>
<section class="section" data-ppd="benefits" id="ppd-benefits">
<h2>You'll be able to:</h2>
<ul class="benefits"><li>{{BENEFIT_1}} <span class="aside">({{SO_YOU_CAN_1}})</span></li></ul>
</section>
<section class="section offer-box" data-ppd="offer-1" id="ppd-offer-1">
<div class="asset-placeholder" data-placeholder="IMAGE"><strong>[IMAGE]</strong> Add a real photo: the place, the feeling, and your product in it.</div>
<h2>{{STACK_TITLE}}</h2>
<table class="stack"><thead><tr><th scope="col">What you get</th><th scope="col">Elsewhere</th></tr></thead><tbody><tr><td>{{STACK_ITEM}}</td><td class="price">{{COMPETITOR_ITEM_PRICE}}</td></tr></tbody></table>
<p class="stack-line"><span>Competitor's price</span> <span>{{COMPETITOR_PRICE}}</span></p>
<p class="stack-line stack-yours"><span>Your price</span> <span>{{YOUR_PRICE}}</span></p>
<a class="btn" href="#get-started">YES! I want my {{OFFER_NAME}}</a>
</section>
<section class="section" data-ppd="features" id="ppd-features">
<h2>What&#39;s inside</h2>
<div class="asset-placeholder" data-placeholder="DEMONSTRATION VIDEO"><strong>[DEMONSTRATION VIDEO]</strong> Add a short video that shows the product working.</div>
<ul class="features"><li><h3>{{FEATURE_NAME}}</h3><p>{{FEATURE_DESCRIPTION}}</p></li></ul>
<p class="result">At the end you&#39;ll have {{RESULT}}</p>
</section>
<section class="section" data-ppd="plan" id="ppd-plan">
<h2>{{PLAN_HEADING}}</h2>
<ol class="steps"><li>{{STEP_1}}</li><li>{{STEP_2}}</li><li>{{STEP_3}}</li></ol>
</section>
<section class="section offer-box" data-ppd="offer-2" id="ppd-offer-2">
<h2>{{STACK_TITLE}}</h2>
<table class="stack"><thead><tr><th scope="col">What you get</th><th scope="col">Elsewhere</th></tr></thead><tbody><tr><td>{{STACK_ITEM}}</td><td class="price">{{COMPETITOR_ITEM_PRICE}}</td></tr></tbody></table>
<p class="stack-line"><span>Competitor's price</span> <span>{{COMPETITOR_PRICE}}</span></p>
<p class="stack-line stack-yours"><span>Your price</span> <span>{{YOUR_PRICE}}</span></p>
<a class="btn" href="#get-started">YES! I want my {{OFFER_NAME}}</a>
</section>
<section class="section" data-ppd="guarantee" id="ppd-guarantee">
<h2>{{GUARANTEE_HEADING}}</h2>
<p>{{GUARANTEE}}</p>
</section>
<section class="section" data-ppd="testimonial" id="ppd-testimonial">
<div class="asset-placeholder" data-placeholder="TESTIMONIAL"><strong>[TESTIMONIAL]</strong> Add a real customer&#39;s words here, with their permission, before you publish.</div>
</section>
<section class="section" data-ppd="urgency" id="ppd-urgency">
<h2>Why now</h2>
<p>{{URGENCY}}</p>
</section>
<section class="section" data-ppd="faq" id="ppd-faq">
<h2>Frequently asked questions</h2>
<div class="objection">
  <h3>{{FAQ_QUESTION}}</h3>
  <p>{{FAQ_ANSWER}}</p>
</div>
</section>
<section class="section letter" data-ppd="letter" id="ppd-letter">
<p class="kicker">From the desk of {{NAME}}, {{CITY}}</p>
<p>{{LETTER_PARAGRAPH}}</p>
<p class="signoff">{{NAME}}, {{TITLE}}</p>
</section>
<section class="section" data-ppd="testimonials" id="ppd-testimonials">
<div class="asset-placeholder" data-placeholder="TESTIMONIAL SECTION"><strong>[TESTIMONIAL SECTION]</strong> Add the full set of real customer words here once you have them.</div>
</section>
<section class="section offer-box cta-box" data-ppd="offer-final" id="ppd-offer-final">
<h2>{{STACK_TITLE}}</h2>
<table class="stack"><thead><tr><th scope="col">What you get</th><th scope="col">Elsewhere</th></tr></thead><tbody><tr><td>{{STACK_ITEM}}</td><td class="price">{{COMPETITOR_ITEM_PRICE}}</td></tr></tbody></table>
<p class="stack-line"><span>Competitor's price</span> <span>{{COMPETITOR_PRICE}}</span></p>
<p class="stack-line stack-yours"><span>Your price</span> <span>{{YOUR_PRICE}}</span></p>
<div id="get-started">
  <!-- HOW TO CONNECT THIS FORM: {{CONNECT_NOTE}} -->
  <form method="post">
    <label class="field" for="field-1"><span>Your name</span><input id="field-1" name="name" type="text"></label>
<label class="field" for="field-2"><span>Email address</span><input id="field-2" name="email" type="email"></label>
    <div><button class="btn" type="submit">{{FORM_BUTTON}}</button></div>
  </form>
  <aside class="connect-note"><strong>Before you publish:</strong> {{CONNECT_NOTE}}</aside>
</div>
</section>
  </main>
</body>
</html>
```
