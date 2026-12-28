# Empathy Map

**Know exactly what to say to get your customers to want to buy your stuff.**

Empathy Map is a plugin for Claude and for ChatGPT / Codex. Tell it who you sell to and what you offer. It researches what those customers already say in public (forums, Reddit, reviews, Hacker News) about the products and services they pay for in your category, collects their words verbatim with a link to every source, and walks one proven method in order:

**ICP → category spend → loves → hates → wants and why they matter → obstacle and how it feels → transformation → market gap → USP, topic and offer → content topics**

You get the whole map as Markdown files in your project, plus a small website you open straight from your computer to browse each step and search every quote. Then run **`/marketing`** to go from knowing your customers to having your whole marketing written in their words—10 ready-to-use pages added to the same website, plus a standalone sales landing page—or ask it to write or check any piece of copy against what your customer really says. It cites the quotes behind every point.

No account, no sign-in, no server, no tracking. It uses only your AI's own web search, and everything it writes stays in your project folder.

## Install

### Claude Code

In Claude Code, type:

```
/plugin marketplace add merchantprotocol/praxeic-empathy-map
/plugin install empathy-map@praxeic-empathy-map
```

On Claude Code 2.1.275 or later you can do it in one step:

```
/plugin install empathy-map --marketplace merchantprotocol/praxeic-empathy-map
```

Or from a terminal:

```
claude plugin marketplace add merchantprotocol/praxeic-empathy-map
claude plugin install empathy-map@praxeic-empathy-map
```

### ChatGPT / Codex

In a terminal with the Codex CLI:

```
codex plugin marketplace add merchantprotocol/praxeic-empathy-map
codex plugin add empathy-map@praxeic-empathy-map
```

Then start Codex in your project folder. In ChatGPT, the plugin will appear in the plugin directory once it's listed there.

> While the repository is private you need access to it. After it goes public, anyone can install it with the lines above.

## Use it

1. Open your AI in your project folder and type **`/empathy-map`** (in Claude Code the full name is `/empathy-map:empathy-map`), or just ask: *"Build an empathy map for my business. I sell to independent coffee shop owners."*
2. It asks for anything it's missing, then researches. A full map takes a while: it reads a lot of pages.
3. When it's done, open **`empathy-map/<your-audience>/site/index.html`** in any browser. Double-click it; no server needed.
4. Build your full marketing kit: run **`/marketing`** (in Claude Code, `/empathy-map:marketing`) or ask Codex to *"Write my whole marketing kit from my empathy map."*
5. Ask for one-off copy or a copy check anytime: *"Write three Facebook ads from my empathy map"* or *"Check my homepage against my empathy map."*

## `/marketing`: turn your map into your whole marketing kit

Go from knowing your customers to having your whole marketing written in their words.

- **Claude Code:** run **`/empathy-map:marketing`** (short: `/marketing`).
- **ChatGPT / Codex:** invoke the **`marketing`** skill, or ask *"Write my whole marketing kit from my empathy map."*

It adds a **Marketing** section to your map's local website with 10 pages, plus a standalone publishable landing page:

1. **Mission statement** (`marketing-mission.html`) — owner-facing mission statement (for you, not customers).
2. **Elevator pitch** (`marketing-pitch.html`) — one-sentence pitch built from your customer's desire, problem and solution.
3. **Marketing story** (`marketing-story.html`) — your About Us / customer-first story.
4. **Call to action** (`marketing-cta.html`) — three-step path to results and closing line.
5. **ICP description** (`marketing-icp.html`) — grounded customer profile, with any estimates clearly labelled.
6. **Buyer's journey** (`marketing-journey.html`) — messaging across all 5 awareness stages (Totally Unaware, Problem Aware, Solution Aware, Niche Aware, Offer Aware).
7. **Problem-aware ad** (`marketing-ad.html`) — ad copy and CTA script.
8. **Sales landing page** (`marketing-landing.html` and standalone `landing.html`) — transformation-first headline, story, customer-language proof, objections, CTA and ready-to-connect lead form markup (zero external requests).
9. **A week of posts** (`marketing-social.html`) — 7 social posts tagged with awareness stage and cited quotes.
10. **Welcome emails** (`marketing-emails.html`) — 3–5 emails moving readers from Problem Aware to Offer Aware.

**No map yet?** `/marketing` tells you and offers two paths: run `/empathy-map` first (recommended, so every claim is backed by real public quotes), or walk through a short one-question-at-a-time interview. It saves after every answer so you can stop and resume later, lets you skip any question, builds the site skeleton plus all 10 marketing pages, and labels answer-sourced copy clearly as *"from your answers"*.

**Never overwrites your work.** If some marketing pages already exist—including pages you edited—`/marketing` builds only what's missing, leaves existing pages untouched, and reports what it built and what it skipped. It refreshes an existing page only if you explicitly ask.

## What you get

```
empathy-map/independent-coffee-shop-owners/
  README.md                overview: the essence, the chain, USP, topic, offer, honesty notes
  00-ICP.md                who we researched
  01-category-spend.md     what they already pay for, and how much
  02-loves.md              what they love about it, in their words
  03-hates.md              what they hate about it
  04-wants.md              what they actually want, and why it matters to them
  05-obstacle.md           what stops them, and how that feels
  05b-transformation.md    from where they are to where they want to be, in their words
  07-market-gap.md         what's missing
  08-USP.md                the USP, topic statement, offer and five-second test
  09-content-topics.md     FAQs, gateway topics, hottest pains
  site/index.html          the local website (map steps, all quotes, and Marketing pages)
  site/landing.html        standalone sales landing page (created by /marketing)
```

There's no step 06. That's part of the method.

## The rules it follows

- It researches the **category**, never your own product, so your product can't steer the evidence.
- Quotes are **verbatim**, copied from pages it actually opened, each with the source link, platform and date.
- When a site blocks plain fetching (Reddit, Trustpilot, G2, Capterra and others), it opens the public page with whatever browser tool your AI has (Claude in Chrome, computer use, the ChatGPT agent browser or a browser MCP server) and copies quotes from the rendered page. It never solves a CAPTCHA or works around a bot check, asks you before going past a login wall, never posts, votes or messages, and keeps a slow pace. With no browser tool, it lists the skipped sites in the map's honesty notes and carries on.
- Vendors, founders promoting their own product, agencies and shills are left out.
- Counts are excerpts, not a survey.
- Every map ends with an honest list of what it couldn't check, including a re-check of quote links.

## What's inside

- `skills/empathy-map/`: the method, the page layout and the website template.
- `skills/empathy-map-ask/`: writes and checks copy from a saved map.
- `skills/marketing/`: turns a saved map (or a short interview) into the 10-page marketing kit and standalone `landing.html`.
- `scripts/validate.mjs`: local checks (`node scripts/validate.mjs`).
- Only skills: no hooks, no MCP servers, no background tasks.

## Made by Praxeic

Empathy Map is made by [Praxeic](https://free-ai-employee.praxeic.com/?utm_source=claude_plugin). Praxeic sets up AI employees for small businesses.

## License

Apache-2.0 (placeholder until the public release). See [LICENSE](LICENSE).
