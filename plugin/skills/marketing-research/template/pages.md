# Site template: page shells

Expand one page for each manifest row. Fields are `file | page id | title | stylesheets | extra scripts | layout`; asset names are relative to `assets/`, and `-` means none.
Replace `TITLE` and `PAGE_ID` from the row. Build `STYLESHEETS` as one `<link>` per listed stylesheet, joined by `LINE` + `INDENT`; build `EXTRA_SCRIPTS` as one `<script>` per listed script, prefixed by `LINE` + `INDENT`. Compact uses no `LINE`, `INDENT`, or `Q`, and no space after the viewport comma; pretty uses LF, two spaces, double quotes (`Q`), and a space after the comma. Keep asset order and end each page with one newline.

Shell:

```html
<!doctype html>{{LINE}}<html lang={{Q}}en{{Q}}>{{LINE}}<head>{{LINE}}{{INDENT}}<meta charset={{Q}}utf-8{{Q}}>{{LINE}}{{INDENT}}<meta name={{Q}}viewport{{Q}} content="width=device-width,{{SPACE}}initial-scale=1">{{LINE}}{{INDENT}}<title>{{TITLE}}</title>{{LINE}}{{INDENT}}<link rel={{Q}}icon{{Q}} href="data:,">{{LINE}}{{INDENT}}{{STYLESHEETS}}{{LINE}}</head>{{LINE}}<body data-page="{{PAGE_ID}}">{{LINE}}{{INDENT}}<div id={{Q}}app{{Q}}><noscript>Turn on JavaScript, or read the Markdown files.</noscript></div>{{LINE}}{{INDENT}}<script src="assets/site.js"></script>{{EXTRA_SCRIPTS}}{{LINE}}</body>{{LINE}}</html>
```

Manifest:

```text
avatar.html | av-01 | Customer avatar | site.css | - | compact
bj-01-audience.html | bj-01 | Audience profile | site.css | - | compact
bj-02-surface-desire.html | bj-02 | Surface desire | site.css | - | compact
bj-03-who-they-become.html | bj-03 | Who they want to become | site.css | - | compact
bj-04-transformation.html | bj-04 | The transformation | site.css | - | compact
bj-05-obstacle.html | bj-05 | The obstacle | site.css | - | compact
bj-06-stuck.html | bj-06 | How it feels, how long | site.css | - | compact
bj-07-urgency.html | bj-07 | Why now | site.css | - | compact
bj-08-cost-of-inaction.html | bj-08 | Cost of inaction | site.css | - | compact
bj-09-spend.html | bj-09 | What they spend on now | site.css | - | compact
bj-10-loves.html | bj-10 | What they love | site.css | - | compact
bj-11-hates.html | bj-11 | What they hate | site.css | - | compact
bj-12-market-gap.html | bj-12 | Market gap | site.css | - | compact
bj-13-actually-want.html | bj-13 | What they actually want | site.css | - | compact
bj-14-usp.html | bj-14 | Our USP | site.css | - | compact
business.html | business | Business details | site.css | - | compact
ca-01-competitors.html | ca-01 | Competitors | site.css | - | compact
ca-02-social.html | ca-02 | Social by stage | site.css | - | compact
ca-03-hooks.html | ca-03 | Hooks and angles | site.css | - | compact
ca-04-ad-words.html | ca-04 | Ad words by stage | site.css | - | compact
ca-05-offers.html | ca-05 | Their offers | site.css | - | compact
ca-06-funnels.html | ca-06 | Funnels mapped | site.css | - | compact
ca-07-media.html | ca-07 | Scroll-stopping media | site.css | - | compact
ca-08-channels.html | ca-08 | Distribution channels | site.css | - | compact
copy-cta.html | mc-cta | Call to action | site.css | - | compact
copy-journey.html | mc-journey | Buyer's journey messaging | site.css | - | compact
copy-landing.html | mc-landing | Sales page | site.css | - | pretty
copy-mission.html | mc-mission | Mission statement | site.css | - | compact
copy-pitch.html | mc-pitch | Elevator pitch | site.css | - | compact
copy-posts.html | mc-posts | A week of posts | site.css | - | compact
copy-story-ads.html | mc-story-ads | Story ads funnel | site.css | - | compact
copy-story.html | mc-story | Marketing story | site.css | - | compact
daily.html | daily | Daily marketing | site.css+plan.css | plan.js | compact
funnel.html | funnel-placeholder | Funnel | site.css | - | compact
homepage.html | wb-home | Homepage | site.css | - | compact
implementation-plan.html | implementation-plan | Implementation plan | site.css+plan.css | plan.js | compact
implementation-report.html | implementation-report | Your focus report | site.css+plan.css | plan.js | compact
index.html | overview | Your marketing plan | site.css+plan.css | plan.js | compact
offer-01-statement.html | of-01 | Core offer | site.css | - | compact
offer-02-building-blocks.html | of-02 | Headlines and benefits | site.css | - | compact
offer-03-offer-drop.html | of-03 | Offer drop | site.css | - | compact
practice-cold-call.html | pr-cold | Cold call practice | site.css+plan.css+review.css | review.js | compact
practice-customer.html | pr-customer | Customer conversations | site.css+plan.css+review.css | review.js | compact
practice-sales-call.html | pr-sales | Sales call practice | site.css+plan.css+review.css | review.js | compact
social-audit.html | sm-audit | Social audit | site.css+plan.css | - | compact
social-calendar.html | sm-calendar | Posting calendar | site.css | - | compact
social-group-posts.html | sm-group-posts | Group posts | site.css | - | compact
social-places.html | sm-places | Where to post | site.css | - | compact
social-profile-posts.html | sm-profile-posts | Profile posts | site.css | - | compact
social-scripts.html | sm-scripts | DM and pre-call scripts | site.css | - | compact
social-strategy.html | sm-strategy | Social strategy | site.css+plan.css | - | compact
social-tracker.html | sm-tracker | Prospecting tracker | site.css | - | compact
website-about.html | wb-about | About | site.css | - | compact
website-audit.html | wb-audit | Website audit | site.css+plan.css+review.css | review.js | compact
website-contact.html | wb-contact | Contact | site.css | - | compact
website-implementation.html | wb-implement | Website implementation plan | site.css+plan.css+review.css | review.js | compact
website-policies.html | wb-policies | Policy pages | site.css | - | compact
website-results.html | wb-results | Results | site.css | - | compact
website-sales-page.html | wb-sales | Sales page | site.css | - | compact
website-services.html | wb-services | Products or services | site.css | - | compact
website-team.html | wb-team | Team | site.css | - | compact
website.html | website-overview | Your website | site.css | - | compact
```
