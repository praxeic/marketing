# Marketing Kit Method

Read this before writing any `data/mk-*.js` file. For exact JavaScript file formats and field names, read `../empathy-map/data-format.md`.

## The ten deliverable structures

Follow these structures faithfully. Fill every slot with plain, specific language drawn from the empathy map (or from the user's interview answers when no map exists).

### 1. Mission statement (`data/mk-mission.js`)
> "A world without (PROBLEM). One day (AUDIENCE) will get (DESIRE). (EMPATHY) so they can achieve (DESIRE)."

Owner-facing only: this is for the business owner, not for customers.

### 2. Elevator pitch (`data/mk-pitch.js`)
> "I help (AUDIENCE) get (DESIRE) without (PROBLEM) by (SOLUTION)."

### 3. Marketing story / About Us (`data/mk-story.js`)
> "At (COMPANY), we know you want (DESIRE). In order to do that, (SOLUTION NEED). The problem is (PROBLEM). Which makes you feel (PAIN). Nobody wants to (FEAR). We believe (BELIEF). Which is why we (AUTHORITY / SOLUTION)."

### 4. Call to action (`data/mk-cta.js`)
> "Here's how to (RESULT): 1. (contact) 2. (action to get results) 3. (enjoy the desire). So, (contact), and get (RESULTS), so that you can (DESIRE) without (PAIN)."

Put the three numbered steps in `steps` (`[step1, step2, step3]`) and the full CTA closing line in `statement`.

### 5. ICP description (`data/mk-icp.js`)
> "(NAME) is most likely from (GEO), about (AGE) years old and makes around (INCOME) annually. (NAME) is a (JOB), with experience (EXPERIENCE). Day to day (SITUATION) and is aware of (PROBLEM). If we can convince (NAME) that (CONVERSION INFO), then we can win them as a customer."

Mark `GEO`, `AGE`, and `INCOME` with `"flag": "estimate"` unless a map quote states them directly.

### 6. Buyer's journey messaging (`data/mk-journey.js`)
Exactly five stages, in this exact order:

1. `Totally Unaware`
2. `Problem Aware`
3. `Solution Aware`
4. `Niche Aware`
5. `Offer Aware`

For every stage, fill all six fields:
- `mindset` — where the prospect is mentally (and their objections)
- `info` — what info they need next
- `create` — content to create for them
- `test` — content to test with them
- `terms` — key terms and phrases they use
- `where` — where to advertise or reach them

### 7. Problem-aware ad copy (`data/mk-ad.js`)
> "The problem is (PROBLEM), causing (LOSS). This makes you feel (PAIN). We believe (BELIEF). That's why we (SOLUTION). [CTA script]"

Put the five-sentence ad copy in `statement` and the CTA script in `script`.

### 8. Sales landing page (`data/mk-landing.js` and `landing.html`)
A standalone publishable page following this flow:
1. **Transformation headline** (`headline`) and **subhead** (`subhead`): state who the customer becomes or what they gain, never a feature list.
2. **Story** (`story`): paragraphs following the marketing story structure.
3. **Proof** (`proof`): verbatim public quotes from the map, shown under the heading **"In their own words"** with quote text and platform only (no link, no author handle, never called "testimonials", "our customers", or "reviews").
4. **Objections** (`objections`): key objections drawn from the buyer's journey stage messaging, each with an honest answer and cited quotes (or flag).
5. **Call to action** (`cta`): heading, three simple steps, and button label.
6. **Lead form** (`form` + `connectNote`): `<form method="post">` with no `action` attribute and no backend, plus a clear `connectNote` explaining how to connect it to a form service or email tool (shown as both a visible owner note and an HTML comment on `landing.html`, and on the `marketing-landing.html` preview page).
7. **Footer credit**: the single unchanged footer credit appears once at the bottom of `landing.html` (the owner may remove it before publishing).

### 9. A week of social posts (`data/mk-social.js`)
Exactly 7 posts (`day: 1` through `day: 7`). Each post is tagged with one of the 5 awareness stages and cites the quotes it draws on (or carries a flag in interview mode). Spread posts across the awareness stages rather than repeating one stage seven times.

### 10. Email welcome sequence (`data/mk-emails.js`)
3 to 5 emails (`n: 1` through `n: 3..5`) that follow the CTA. Each email has:
- `stage`: one of the 5 awareness stages. The first email MUST be `"Problem Aware"`, the last email MUST be `"Offer Aware"`, and stages must never move backwards.
- `subject`: clear, plain subject line (no clickbait or invented numbers).
- `body`: helpful plain text grounded in the map or answers.
- `cta`: exactly one clear call-to-action line.
- `quotes` and `flag`: cited map quote IDs or an explicit flag.

---

## Slot-to-source mapping table

Use this table to trace every slot to its evidence in map mode or interview mode.

| Deliverable | Slot / Field | Map mode source (steps & quote types) | Interview mode source (Q1–Q10) | Default flag when indirect |
|---|---|---|---|---|
| **mission** | `PROBLEM` | 03 (hates), 05 (obstacle) | Q4 (`problem`) | `from your answers` (interview) |
| | `AUDIENCE` | 00 (ICP), `map.js` audience | Q2 (`audience`) | `inference` (if no quote in map), `from your answers` |
| | `DESIRE` | 04 (wants & meanings), 05b (TO) | Q3 (`desire`) | `from your answers` |
| | `EMPATHY` | 04 (meanings), 05 (pains), 07/08 | Derived from Q5 (`pain`) + Q7 (`belief`) | `inference` |
| **pitch** | `AUDIENCE` | 00 (ICP), `map.js` audience | Q2 (`audience`) | `inference` (map if no quote), `from your answers` |
| | `DESIRE` | 04 (wants), 05b (TO) | Q3 (`desire`) | `from your answers` |
| | `PROBLEM` | 03 (hates), 05 (obstacle) | Q4 (`problem`) | `from your answers` |
| | `SOLUTION` | 07 (market gap), 08 (USP & offer) | Q9 (`solution`) | `inference` (if offer is proposal), `from your answers` |
| **story** | `COMPANY` | `map.js` business / user input | Q1 (`business`) | `from your answers` (if user-supplied) |
| | `DESIRE` | 04 (wants & meanings) | Q3 (`desire`) | `from your answers` |
| | `SOLUTION_NEED` | 07 (market gap), 04 (conditions) | Derived from Q3 + Q4 + Q9 | `inference` |
| | `PROBLEM` | 03 (hates), 05 (obstacle) | Q4 (`problem`) | `from your answers` |
| | `PAIN` | 05 (emotional pain) | Q5 (`pain`) | `from your answers` |
| | `FEAR` | 05 (emotional pain & obstacle quotes) | Q6 (`fear`) | `inference` (if no explicit fear quote), `from your answers` |
| | `BELIEF` | 07 (market gap), 08 (USP) | Q7 (`belief`) | `inference` (map), `from your answers` (interview) |
| | `AUTHORITY_SOLUTION` | 08 (USP, offer), 02 (loves) | Q8 (`authority`) + Q9 (`solution`) | `inference` (map proposal), `from your answers` |
| **cta** | `RESULT` | 04 (wants), 05b (TO), 08 (USP) | Q3 (`desire`) + Q9 (`solution`) | `from your answers` |
| | `CONTACT` | User input / `marketing.js` contact | Q10 (`contact`) | `from your answers` or `unproven` |
| | `ACTION` | 08 (offer steps) | Q9 (`solution`) + Q10 (`contact`) | `inference` |
| | `DESIRE` | 04 (wants & meanings) | Q3 (`desire`) | `from your answers` |
| | `PAIN` | 05 (emotional pain) | Q5 (`pain`) | `from your answers` |
| **icp** | `NAME` | Representative persona name for 00 ICP | Derived persona name for Q2 | `estimate` or `inference` |
| | `GEO` | 00 (ICP) or location quotes | Derived from Q2 | `estimate` (unless a quote states it) |
| | `AGE` | 00 (ICP) or age quotes | Derived from Q2 | `estimate` (unless a quote states it) |
| | `INCOME` | 01 (category spend) or income quotes | Derived from Q2 | `estimate` (unless a quote states it) |
| | `JOB` | 00 (ICP), 01–05 speaker roles | Q2 (`audience`) | `from your answers` |
| | `EXPERIENCE` | 00 (ICP), 01–05 context quotes | Derived from Q2 + Q4 | `inference` |
| | `SITUATION` | 05b (FROM), 01 (current tools/workarounds) | Derived from Q4 + Q5 | `inference` |
| | `PROBLEM` | 03 (hates), 05 (obstacle) | Q4 (`problem`) | `from your answers` |
| | `CONVERSION_INFO` | 07 (market gap), 08 (USP/proof needed) | Derived from Q7 + Q8 + Q9 | `inference` |
| **journey** | `mindset` | Objections & doubts in 03, 05, 01 quotes | Derived from Q4 + Q5 + Q6 | `inference` |
| | `info` | Gaps & questions in 07, 09, 04 | Derived from Q3 + Q7 + Q8 | `inference` |
| | `create` | 09 (content topics), 02–05 themes | Derived from Q3 + Q4 + Q7 | `inference` |
| | `test` | 08 (offer/hooks), 09 (gateway/pain topics) | Derived from Q3 + Q9 | `inference` |
| | `terms` | Exact words from 01–05b quotes | Derived from Q2 + Q3 + Q4 | `inference` |
| | `where` | 00 (where they talk online), quote platforms | Derived from Q2 | `inference` |
| **ad** | `PROBLEM` | 03 (hates), 05 (obstacle) | Q4 (`problem`) | `from your answers` |
| | `LOSS` | 01 (spend/time lost), 05 (obstacle cost) | Derived from Q4 + Q6 | `inference` |
| | `PAIN` | 05 (emotional pain) | Q5 (`pain`) | `from your answers` |
| | `BELIEF` | 07 (market gap), 08 (USP) | Q7 (`belief`) | `inference` (map), `from your answers` |
| | `SOLUTION` | 08 (USP & offer) | Q9 (`solution`) | `inference` (map proposal), `from your answers` |
| | `script` | CTA deliverable (`data/mk-cta.js`) | Q10 (`contact`) + Q3 (`desire`) | `from your answers` |
| **landing** | `headline` / `subhead` | 05b (transformation), 08 (USP) | Q3 (`desire`) + Q4 (`problem`) | `from your answers` |
| | `story` | Marketing story (`data/mk-story.js`) | Q1–Q9 | `from your answers` |
| | `proof` | Best verbatim quote IDs from 02, 04, 05, 05b | `[]` (none until map exists) | `from your answers` |
| | `objections` | Objections from 01, 03, 05, journey `mindset` | Derived from Q4 + Q6 + Q8 | `inference` |
| | `cta` / `form` | CTA deliverable + `contact` | Q10 (`contact`) + Q9 (`solution`) | `from your answers` |
| **social** | `posts[0..6]` | 09 (content topics) + quotes from 01–05b | Derived from Q3–Q9 across 5 stages | `inference` / `from your answers` |
| **emails** | `emails[0..k]` | CTA + journey stages (`Problem Aware` → `Offer Aware`) + 03–08 quotes | Derived from Q3–Q10 (`Problem Aware` → `Offer Aware`) | `inference` / `from your answers` |

---

## Never-empty, flag, and quote rules

- **Never leave any text field empty.** When a user skips an interview question or leaves it blank, fill every slot fed by that question with:
  `[Not answered yet: <slot in plain words>]`
  and set `"flag": "unproven"` with `"quotes": []`.
- **Allowed `flag` values:** `""` (directly backed by cited map quotes), `"inference"`, `"from your answers"`, `"estimate"`, `"unproven"`.
- **Evidence requirement:** every slot, journey field, objection, post, and email must have at least one valid map quote ID in `quotes`, OR a non-empty `flag`.
- **Verbatim quoted phrases:** any text placed inside double quotes (`"..."`, `“...”`, `„…“`, `«…»`, `「…」`) must appear verbatim inside one of the cited quotes for that item (after NFC normalization, whitespace collapsing, and normalizing curly apostrophes `’`/`‘` to `'`). Never leave an odd number of straight double quotes in a field.
- **No invented numbers:** do not include `%`, multipliers like `3x`, dollar figures like `$500`, or counts like `500 customers` unless they appear verbatim inside a cited quote.

---

## Fallback HTML skeleton for `landing.html` (when Node is unavailable)

When Node is available, run `build-landing.mjs` instead of filling this by hand. When Node is not available, copy this skeleton into `site/landing.html`, replace every `{{PLACEHOLDER}}` with HTML-escaped plain text (`&` → `&amp;`, `<` → `&lt;`, `>` → `&gt;`, `"` → `&quot;`), and copy the exact footer credit `href` and `text` from `site/assets/site.js` (`CREDIT.href` and `CREDIT.text`) into `{{FOOTER_CREDIT_HREF}}` and `{{FOOTER_CREDIT_TEXT}}`. Keep zero `<script>` tags and zero external assets.

```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>{{HEADLINE}} · {{BUSINESS}}</title>
  <link rel="icon" href="data:,">
  <style>
:root{--ink:#0c1015;--ink-2:#334155;--muted:#64748b;--paper:#ffffff;--bg:#f6f7f8;--line:#e1e3e5;--lime:#ccf541;--lime-soft:#f3fccf;--radius:14px;--font:system-ui,-apple-system,"Segoe UI",Roboto,"Helvetica Neue",Arial,sans-serif;--display:"Archivo","Helvetica Neue",Arial,system-ui,sans-serif}
*{box-sizing:border-box}
body{margin:0;background:var(--bg);color:var(--ink);font:17px/1.6 var(--font)}
.wrap{max-width:780px;margin:0 auto;padding:0 20px}
a{color:var(--ink);text-decoration:underline;text-decoration-color:var(--lime);text-decoration-thickness:3px;text-underline-offset:3px}
.hero{background:var(--paper);border-bottom:1px solid var(--line);padding:56px 0 48px}
.kicker{font-size:12px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:var(--muted)}
h1{font-family:var(--display);font-size:clamp(32px,6vw,48px);line-height:1.1;letter-spacing:-.03em;margin:10px 0 16px}
h2{font-family:var(--display);font-size:clamp(22px,4vw,28px);line-height:1.2;margin:0 0 14px}
h3{font-size:18px;margin:0 0 6px}
.subhead{font-size:19px;color:var(--ink-2);margin:0 0 24px;max-width:640px}
.btn{display:inline-block;background:var(--lime);color:var(--ink);text-decoration:none;font-weight:700;font-size:16px;padding:12px 22px;border-radius:999px;border:1px solid var(--ink);cursor:pointer}
main{padding:28px 0 40px}
.section{background:var(--paper);border:1px solid var(--line);border-radius:var(--radius);padding:24px;margin:18px 0}
.proof-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:14px;margin-top:12px}
.quote{background:var(--bg);border:1px solid var(--line);border-radius:10px;padding:16px;margin:0}
.quote blockquote{margin:0 0 8px}
.quote cite{display:block;font-style:normal;font-size:13px;font-weight:600;color:var(--muted)}
.objection{padding:14px 0;border-top:1px solid var(--line)}
.objection:first-of-type{border-top:0;padding-top:4px}
.cta-box{background:var(--lime-soft);border-color:#dcef9c}
.steps{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;list-style:none;margin:16px 0 22px;padding:0;counter-reset:step}
.steps li{background:var(--paper);border:1px solid var(--line);border-radius:10px;padding:14px 16px;counter-increment:step}
.steps li::before{content:"Step " counter(step);display:block;font-size:12px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:var(--muted);margin-bottom:4px}
form{display:grid;gap:14px;margin-top:14px}
.field{display:flex;flex-direction:column;gap:6px;font-size:15px;font-weight:600}
.field input,.field textarea{width:100%;font:inherit;font-weight:400;padding:11px 12px;border:1px solid var(--line);border-radius:10px;background:var(--paper);color:var(--ink)}
.connect-note{margin-top:18px;padding:12px 14px;border-radius:10px;background:#fffbeb;border:1px solid #fde68a;border-left:4px solid #f59e0b;font-size:14px;color:var(--ink-2)}
.foot{border-top:1px solid var(--line);background:var(--paper);margin-top:28px}
.foot .wrap{display:flex;flex-wrap:wrap;gap:10px 18px;align-items:center;padding-top:16px;padding-bottom:20px;font-size:13px;color:var(--muted)}
@media (max-width:640px){.hero{padding:36px 0 32px}.section{padding:18px 16px}.steps{grid-template-columns:1fr}}
  </style>
</head>
<body>
  <header class="hero"><div class="wrap">
    <div class="kicker">{{BUSINESS}}</div>
    <h1>{{HEADLINE}}</h1>
    <p class="subhead">{{SUBHEAD}}</p>
    <a class="btn" href="#get-started">{{CTA_BUTTON}}</a>
  </div></header>
  <main class="wrap">
    <section class="section" aria-label="Story">
      <p>{{STORY_PARAGRAPH_1}}</p>
    </section>
    <section class="section" aria-labelledby="proof-heading">
      <h2 id="proof-heading">In their own words</h2>
      <div class="proof-grid">
        <figure class="quote"><blockquote>{{QUOTE_TEXT}}</blockquote><cite>{{QUOTE_PLATFORM}}</cite></figure>
      </div>
    </section>
    <section class="section" aria-labelledby="objections-heading">
      <h2 id="objections-heading">Common questions</h2>
      <div class="objection"><h3>{{OBJECTION}}</h3><p>{{OBJECTION_ANSWER}}</p></div>
    </section>
    <section class="section cta-box" id="get-started" aria-labelledby="cta-heading">
      <h2 id="cta-heading">{{CTA_HEADING}}</h2>
      <ol class="steps"><li>{{STEP_1}}</li><li>{{STEP_2}}</li><li>{{STEP_3}}</li></ol>
      <!-- HOW TO CONNECT THIS FORM: {{CONNECT_NOTE}} -->
      <form method="post">
        <label class="field" for="field-1"><span>Your name</span><input id="field-1" name="name" type="text"></label>
        <label class="field" for="field-2"><span>Email address</span><input id="field-2" name="email" type="email"></label>
        <label class="field" for="field-3"><span>How can we help?</span><textarea id="field-3" name="message" rows="4"></textarea></label>
        <div><button class="btn" type="submit">{{FORM_BUTTON}}</button></div>
      </form>
      <aside class="connect-note"><strong>Owner note (remove before publishing):</strong> {{CONNECT_NOTE}}</aside>
    </section>
  </main>
  <!-- You may remove this footer credit before publishing. -->
  <footer class="foot"><div class="wrap">
    <a class="credit" href="{{FOOTER_CREDIT_HREF}}" target="_blank" rel="noopener">{{FOOTER_CREDIT_TEXT}}</a>
  </div></footer>
</body>
</html>
```
