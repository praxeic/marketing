# Read Your Customers' Minds: the full guide

The full guide to the plugin, moved out of `plugin/README.md` in 0.6.2 to keep the plugin folder under its 500 KiB limit. Paths like `skills/...` are inside [`plugin/`](../plugin/).

by Praxeic · installs as `praxeic-marketing@praxeic`

**Know exactly what to say to get your customers to want to buy your stuff.**

Read Your Customers' Minds (plugin name `praxeic-marketing`) is a plugin for Claude and for ChatGPT / Codex. Tell it who you sell to and what you offer. It builds one local website across four areas—**Buyer's Journey**, **Competitive Analysis**, **Offer**, and **Marketing Copy**—grounded in verbatim public quotes with a link and date on every source, plus plain-text Markdown mirrors and a publishable standalone sales landing page.

Every content page follows the same rule:
- **One main statement first:** a single clear sentence answering that page's question, tailored to your industry and offer.
- **Verbatim quotes underneath:** real words copied from public pages, with platform, date, and source link.
- **Worth exploring:** 1–3 focused adjacent angles the evidence hints at, clearly marked as exploratory.

No account, no sign-in, no server, no tracking. Everything stays in your project folder and opens straight from disk.

## The four areas

| Area | Built by | What you get |
|---|---|---|
| **Overview** | Both commands | One-line takeaway for each area and links to every page (`index.html`). |
| **Customer avatar** (1 page, right under Overview) | `/empathy-map` | The full buyer portrait (`avatar.html`): demographics, geographics, psychographics, likely DISC personality and how they talk and decide, the money picture (gross, after payroll or tax, after bills, where the money sits, typical budget), who else decides, likely objections and trust walls, A to B, buying behaviour, trusted alternatives, media and channels, a day in the life, and an industry avatar for business buyers. Every trait cites quotes or public data, or is marked as an estimate or inference. `/practice` draws its personas from it. |
| **Business** (1 page, under the Customer avatar) | Both commands | Your own details (`business.html`, `BUSINESS.md`): name, website, phone, email, area, hours, license or qualifications, offer and price, guarantee, landing and booking pages, social links, logo and photo, and your call to action. Taken from the interview, plus one short skippable question before any copy. The sales page, copy and posts use them, so `landing.html` comes out with no placeholders. |
| **BUYER'S JOURNEY** (14 pages) | `/empathy-map` | Audience profile (demographic, geographic, psychographic, financial), surface desire, who they want to become, the transformation, the obstacle, how it feels and how long stuck, why now, cost of inaction (6 months and 6 years), current spend, what they love, what they hate, market gap, what they actually want, and our USP. |
| **COMPETITIVE ANALYSIS** (8 pages) | `/empathy-map` | Real competitors and how they answer the Buyer's Journey, social posts by awareness stage, hooks and angles, verbatim paid ad words by stage, competitor offers, step-by-step mapped funnels (Ad → Page → Opt-in → Follow-up → Offer), scroll-stopping media (described and linked, never re-hosted), and distribution channels. |
| **OFFER** (3 pages) | `/marketing` | Core offer statement (offer, mechanism, how it works) + Big Domino belief statement; Headline Generator variables, 8–10 headlines across hot/warm/cold audiences, benefits, and friend-text CTAs; and a 3-message offer drop (offer drop, under-5-minute value drop, and yes/no qualification question). |
| **MARKETING COPY** (9 pages + `landing.html`) | `/marketing` | Mission statement, elevator pitch, marketing story, 3-step call to action, 5-stage buyer's journey messaging, 3-stage story ads funnel (cold value → warm lead magnet → hot offer), sales landing page preview + standalone `landing.html` (laid out section by section on the Perfect Product Descriptions framework), a week of 7 social posts in six proven post formats (7-Question, I had it backwards, Problem / Solution / Story, tactical how-I-do-it, If you had to..., life-update proof), and 3–5 welcome emails (Problem Aware → Offer Aware). |
| **SOCIAL MEDIA** (7 pages) | `/marketing` | A done-for-you plan to book appointments from organic social: the strategy, verified places to post with their self-promotion rules, booster and value group posts, personal-profile solution, results and offer posts, DM and pre-call scripts, a posting calendar linked to each post, and a printable prospecting tracker that shows whether appointments come from group or profile posts. Run `/marketing` again for more posts or next month's calendar: new posts and dates are added and History keeps every past month with what was posted, skipped or scheduled. |

## Install

### Claude Code

In Claude Code, type:

```
/plugin marketplace add praxeic/marketing
/plugin install praxeic-marketing@praxeic
```

On Claude Code 2.1.275 or later you can do it in one step:

```
/plugin install praxeic-marketing --marketplace praxeic/marketing
```

Or from a terminal:

```
claude plugin marketplace add praxeic/marketing
claude plugin install praxeic-marketing@praxeic
```

#### Community, review, and ad-library sites

When a site blocks automated collection (a 403 or 429, a bot wall, a login wall, an empty or truncated page), research reads it in your real browser, such as Chrome or Safari, through your AI app's browser-control tool, the way a person would: slow, read only, quotes copied verbatim and marked `via browser`. It never solves CAPTCHAs, gets around paywalls or bot checks, logs in as you, submits forms or posts. With no browser tool, it lists the blocked pages in the map's gaps, and you can paste quotes yourself. The full rule is in `skills/empathy-map/browser-fallback.md`.

### ChatGPT / Codex

In a terminal with the Codex CLI:

```
codex plugin marketplace add praxeic/marketing
codex plugin add praxeic-marketing@praxeic
```

Then start Codex in your project folder. In ChatGPT, the plugin will appear in the plugin directory once it's listed there.

> While the repository is private you need access to it. After it goes public, anyone can install it with the lines above.

## The commands

### 1. `/empathy-map` — Buyer's Journey + Competitive Analysis

Go from guessing what your market thinks to seeing their exact words—and how competitors talk to them—on one browsable site.

- **Claude Code:** run **`/praxeic-marketing:empathy-map`** (short: `/empathy-map`).
- **ChatGPT / Codex:** invoke the **`praxeic-marketing:empathy-map`** skill, or ask *"Build an empathy map for my business. I sell to independent coffee shop owners."*

It starts by interviewing you, the owner, in seven quick questions (your ideal audience, what you know about them, who you target, your web addresses, your offer, their big obstacle and their desires), saved to `OWNER.md`. Then it researches all 14 Buyer's Journey questions from public discussions and reviews, re-checks every source URL, and writes the Buyer's Journey pages plus `BUYERS-JOURNEY.md`. Then it runs the 8-question Competitive Analysis across public ad libraries (such as Meta Ad Library), competitors' public social profiles, websites, and landing pages, writing the Competitive Analysis pages plus `COMPETITIVE-ANALYSIS.md`.

**Three perspectives on every research page.** Each Buyer's Journey page and the Customer avatar show **What you said** (your interview answers, labelled as your view, never evidence), **What your audience says** (their verbatim quotes), and **What your competitors say** (their own ads, pages and offers, quoted with source and date), then a short **Confirmation read**: where competitors confirm or contradict your audience, and where your view matches or misses. The gaps are the insight.

**Upgrading an older map?** If `/empathy-map` finds an existing v0.2 map (`data/00.js` without `data/bj-01.js`), it offers a non-destructive upgrade: it moves the old files into `site/_v0.2/` (never deletes them) and rebuilds into the four-area site while reusing your verified quotes.

### 2. `/marketing` — Offer + Marketing Copy + standalone `landing.html`

Turn your research into a sharp offer, story ads, emails, social posts, and a publishable landing page written in your customers' words.

- **Claude Code:** run **`/praxeic-marketing:marketing`** (short: `/marketing`).
- **ChatGPT / Codex:** invoke the **`praxeic-marketing:marketing`** skill, or ask *"Write my offer and marketing copy from my empathy map."*

It builds the **Offer** area first (`of-01` through `of-03`) so every downstream piece pulls from one consistent focused-slice offer, then builds all 9 **Marketing Copy** pages (`mc-mission` through `mc-emails`) and generates a standalone **`site/landing.html`** with inline CSS, zero external requests, lead-form markup, and a "Before you publish" connect note.

**No map yet?** `/marketing` interviews you first (the same seven owner questions, one at a time, saved after every answer so you can stop and resume, `skip` allowed), then runs the full research before it writes any copy, so every claim cites real public quotes.

**Never overwrites your work.** If some pages already exist—including pages you edited—`/marketing` builds only what's missing, leaves existing files untouched, and reports what it built versus skipped.

### Ask questions or check copy anytime (`/praxeic-marketing:empathy-map-ask`, short: `/empathy-map-ask`)

Once your map is saved, ask for one-off copy or a copy audit in plain language: *"Write three cold video hooks from my empathy map"* or *"Check my homepage against my empathy map."* It reads your four-area map and cites the exact quotes behind every suggestion.

### 3. `/practice` — interview your customer, or rehearse a cold call or sales call

Talk to your customer before you talk to a real one.

- **Claude Code:** run **`/praxeic-marketing:practice`** (short: `/practice`).
- **ChatGPT / Codex:** invoke the **`praxeic-marketing:practice`** skill, or ask *"Let me practice a cold call with my customer."*

Every persona is built from your saved map: their own phrases, what they want and why it matters, what keeps them stuck and how that feels, what they already pay for, and what they hate. It stays in character and tells you afterwards anything it had to make up.

- **Mock interview:** ask your customer about their pains, desires, or anything else, to absorb what the research found. No report.
- **Mock cold call:** a busy owner with no time and no patience. Your goal is a booked appointment they'll actually show up to.
- **Mock sales call:** a prospect who booked an hour with you. They have intent, not trust. Your goal is a yes and payment collected on the call (in the role-play).
- For both calls it generates a different prospect every time (personality, real money situation, who else decides, hidden trust walls and objections) and tracks trust and the buyer's emotional state turn by turn without showing you. Afterwards you get a scoring report as a small local website with a menu of sections: whether you got the sale (and how much was collected) or the appointment, every step of the call, where trust rose and dropped and why, which objections you handled and which ambushed you, how well you handled their personality, the buying gap, and better versions of your own lines.
- Type `pause` to step out and `end call` to finish. Reports (with the transcript) are saved under `practice/` in your map folder; open the report's `index.html` straight from disk.

**No map yet?** `/practice` suggests running `/empathy-map` first, or offers a quick 5-question version built from your own answers and labelled that way.

## What you get

```
empathy-map/independent-coffee-shop-owners/
  README.md                 overview of the map, business, offer, and honesty notes
  OWNER.md                  your interview answers: your view, shown next to the research, never counted as evidence
  BUSINESS.md               your business details (phone, booking page, call to action...): your statements, used in the copy
  BUYERS-JOURNEY.md         plain-text mirror of the Customer avatar and all 14 Buyer's Journey pages
  COMPETITIVE-ANALYSIS.md   plain-text mirror of all 8 Competitive Analysis pages
  OFFER.md                  plain-text mirror of all 3 Offer pages (written by /marketing)
  MARKETING-COPY.md         plain-text mirror of all 9 Marketing Copy pages (written by /marketing)
  SOCIAL-MEDIA.md           plain-text mirror of the 7 Social Media pages (written by /marketing)
  practice/                 transcripts and reports of your practice sessions (written by /practice)
  site/index.html           local four-area website (double-click to open; no server needed)
  site/landing.html         standalone publishable sales landing page (created by /marketing)
  .tools/                   small local helpers the skills unpack and run (no network)
```

## The rules it follows

- **Category first:** Buyer's Journey research studies what buyers say about the category—not your own product—so your product can't steer the evidence.
- **Your view is not evidence:** your interview answers appear under "What you said" and in `OWNER.md`, and the research reports plainly where your audience or competitors disagree.
- **Verbatim quotes with receipts:** every quote is copied word for word from a page actually opened, keeping its source URL, platform, and date. Every quoted phrase inside your Offer and Marketing Copy must appear verbatim in a cited quote.
- **The buyer's own words:** Buyer's Journey quotes and the evidence behind your Offer and Marketing Copy are first-person words of buyers or prospects (reviews, forum posts, comments, interview lines quoting the buyer directly). Journalist narration, editorials, and vendor or consultant blog advice don't count. Every quote is tagged `buyer`, `prospect`, or (on Competitive Analysis pages only) `competitor`, and the checker drops any quote that fails the verbatim or voice check. Thin pages stay thin and are flagged, never padded.
- **Sales page framework:** `landing.html` follows the Perfect Product Descriptions order (Byrdziak Media), from headline through value stacks, guarantee, FAQ and closing letter.
- **No invented promises:** any guarantee, trial, price, timeframe, contract term, feature, or policy you didn't state shows up as a highlighted **Confirm before publishing** suggestion on the site, in `OFFER.md` / `MARKETING-COPY.md`, and in `landing.html`, never as fact.
- **Counts that match:** quote counts in page notes are written after the live re-check, from what survived it.
- **Browser fallback with guardrails:** when a site blocks automated collection, research reads it in your real browser like a person would (slow pace, read only, no CAPTCHA, paywall or bot-check workarounds, never logging in as you, no forms or posting), and competitor media is described and linked (never downloaded or re-hosted).
- **Honest gaps and flags:** inferences, estimates, interview answers, and missing/blocked steps are explicitly flagged; zero-ad competitors and login walls are recorded honestly; no stats, testimonials, or results are ever invented.

## What's inside

- `skills/empathy-map/`: the owner interview and three-perspectives rule, Buyer's Journey method, Competitive Analysis guide, data format, the 37-page local site template and two small map tools, all packed as Markdown that the skill writes into your project folder.
- `skills/empathy-map-ask/`: answers questions and writes or checks copy from a saved four-area map.
- `skills/marketing/`: builds the Offer and Marketing Copy areas and generates standalone `landing.html`.
- `skills/practice/`: builds a customer persona from a saved map for mock interviews, cold calls and sales calls, and scores the calls.
- The GitHub repository also holds the editable template sources, the sample map and a zero-dependency checker; they are not part of the installed plugin.
- Skills only: no hooks, no MCP servers, no background services, no tracking.
- Network use: the plugin sends nothing anywhere on its own. `/empathy-map` reads public web pages only through your AI app's own browsing or fetch tools while you run it. The local website's footer shows Praxeic links (the credit, a free AI employee setup, Support, Contact and Privacy Policy), and the Prospecting tracker page repeats the setup link in a one-line note; none are on `landing.html`, nothing loads from them unless you click, and you can ask the assistant to remove them.

## Made by Praxeic

Read Your Customers' Minds is made by [Praxeic](https://praxeic.com/).

## License

Free to use, including for your business. Not open source: you may not redistribute, resell or rebrand it. See [LICENSE](../LICENSE) and [TRADEMARK.md](../plugin/TRADEMARK.md).
