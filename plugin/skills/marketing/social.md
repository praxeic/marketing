# Social Media area (`sm-*`): book appointments from organic social

Build these 7 pages after OFFER and MARKETING COPY, with the envelope, never-overwrite and `JSON.stringify` rules of `method.md`. Every path ends in a **booked appointment**. Group posts give value; the personal profile is where offers go.

**Near ready to post.** Fill the business name from `data/owner.js`, the offer from `data/marketing.js`, and the booking link, sales page link and CTA from `data/business.js` when present (else `data/marketing.js` `contact`). A missing link stays `[Your booking link]` or `[Your sales page link]`. The owner's results, numbers and limits are `[Confirm before publishing: ...]` unless they stated them.

**Labels.** `sm-strategy`, `sm-calendar`, `sm-tracker`: `"source": "method"` (shown as "The method, not evidence"; no `quoteRefs` needed). `sm-places` and the three post pages: `"source": "derived"`, citing buyer or prospect quotes like `mc-*` pages.

## `sm-strategy` (`social-strategy.html`)

Blocks: the method as `steps`, a per-platform `table` (where they gather, the move to your audience, where offers go), and a rhythm `list`. The method:

1. **Find your audience where it gathers** (groups, forums, subreddits, communities). Don't wait to be found.
2. **Become the trusted expert:** help and post value that asks for nothing. Groups usually ban offers; never pitch in a group.
3. **Booster, then value.** A booster is a polarizing true/false or one-word question built from the audience's myths and beliefs (`bj-09`, `bj-11`, `bj-12`, `ca-03`), worded so readers think you took a side and want to correct it. The argument in the comments makes the platform show your next post, the value post, to everyone who engaged.
4. **Trigger emotions** with their own pains and desires (`bj-03`..`bj-08`, `bj-13`); use a photo of yourself or your results.
5. **Move them to a personal audience.** Facebook: a friend request from the personal profile, never a business page (almost no reach). Give the fitting move per platform, within each group's rules.
6. **Profile posts:** solution (what you're working on), results (what it got), and offers (book a call, a lead magnet).
7. **Message people who engaged** to book the call; after booking, send them to the sales page video first so the call is about their pain, desire and commitment.

Default rhythm: two weeks written ahead; one profile post per weekday; about three posts a week per "Active posting" group (a booster and value pair plus one value post); daily comments in "Active commenting" groups; reply to every comment within the hour.

## `sm-places` (`social-places.html`)

Start from the research's quote sources (`bj-*` platforms, `ca-08`), then search for more, using `../empathy-map/browser-fallback.md` when blocked. **Read only: never join, post, comment, request membership or message for the user**, and never open private groups. List only links you opened; note blocked searches in `notes`.

`places`: `[{ "id": "P01", "name", "platform", "url", "status", "size", "activity", "rules", "fits", "move", "checked": "YYYY-MM-DD", "quoteRefs", "flag" }]`. `status`: `Active posting`, `Active commenting`, `Watch only` or `Archived`. `size` and `activity` only as shown publicly. `rules`: its self-promotion rules. `fits`: `booster`, `value` and/or `replies`.

## Post pages (`social-group-posts.html`, `social-profile-posts.html`, `social-scripts.html`)

`posts`: `[{ "id": "G01", "kind", "title", "where", "text", "image", "next", "quoteRefs", "flag" }]`. `id` (capital letter + two digits, unique) is the anchor the calendar and tracker link to. `text` is the finished post, one sentence per line, blank lines between, at most 2 sentences per paragraph, and the voice checklist in `method.md`.

- **`sm-group-posts`:** kinds `booster` and `value`. No links; `image` names the photo; each booster ends on its question and names its value post in `next`; both cite quotes. Value posts mirror their exact words, give one specific useful thing, end with a question.
- **`sm-profile-posts`:** at least one `solution` (cites quotes), `results` (confirm marker unless given) and `offer` (booking link or placeholder).
- **`sm-scripts`:** at least one `friend-request`, `dm-opener`, `booking` (booking link) and `pre-call` (sales page link), short, with `{first name}` fill-ins.

## `sm-calendar` (`social-calendar.html`)

`calendar`: 7+ days, dates going forward: `[{ "date", "day", "posts": [{ "time", "where", "ref": "sm-group-posts G01" }], "agenda": [...] }]`. Every `ref` resolves to a post; each booster is followed later by its `next` post in the same `where`. The agenda lists the day's tasks (post, reply, friend requests, DMs, log the tracker).

## `sm-tracker` (`social-tracker.html`), the one file meant to change

`tracker`: `{ "goal": { "appointmentsPerWeek", "replyRate", "bookingRate", "showRate" }, "rows": [{ "date", "where", "ref", "comments", "friendRequests", "dms", "appointments" }], "blankRows": 12 }`. Goal and counts stay `null` until the user gives them (rates in whole percents); never estimate. One row per calendar post. The page works out conversations to start per week, prints blank rows, and totals group vs profile posts and each place. When the user reports numbers, save `data/sm-tracker.js.bak`, update only those fields, and `node --check` it; repeat runs leave it alone.

## Mirror and report

Write `SOCIAL-MEDIA.md` from the `sm-*` data: places (name, link, status, rules), every post under `### <id> · <title>` with its exact text, the calendar and the tracker. Report the places checked, blocked searches, and every placeholder to replace.
