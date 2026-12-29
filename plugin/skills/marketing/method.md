# Offer and Marketing Copy Method

Read this before writing `data/marketing.js`, any `data/of-*.js` or `data/mc-*.js` file, `OFFER.md`, `MARKETING-COPY.md`, or `landing.html`. For the exact JavaScript envelope and block schemas, read `../empathy-map/data-format.md`.

## Shared page envelope and rules (every `of-*` and `mc-*` page)

Every file in `site/data/of-*.js` and `site/data/mc-*.js` makes one `EmpathyMap.page({...});` call using plain text only (no HTML, no Markdown inside JSON strings):

- `id`: exact page ID (`of-01`..`of-03`, `mc-mission`..`mc-emails`)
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
- **Evidence is buyer voice.** Every quote you cite as evidence (page `quoteRefs`, sales-page paragraph/pull-quote/benefit/FAQ `quoteRefs`, post `quoteRefs`) must be a `buyer` or `prospect` quote: first-person words of someone in the audience. Never use a `competitor` quote, a journalist's narration, an editorial line, or vendor, consultant, or blog advice as proof of what buyers think. A `competitor` quote may be cited only in an item's own `quoteRefs` (or an `explore` item) as competitor context, for example where competitors advertise. If too few buyer-voice quotes back a page, cite fewer and flag the statement rather than padding it.
- **Confirm before publishing.** Never state a guarantee, risk reversal, trial, price, timeframe, contract or cancellation term, feature, or policy the user did not give you (in `data/marketing.js` `business`, `offer`, `contact`, or `answers`). Across Offer pages and other Marketing Copy pages, write it as a suggestion inside `[Confirm before publishing: <suggestion>]`, for example `[Confirm before publishing: a four-week trial, cancel anytime]`, with no `]` inside the marker, and keep the identical marker in `OFFER.md` and `MARKETING-COPY.md`. On the sales page (`mc-landing` `landing` and `landing.html`), this applies to every body paragraph, benefit, feature, step, and FAQ answer: do not state unstated commitments as facts; use short bracket placeholders such as `[Your terms]` or `[Your timeline]` (or specific placeholders like `[Your guarantee]`) instead of long `"Confirm before publishing: ..."` sentences, and list every placeholder or claim to confirm in `landing.beforePublish` so it appears in ONE short `"Before you publish"` checklist on `copy-landing.html` and in `MARKETING-COPY.md`. Do not claim unprovided contract or cancellation terms, guarantees, refunds, lock-in, credit meters, timelines, or other promises. The validator fails unmarked commitment words unless they appear in the user's own words.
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

## Area 4: MARKETING COPY (9 pages + `landing.html`)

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

### 10. Sales page (`data/mc-landing.js`, `copy-landing.html`, and `landing.html`)

- **Question:** `How does the page turn a visitor into a lead?`
- **`statement.text`:** One sentence naming the offer and the letter's movement from recognition to a clear next step.
- **Canonical shape:** Write one continuous, single-column sales letter. Keep the demo's quiet, narrow letter layout: inline CSS, short paragraphs, no step cards, no navigation, no footer credit, and only a few natural subheads. Do not print framework names such as `Pain`, `Proof`, `Market gap`, `Value stack`, or `Closing letter` as headings.

**Write the beats below in this order.** The slot names describe data only; use the natural customer-facing language shown here, not the slot names.

1. **Headline and subhead.** Headline: `Now you can [desire], even if [obstacle]`. Follow it with a `So that...` subhead naming the result and the pain the offer removes. Do not lead with the product name.
2. **Open in the middle of a scene.** Start with a time/place moment grounded in the buyer's words. Move into the day-to-day pain in the buyer's language. Use one to three short, verbatim pull-quotes in `<figure class="pull-quote"><blockquote>...</blockquote><figcaption>[generic role]</figcaption></figure>`. Captions name a role only, such as `A shop owner`; never put a source, platform, company, author, or handle there. Every quote lead-in must be immediately followed by the quote, either in that same paragraph or in the next pull-quote figure. Close the opener with the reframe: `The problem is not you...` or equivalent.
3. **`[TESTIMONIAL]`** placeholder.
4. **Cost of inaction.** Use a persuasive line such as `You shouldn't have to choose between [this] and [that]`. Write exactly two paragraphs: one for the honest six-month cost and one for the honest six-year cost, separately. If the owner has no sourced stat, leave `[Your stat]`; do not invent amounts or outcomes.
5. **Belief and market gap.** Write exactly three paragraphs in this order: start with `At [Company], we believe...` and `[Your experience]`; explain what people usually tell the buyer to do and why that advice or those options fail to solve the real problem; then include `It is not your fault.` as the reframe (it may appear anywhere in that third paragraph).
6. **Better way.** Use the natural subhead `There's a better way.` The first paragraph starts with `Unlike...` and explains the distinct mechanism in contrast with generic competitor categories, not named brands. Follow with exactly three `Imagine...` lines.
7. **Offer clarity.** Name the offer, give one plain clarity line, then `Perfect for` three specific buyer situations.
8. **Benefits.** Use `You'll be able to:` and three to five concrete bullets. Pair every benefit with a parenthetical: `(so you can ...)` or `(without ...)`.
9. **Image and first full value stack.** Put `[IMAGE]` before one table with `Included` and `What others charge` columns. Add `Total value`, `Your price`, and CTA button one: `YES! I want my [offer]`.
10. **Deliverables.** Use a natural subhead such as `What your setup includes`, then `[DEMONSTRATION VIDEO]` or `[IMAGE]`, concise deliverables, and a clear result. Do not promise a delivery date unless the owner stated it; use `[Your timeline]` otherwise.
11. **Three-step plan.** Use `Here is how it works` and exactly three short steps. Make each step describe what the buyer does or what the offer does, not an internal framework.
12. **Repeat the value stack and CTA button two.** Recap the same included items and price in a short offer block, then repeat `YES! I want my [offer]`; do not add a second full table.
13. **Guarantee and proof.** Use `[Your guarantee]` unless the owner explicitly stated a real promise they will honor. Follow it with `[TESTIMONIAL]`.
14. **Why now.** Keep this beat. Use only a real seasonal or capacity reason; otherwise use `[Your reason to act now]`. No fabricated scarcity, timers, deadlines, or invented delivery window.
15. **Common questions.** Answer three to five real objections from the map. Do not invent service, integration, price, timing, contract, or cancellation terms; leave short bracket placeholders when those facts are not stated.
16. **Closing letter.** Start `From the desk of [Your name], [Your city]`, remind the reader what matters and what waiting may cost, then sign `[Your name], [Your title]`.
17. **`[TESTIMONIAL SECTION]`** placeholder.
18. **Final offer and CTA button three.** Repeat the offer and `Your price`, then end with a lead `<form method="post">` with no `action` and the `YES! I want my [offer]` submit button.

**Evidence and honesty rules:** Use only exact buyer/prospect quotes from this map. Every quoted phrase must appear verbatim in its own `quoteRefs`, and every cited quote must be buyer/prospect voice. List each paragraph, pull-quote, Imagine line, benefit, feature, plan step, and FAQ item on `copy-landing.html` and in `MARKETING-COPY.md`; show quote refs there, or mark a line with no buyer quote as `No buyer quote: your claim, confirm it`. Never present 8+ consecutive words from a map quote as unquoted prose. Keep source IDs, citations, and source tags off `landing.html`. A sentence introducing a quote (`put it`, `said`, `said it plainly`, `named this ... in N words`, `summed up`, `wrote`, or a trailing quote-introducing colon) must be followed immediately by that quote, inline or in the next pull-quote figure; never leave a lead-in hanging before ordinary prose. In the letter, do not name source sites or domains, publications, companies, platforms, competitors, or authors. Attribute only with a generic role (`a shop owner`, `an operator`, `an industry observer`). No em-dashes or en-dashes as dashes, no AI tells, no made-up proof, and no promises hidden in parentheticals. Do not state lock-in, contract, cancel-anytime, guarantee, refund, money-back, risk-free, within-N-days/weeks, first-week/month delivery, credit-meter, walk-away, or keep-what-is-yours terms unless the owner explicitly stated them. Otherwise use short inline placeholders such as `[Your terms]`, `[Your timeline]`, `[Your price]`, or `[Your guarantee]` and list them in `landing.beforePublish`. Never put `Confirm before publishing` sentences or a visible `Before you publish` checklist on `landing.html`; `connectNote` belongs inside an HTML comment only.

**`data/mc-landing.js` shape:** Keep all customer-facing copy generic to the current map; the builder must not contain any one business's copy. The existing `landing` schema already supports this flow:

```js
"landing": {
  "headline": "Now you can [desire], even if [obstacle]",
  "subhead": "So that [result] without [pain]",
  "opener": {
    "paragraphs": [
      { "text": "Open on a buyer-grounded time/place scene, then name the pain.", "quoteRefs": ["bj-05 Q08"] },
      { "text": "The problem is not you...", "quoteRefs": [] },
      { "text": "Close the opener on what the buyer wants.", "quoteRefs": ["bj-04 Q03"] }
    ],
    "pullQuotes": [
      { "intro": "A short lead-in immediately before this quote:", "text": "Verbatim buyer words.", "who": "A shop owner", "quoteRef": "bj-05 Q07" }
    ]
  },
  "cost": {
    "subhead": "You shouldn't have to choose between [this] and [that]",
    "paragraphs": [
      { "text": "Six months from now, ... [Your stat]", "quoteRefs": [] },
      { "text": "Six years from now, ...", "quoteRefs": ["bj-08 Q01"] }
    ]
  },
  "marketGap": {
    "subhead": "",
    "paragraphs": [
      { "text": "At [Company], we believe ... [Your experience]", "quoteRefs": [] },
      { "text": "What everyone tells the buyer to do, and why it fails.", "quoteRefs": ["bj-11 Q05"] },
      { "text": "It is not your fault...", "quoteRefs": [] }
    ]
  },
  "betterWay": {
    "subhead": "There's a better way.",
    "paragraphs": [
      { "text": "Unlike [generic competitor categories], this works because ...", "quoteRefs": ["bj-05 Q07"] }
    ],
    "imagine": [
      { "text": "Imagine ...", "quoteRefs": ["bj-04 Q03"] },
      { "text": "Imagine ...", "quoteRefs": ["bj-05 Q06"] },
      { "text": "Imagine ...", "quoteRefs": ["bj-05 Q08"] }
    ]
  },
  "clarity": {
    "name": "[Offer name]",
    "tagline": "One clear offer line.",
    "paragraphs": [{ "text": "What it is, for whom, and what it does.", "quoteRefs": [] }],
    "perfectFor": ["Buyer situation A", "Buyer situation B", "Buyer situation C"]
  },
  "benefits": [
    { "text": "Concrete outcome", "aside": "so you can ...", "quoteRefs": ["bj-05 Q08"], "flag": "" }
  ],
  "valueStack": {
    "title": "Everything in [Offer name]",
    "recapLead": "Ready for [Offer name]?",
    "recapSummary": "Short plain-language recap.",
    "finalLead": "Start with [Offer name] below.",
    "items": [{ "item": "Included deliverable", "elsewhere": "[What others charge]" }],
    "elsewhereTotal": "[Total value]",
    "yourPrice": "[Your price]"
  },
  "features": {
    "subhead": "What your setup includes",
    "mediaPlaceholder": "DEMONSTRATION VIDEO",
    "items": [{ "name": "Deliverable", "description": "What the buyer receives.", "quoteRefs": [] }],
    "result": "The clear result of the offer, with no unstated timing promise."
  },
  "plan": {
    "subhead": "Here is how it works",
    "steps": [
      { "text": "Step one.", "quoteRefs": [] },
      { "text": "Step two.", "quoteRefs": [] },
      { "text": "Step three.", "quoteRefs": [] }
    ]
  },
  "guarantee": { "subhead": "", "paragraphs": [{ "text": "[Your guarantee]", "quoteRefs": [] }] },
  "urgency": { "subhead": "Why now", "paragraphs": [{ "text": "[Your reason to act now]", "quoteRefs": [] }] },
  "faq": [
    { "stage": "Problem Aware", "question": "A real buyer objection?", "answer": "A truthful answer, or [Your terms].", "quoteRefs": [], "flag": "" }
  ],
  "letter": {
    "from": "[Your name], [Your city]",
    "paragraphs": [{ "text": "Personal closing letter.", "quoteRefs": [] }],
    "signoff": "[Your name], [Your title]"
  },
  "cta": { "button": "YES! I want my [offer]" },
  "form": {
    "fields": [{ "name": "name", "label": "Your name", "type": "text" }],
    "button": "YES! I want my [offer]"
  },
  "connectNote": "Connect this form before publishing: set its action to your form handler and send one test submission.",
  "beforePublish": [
    "Replace every bracket placeholder with an owner-confirmed fact or leave the placeholder in place.",
    "Replace [TESTIMONIAL], [IMAGE], [DEMONSTRATION VIDEO], and [TESTIMONIAL SECTION] with real assets, or remove any you do not have."
  ]
}
```

- `copy-landing.html` is the working copy and traceability view. It renders the one `Before you publish` checklist from `landing.beforePublish`, plus paragraph/quote traceability. Keep those checklists and source IDs off the standalone `landing.html`.
- Standalone `landing.html` must use one inline `<style>`, zero `<script>` tags, zero external `src` or `href`, no footer credit, no nav, no framework-label headings, no quote IDs/source tags, and invisible `data-beat` markers in the order `headline`, `opener`, `cost`, `market-gap`, `better-way`, `clarity`, `benefits`, `offer-1`, `features`, `plan`, `offer-2`, `guarantee`, `urgency`, `faq`, `letter`, `offer-final`. Render at least three `YES! I want my ...` buttons and keep the no-action `method="post"` form inside `offer-final`. It must stay a continuous single-column letter, responsive from 390px to 1440px with no horizontal scroll, no fake urgency, and no invented promises.

### 11. A week of posts (`data/mc-posts.js`, `copy-posts.html`)

- **Question:** `What seven posts, one per format, speak to them?`
- **`statement.text`:** ONE sentence naming the prevailing-knowledge myths the week takes on and who it speaks to.
- **The seven posts:** one post in each of the six formats below, plus a second 7-Question post on a **different** prevailing-knowledge myth. Fill every slot from the empathy map (buyer or prospect quotes for pain and objections, same voice rules as every page) and from what the user stated. The owner's own qualifications, numbers, clients, struggles, stories and milestones appear only as `[Confirm before publishing: ...]` unless the user stated them.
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
| | `opener` (results + painful situation + inline words + pull-quotes) | `bj-02`..`bj-06`, `mc-story` | Q3 (`desire`), Q4 (`problem`), Q5 (`pain`) | `from your answers` |
| | `cost` | `bj-07`, `bj-08` | Q5 (`pain`) | `from your answers` / `inference` |
| | `marketGap` (belief, prevailing knowledge, gap, agitation) | `bj-09`, `bj-11`, `bj-12`, `bj-14`, `ca-01`, `ca-05`, `mc-mission` | Q4 (`problem`), Q6 (`belief`), Q7 (`authority`) | `inference` |
| | `betterWay`, `clarity`, `benefits`, `features` | `bj-13`, `bj-14`, `of-01`, `of-02` | Q2, Q3, Q8 (`offer`), Q9 (`mechanism`) | `from your answers` / `inference` |
| | `faq` | Doubts/frustrations from `bj-09`, `bj-11`, `bj-12`, `ca-05`, `mc-journey` | Q4 (`problem`), Q5 (`pain`), Q7 (`authority`), Q9 (`mechanism`) | `inference` |
| | `valueStack` prices, `guarantee`, `urgency`, `letter.from` / `signoff`, `[Owner result]` | the user's own words only | Q7, Q8, Q10 when stated | Short inline bracket placeholders (`[Your price]`, `[Your guarantee]`, etc.) + `beforePublish` checklist |
| | `plan` (3-step plan), `cta.button`, `form`, `connectNote`, `beforePublish` | `mc-cta`, `of-01` (`How it works`), `of-02` CTAs, `marketing.js` contact | Q10 (`contact`), Q8 (`offer`), Q9 (`mechanism`) | `from your answers` |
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
- `MARKETING-COPY.md` covers `mc-mission`, `mc-pitch`, `mc-story`, `mc-cta`, `mc-journey`, `mc-story-ads`, `mc-landing`, `mc-posts`, `mc-emails` in order.

For each page section, include in this exact order:
1. Heading (`## <Page title>`) and the page question.
2. **Main statement** (with any non-empty flag noted in brackets).
3. **The evidence:** in map mode, each cited quote from `quoteRefs` with verbatim quote text, source link, date, and platform; in interview mode, the relevant answers under `"From your answers"`.
4. **Deliverable content:** the blocks in clean plain Markdown (fields, lists, cards, steps, Big Domino, scripts, posts, emails, or landing summary). Keep every `[Confirm before publishing: ...]` marker word for word; the validator checks the mirror carries each one.
5. **Worth exploring (Exploratory: not proven yet):** the 1–3 `explore` items.
6. **Notes** (when present).

---

## Fallback HTML skeleton for `landing.html` (when Node is unavailable)

When Node is available, use the local landing-page builder rather than hand-editing this file. Without Node, copy this skeleton into `site/landing.html` and replace every `[SLOT]` with HTML-escaped, owner-confirmed copy. Keep the CSS and the beat order. Use role-only captions for exact buyer quotes, never name a source, platform, publisher, company, or author in the letter. Keep terms not supplied by the owner in short bracket placeholders and add each to `landing.beforePublish`. The template is generic: do not put one business's copy into the builder or this skeleton.

```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>[Headline] · [Company]</title>
  <link rel="icon" href="data:,">
  <style>:root{--ink:#0c1015;--ink-2:#334155;--muted:#64748b;--paper:#ffffff;--bg:#f8f9fa;--line:#e2e5e9;--lime:#ccf541;--lime-soft:#f3fccf;--font:system-ui,-apple-system,"Segoe UI",Roboto,"Helvetica Neue",Arial,sans-serif;--display:"Archivo","Helvetica Neue",Arial,system-ui,sans-serif}
*{box-sizing:border-box}
html{scroll-behavior:smooth}
body{margin:0;background:var(--paper);color:var(--ink);font:18px/1.7 var(--font);overflow-x:clip}
.letter-wrap{max-width:680px;margin:0 auto;padding:56px 22px 72px}
a{color:var(--ink);text-decoration:underline;text-decoration-color:var(--lime);text-decoration-thickness:3px;text-underline-offset:3px}
a:hover{background:var(--lime-soft)}
a:focus-visible,input:focus-visible,textarea:focus-visible,button:focus-visible{outline:3px solid var(--lime);outline-offset:2px}
.letter-head{margin:0 0 32px}
h1{font-family:var(--display);font-size:clamp(30px,5.5vw,46px);line-height:1.12;letter-spacing:-.03em;margin:0 0 16px;overflow-wrap:anywhere}
.subhead{font-size:20px;line-height:1.5;color:var(--ink-2);margin:0;overflow-wrap:anywhere}
h2{font-family:var(--display);font-size:clamp(22px,3.6vw,28px);line-height:1.25;letter-spacing:-.02em;margin:38px 0 14px;overflow-wrap:anywhere}
h3{font-size:18px;line-height:1.4;margin:0 0 6px;overflow-wrap:anywhere}
p{margin:0 0 18px;overflow-wrap:anywhere}
.beat{margin:0}
.pull-quote{margin:24px 0;padding:4px 0 4px 18px;border-left:3px solid var(--lime)}
.pull-quote blockquote{margin:0;font-size:19px;line-height:1.55;color:var(--ink)}
.pull-quote figcaption{margin:6px 0 0;font-size:14px;color:var(--muted)}
.placeholder{margin:24px 0;padding:10px 14px;border-left:3px dashed var(--line);color:var(--muted);font-size:14px;font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace}
.offer-name,.offer-lead,.lead-in{font-family:var(--display);font-size:21px;line-height:1.3;margin:28px 0 10px;overflow-wrap:anywhere}
.offer-stack .offer-lead{margin-top:0}
.recap-items{font-size:16px;color:var(--ink-2);margin:0 0 14px}
.faq-q{font-size:18px;line-height:1.4;margin:0 0 6px;overflow-wrap:anywhere}
.tagline{font-size:20px;font-weight:600;color:var(--ink-2);margin-bottom:14px}
.perfect-for{margin-top:10px}
.imagine-line{margin:0 0 14px}
.benefits,.features{margin:10px 0 24px;padding-left:22px}
.benefits li,.features li{margin:0 0 12px}
.aside{color:var(--ink-2)}
.offer-stack{margin:34px 0;padding:24px 0;border-top:2px solid var(--ink);border-bottom:2px solid var(--ink)}
.offer-stack h2{margin-top:0}
.stack{width:100%;border-collapse:collapse;margin:10px 0 14px;font-size:16px}
.stack th,.stack td{text-align:left;padding:9px 0;border-bottom:1px solid var(--line);vertical-align:top}
.stack .price,.stack th:last-child{text-align:right;padding-left:14px;white-space:nowrap}
.stack-line{display:flex;justify-content:space-between;gap:12px;font-weight:600;margin:8px 0}
.stack-yours{font-size:20px;margin-top:12px}
.cta-row{margin:20px 0 0}
.btn{display:inline-block;background:var(--lime);color:var(--ink);text-decoration:none;font-weight:700;font-size:17px;padding:13px 26px;border-radius:999px;border:1px solid var(--ink);cursor:pointer}
.btn:hover{background:#bfe92f}
.plan-steps{list-style:none;margin:14px 0 24px;padding:0}
.plan-steps li{margin:0 0 14px;padding-left:0}
.faq-item{margin:22px 0;padding-top:16px;border-top:1px solid var(--line)}
.faq-item:first-of-type{border-top:0;padding-top:0}
.closing-letter{margin-top:38px;padding-top:26px;border-top:1px solid var(--line)}
.from-desk{font-size:15px;font-weight:700;color:var(--muted);margin-bottom:16px}
.signoff{margin-top:20px;font-weight:600}
#get-started{margin-top:24px}
form{display:grid;gap:14px;margin-top:12px}
.field{display:flex;flex-direction:column;gap:6px;font-size:15px;font-weight:600}
.field input,.field textarea{width:100%;font:inherit;font-weight:400;padding:11px 12px;border:1px solid var(--line);border-radius:8px;background:var(--paper);color:var(--ink)}
@media (max-width:640px){.letter-wrap{padding:36px 16px 56px}body{font-size:17px}.stack .price,.stack th:last-child{white-space:normal}}</style>
</head>
<body>
  <main class="letter-wrap">
    <header class="letter-head" data-beat="headline">
      <h1>Now you can [desire], even if [obstacle]</h1>
      <p class="subhead">So that [result] without [pain].</p>
    </header>
    <div class="beat" data-beat="opener">
      <p>[Time and place from the buyer's words, opening in the middle of the scene.]</p>
      <p>[The buyer's pain, in their words.]</p>
      <p>[What the buyer wants.]</p>
      <p>[Short quote lead-in, immediately followed by the pull quote below.]</p>
      <figure class="pull-quote"><blockquote>[Verbatim buyer quote]</blockquote><figcaption>[Generic buyer role]</figcaption></figure>
      <p>[The problem is not you. Reframe the obstacle without blaming the buyer.]</p>
    </div>
    <p class="placeholder" data-placeholder="TESTIMONIAL">[TESTIMONIAL]</p>
    <div class="beat" data-beat="cost">
      <h2>You shouldn't have to choose between [this] and [that]</h2>
      <p>Six months from now, [honest cost of waiting]. [Your stat]</p>
      <p>Six years from now, [honest longer-term cost of waiting].</p>
    </div>
    <div class="beat" data-beat="market-gap">
      <p>At [Company], we believe [what should be true]. [Your experience]</p>
      <p>[What everyone tells the buyer to do, and why it does not solve the actual problem.]</p>
      <p>It is not your fault. [Explain the gap without blaming the buyer.]</p>
    </div>
    <div class="beat" data-beat="better-way">
      <h2>There's a better way.</h2>
      <p>Unlike [generic competitor categories], [your distinct mechanism and why it works].</p>
      <p class="imagine-line">Imagine [first grounded benefit].</p>
      <p class="imagine-line">Imagine [second grounded benefit].</p>
      <p class="imagine-line">Imagine [third grounded benefit].</p>
    </div>
    <div class="beat" data-beat="clarity">
      <p class="offer-name"><strong>[Offer name]</strong></p>
      <p class="tagline">[One clear offer line.]</p>
      <p>[What it is, for whom, and what it does.]</p>
      <p class="perfect-for"><strong>Perfect for</strong> [buyer situation A], [buyer situation B], and [buyer situation C].</p>
    </div>
    <div class="beat" data-beat="benefits">
      <p><strong>You'll be able to:</strong></p>
      <ul class="benefits">
        <li>[Concrete outcome] <span class="aside">(so you can [reason])</span></li>
        <li>[Concrete outcome] <span class="aside">(without [pain])</span></li>
        <li>[Concrete outcome] <span class="aside">(so you can [reason])</span></li>
      </ul>
    </div>
    <div class="beat" data-beat="offer-1">
      <p class="placeholder" data-placeholder="IMAGE">[IMAGE]</p>
      <div class="offer-stack">
        <p class="offer-lead"><strong>Everything in [Offer name]</strong></p>
        <table class="stack">
          <thead><tr><th scope="col">Included</th><th scope="col">What others charge</th></tr></thead>
          <tbody>
            <tr><td>[Included item 1]</td><td class="price">[What others charge]</td></tr>
            <tr><td>[Included item 2]</td><td class="price">[What others charge]</td></tr>
            <tr><td>[Included item 3]</td><td class="price">[What others charge]</td></tr>
          </tbody>
        </table>
        <p class="stack-line"><span>Total value</span><span>[Total value]</span></p>
        <p class="stack-line stack-yours"><span>Your price</span><span>[Your price]</span></p>
        <p class="cta-row"><a class="btn" href="#get-started">YES! I want my [offer]</a></p>
      </div>
    </div>
    <div class="beat" data-beat="features">
      <h2>What your setup includes</h2>
      <p class="placeholder" data-placeholder="DEMONSTRATION VIDEO">[DEMONSTRATION VIDEO]</p>
      <ul class="features">
        <li><strong>[Deliverable 1].</strong> [What the buyer receives.]</li>
        <li><strong>[Deliverable 2].</strong> [What the buyer receives.]</li>
        <li><strong>[Deliverable 3].</strong> [What the buyer receives.]</li>
      </ul>
      <p>[Clear result. Use [Your timeline] unless a delivery timeframe was stated by the owner.]</p>
    </div>
    <div class="beat" data-beat="plan">
      <p class="lead-in"><strong>Here is how it works</strong></p>
      <ol class="plan-steps">
        <li><strong>Step 1:</strong> [First simple action.]</li>
        <li><strong>Step 2:</strong> [What happens next.]</li>
        <li><strong>Step 3:</strong> [What the buyer does or receives.]</li>
      </ol>
    </div>
    <div class="beat" data-beat="offer-2">
      <div class="offer-stack offer-recap">
        <p class="offer-lead"><strong>Ready for [Offer name]?</strong></p>
        <p class="recap-items">[Short plain-language recap of the included items.]</p>
        <p class="stack-line stack-yours"><span>Your price</span><span>[Your price]</span></p>
        <p class="cta-row"><a class="btn" href="#get-started">YES! I want my [offer]</a></p>
      </div>
    </div>
    <div class="beat" data-beat="guarantee">
      <p>[Your guarantee]</p>
    </div>
    <p class="placeholder" data-placeholder="TESTIMONIAL">[TESTIMONIAL]</p>
    <div class="beat" data-beat="urgency">
      <h2>Why now</h2>
      <p>[A true seasonal or capacity reason, or [Your reason to act now].]</p>
    </div>
    <div class="beat" data-beat="faq">
      <h2>Common questions</h2>
      <div class="faq-item"><p class="faq-q"><strong>[Buyer objection 1?]</strong></p><p>[A truthful answer, or a short bracket placeholder for unstated facts.]</p></div>
      <div class="faq-item"><p class="faq-q"><strong>[Buyer objection 2?]</strong></p><p>[A truthful answer, or a short bracket placeholder for unstated facts.]</p></div>
      <div class="faq-item"><p class="faq-q"><strong>[Buyer objection 3?]</strong></p><p>[A truthful answer, or a short bracket placeholder for unstated facts.]</p></div>
    </div>
    <div class="beat closing-letter" data-beat="letter">
      <p class="from-desk">From the desk of [Your name], [Your city]</p>
      <p>[Personal closing: who the reader is and what waiting may cost.]</p>
      <p class="signoff">[Your name], [Your title]</p>
    </div>
    <p class="placeholder" data-placeholder="TESTIMONIAL SECTION">[TESTIMONIAL SECTION]</p>
    <div class="beat" data-beat="offer-final">
      <div class="offer-stack offer-recap">
        <p class="offer-lead"><strong>Start with [Offer name] below.</strong></p>
        <p class="stack-line stack-yours"><span>Your price</span><span>[Your price]</span></p>
        <div id="get-started">
          <!-- HOW TO CONNECT THIS FORM: [Your form handler] -->
          <form method="post">
            <label class="field" for="field-1"><span>Your name</span><input id="field-1" name="name" type="text"></label>
            <label class="field" for="field-2"><span>Email address</span><input id="field-2" name="email" type="email"></label>
            <label class="field" for="field-3"><span>What would you like help with?</span><textarea id="field-3" name="message" rows="4"></textarea></label>
            <div class="cta-row"><button class="btn" type="submit">YES! I want my [offer]</button></div>
          </form>
        </div>
      </div>
    </div>
  </main>
</body>
</html>
```
