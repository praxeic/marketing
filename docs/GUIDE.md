# Read Your Customers' Minds: the full guide

The full guide to the plugin, moved out of `plugin/README.md` in 0.6.2 to keep the plugin folder under its 500 KiB limit. Paths like `skills/...` are inside [`plugin/`](../plugin/).

by Praxeic · installs as `praxeic-marketing@praxeic`

**Know exactly what to say to get your customers to want to buy your stuff.**

Read Your Customers' Minds (plugin name `praxeic-marketing`) is a plugin for Claude and for ChatGPT / Codex. Tell it who you sell to and what you offer. Its local website covers **Buyer's Journey**, **Competitive Analysis**, **Offer**, **Marketing Copy**, the **Website** plan and **Social Media**, grounded in verbatim public quotes with a link and date on every source, plus plain-text mirrors and a standalone sales landing page.

Every content page follows the same rule:
- **One main statement first:** a single clear sentence answering that page's question, tailored to your industry and offer.
- **Verbatim quotes underneath:** real words copied from public pages, with platform, date, and source link.
- **Worth exploring:** 1–3 focused adjacent angles the evidence hints at, clearly marked as exploratory.

No account, no sign-in, no server, no tracking. Everything stays in your project folder and opens straight from disk.

## The local site

| Area | Built by | What you get |
|---|---|---|
| **Overview** | `/marketing` and `/marketing-research` | One-line takeaway for each area and links to every page (`index.html`). |
| **Customer avatar** (1 page, right under Overview) | `/marketing-research` | The full buyer portrait (`avatar.html`): demographics, geographics, psychographics, likely DISC personality and how they talk and decide, the money picture (gross, after payroll or tax, after bills, where the money sits, typical budget), who else decides, likely objections and trust walls, A to B, buying behaviour, trusted alternatives, media and channels, a day in the life, and an industry avatar for business buyers. Every trait cites quotes or public data, or is marked as an estimate or inference. `/practice` routes to personas built from it. |
| **Business** (1 page, under the Customer avatar) | `/marketing` and `/marketing-research` | Your own details (`business.html`, `BUSINESS.md`): name, website, phone, email, area, hours, license or qualifications, offer and price, guarantee, landing and booking pages, social links, logo and photo, and your call to action. Taken from the interview, plus one short skippable question before any copy. The sales page, copy and posts use them, so `landing.html` comes out with no placeholders. |
| **BUYER'S JOURNEY** (14 pages) | `/marketing-research` | Audience profile (demographic, geographic, psychographic, financial), surface desire, who they want to become, the transformation, the obstacle, how it feels and how long stuck, why now, cost of inaction (6 months and 6 years), current spend, what they love, what they hate, market gap, what they actually want, and our USP. |
| **COMPETITIVE ANALYSIS** (8 pages) | `/marketing-research` | Real competitors and how they answer the Buyer's Journey, social posts by awareness stage, hooks and angles, verbatim paid ad words by stage, competitor offers, step-by-step mapped funnels (Ad → Page → Opt-in → Follow-up → Offer), scroll-stopping media (described and linked, never re-hosted), and distribution channels. |
| **OFFER** (3 pages) | `/marketing` | Core offer statement (offer, mechanism, how it works) + Big Domino belief statement; Headline Generator variables, 8–10 headlines across hot/warm/cold audiences, benefits, and friend-text CTAs; and a 3-message offer drop (offer drop, under-5-minute value drop, and yes/no qualification question). |
| **MARKETING COPY** (8 pages + `landing.html`) | `/marketing` | Mission statement, elevator pitch, marketing story, 3-step call to action, 5-stage buyer's journey messaging, 3-stage story ads funnel, sales landing page preview + standalone `landing.html`, and a week of 7 social posts in six formats. |
| **WEBSITE** (plan, audit, implementation) | `/marketing`, `/website-audit` | Nine plan pages: overview, home, results, sales, policies, contact, services/products, About, and Team. Audit only owner-provided page text, screenshots, and answers; rank evidence-backed fixes and turn every gap into an implementation step. |
| **SOCIAL MEDIA** (7 pages) | `/marketing` | A done-for-you plan to book appointments from organic social: the strategy, verified places to post with their self-promotion rules, booster and value group posts, personal-profile solution, results and offer posts, DM and pre-call scripts, a posting calendar linked to each post, and a printable prospecting tracker that shows whether appointments come from group or profile posts. Run `/marketing` again for more posts or next month's calendar: new posts and dates are added and History keeps every past month with what was posted, skipped or scheduled. |

**Social audit:** `/social-audit` checks your own social accounts from screenshots and answers, shows evidence-backed gaps, rewrites posts, and updates the strategy plan.

**Website audit:** `/website-audit` checks only evidence you provide; it never visits or scrapes a site. Each finding includes its source, missing evidence stays not checked, and every gap becomes an implementation step.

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

When a site blocks automated collection (a 403 or 429, a bot wall, a login wall, an empty or truncated page), research reads it in your real browser, such as Chrome or Safari, through your AI app's browser-control tool, the way a person would: slow, read only, quotes copied verbatim and marked `via browser`. It never solves CAPTCHAs, gets around paywalls or bot checks, logs in as you, submits forms or posts. With no browser tool, it lists the blocked pages in the map's gaps, and you can paste quotes yourself. The full rule is in `skills/marketing-research/browser-fallback.md`.

### ChatGPT / Codex

In a terminal with the Codex CLI:

```
codex plugin marketplace add praxeic/marketing
codex plugin add praxeic-marketing@praxeic
```

Then start Codex in your project folder. In ChatGPT, the plugin will appear in the plugin directory once it's listed there.

> While the repository is private you need access to it. After it goes public, anyone can install it with the lines above.

## The commands

### `/marketing` — start here for marketing work

`/marketing` is the entry point and router. It builds Offer, Marketing Copy, the Website plan, Social Media, and the standalone `landing.html`. It routes `/marketing-research` for research, `/marketing-copy` for one-off copy, `/website-audit` for an evidence-based assessment, and `/practice` for rehearsal.

- **Claude Code:** run **`/praxeic-marketing:marketing`** (short: `/marketing`).
- **ChatGPT / Codex:** invoke the **`praxeic-marketing:marketing`** skill, or ask *"Write my offer and marketing copy from my saved research."*

It builds Offer first, then the eight General messaging pages, the nine Website plan pages, and Social Media. The Website sales page reuses the existing `mc-landing` copy. The site also gets a standalone **`site/landing.html`** with inline CSS and no external requests. Generated copy gets a human critic pass before it is saved.

**No map yet?** `/marketing` starts with the owner interview and full research before writing copy, so every claim can cite real public quotes.

**Never overwrites your work.** If some pages already exist—including pages you edited—`/marketing` builds only what's missing, leaves existing files untouched, and reports what it built versus skipped.

### `/marketing-research` — Buyer's Journey + Competitive Analysis

Go from guessing what your market thinks to seeing their exact words—and how competitors talk to them—on one browsable site.

- **Claude Code:** run **`/praxeic-marketing:marketing-research`** (short: `/marketing-research`).
- **ChatGPT / Codex:** invoke the **`praxeic-marketing:marketing-research`** skill, or ask *"Build an empathy map for my business. I sell to independent coffee shop owners."*

It starts by interviewing you, the owner, in seven quick questions (your ideal audience, what you know about them, who you target, your web addresses, your offer, their big obstacle and their desires), saved to `OWNER.md`. Then it researches all 14 Buyer's Journey questions from public discussions and reviews, re-checks every source URL, and writes the Buyer's Journey pages plus `BUYERS-JOURNEY.md`. Then it runs the 8-question Competitive Analysis across public ad libraries (such as Meta Ad Library), competitors' public social profiles, websites, and landing pages, writing the Competitive Analysis pages plus `COMPETITIVE-ANALYSIS.md`.

**Three perspectives on every research page.** Each Buyer's Journey page and the Customer avatar show **What you said** (your interview answers, labelled as your view, never evidence), **What your audience says** (their verbatim quotes), and **What your competitors say** (their own ads, pages and offers, quoted with source and date), then a short **Confirmation read**: where competitors confirm or contradict your audience, and where your view matches or misses. The gaps are the insight.

**Upgrading an older map?** If `/marketing-research` finds an existing v0.2 map (`data/00.js` without `data/bj-01.js`), it offers a non-destructive upgrade: it moves the old files into `site/_v0.2/` (never deletes them) and rebuilds into the four-area site while reusing your verified quotes.

### `/marketing-copy` — write or check copy from saved research

Once your map is saved, ask for one-off marketing copy for ads, headlines, posts, page sections, and more—or ask for a copy audit in plain language: *"Write three cold video hooks from my research"* or *"Check my homepage against my research."* It reads the relevant parts of your saved map and cites the exact quotes behind every suggestion. It does not invent promises.

- **Claude Code:** run **`/praxeic-marketing:marketing-copy`** (short: `/marketing-copy`).
- **ChatGPT / Codex:** invoke the **`praxeic-marketing:marketing-copy`** skill.

### `/website-audit` — check the site from evidence you provide

Paste page text, share screenshots, or answer checks such as whether a phone link works. The audit never fetches, scrapes, crawls, or logs into a website. It scores every Website check, cites the evidence and its source, marks missing evidence not checked, ranks fixes, and writes an implementation step for each gap. Run `/marketing` first if the Website plan is missing.

- **Claude Code:** run **`/praxeic-marketing:website-audit`** (short: `/website-audit`).
- **ChatGPT / Codex:** invoke the **`praxeic-marketing:website-audit`** skill.

### `/social-audit` — check your own social accounts

Share screenshots of your own profiles and recent posts and answer a few questions. It scores you against the seven-step social method, shows the top three fixes, rewrites weak posts in your customers' words, and ticks what you already do in the Social strategy plan. Run it again later to see what changed since your last audit. It never logs in, scrapes, or posts for you.

- **Claude Code:** run **`/praxeic-marketing:social-audit`** (short: `/social-audit`).
- **ChatGPT / Codex:** invoke the **`praxeic-marketing:social-audit`** skill.

### `/practice` — choose a rehearsal, or use a specific mode

`/practice` is the router: it asks which practice you want or infers it from your request, then hands off to the best-fit command. Use a specific command directly when you already know what you want:

- **`/practice-customer`** — have an open conversation with a synthetic customer built from your research. Interview them, discuss, learn more, or try out marketing statements. No scoring report.
- **`/practice-cold-call`** — rehearse a cold call with a busy owner; get a scoring report.
- **`/practice-sales-call`** — rehearse a sales call with a skeptical prospect; get a scoring report.

For both calls, the prospect is generated from your saved research, and the report covers the call steps, trust, objections, and better versions of your own lines. Type `pause` to step out and `end call` to finish. Reports (with the transcript) are saved under `practice/` in your map folder; open the report's `index.html` straight from disk.

**No map yet?** Each practice command suggests running `/marketing-research` first, or offers a quick 5-question version built from your own answers and labelled that way.

## What you get

```
empathy-map/independent-coffee-shop-owners/
  README.md                 overview of the map, business, offer, and honesty notes
  OWNER.md                  your interview answers: your view, shown next to the research, never counted as evidence
  BUSINESS.md               your business details (phone, booking page, call to action...): your statements, used in the copy
  BUYERS-JOURNEY.md         plain-text mirror of the Customer avatar and all 14 Buyer's Journey pages
  COMPETITIVE-ANALYSIS.md   plain-text mirror of all 8 Competitive Analysis pages
  OFFER.md                  plain-text mirror of all 3 Offer pages (written by /marketing)
  MARKETING-COPY.md         plain-text mirror of all 8 Marketing Copy pages (written by /marketing)
  SOCIAL-MEDIA.md           plain-text mirror of the 7 Social Media pages (written by /marketing)
  site/website.html         Website plan overview (written by /marketing)
  site/website-audit.html   owner-evidence Website audit (written by /website-audit)
  site/website-implementation.html  ranked implementation steps (written by /website-audit)
  practice/                 transcripts and reports of your practice sessions (written by /practice)
  site/data/pr-*.js         append-only practice session history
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

- `skills/marketing-research/`: the owner interview and three-perspectives rule, Buyer's Journey method, Competitive Analysis guide, data format, the 37-page local site template and two small map tools, all packed as Markdown that the skill writes into your project folder.
- `skills/marketing-copy/`: answers questions and writes or checks copy from a saved four-area map.
- `skills/marketing/`: the general entry point. Builds the Offer and Marketing Copy areas, generates standalone `landing.html`, and routes requests that fit another command better.
- `skills/social-audit/`: audits your own social accounts from screenshots and answers, writes the Social audit page data and updates the Social strategy plan.
- `skills/practice/`: the practice router, plus the shared persona, session and report files the three practice skills use.
- `skills/practice-customer/`, `skills/practice-cold-call/`, `skills/practice-sales-call/`: an open customer conversation, a scored cold call and a scored sales call, each built from a saved map.
- The GitHub repository also holds the editable template sources, the sample map and a zero-dependency checker; they are not part of the installed plugin.
- Skills only: no hooks, no MCP servers, no background services, no tracking.
- Network use: the plugin sends nothing anywhere on its own. `/marketing-research` reads public web pages only through your AI app's own browsing or fetch tools while you run it. The local website's footer shows Praxeic links (the credit, a free AI employee setup, Support, Contact and Privacy Policy), and the Prospecting tracker page repeats the setup link in a one-line note; none are on `landing.html`, nothing loads from them unless you click, and you can ask the assistant to remove them.

## Made by Praxeic

Read Your Customers' Minds is made by [Praxeic](https://praxeic.com/).

## License

Free to use, including for your business. Not open source: you may not redistribute, resell or rebrand it. See [LICENSE](../LICENSE) and [TRADEMARK.md](../plugin/TRADEMARK.md).
