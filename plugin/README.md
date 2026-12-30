# Read Your Customers' Minds

by Praxeic · installs as `praxeic-marketing@praxeic`

**Know exactly what to say to get your customers to want to buy your stuff.**

Read Your Customers' Minds (plugin name `praxeic-marketing`) is a plugin for Claude and for ChatGPT / Codex. Tell it who you sell to and what you offer. It builds one local website (**Buyer's Journey**, **Competitive Analysis**, **Offer**, **Marketing Copy**, **Email**, and **Social Media**, plus a Customer avatar and your Business page) grounded in verbatim public quotes with a link and date on every source, plain-text Markdown mirrors, and a publishable standalone sales page.

Every content page opens with one main statement for your industry and offer, cites verbatim quotes underneath, and ends with 1–3 clearly marked "Worth exploring" angles. No account, no sign-in, no server, no tracking: everything stays in your project folder and opens straight from disk.

The full guide (every page, the rules, the output folder) is in the GitHub repository at `docs/GUIDE.md`.

## Install

Claude Code:

```
/plugin marketplace add praxeic/marketing
/plugin install praxeic-marketing@praxeic
```

Codex CLI:

```
codex plugin marketplace add praxeic/marketing
codex plugin add praxeic-marketing@praxeic
```

## The commands

- **`/marketing`**: the starting point and router for marketing work. It builds the Offer, 8 Marketing Copy pages, Email (overview, five-email drip sequence, and broadcasts), Social Media, and standalone `landing.html`; it routes research to `/marketing-research`, one-off copy or copy checks to `/marketing-copy`, and rehearsal to `/practice` or a specific practice mode.
- **`/marketing-research`** (`praxeic-marketing:marketing-research`): interviews you in seven questions (`OWNER.md`), then researches the 14 Buyer's Journey questions, the Customer avatar and the 8-question Competitive Analysis, showing what you said, what your audience says and what competitors say on every research page.
- **`/marketing-copy`**: write or check marketing copy for any need—ads, emails, headlines, posts, page sections—against saved research, citing the evidence behind claims.
- **`/practice`**: asks which practice you want or infers it, then routes to the best-fit mode.
- **`/practice-customer`**: an open conversation with a synthetic customer from your research; no scoring report.
- **`/practice-cold-call`** and **`/practice-sales-call`**: rehearsals with scoring reports.

## The rules it follows

- Quotes are copied word for word from pages actually opened, with source, platform and date; evidence is the buyer's own words, and your interview answers are shown as your view, never as evidence.
- No invented stats, testimonials, results or promises: anything you didn't state is a highlighted **Confirm before publishing** suggestion.
- When a site blocks automated reading, research reads it in your real browser like a person would: slow, read only, no CAPTCHA, paywall or bot-check workarounds, never logging in as you, no forms or posting. The full rule is in `skills/marketing-research/browser-fallback.md`.
- Inferences, estimates and gaps are flagged, never padded.

## What's inside

- `skills/marketing/`, `skills/marketing-research/`, `skills/marketing-copy/`, `skills/practice/`, `skills/practice-customer/`, `skills/practice-cold-call/`, and `skills/practice-sales-call/`: the seven skills, with the site template and two small map tools packed as Markdown that the skill writes into your project folder.
- Skills only: no hooks, no MCP servers, no background services, no tracking.
- Network use: the plugin sends nothing anywhere on its own. `/marketing-research` reads public web pages only through your AI app's own browsing or fetch tools while you run it. The local website's footer shows Praxeic links (the credit, a free AI employee setup, Support, Contact and Privacy Policy), and the Prospecting tracker page repeats the setup link in a one-line note; none are on `landing.html`, nothing loads from them unless you click, and you can ask the assistant to remove them.

## Made by Praxeic

Read Your Customers' Minds is made by [Praxeic](https://praxeic.com/).

## License

Free to use, including for your business. Not open source: you may not redistribute, resell or rebrand it. See [LICENSE](LICENSE) and [TRADEMARK.md](TRADEMARK.md).
