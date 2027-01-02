# Sample run notes: independent coffee shop owners

Acceptance evidence for the Empathy Map plugin sample (`independent-coffee-shop-owners/`). Open `independent-coffee-shop-owners/site/index.html` to browse the current menu, or `independent-coffee-shop-owners/site/website-sales-page.html` to see the sales copy inside the wireframe.

## v0.13.0 sample-map migration (2027-01-02)

- General copy and the separate offer artifacts were removed; Research is now named Empathy Map.
- The standalone sales page was removed, and the full sales copy moved into `site/data/wb-sales.js` inside the Website build-out wireframe.
- `wb-sales.js` keeps the complete copy, verbatim pull quotes, quote references, and the canonical sales-beat IDs. Website and social references now point to the sales page or buyer-journey evidence; the posts and story ads remain intact.

## v0.8.0 Email area (2026-12-30)

- EMAIL now has Overview, a five-email drip sequence, and six broadcast types; the welcome sequence is folded into the drip. Email copy never uses a booking URL.
- MARKETING-COPY.md no longer carries the welcome-email section; EMAIL.md is the separate mirror.
- Sample site/data/*.js.bak snapshots are not shipped; only current data files remain.

## v0.6.2 Social refresh dry run (simulated 2027-02-01)

Sample data only: no web or Facebook browsing. The simulated owner ran `/marketing` again and said "plan February, and here's what I posted in January".

- **Straight to refresh:** no interview, no research; the map, `owner.js`, `business.js` and `sm-places` were reused as they were.
- **Backups:** the temporary 0.6.2 `.bak` snapshots used during the refresh are not shipped in the sample; the example folder contains only the current data files.
- **January kept, with what the owner reported:** G01, S01, G02, G05, S02, O01 and G03 posted; R01 and O02 skipped; G04 not reported, so it stays `scheduled`. The page shows it under History, "January 2027 · 7 posted, 2 skipped, 1 not reported", every entry still linked to its post.
- **February added** (`current` 2027-02, 2027-02-01 to 2027-02-07): new group posts G06 (booster: working every shift saves the shop) and its value post G07, G08 (waste, in the r/smallbusiness thread) and G09 (how many weeks your reserve covers); new profile posts S03, S04, S05, O03 and O04, all with `"added": "2027-02-01"`. Each uses a myth or hook not used before; `validate.mjs` rejects a repeated hook or title.
- **Tracker:** all 10 January rows kept; G01 and G02 carry the counts the owner reported; 9 February rows appended with blank counts.

## v0.6.1 Social cover and ready-to-post dry run (2026-12-29)

No new browsing: this run reused the 0.6.0 sample's places and quotes, and only rewrote social text against the saved `data/business.js`.

- **Cover timeline** (`social-strategy.html`, `data/sm-strategy.js` `plan.steps`): 7 steps; the simulated owner reported step 1 (joined the 3 places) done, so `S1` is ticked with `doneOn` 2026-12-29 and the page reads "1 of 7 steps done". Steps 3, 5, 6 and 7 link straight to the friend-request, DM opener, booking and pre-call scripts; step 7 also points to the sales page.
- **Placeholders removed (business.js saved):** `D03`, `O01`, `O02` carry the booking link `https://example.com/weekly-shop-check/book`; `O02` drops the "how many calls" confirm marker; `D04` has no sales page link (`landingUrl` skipped), so it now says "I'll send you a short page with a video"; `R01` became a results post built only on the owner's guarantee (`from your answers`). `grep '\[Your\|Confirm before' site/data/sm-*.js SOCIAL-MEDIA.md` finds nothing.
- **Tracker notice and footer:** `social-tracker.html` opens with the free AI employee note; every page's footer has the credit, Get your free AI employee, Support, Contact and Privacy Policy.

## v0.5.1 Business page dry run (2026-12-29)

A dry run of the business-details step on the sample Weekly Shop Check (every detail invented; `example.com` and 555-01xx numbers are reserved for examples).

- **From the owner interview, not asked again:** business name `Weekly Shop Check` and "no website" (question 4); the offer (question 5).
- **The one batch** `/marketing` asked before writing copy:

  > Before I write your sales page, a few business details so it's ready to publish. Answer any you like in one reply, or say skip: phone, email, booking or appointment page, other ways to reach you, address, your city or service area, hours, license or qualifications, your name and title, offer name and price, any guarantee, the one thing a reader should do (call, book, buy), landing page, social profiles, logo or photo file in the site folder.

  Simulated reply: phone (555) 010-0142, email monday@example.com, booking page https://example.com/weekly-shop-check/book, city Portland, Oregon, service area "Independent coffee shops anywhere in the US, set up remotely", hours "Weekdays, 7am to 3pm Pacific", Sam Ortiz, Founder, offer "The Monday note" at $49 a month, a first-month refund guarantee, call to action "Book a 15-minute setup call"; skip the rest. Saved to `site/data/business.js` and `BUSINESS.md` with `skipped`: website, contact, address, license, landingUrl, social, logo, photo.
- **Copy updated to read without the skipped facts:** The sales-page copy dropped `[Your stat]`, `[Your experience]`, `[Your scope]`, `[Your connection process]`, `[What others charge]`, `[Total value]` and the Why now beat (no true reason given); `mc-cta` `CONTACT` and `marketing.js` `contact` use the booking page and phone. The standalone page was built with `--force`: 0 bracket placeholders, all three YES! buttons go to the booking page, the price line reads $49 a month, the guarantee is the owner's, the letter is from Sam Ortiz, Portland, Oregon, and the final block lists the booking link, phone (`tel:`), email (`mailto:`), hours and service area.

## v0.3.0 run (2026-12-27)

- **Four-area site built:** Buyer's Journey (`bj-01`..`bj-14` + `BUYERS-JOURNEY.md`), Competitive Analysis (`ca-01`..`ca-08` + `COMPETITIVE-ANALYSIS.md`), Offer, and Marketing Copy. Weekly Shop Check has no customer track record yet.
- **Email area built:** `em-*` + `EMAIL.md`.
- **Customer avatar (`av-01`) not built for this sample:** the page needs its own gap research (DISC language, who else decides, money sources, public industry data) with every new quote re-checked live, and that research has not been run for this sample, so `data/av-01.js` is left out on purpose. The shells and `assets/` are refreshed, so `avatar.html` and the sidebar link render as "Not built yet".
- **Research quote counts:** **123 verbatim quotes** verified live on 2026-12-27 — **83 Buyer's Journey quotes** across 38 live URLs (`bj-01`..`bj-14`) and **40 Competitive Analysis quotes** across 20 live URLs (`ca-01`..`ca-08`).
- **Competitors checked (4):** MarginEdge (~73 active US Meta ads), Restaurant365 (~19 active US Meta ads), RASI (Restaurant Accounting Services, Inc.), and The Fork CPAs.
- **No active ads (2 of 4):** RASI (Restaurant Accounting Services, Inc.) and The Fork CPAs had no active US Meta ads on 2026-12-27 (recorded with Meta Ad Library URLs in `site/data/ca-04.js` and `site/data/map.js`).
- **Blocked or login-walled sources (from `site/data/map.js` `gaps`):** `https://www.restaurant365.com/pricing/` returned HTTP 403 Forbidden (nginx) on both plain fetch and hidden browser tab on 2026-12-27; Instagram post feeds/comments, Facebook post timelines, and LinkedIn company post feeds required login and were not bypassed; BBB and Square/QuickBooks/Toast seller communities blocked raw fetch (403/502); private Facebook groups were excluded.
- **Guardrails held:** public pages only, no logins, no CAPTCHA solving, no form submissions, no downloaded or re-hosted media, hidden browser tabs closed after reading.
- **`node scripts/validate.mjs`:** 10630 checks passed, 0 failed, 5 TODO (the 5 TODOs are the existing manifest icon and URL placeholders).

## Historical (v0.1/v0.2 layout)

### How it was run (V1, 2026-12-26)

- **Path: worker-as-host.** A Claude Code worker (Claude Opus 5.5) acted as the host AI and followed `skills/marketing-research/SKILL.md`, `method.md` and `data-format.md` as written, as if the user had typed: *"Build an empathy map. I sell a bookkeeping and cash-flow service to independent coffee shop owners in the US. Just go with your assumptions."*
- **Headless CLI path tried first and failed:** `claude -p "say pong"` returned `Not logged in · Please run /login`, both with a fresh `CLAUDE_CONFIG_DIR` and with the inherited one. I did not try to find or inject credentials.
- **Tools:** web search; raw HTTP fetches (curl and Python urllib) for every quote source; the Hacker News Algolia API; Apple's public App Store review feeds; a summarizing web-fetch tool, used only to find Trustpilot candidates (all dropped, see below); Python to slice each excerpt out of the saved raw text by start and end markers (no quote was retyped by hand) and to generate the Markdown and `site/data/*.js` with `json.dumps`; `node --check` on every data file; `node scripts/validate.mjs`.
- **Skill files were not edited.** The site is `cp -R` of `site-template/` with only `site/data/` replaced.
- **Start:** 2026-12-26 21:16 UTC. **End:** 2026-12-26 21:41 UTC.

### Result (V1)

- **69 verbatim excerpts from 30 speakers.** By step: 01: 11, 02: 10, 03: 12, 04: 15, 05: 19, 05b: 2.
- **Source breakdown:** 32 from Owner essays and owner statements quoted in news; 29 from Apple App Store reviews (public review feeds); 8 from Hacker News comments (Algolia API, cited by item permalink).
- **Emotional layer (E8):** 04 has a Why-it-matters entry for all 5 want themes (1 labelled inference); 05 has an Emotional-pain entry for all 5 obstacle themes; 05b has one FROM → TO transformation with situation and feeling on each side, each side quote-backed.
- **`node scripts/validate.mjs`:** 1146 checks passed, 0 failed, 5 TODO. The TODOs are the existing manifest icon and URL placeholders, not the sample.

### Browser fallback re-run (2026-12-27, skill v0.2.0)

The research step was re-run for the sites that blocked V1 (Reddit, Trustpilot, G2, Capterra), following the new "When a site blocks you: the browser fallback" section of `skills/marketing-research/SKILL.md`.

- **Host and browser:** a Claude Code worker (Claude Opus 5.5) acting as the host AI, using the host's browser tool in one hidden tab (public pages, not signed in to any site). Quotes were pulled from the rendered page with in-page JavaScript and sliced from the saved page text by start and end markers; no quote was retyped by hand.
- **Fetch first:** V1 had already recorded the plain-fetch result for each site (Reddit 403 then a JavaScript bot challenge; Trustpilot, G2 and Capterra 403 or 502). Those blocks are what triggered the fallback.
- **Pace:** one page at a time, 4 to 6 seconds of load time plus a 3 to 5 second pause between pages; about 30 page loads in total.
- **Guardrails held:** no CAPTCHA, bot check or login wall appeared in the browser, so nothing had to be skipped or handed to the user, and nothing was bypassed. Nothing was posted, voted, liked or messaged. The tab was closed at the end.
- **Tool quirk (not a site block):** the browser tool's plain text "read" output masks some character runs as `[hidden]` (its own redaction filter). Quotes were therefore taken only from the page through in-page JavaScript, never from that masked text, and verified in-page.
- **Start:** 2026-12-27 01:29 UTC. **End:** 2026-12-27 01:39 UTC.

#### What each site did

| Site | Plain fetch (V1) | In the browser | Quotes kept |
|---|---|---|---|
| Reddit (r/smallbusiness) | 403, then a JavaScript bot challenge | Search and threads rendered normally; 5 threads read | 5 (from 4 speakers) |
| Trustpilot | 403 | Square and Toast review pages and review permalinks rendered normally | 5 (from 4 speakers) |
| G2 | 403 | Square Point of Sale and Toast review pages rendered, no bot check | 0: the first page of reviews had no review by a coffee shop owner |
| Capterra | 403 | Square Point of Sale and Toast review pages rendered, no bot check (one guessed URL was a 404) | 0: the first page of reviews had no review by a coffee shop owner |

No site still refused a normal browser visit in this run. G2 and Capterra were reachable but supplied no on-ICP quote; deeper paging or reviewer-industry filters were not tried.

#### Result

- **10 new verbatim excerpts, 8 new speakers.** The map now has **79 excerpts from 38 speakers**. Added by step: 01 +2 (S12, S13), 02 +2 (L11, L12), 03 +2 (H13, H14), 04 +1 (W16), 05 +3 (O20, O21, O22). Each new quote's context ends "via browser, accessed 2026-12-27".
- Excluded while reading: a commenter offering their own automation service (vendor), a commenter describing their sister's shop (second-hand), and Trustpilot reviewers who aren't coffee shop owners. Two Reddit quotes (O20, O21) come from a former owner in London, flagged as not US.
- **`node scripts/validate.mjs`:** 1188 checks passed, 0 failed, 5 TODO (the existing manifest icon and URL placeholders). `node --check` passes on every `site/data/*.js` file.

#### Browser re-check: 10 of 10 found

Each new quote's URL was re-opened in the browser and the quote matched as an exact substring of the rendered page text (whitespace collapsed). Control: the same check on a deliberately altered copy of O21 returned not found.

| ID | Site | URL | Found |
|---|---|---|---|
| S12 | Reddit r/smallbusiness | https://www.reddit.com/r/smallbusiness/comments/1r5i1r7/cafe_owners_bookkeeping_vs_finance_partner_whats/ | yes |
| S13 | Trustpilot | https://www.trustpilot.com/reviews/6412863f74a15da3fb07e050 | yes |
| L11 | Trustpilot | https://www.trustpilot.com/reviews/5e7e450f3c93ae031454b586 | yes |
| L12 | Trustpilot | https://www.trustpilot.com/reviews/61029f01f9f487044c4bc8d1 | yes |
| H13 | Trustpilot | https://www.trustpilot.com/reviews/6412863f74a15da3fb07e050 | yes |
| H14 | Trustpilot | https://www.trustpilot.com/reviews/6441720c746ca7dfea0d649b | yes |
| W16 | Reddit r/smallbusiness | https://www.reddit.com/r/smallbusiness/comments/1xqhiab/coffee_shop_sell_or_keep/ | yes |
| O20 | Reddit r/smallbusiness | https://www.reddit.com/r/smallbusiness/comments/1ynvvlj/comment/19ugacpwte55w/ | yes |
| O21 | Reddit r/smallbusiness | https://www.reddit.com/r/smallbusiness/comments/1ynvvlj/comment/19ugacpwte55w/ | yes |
| O22 | Reddit r/smallbusiness | https://www.reddit.com/r/smallbusiness/comments/1ynvvlj/comment/19ubvjnj9k5nk/ | yes |

### Sources not reached (V1, 2026-12-26)

- **Reddit:** curl got 403 from www and old.reddit and from the `.json` and `.rss` endpoints, then a JavaScript bot challenge, which I did not try to solve. The web-fetch tool refuses reddit.com. The only browser available was the human's own signed-in session, and it redacts page text, so I closed it without using it.
- **Trustpilot, Capterra, G2, BBB, and the Square, QuickBooks and Toast communities:** 403 or 502 to raw fetches. The summarizing fetch tool returned 9 one-sentence Trustpilot excerpts from coffee shop owners. They could not be confirmed against raw page text, so per the manager's rule they were **dropped**, not kept as unverified.
- Reddit archive APIs (Arctic Shift, PullPush) were down (500/503).

### V1 URL re-check: 69 of 69 found

Every quote URL was re-fetched live and the excerpt matched as an exact substring of the page text, after collapsing whitespace and decoding HTML entities. Apple quotes are checked against the feed page's review bodies.

| ID | URL | Found |
|---|---|---|
| S01 | https://itunes.apple.com/us/rss/customerreviews/page=5/id=335393788/sortBy=mostHelpful/json | yes |
| S02 | https://news.ycombinator.com/item?id=4353911 | yes |
| S03 | https://itunes.apple.com/us/rss/customerreviews/page=1/id=335393788/sortBy=mostHelpful/json | yes |
| S04 | https://itunes.apple.com/us/rss/customerreviews/page=5/id=335393788/sortBy=mostHelpful/json | yes |
| S05 | https://www.yahoo.com/news/articles/made-coffee-brings-faith-purpose-235200861.html | yes |
| S06 | https://slate.com/human-interest/2005/12/my-coffeehouse-nightmare.html | yes |
| S07 | https://news.ycombinator.com/item?id=14235086 | yes |
| S08 | https://news.ycombinator.com/item?id=42064901 | yes |
| S09 | https://greenjoecoffeeschool.com/news/why-i-closed-my-coffee-shop/ | yes |
| S10 | https://greenjoecoffeeschool.com/news/why-i-closed-my-coffee-shop/ | yes |
| S11 | https://slate.com/human-interest/2005/12/my-coffeehouse-nightmare.html | yes |
| L01 | https://itunes.apple.com/us/rss/customerreviews/page=5/id=335393788/sortBy=mostHelpful/json | yes |
| L02 | https://itunes.apple.com/us/rss/customerreviews/page=5/id=335393788/sortBy=mostHelpful/json | yes |
| L03 | https://itunes.apple.com/us/rss/customerreviews/page=2/id=922995624/sortBy=mostHelpful/json | yes |
| L04 | https://itunes.apple.com/us/rss/customerreviews/page=8/id=383126470/sortBy=mostHelpful/json | yes |
| L05 | https://itunes.apple.com/us/rss/customerreviews/page=9/id=324389392/sortBy=mostHelpful/json | yes |
| L06 | https://itunes.apple.com/us/rss/customerreviews/page=6/id=324389392/sortBy=mostHelpful/json | yes |
| L07 | https://news.ycombinator.com/item?id=14238586 | yes |
| L08 | https://itunes.apple.com/us/rss/customerreviews/page=5/id=871544379/sortBy=mostHelpful/json | yes |
| L09 | https://itunes.apple.com/us/rss/customerreviews/page=1/id=731444612/sortBy=mostHelpful/json | yes |
| L10 | https://itunes.apple.com/us/rss/customerreviews/page=8/id=871544379/sortBy=mostHelpful/json | yes |
| H01 | https://itunes.apple.com/us/rss/customerreviews/page=1/id=335393788/sortBy=mostHelpful/json | yes |
| H02 | https://itunes.apple.com/us/rss/customerreviews/page=1/id=335393788/sortBy=mostHelpful/json | yes |
| H03 | https://itunes.apple.com/us/rss/customerreviews/page=5/id=335393788/sortBy=mostHelpful/json | yes |
| H04 | https://itunes.apple.com/us/rss/customerreviews/page=5/id=335393788/sortBy=mostHelpful/json | yes |
| H05 | https://itunes.apple.com/us/rss/customerreviews/page=5/id=992958748/sortBy=mostHelpful/json | yes |
| H06 | https://itunes.apple.com/us/rss/customerreviews/page=1/id=428620381/sortBy=mostHelpful/json | yes |
| H07 | https://itunes.apple.com/us/rss/customerreviews/page=4/id=686830644/sortBy=mostHelpful/json | yes |
| H08 | https://itunes.apple.com/us/rss/customerreviews/page=6/id=324389392/sortBy=mostHelpful/json | yes |
| H09 | https://itunes.apple.com/us/rss/customerreviews/page=6/id=324389392/sortBy=mostHelpful/json | yes |
| H10 | https://itunes.apple.com/us/rss/customerreviews/page=5/id=686830644/sortBy=mostHelpful/json | yes |
| H11 | https://itunes.apple.com/us/rss/customerreviews/page=1/id=731444612/sortBy=mostHelpful/json | yes |
| H12 | https://news.ycombinator.com/item?id=4353911 | yes |
| W01 | https://itunes.apple.com/us/rss/customerreviews/page=5/id=992958748/sortBy=mostHelpful/json | yes |
| W02 | https://itunes.apple.com/us/rss/customerreviews/page=5/id=992958748/sortBy=mostHelpful/json | yes |
| W03 | https://www.inforum.com/business/owner-of-charlies-place-says-coffee-shop-will-likely-return-in-a-more-sustainable-format-someday | yes |
| W04 | https://itunes.apple.com/us/rss/customerreviews/page=2/id=1435368303/sortBy=mostHelpful/json | yes |
| W05 | https://www.yahoo.com/news/articles/made-coffee-brings-faith-purpose-235200861.html | yes |
| W06 | https://greenjoecoffeeschool.com/news/why-i-closed-my-coffee-shop/ | yes |
| W07 | https://greenjoecoffeeschool.com/news/why-i-closed-my-coffee-shop/ | yes |
| W08 | https://greenjoecoffeeschool.com/news/why-i-closed-my-coffee-shop/ | yes |
| W09 | https://news.ycombinator.com/item?id=22612206 | yes |
| W10 | https://kroc.com/chatfield-peddle-tea-coffee-closing/ | yes |
| W11 | https://tylerpaper.com/2026/10/07/business-beat-beloved-coffee-shop-and-other-favorites-to-close-as-new-flavors-concepts-join-tyler-area-scene/ | yes |
| W12 | https://www.inforum.com/business/owner-of-charlies-place-says-coffee-shop-will-likely-return-in-a-more-sustainable-format-someday | yes |
| W13 | https://kroc.com/apoth-a-teas-closing-rochester-mn/ | yes |
| W14 | https://itunes.apple.com/us/rss/customerreviews/page=1/id=731444612/sortBy=mostHelpful/json | yes |
| W15 | https://www.yahoo.com/news/articles/made-coffee-brings-faith-purpose-235200861.html | yes |
| O01 | https://kroc.com/chatfield-peddle-tea-coffee-closing/ | yes |
| O02 | https://kroc.com/chatfield-peddle-tea-coffee-closing/ | yes |
| O03 | https://greenjoecoffeeschool.com/news/why-i-closed-my-coffee-shop/ | yes |
| O04 | https://greenjoecoffeeschool.com/news/why-i-closed-my-coffee-shop/ | yes |
| O05 | https://slate.com/human-interest/2005/12/my-coffeehouse-nightmare.html | yes |
| O06 | https://greenjoecoffeeschool.com/news/why-i-closed-my-coffee-shop/ | yes |
| O07 | https://www.wuga.org/local-news/2025-12-09/two-local-cafes-announce-plans-to-close | yes |
| O08 | https://kroc.com/apoth-a-teas-closing-rochester-mn/ | yes |
| O09 | https://news.ycombinator.com/item?id=44895315 | yes |
| O10 | https://kroc.com/chatfield-peddle-tea-coffee-closing/ | yes |
| O11 | https://itunes.apple.com/us/rss/customerreviews/page=1/id=428620381/sortBy=mostHelpful/json | yes |
| O12 | https://itunes.apple.com/us/rss/customerreviews/page=1/id=335393788/sortBy=mostHelpful/json | yes |
| O13 | https://news.ycombinator.com/item?id=22612206 | yes |
| O14 | https://greenjoecoffeeschool.com/news/why-i-closed-my-coffee-shop/ | yes |
| O15 | https://slate.com/human-interest/2005/12/my-coffeehouse-nightmare.html | yes |
| O16 | https://www.inforum.com/business/owner-of-charlies-place-says-coffee-shop-will-likely-return-in-a-more-sustainable-format-someday | yes |
| O17 | https://www.inforum.com/business/owner-of-charlies-place-says-coffee-shop-will-likely-return-in-a-more-sustainable-format-someday | yes |
| O18 | https://greenjoecoffeeschool.com/news/why-i-closed-my-coffee-shop/ | yes |
| O19 | https://greenjoecoffeeschool.com/news/why-i-closed-my-coffee-shop/ | yes |
| T01 | https://kroc.com/chatfield-peddle-tea-coffee-closing/ | yes |
| T02 | https://kroc.com/apoth-a-teas-closing-rochester-mn/ | yes |
