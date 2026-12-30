# Offer and Marketing Copy Method

Read this before writing `data/marketing.js`, any `data/of-*.js`, `data/mc-*.js` or `data/em-*.js` file, `OFFER.md`, `MARKETING-COPY.md`, `EMAIL.md`, or `landing.html`. For the exact JavaScript envelope and block schemas, read `../marketing-research/data-format.md`.

## Shared page envelope and rules (every `of-*`, `mc-*`, and `em-*` page)

Each `site/data/of-*.js`, `mc-*.js`, and `em-*.js` file makes one plain-text `EmpathyMap.page({...});` call: no HTML/Markdown in JSON strings. `email.md` owns email-specific rules; this shared envelope/voice still applies:

- `id`: exact ID: `of-01`–`of-03`, `mc-mission`–`mc-posts`, or `em-overview`–`em-broadcasts`; `built`: `YYYY-MM-DD`.
- `source`: `derived` (`answers` only survives on older quick-interview pages); `statement`: `{ "text": "One sentence answering the question, tailored to this business's industry and offer.", "flag": "" }`.
- `quotes`: `[]`; these pages cite research quotes via `quoteRefs` instead of copying them. Refs use `"<pageId> Q01"`; map mode requires a valid ref unless statement is `unproven`; interview mode uses `[]`.
- `answerKeys`: `[]`.
- `explore`: 1–3 `{ "text": "...", "quoteRefs": [] }` items, auto-rendered under `Worth exploring` / `Exploratory: not proven yet`; keep focused.
- `blocks`: only `text`, `fields`, `list`, `cards`, `steps`, `table`.
- `notes`: plain-language evidence limits, missing research pages, or assumptions.

### `data/marketing.js`

```js
EmpathyMap.marketing({"business":"<name>","audience":"<buyer>","industry":"<industry>","offer":"<offer>","contact":"<contact>","source":"map","created":"YYYY-MM-DD","areas":{"offer":"<summary>","copy":"<summary>"},"answers":[]});
```

### Evidence, flag, and honesty rules

- **Allowed `flag` values anywhere:** `""`, `"inference"`, `"from your answers"`, `"estimate"`, `"unproven"`.
- **Never-empty rule:** never leave any statement, field, card, step, or item text empty. When a detail the owner never gave is needed, write `"[Not answered yet: <missing detail in plain words>]"` with `"flag": "unproven"`.
- **Inline citations:** write `(bj-05 Q01)` or `(ca-04 Q02)` in prose to link directly to that quote.
- **Verbatim quoted phrases:** any phrase wrapped in `"..."`, `“...”`, `„…“`, `«…»`, or `「…」` in any text field MUST appear verbatim inside a quote cited by that item or page (own `quotes`, page `quoteRefs`, or item `quoteRefs`), compared after Unicode NFC normalization, whitespace collapsing, and converting curly apostrophes to straight apostrophes. Never leave an odd count of straight double quotes (`"`) in any text field. Keep non-English quotes in their original language.
- **Evidence is buyer voice.** Every quote you cite as evidence (page `quoteRefs`, sales-page paragraph/pull-quote/benefit/FAQ `quoteRefs`, post `quoteRefs`) must be a `buyer` or `prospect` quote: first-person words of someone in the audience. Never use a `competitor` quote, a journalist's narration, an editorial line, or vendor, consultant, or blog advice as proof of what buyers think. A `competitor` quote may be cited only in an item's own `quoteRefs` (or an `explore` item) as competitor context, for example where competitors advertise. If too few buyer-voice quotes back a page, cite fewer and flag the statement rather than padding it.
- **Confirm before publishing.** Never state a guarantee, risk reversal, trial, price, timeframe, contract or cancellation term, feature, or policy the user did not give you (in `data/marketing.js` `business`, `offer`, `contact`, or `answers`). Across Offer pages and other Marketing Copy pages, write it as a suggestion inside `[Confirm before publishing: <suggestion>]`, for example `[Confirm before publishing: a four-week trial, cancel anytime]`, with no `]` inside the marker, and keep the identical marker in `OFFER.md` and `MARKETING-COPY.md`. On the sales page (`mc-landing` `landing` and `landing.html`), this applies to every body paragraph, benefit, feature, step, and FAQ answer: do not state unstated commitments as facts; use short bracket placeholders such as `[Your terms]` or `[Your timeline]` (or specific placeholders like `[Your guarantee]`) instead of long `"Confirm before publishing: ..."` sentences, and list every placeholder or claim to confirm in `landing.beforePublish` so it appears in ONE short `"Before you publish"` checklist on `copy-landing.html` and in `MARKETING-COPY.md`. Do not claim unprovided contract or cancellation terms, guarantees, refunds, lock-in, credit meters, timelines, or other promises. The validator fails unmarked commitment words unless they appear in the user's own words.
- **Counts come from the data.** Any count in `notes` (quotes cited, pages used) is written from the finished data, never estimated beforehand.
- **No invented numbers or fake proof:** outside a verbatim quoted phrase from a cited quote, never write percentages, multipliers, currency amounts, or customer/client/people/user counts. Never invent testimonials, reviews, or contact details.
- **Transformation-first headlines:** lead with who the customer becomes or what changes in their life/work, never a feature list.
- **Tailor every page:** anchor every sentence in this specific business's industry, audience, and offer — never generic marketing boilerplate.

## Plan, focus report, and practice card

Follow `../marketing-research/data-format.md`: five research-ranked priorities (full quote, saved owner verdict, competitor gap, USP, asset links); three phases of linked steps (recorded done dates; counters from strategy Rhythm); and a cited synthetic persona with three exact copy lines. Research writes only the complete-research report; `/marketing` writes all missing files after the kit; `/practice-customer` reuses the persona.

### Quick reference: research pages that feed `/marketing`

Buyer evidence: `bj-01`–`bj-14` (`../marketing-research/method.md`). Competitor evidence: `ca-01`–`ca-08` (`competitive.md`). The slot-to-source mapping below identifies what each output uses.

---

## Area 3: OFFER (3 pages — build these first)

Build `of-01`, `of-02`, and `of-03` before Marketing Copy so every ad, email, and landing page pulls from one consistent offer.

### Design principles for any industry's offer

Apply to any industry:
- **One focused slice:** offer the highest-relief, easiest-to-deliver solution to the loudest obstacle, not the whole suite.
- **Low-risk, real ask:** use a credible entry (no-cost setup, time-boxed pilot, capped cohort, or reviewed application instead of an open sales calendar). Unstated terms are `[Confirm before publishing: ...]` suggestions, never facts.
- **Honest exchange:** state what each side gives (real use and candid feedback); use a testimonial only if earned. Never fabricate testimonials or guarantee numbers. Confirm unstated exchange terms.
- **Customer control:** suggest control/easy exit (for example, no lock-in) with `[Confirm before publishing: ...]` unless user-stated.

### 1. Core offer (`data/of-01.js`, `offer-01-statement.html`)

- **Question:** `What do we offer, by what mechanism, and how does it work?`
- **`statement.text`:** One clear, tailored sentence combining offer, mechanism, and customer outcome (Power Offer "Offer" step).
- **Required blocks:**
  1. `fields` block with **exact labels**:
     - `Offer` — focused slice plus low-risk ask, honest exchange, and customer control; put each unstated term inside `[Confirm before publishing: ...]`.
     - `Mechanism` — distinct method/vehicle that closes the `bj-12` gap.
     - `How it works` — plain step-by-step of what happens after yes.
  2. `text` block with **exact heading** `"Big Domino"`:
     - Fill the Offer Crafting Big Domino belief statement for this business:
       > "If I can make (AUDIENCE) believe the only way to get (DESIRED RESULT) is through (NEW METHOD / MECHANISM), and the only way to do that is through (OUR OFFER / PRODUCT), then every other objection falls away."
     - Make each slot concrete and business-specific; name the belief that unlocks the sale.

### 2. Headlines and benefits (`data/of-02.js`, `offer-02-building-blocks.html`)

- **Question:** `What headlines, benefits and calls to action sell it?`
- **`statement.text`:** One sentence naming the primary transformation promise and shared angle.
- **Required blocks:**
  1. `fields` block with **exact heading** `"Headline variables"`, containing all 12 items with **exact labels**:
     - `Audience` (`bj-01`); `#1 keyword` (top goal/category phrase; `bj-02`, `bj-04`, `ca-04`); `#2 keyword` (second high-signal phrase; `bj-02`, `bj-05`, `bj-13`); `What you sell` (plain focused offer name) and `What it is` (deliverable category/format; both `of-01`); `Curiosity word` (fresh, grounded mechanism label, no hype; `bj-14`, `of-01`, `ca-03`); `#1 result` (primary transformation; `bj-04`, `bj-13`); `#2 result` (secondary payoff; `bj-03`, `bj-04`); `Magic-wand payoff` (identity/feeling; `bj-03`, `bj-04`); `Pain to avoid` (daily drain; `bj-05`, `bj-06`, `bj-11`); `Roadblock (even if...)` (their constraint, written `even if...`; `bj-05`, `bj-06`, `bj-11`); `Timeframe` (honest qualitative first-win horizon; `bj-07`, `bj-08`; no invented numeric guarantees; flag inferred values `estimate` or `inference`). All 12 labels are exact.
  2. `list`, exact heading `Headlines`: **8–10** transformation-first items; each tagged `hot`, `warm`, or `cold`, and all tags appear. Give 2–4 of each: cold leads with pain, magic-wand payoff, result, or curiosity + roadblock, with no product jargon; warm pairs result with curiosity or deliverable + roadblock, contrasting the new mechanism with old frustrations; hot pairs audience, offer, result(s), timeframe, and low-risk entry.
  3. `list`, exact heading `Benefits`: at least 3 (recommended 4–6) mechanism-to-customer wins, each backed by `quoteRefs` or `flag`.
  4. `list`, exact heading `Calls to action`: at least 3 (recommended 3–5), short natural low-pressure friend-text openers for the real contact path; no stiff corporate buttons or pushy slogans.

### 3. Offer drop (`data/of-03.js`, `offer-03-offer-drop.html`)

- **Question:** `What three messages introduce the offer?`
- **`statement.text`:** One sentence on how the three short messages lead with value and keep the prospect in control.
- **Required block:**
  - `cards` block with **exactly 3 items**, titles **exactly**:
    1. `"1. Offer drop"` — conversational six beats in order: warm **intro**, recognize their situation (**rapport**), transformation-first `of-02` **headline**, 2–3 `of-02` **benefits**, `of-01` focused slice/low-risk ask/honest exchange (**offer**), and friend-text `of-02` **CTA**.
    2. `"2. Value drop"` — useful gift, quick check, template, or fix usable in **under 5 minutes**, relieving part of the obstacle with no pitch.
    3. `"3. Qualification question"` — one easy yes/no question asking if the problem is active now; "no" leaves them fully in control, without guilt or pressure.

---

## Area 4: MARKETING COPY (8 pages + `landing.html`)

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
- **`statement.text`:** One sentence explaining how cold value earns permission for the warm lead magnet and hot offer.
- **Core method (encode for ANY industry):**
- Earn permission at each stage; don't pitch cold strangers.
- Open every script and short copy on a vivid, concrete quote-grounded moment (time, place, frustration), not a slogan.
- Name the real enemy (broken workflow, hidden second shift, lock-in, leaky process), never blame the buyer; contrast the old way with the relieving new mechanism.
- Use one focused slice, low-risk ask, honest exchange (real use + feedback; testimonial only if earned), and customer control (e.g. no lock-in). Put unstated terms in `[Confirm before publishing: ...]`.
- **Required blocks:**
  1. `fields` heading exactly `The slice`, with exactly `Focused slice` (narrow high-relief wedge), `Low-risk ask` (no-cost setup, time-boxed pilot, capped cohort, or reviewed application rather than open sales calendar), and `Honest exchange` (real use, honest feedback, earned testimonial only, easy exit). Mark the latter two `[Confirm before publishing: ...]` unless user-stated.
  2. `cards` block with **exact heading** `"Stage 1 · Cold: value"`:
     - **1–2 `Script` cards** + **1 `Short copy`**. Give only what/why value: zero product, price, or offer pitch. Viewers self-qualify on pain and desire. Open on a vivid cited moment and name the enemy.
  3. `cards` block with **exact heading** `"Stage 2 · Warm: lead magnet"`:
     - **1–2 `Script` cards** + **1 `Short copy`**. Offer something useful now (tonight or in minutes). Each `Script` MUST use a natural suggestion bridge from insight to lead magnet, contrasting old way and new mechanism.
  4. `cards` block with **exact heading** `"Stage 3 · Hot: offer"`:
     - **1–2 `Script` cards** + **1 `Short copy`**. Present `of-01` to engaged warm viewers; state the low-risk ask, honest exchange, and customer control (confirm unstated terms), then end with a friend-text CTA.
- **Map-mode evidence:** Every card in all three blocks has non-empty `quoteRefs` to `bj-*`/`ca-*` evidence for its vivid moment, enemy, and desire.

### 10. Sales page (`data/mc-landing.js`, `copy-landing.html`, and `landing.html`)

- **Question:** `How does the page turn a visitor into a lead?`
- **`statement.text`:** One sentence naming the offer and the letter's movement from recognition to a clear next step.
- **Canonical shape:** One continuous, single-column sales letter with quiet/narrow layout, inline CSS, short paragraphs, a few natural subheads, and no step cards, navigation, or footer credit. Never use framework names (`Pain`, `Proof`, `Market gap`, `Value stack`, `Closing letter`) as headings.

**Write the beats below in this order.** The slot names describe data only; use the natural customer-facing language shown here, not the slot names.

1. **Headline and subhead.** Use `Now you can [desire], even if [obstacle]`; follow with `So that...` naming result and removed pain. Don't lead with product name.
2. **Open in the middle of a scene.** Start with a buyer-grounded time/place, then their daily pain. Use 1–3 short verbatim pull-quotes in `<figure class="pull-quote"><blockquote>...</blockquote><figcaption>[generic role]</figcaption></figure>`. Captions give a role only (`A shop owner`), never source/platform/company/author/handle. Every quote lead-in is followed immediately by its quote, inline or in the next figure. Close with `The problem is not you...` or equivalent.
3. **`[TESTIMONIAL]`** placeholder.
4. **Cost of inaction.** Use a line such as `You shouldn't have to choose between [this] and [that]`, then exactly two paragraphs: honest six-month and six-year costs. Use `[Your stat]` if no sourced stat; invent no amounts/outcomes.
5. **Belief and market gap.** Exactly three paragraphs: `At [Company], we believe...` plus `[Your experience]`; usual advice/options and why they fail; then the `It is not your fault.` reframe in paragraph three.
6. **Better way.** Natural subhead `There's a better way.` First paragraph starts `Unlike...` and explains mechanism against generic competitor categories, not brands; follow with exactly three `Imagine...` lines.
7. **Offer clarity.** Name the offer, give one plain clarity line, then `Perfect for` and three specific buyer situations.
8. **Benefits.** `You'll be able to:` plus 3–5 concrete bullets; each has `(so you can ...)` or `(without ...)`.
9. **Image and first full value stack.** `[IMAGE]` before one `Included`/`What others charge` table; add `Total value`, `Your price`, and CTA one: `YES! I want my [offer]`.
10. **Deliverables.** Natural subhead (e.g. `What your setup includes`), then `[DEMONSTRATION VIDEO]` or `[IMAGE]`, concise deliverables, and result. No unstated delivery date; use `[Your timeline]`.
11. **Three-step plan.** `Here is how it works` and exactly three short buyer/offer steps, not an internal framework.
12. **Repeat the value stack and CTA two.** Recap the same items and price in a short offer block; repeat `YES! I want my [offer]`, no second full table.
13. **Guarantee and proof.** `[Your guarantee]` unless owner explicitly stated a real promise they honor; then `[TESTIMONIAL]`.
14. **Why now.** Keep beat; use only a real seasonal/capacity reason or `[Your reason to act now]`. No fabricated scarcity, timers, deadlines, or delivery windows.
15. **Common questions.** Answer 3–5 real map objections. Don't invent service, integration, price, timing, contract, or cancellation terms; use short placeholders if unstated.
16. **Closing letter.** Start `From the desk of [Your name], [Your city]`, remind what matters and waiting's cost, then sign `[Your name], [Your title]`.
17. **`[TESTIMONIAL SECTION]`** placeholder.
18. **Final offer and CTA three.** Repeat offer and `Your price`; end with a lead `<form method="post">` with no `action` and `YES! I want my [offer]` submit button.

**Ready to use (when `data/business.js` exists).** Follow the beats without placeholders business details can fill (SKILL.md rule 9a): omit beats 3, 13's proof, and 17; show owner photo/logo at beat 9 when given, and omit `What others charge`/`Total value` without prices; use owner's `guarantee` at beat 13 or omit it; omit beat 14 (`urgency: null`) without a true reason; sign beat 16 with `ownerName`, `city`, `ownerTitle` (or business name); replace beat 18's form with owner's `cta`, booking link, phone, email, hours, and area. Every button links to booking page, otherwise landing page.

**Evidence and honesty rules:** Use only exact buyer/prospect quotes from this map. Every quoted phrase must appear verbatim in its own `quoteRefs`, and every cited quote must be buyer/prospect voice. List each paragraph, pull-quote, Imagine line, benefit, feature, plan step, and FAQ item on `copy-landing.html` and in `MARKETING-COPY.md`; show quote refs there, or mark a line with no buyer quote as `No buyer quote: your claim, confirm it`. Never present 8+ consecutive words from a map quote as unquoted prose. Keep source IDs, citations, and source tags off `landing.html`. A sentence introducing a quote (`put it`, `said`, `said it plainly`, `named this ... in N words`, `summed up`, `wrote`, or a trailing quote-introducing colon) must be followed immediately by that quote, inline or in the next pull-quote figure; never leave a lead-in hanging before ordinary prose. In the letter, do not name source sites or domains, publications, companies, platforms, competitors, or authors. Attribute only with a generic role (`a shop owner`, `an operator`, `an industry observer`). Never use `testimonial`, `testimonials`, `our customers`, or `reviews` outside the `[TESTIMONIAL]`/`[TESTIMONIAL SECTION]` placeholders. No em-dashes or en-dashes as dashes, no AI tells, no made-up proof, and no promises hidden in parentheticals. Do not state lock-in, contract, cancel-anytime, guarantee, refund, money-back, risk-free, within-N-days/weeks, first-week/month delivery, credit-meter, walk-away, or keep-what-is-yours terms unless the owner explicitly stated them. Otherwise use short inline placeholders such as `[Your terms]`, `[Your timeline]`, `[Your price]`, or `[Your guarantee]` and list them in `landing.beforePublish`. Never put `Confirm before publishing` sentences or a visible `Before you publish` checklist on `landing.html`; `connectNote` belongs inside an HTML comment only.

**`data/mc-landing.js` shape:** Keep all customer-facing copy generic to the current map; the builder must not contain any one business's copy. The existing `landing` schema already supports this flow:

```js
"landing": {
  "headline": "<headline>", "subhead": "<subhead>",
  "opener": { "paragraphs": [{ "text": "<text>", "quoteRefs": [] }], "pullQuotes": [{ "intro": "<intro>", "text": "<quote>", "who": "<role>", "quoteRef": "<pageId> Qnn" }] },
  "cost": { "subhead": "<subhead>", "paragraphs": [{ "text": "<text>", "quoteRefs": [] }] },
  "marketGap": { "subhead": "", "paragraphs": [{ "text": "<text>", "quoteRefs": [] }] },
  "betterWay": { "subhead": "<subhead>", "paragraphs": [{ "text": "<text>", "quoteRefs": [] }], "imagine": [{ "text": "<text>", "quoteRefs": [] }] },
  "clarity": { "name": "<offer>", "tagline": "<tagline>", "paragraphs": [{ "text": "<text>", "quoteRefs": [] }], "perfectFor": ["<situation>"] },
  "benefits": [{ "text": "<text>", "aside": "<aside>", "quoteRefs": [], "flag": "" }],
  "valueStack": { "title": "<title>", "recapLead": "<lead>", "recapSummary": "<summary>", "finalLead": "<lead>", "items": [{ "item": "<deliverable>", "elsewhere": "<price>" }], "elsewhereTotal": "<total>", "yourPrice": "<price>" },
  "features": { "subhead": "<subhead>", "mediaPlaceholder": "<asset>", "items": [{ "name": "<name>", "description": "<description>", "quoteRefs": [] }], "result": "<result>" },
  "plan": { "subhead": "<subhead>", "steps": [{ "text": "<text>", "quoteRefs": [] }] },
  "guarantee": { "subhead": "", "paragraphs": [{ "text": "<text>", "quoteRefs": [] }] },
  "urgency": { "subhead": "<subhead>", "paragraphs": [{ "text": "<text>", "quoteRefs": [] }] },
  "faq": [{ "stage": "<stage>", "question": "<question>", "answer": "<answer>", "quoteRefs": [], "flag": "" }],
  "letter": { "from": "<name, city>", "paragraphs": [{ "text": "<text>", "quoteRefs": [] }], "signoff": "<name, title>" },
  "cta": { "button": "<button>" },
  "form": { "fields": [{ "name": "<name>", "label": "<label>", "type": "<type>" }], "button": "<button>" },
  "connectNote": "<connection note>", "beforePublish": ["<check>"]
}
```

- `copy-landing.html` is the working copy and traceability view. It renders the one `Before you publish` checklist from `landing.beforePublish`, plus paragraph/quote traceability. Keep those checklists and source IDs off the standalone `landing.html`.
- Standalone `landing.html` must use one inline `<style>`, zero `<script>` tags, zero external `src` or `href` (with `data/business.js` saved, the only links out are the owner's own booking, landing, website and social pages from it, plus `tel:` and `mailto:`; nothing loads from the network), no footer credit, no nav, no framework-label headings, no quote IDs/source tags, and invisible `data-beat` markers in the order `headline`, `opener`, `cost`, `market-gap`, `better-way`, `clarity`, `benefits`, `offer-1`, `features`, `plan`, `offer-2`, `guarantee`, `urgency`, `faq`, `letter`, `offer-final`. Render at least three `YES! I want my ...` buttons and keep the no-action `method="post"` form inside `offer-final`. It must stay a continuous single-column letter, responsive from 390px to 1440px with no horizontal scroll, no fake urgency, and no invented promises.

### 11. A week of posts (`data/mc-posts.js`, `copy-posts.html`)

- **Question:** `What seven posts, one per format, speak to them?`
- **`statement.text`:** One sentence naming the week's prevailing-knowledge myths and audience.
- **The seven posts:** one in each of six formats plus a second 7-Question post on a **different** myth. Fill slots from the map (buyer/prospect quotes for pain/objections) and user facts. Owner qualifications, numbers, clients, struggles, stories, and milestones use `[Confirm before publishing: ...]` unless user-stated.
- **Formats** (`EmpathySiteKit.POST_FORMATS`; each post lists its `parts` in exactly this order):
  1. **7-Question post** (`seven-question`): First store/show `outline`: audience want; wrong prevailing knowledge; why wrong; objection exchange (their words, then a line starting `Yea but`); proper solution; benefits/desires; CTA. Then parts in order: `hook` (bold promise/contrarian claim); `credibility` (`I spent [N years] doing [X]...` only if user gave it); `problem` (`Everybody wants [Q1].` / `The problem is [Q2/Q3].`); `fix` (2–4 CAPS words, own line); `benefits` (`Once you start doing this you'll...`, then 2–4 benefit lines each with one-line elaboration); `perfect-for` (`This is perfect for people who [identity/pain].`); `spacer` (lines of `.`); `switch` (`Here's how you make the switch`, then `#1`–`#3`, each short heading + 2–4 lines); `close` (casual + CTA).
  2. **I had it backwards** (`backwards`): parts `hook` (bold contrarian `[Common thing] is a waste of time, but if you're set on it, do this..`); `authority` (user-supplied years/results only); `struggle` (owner-supplied or marker); `turning-point` (short punchy line); `reveal` (bold); `prevailing` (what "they" tell you + blunt warning containing `RUN`); `instead` (short list/3 lines); `cta` (offer help in comments or send a resource).
  3. **Problem / Solution / Story** (`problem-solution-story`): `lesson` (title + plain one-line definition); `rollback` exactly `Let's roll back the clock..`; `moment` (specific early mistake ending in someone else's punchline; owner story, marker unless supplied); `realization` (1–2 lines); `from-then` (`From that point on I...`, what business now does differently, tied to offer).
  4. **Here's exactly how I do it** (`tactical`): `hook` (`Here's how to [result]..`); `why-fail` (why people fail, via system/platform); `wants` (paired `Here's what [X] wants:` / `Here's what they DO NOT want:` lists); `process` (numbered 4–6 steps, include `I'll break this down in a minute` and explain key step); `signoff` (sign-off + engagement-twist `P.S.`).
  5. **If you had to...** (`question-hook`): `hook` first-line stakes question (`If you...?`); `questions` (2–3 research-based bad-option questions); `principle` (short one-line sentences); `ask` (bold comment invitation).
  6. **Life-update proof** (`life-update`): `headline` plain owner milestone (supplied or marker); `story` 3–6 short lines showing method's result without selling (marker unless supplied); `close` reflective, no CTA or soft CTA.
- **Voice checklist (every post and email; the validator checks mechanical rules):**
- One sentence/line, blank line between; max 2 sentences/paragraph, mostly short.
- Use spoken punctuation (`..`, `…`), max 2 fillers (`Haha`, `Yea`, `Ok`, `lol`) per post, one spoken aside, and a casual sign-off (`Hope this helps.`, `Good luck!`, `Do you agree?`).
- Posts may style hook and one key reveal in Unicode math sans-serif bold/italic; emails never use Unicode styled letters.
- Use concrete research/user specifics only. Admit struggle before advising; blame prevailing knowledge/"experts", never the reader.
- Never use em-dash or en-dash as dash; AI tells (`delve`, `game-changer`, `unlock`, `unleash`, `elevate`, `landscape`, `in today's fast-paced`, `it's not just X, it's Y`, `let's dive in`, `here's the thing:`, `tapestry`, `navigate the complexities`, `seamless`, `robust`, `leverage`, `I hope this finds you`); tidy recap or `In summary`/`In conclusion`; >1 emoji; >3 post hashtags, hashtags except final post line, or any email hashtags.
- Cite quotes behind every pain/objection in post `quoteRefs` and page `notes`, never post text.
- **Required structure:** top-level `posts` array of exactly 7 `{ "format": "<format id>", "title": "Post N: <short name>", "outline": [7 answers] (7-Question only), "parts": [{ "part": "<part id>", "text": "..." }], "quoteRefs": ["bj-05 Q01"], "flag": "inference" }`. Map mode requires `quoteRefs`; interview mode uses `[]` and a flag. `blocks` has a short how-to-use note.

---

## Slot-to-source mapping table (every `of-*` and `mc-*` page)

Trace every slot/block/field to `quoteRefs`. Keep retired quick-interview `source: "answers"` pages unchanged; build new pages from the map. Owner facts (business name/offer wording) come from `data/owner.js` and `data/marketing.js`. Flags: F=`from your answers`, I=`inference`, E=`estimate`, U=`unproven`.

- **`of-01`** — Offer: `bj-12,bj-14,ca-05,map.js` (I,F); Mechanism: `bj-12,bj-14,bj-10,bj-11` (I,F); How it works: `bj-14,ca-06,map.js` (I,F); Big Domino: `bj-01,bj-04,bj-13,bj-12,bj-14` (I).
- **`of-02`** — Audience: `bj-01,map.js` (F); #1/#2 keyword: `bj-02,bj-04,bj-05,ca-04` (I); What you sell/What it is: `of-01,bj-14` (F); Curiosity word: `bj-14,ca-03,of-01` (I); #1/#2 result: `bj-04,bj-13,bj-02` (F); Magic-wand payoff: `bj-03,bj-04` (F); Pain to avoid: `bj-05,bj-06,bj-11` (F); Roadblock (even if...): `bj-05,bj-06,bj-11,ca-05` (F); Timeframe: `bj-07,bj-08` (E/I); Headlines (8–10, all hot/warm/cold): 12 variables + `bj-03`–`bj-07,bj-13,bj-14,ca-03,ca-04` (I/F); Benefits (3+): `bj-03,bj-04,bj-10,bj-13,bj-14` (F/I); CTAs (3+): `bj-07,of-01,marketing.js` contact (F/I).
- **`of-03`** — Offer drop: `bj-05,bj-06,bj-13,bj-14,of-01,of-02` (I/F); Value drop: `bj-05,bj-12,of-01` (I); Qualification question: `bj-05,bj-07,bj-11` (I).
- **`mc-mission`** — PROBLEM `bj-05,bj-11` (F); AUDIENCE `bj-01,map.js` (I without quote/F); DESIRE `bj-03,bj-04,bj-13` (F); EMPATHY `bj-06,bj-03,bj-12,bj-14` (I).
- **`mc-pitch`** — AUDIENCE `bj-01,map.js` (F); DESIRE `bj-04,bj-13` (F); PROBLEM `bj-05,bj-11` (F); SOLUTION `bj-12,bj-14,of-01` (I/F).
- **`mc-story`** — COMPANY `map.js`/user (F); DESIRE `bj-03,bj-04,bj-13` (F); SOLUTION_NEED `bj-12,bj-13,of-01` (I); PROBLEM `bj-05,bj-11` (F); PAIN `bj-06` (F); FEAR `bj-08,bj-06,bj-07` (I/F); BELIEF `bj-12,bj-14` (I/F); AUTHORITY_SOLUTION `bj-14,bj-10,of-01` (I/F).
- **`mc-cta`** — RESULT `bj-04,bj-13,bj-14` (F); CONTACT `marketing.js`/user (F/U); ACTION `of-01,bj-14` (I/F); DESIRE `bj-03,bj-04,bj-13` (F); PAIN `bj-06,bj-05` (F); 3 steps `of-01` How it works + CONTACT + DESIRE (F/I).
- **`mc-journey`** — Mindset `bj-05,bj-06,bj-09,bj-11,ca-01`; Info they need `bj-07,bj-08,bj-12`–`bj-14`; Content to create `bj-02`–`bj-08,ca-02,ca-07`; Content to test `of-02,ca-03,ca-04,ca-06`; Key terms `bj-02`–`bj-13,ca-04`; Where to advertise `bj-01,bj-*` platforms, `ca-08` (all I).
- **`mc-story-ads`** — Slice/ask/exchange: `of-01,bj-11,bj-12,bj-14,ca-05`; Cold: moments/enemy `bj-03`–`bj-08`, hooks `ca-03,ca-04,ca-07`; Warm: old-way pain `bj-09,bj-11,bj-12`, mechanism/quick win `bj-14,of-01,of-03`; Hot: `of-01,of-02,bj-13,bj-14,ca-05` (I/F).
- **`mc-landing`** — Headline/subhead: `bj-03,bj-04,bj-13,bj-14,of-02` (F); opener `bj-02`–`bj-06,mc-story` (F); cost `bj-07,bj-08` (F/I); marketGap `bj-09,bj-11,bj-12,bj-14,ca-01,ca-05,mc-mission` (I); betterWay/clarity/benefits/features `bj-13,bj-14,of-01,of-02` (F/I); FAQ `bj-09,bj-11,bj-12,ca-05,mc-journey` (I); valueStack prices, guarantee, urgency, letter, owner result = user words from `data/business.js` or placeholders + `beforePublish`; plan/CTA/form/connectNote/beforePublish: `mc-cta,of-01,of-02,marketing.js` contact (F).
- **`mc-posts`** — outline/myths/objections: `bj-09,bj-11,bj-12,ca-01,ca-03,ca-04` (I); pain/questions/perfect-for: `bj-05`–`bj-08,bj-01` (F/I); fix/switch/process/benefits: `bj-13,bj-14,of-01,of-02` (F/I); credibility/authority/struggle/moment/headline/story: user words or `[Confirm before publishing: ...]`; close/CTA/ask: `mc-cta,of-02` (I).

---

## Markdown mirror layout (`OFFER.md` and `MARKETING-COPY.md`)

Write plain-text mirrors in `empathy-map/<slug>/`; skip an existing file unless the user requests refresh with a `.bak` backup. `OFFER.md`: `of-01`–`of-03`; `MARKETING-COPY.md`: `mc-mission`, `mc-pitch`, `mc-story`, `mc-cta`, `mc-journey`, `mc-story-ads`, `mc-landing`, `mc-posts`.

Each page section, in order: `##` title and question; **Main statement** (bracket any non-empty flag); **The evidence** (each cited quote verbatim with source link, date, platform); clean Markdown deliverables (fields/lists/cards/steps/Big Domino/scripts/posts/emails/landing summary); **Worth exploring (Exploratory: not proven yet)** (all 1–3 items); **Notes** when present. Preserve every `[Confirm before publishing: ...]` marker exactly; the validator checks mirror parity.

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
      <p>[Buyer-grounded scene.]</p>
      <p>[Buyer pain.]</p>
      <p>[What the buyer wants.]</p>
      <p>[Immediate quote lead-in.]</p>
      <figure class="pull-quote"><blockquote>[Verbatim buyer quote]</blockquote><figcaption>[Generic buyer role]</figcaption></figure>
      <p>[The problem is not you.]</p>
    </div>
    <p class="placeholder" data-placeholder="TESTIMONIAL">[TESTIMONIAL]</p>
    <div class="beat" data-beat="cost">
      <h2>You shouldn't have to choose between [this] and [that]</h2>
      <p>Six months from now, [cost of waiting]. [Your stat]</p>
      <p>Six years from now, [long-term cost].</p>
    </div>
    <div class="beat" data-beat="market-gap">
      <p>At [Company], we believe [what should be true]. [Your experience]</p>
      <p>[Why usual advice fails.]</p>
      <p>It is not your fault. [Explain the gap.]</p>
    </div>
    <div class="beat" data-beat="better-way">
      <h2>There's a better way.</h2>
      <p>Unlike [generic competitor categories], [your mechanism].</p>
      <p class="imagine-line">Imagine [first grounded benefit].</p>
      <p class="imagine-line">Imagine [second grounded benefit].</p>
      <p class="imagine-line">Imagine [third grounded benefit].</p>
    </div>
    <div class="beat" data-beat="clarity">
      <p class="offer-name"><strong>[Offer name]</strong></p>
      <p class="tagline">[One clear offer line.]</p>
      <p>[What it is, who it serves, what it does.]</p>
      <p class="perfect-for"><strong>Perfect for</strong> [buyer situation A], [buyer situation B], and [buyer situation C].</p>
    </div>
    <div class="beat" data-beat="benefits">
      <p><strong>You'll be able to:</strong></p>
      <ul class="benefits">
        <li>[Outcome] <span class="aside">(so you can [reason])</span></li>
        <li>[Outcome] <span class="aside">(without [pain])</span></li>
        <li>[Outcome] <span class="aside">(so you can [reason])</span></li>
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
        <li><strong>Step 1:</strong> [First action.]</li>
        <li><strong>Step 2:</strong> [Next.]</li>
        <li><strong>Step 3:</strong> [Buyer action/result.]</li>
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
