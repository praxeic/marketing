# Social Media area (`sm-*`): book appointments from organic social

Build these 7 pages after OFFER and MARKETING COPY, with the envelope, never-overwrite and `JSON.stringify` rules of `method.md`. Every path ends in a **booked appointment**. Group posts give value; the personal profile is where offers go. **No booking or scheduling links anywhere in the Social area** (no scheduling service, booking page or `bookingUrl`): the user suggests a call time in the conversation and books it by hand.

**Ready to post.** Fill the business name from `data/owner.js`, the offer from `data/marketing.js`, and links and CTA from `data/business.js` (else `data/marketing.js` `contact`). **With a `business.js` `name`, no text has a `[...]` placeholder:** offers ask for a comment or a message, the booking reply suggests a time, and the pre-call script carries `landingUrl` when given; links are only the owner's own; a missing detail is written around ("I'll send you the page before our call"); results posts state only what the owner gave (`"flag": "from your answers"`, such as the guarantee). Without `business.js`, a missing sales page link stays `[Your sales page link]`, and unstated results, numbers and limits are `[Confirm before publishing: ...]`.

**Labels.** `sm-strategy`, `sm-calendar`, `sm-tracker`: `"source": "method"` (shown as "The method, not evidence"; no `quoteRefs` needed). `sm-places` and the three post pages: `"source": "derived"`, citing buyer or prospect quotes like `mc-*` pages.

## `sm-strategy` (`social-strategy.html`), the cover page

The site opens it with the cover timeline (goal: book more appointments) from its 7 fixed steps. `plan`: `{ "steps": [{ "id": "S1", "text", "done": false, "doneOn": "" }] }`, `S1`..`S7` in order; `text` is the step's how-to for this audience. When the user says a step is done, save `data/sm-strategy.js.bak`, set `done: true` and `doneOn` (YYYY-MM-DD), and `node --check` it; nothing else ticks it.

The 7 steps, in this order (the site prints each title; `text` says how for this audience and platforms):

1. **Join groups that have your audience** (groups, forums, subreddits, communities). Read each one's rules first.
2. **Post in each group daily: value and booster posts.** Value asks for nothing; groups usually ban offers, so never pitch in a group. A booster is a polarizing true/false or one-word question built from the audience's myths and beliefs (`bj-09`, `bj-11`, `bj-12`, `ca-03`), worded so readers think you took a side and want to correct it; the argument in the comments makes the platform show your next post, the value post, to everyone who engaged. Group posts may open on the audience's own pains and desires (`bj-03`..`bj-08`, `bj-13`); this is the only place pain hooks go.
3. **Make connections:** friend requests and follows, up to 100 a day. Facebook: a friend request from the personal profile, never a business page (almost no reach). Give the fitting move per platform, within each group's rules.
4. **Post on your personal profile 1 to 2 times a day:** solution (what you're working on and how it's solved), results (what it got) and offers. **Solution-focused only:** a profile post never leads with the problem or the pain.
5. **Start 10 to 20 new Messenger conversations a day,** only with people you've friended.
6. **In those conversations, book the appointment yourself with SPIN:** one short question per message, waiting for each reply: **Situation** (their setup or day, `bj-01`, `bj-09`), **Pain** (what's hard right now, `bj-05`, `bj-06`), **Implication** (what it costs if it keeps going, `bj-07`, `bj-08`), **Need** (what solving it would mean to them, `bj-03`, `bj-04`, `bj-13`). Then suggest a specific day and time to talk by phone ("Could we hop on a quick call Thursday at 2?") and put it in your own calendar. Never send a booking page or scheduling link; this step is the conversation, never the profile.
7. **After booking, send them your landing page video** before the call, so the call is about their pain, desire and commitment.

The plugin only tells the user what to do: **the user does every friend request, post and message by hand; never automate them.**

Blocks: the same 7 steps as a `steps` block (exactly 7 items, in this order, no others), a per-platform `table` (where they gather, the move to your audience, where offers go), and a rhythm `list`.

Default rhythm: two weeks written ahead; steps 2 to 5 daily (a booster, then its value post the next day, in each "Active posting" group; comments in "Active commenting" groups); reply to every comment within the hour.

## `sm-places` (`social-places.html`)

Start from the research's quote sources (`bj-*` platforms, `ca-08`), then search for more. When any fetch or site is blocked (Facebook group search included), follow `../marketing-research/browser-fallback.md`: read it in the user's real browser, never a fetch or script workaround. **Read only: never join, post, comment, request membership or message for the user**, and never open private groups. List only links you opened; note blocked searches in `notes`.

`places`: `[{ "id": "P01", "name", "platform", "url", "status", "size", "activity", "rules", "fits", "move", "checked": "YYYY-MM-DD", "quoteRefs", "flag" }]`. `status`: `Active posting`, `Active commenting`, `Watch only` or `Archived`. `size` and `activity` only as shown publicly. `rules`: its self-promotion rules. `fits`: `booster`, `value` and/or `replies`.

**Facebook caution: protect the user's account above all.** Read only, a few pages per run, at a slow, human pace. Never automate posting, friend requests, messages, joins or likes; the user does those by hand. At any checkpoint, security check, "temporarily blocked" or rate warning, stop at once, tell the user, and never retry around it.

## Post pages (`social-group-posts.html`, `social-profile-posts.html`, `social-scripts.html`)

`posts`: `[{ "id": "G01", "kind", "title", "where", "text", "image", "next", "quoteRefs", "flag" }]`. `id` (capital letter + two digits, unique) is the anchor the calendar and tracker link to. `text` is the finished post, one sentence per line, blank lines between, at most 2 sentences per paragraph, and the voice checklist in `method.md`.

- **`sm-group-posts`:** kinds `booster` and `value`. No links; `image` names the photo; each booster ends on its question and names its value post in `next`; both cite quotes. Value posts mirror their exact words, give one specific useful thing, end with a question.
- **`sm-profile-posts`:** at least one `solution` (cites quotes), `results` (confirm marker unless given) and `offer`. Every post is solution-focused: the first line is what you're working on, a result or the offer, never the pain or problem. Offers end with "comment WORD" or "message me", never a link to book.
- **`sm-scripts`:** at least one `friend-request`, `dm-opener` (a question about what they're dealing with), `booking` and `pre-call` (the landing page video), short, with `{first name}` fill-ins. **`booking` is SPIN** (step 6) in buyer language: lines `Situation:`, `Pain:`, `Implication:`, `Need:` in order, each one or two short lines ending in a question, in the voice checklist, then 1 to 2 `Or:` alternative wordings and a `(wait for their reply)` line; last, `Close:` suggests a day and clock time for a quick phone call, booked by hand, no link.

## `sm-calendar` (`social-calendar.html`)

`current`: the month in progress, `"YYYY-MM"`. `calendar`: 7+ days from `current` on, dates going forward: `[{ "date", "day", "posts": [{ "time", "where", "ref": "sm-group-posts G01", "status": "scheduled" }], "agenda": [...] }]`. `status` stays `scheduled` until the user says `posted` or `skipped` (never `posted` on a future date). Every `ref` resolves to a post; each booster is followed later by its `next` post in the same `where`. Plan 1 to 2 profile posts on every day. The agenda lists the day's tasks (post, reply, friend requests, DMs, suggest call times, log the tracker). The site shows `current` first, then later months, then History: earlier months, each entry with its status and post link.

## `sm-tracker` (`social-tracker.html`), the one file meant to change

`tracker`: `{ "goal": { "appointmentsPerWeek", "replyRate", "bookingRate", "showRate" }, "rows": [{ "date", "where", "ref", "comments", "friendRequests", "dms", "appointments" }], "blankRows": 12 }`. Goal and counts stay `null` until the user gives them (rates in whole percents); never estimate. One row per calendar post. The page works out conversations to start per week, prints blank rows, and totals group vs profile posts and each place. When the user reports numbers, save `data/sm-tracker.js.bak`, update only those fields, and `node --check` it; repeat runs leave it alone. The site puts a notice at the top of this page, with a "Make your own copy" link to a Google Sheets version of the tracker; don't add either to the data.

## Refresh: more posts or a new month

When the `sm-*` pages exist and the user asks for more posts or a month's calendar ("plan January"), go straight to refresh. Reuse the map, `owner.js`, `business.js` and `sm-places`: no interview and no new research unless asked (then follow the browser-fallback and Facebook rules above).

1. **Ask once** whether past `scheduled` entries were posted or skipped, plus tracker counts; unanswered ones stay `scheduled`.
2. **Read the history first** (the three post pages, `mc-posts`, the calendar): new posts use a new angle, hook and title.
3. **Back up, then append only.** Copy each file you will change to `data/<id>.js.bak`, write with `JSON.stringify`, then `node --check`.
   - Posts: append with the next free id per letter (`G06` after `G05`) and `"added": "YYYY-MM-DD"`, same rules as above. Never edit, delete or reuse a written post.
   - Calendar: keep every day, agenda and entry; set reported statuses, add new days or entries as `scheduled`, set `current` to this month and plan 7+ days at the default rhythm. To change a planned post, mark it `skipped` and add the new one after it.
   - Tracker: keep every row and count; add one row per new calendar entry.
4. Update those pages' `statement` and `notes`, regenerate `SOCIAL-MEDIA.md`, and leave `sm-strategy` and `sm-places` alone unless asked (a dead place becomes `Archived`, never deleted).
5. Report new post ids, dates, statuses marked and `.bak` files.

## Mirror and report

Write `SOCIAL-MEDIA.md` from the `sm-*` data: places (name, link, status, rules), every post under `### <id> · <title>` with its exact text, the calendar (this month, coming up, then History by month, each entry with its status) and the tracker. Report the places checked, blocked searches, any placeholder left (none in ready mode), and that the user can tell you when a timeline step is done or report post results.
