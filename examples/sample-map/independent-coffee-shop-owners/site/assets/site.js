// Empathy Map local website. Works from file:// with no server, no network and no dependencies.
// Every page shell loads only assets/site.js; site.js loads core data, the optional request registry, then every registered data/<id>.js itself.
(function (root) {
  'use strict';

  const STAGES = [
    'Totally Unaware',
    'Problem Aware',
    'Solution Aware',
    'Niche Aware',
    'Offer Aware'
  ];

  const VOICES = ['buyer', 'prospect', 'competitor', 'data'];

  const TOP_AREAS = [
    { id: 'av', title: 'Customer avatar' }
  ];

  const DATA_AREAS = [
    { id: 'bj', title: "Buyer's Journey" },
    { id: 'ca', title: 'Competitive Analysis' },
    { id: 'copy', title: 'Marketing Copy' },
    { id: 'social', title: 'Social Media' }
  ];

  const AREAS = [
    { id: 'plan', title: 'Plan', groups: [['Your plan', 'implementation-report implementation-plan daily']] },
    { id: 'research', title: 'Empathy Map', groups: [['', 'overview'], ['Customer', 'av-01 bj-01'], ['Empathy map', 'bj-02 bj-03 bj-04 bj-05 bj-06 bj-07 bj-08 bj-13'], ['Spending', 'bj-09 bj-10 bj-11'], ['Market gap & USP', 'bj-12 bj-14'], ['Competitors', 'ca-01 ca-02 ca-03 ca-04 ca-05 ca-06 ca-07 ca-08'], ['Practice', 'pr-customer']] },
    { id: 'general', title: 'Marketing messaging', groups: [['Your words', 'mc-mission mc-story mc-pitch mc-journey mc-cta']] },
    { id: 'website', title: 'Website build-out', groups: [['Step 1 · Website plan', 'website-overview wb-home wb-results wb-sales wb-policies wb-contact wb-services wb-about wb-team'], ['Step 2 · Assessment', 'wb-audit'], ['Step 3 · Implementation', 'wb-implement'], ['Your details', 'business']] },
    { id: 'social', title: 'Social media plan', groups: [['Strategy', 'sm-strategy sm-audit sm-places'], ['Posts', 'sm-group-posts sm-profile-posts mc-posts'], ['Conversations', 'sm-scripts'], ['Planning', 'sm-calendar sm-tracker'], ['Practice', 'pr-cold pr-sales']] },
    { id: 'funnel', title: 'Funnel', soon: true, pages: 'funnel-placeholder'.split(' ') },
    { id: 'ads', title: 'Ads', soon: true, pages: ['mc-story-ads'] }
  ].map((a) => {
    // Long areas are split into labelled sidebar groups; pages is the flat order used by the menu and pager.
    if (!a.groups) return a;
    const groups = a.groups.map(([title, ids]) => ({ title, pages: ids.split(' ') }));
    return { id: a.id, title: a.title, soon: a.soon, groups, pages: groups.flatMap((g) => g.pages) };
  });

  // Social post formats for the week of posts. Each post lists its parts in exactly this order.
  const POST_FORMATS = [
    { id: 'seven-question', title: '7-Question post', parts: ['hook', 'credibility', 'problem', 'fix', 'benefits', 'perfect-for', 'spacer', 'switch', 'close'],
      outline: ['What is the audience trying to accomplish?', 'What is the prevailing knowledge that is wrong?', 'Why is the prevailing knowledge wrong?', 'How will people object? (their objection, then Yea but...)', 'What is the proper solution?', 'What are the benefits and desires?', "What's the call to action?"] },
    { id: 'backwards', title: 'I had it backwards', parts: ['hook', 'authority', 'struggle', 'turning-point', 'reveal', 'prevailing', 'instead', 'cta'] },
    { id: 'problem-solution-story', title: 'Problem / Solution / Story', parts: ['lesson', 'rollback', 'moment', 'realization', 'from-then'] },
    { id: 'tactical', title: "Here's exactly how I do it", parts: ['hook', 'why-fail', 'wants', 'process', 'signoff'] },
    { id: 'question-hook', title: 'If you had to...', parts: ['hook', 'questions', 'principle', 'ask'] },
    { id: 'life-update', title: 'Life-update proof', parts: ['headline', 'story', 'close'] }
  ];

  // dataFile defaults to data/<id>.js for every page with an area (daily has none: it is derived).
  const PAGES = [
    { id: 'overview', area: '', file: 'index.html', dataFile: 'data/map.js', title: 'Overview', question: '' },
    { id: 'implementation-report', area: 'plan', file: 'implementation-report.html', title: 'Your focus report', question: 'What matters most, in order, and what to do about it.', optional: true },
    { id: 'implementation-plan', area: 'plan', file: 'implementation-plan.html', title: 'Implementation plan', question: 'Every step, in order, each linked to the page it uses.', optional: true },
    { id: 'daily', area: 'plan', file: 'daily.html', dataFile: '', title: 'Daily marketing', question: 'What to do today, from your calendar and strategy.' },
    { id: 'av-01', area: 'av', file: 'avatar.html', title: 'Customer avatar', question: 'Who exactly is this buyer: profile, personality, money, who else decides, and what stops them buying?' },
    { id: 'business', area: '', file: 'business.html', title: 'Business details', question: 'Who you are, how people reach you, and what you ask them to do.' },
    { id: 'bj-01', area: 'bj', file: 'bj-01-audience.html', title: 'Audience profile', question: 'Who are they: demographic, geographic, psychographic and financial?' },
    { id: 'bj-02', area: 'bj', file: 'bj-02-surface-desire.html', title: 'Surface desire', question: 'What do they say they want?' },
    { id: 'bj-03', area: 'bj', file: 'bj-03-who-they-become.html', title: 'Who they want to become', question: 'Who do they want to become, and how would that feel?' },
    { id: 'bj-04', area: 'bj', file: 'bj-04-transformation.html', title: 'The transformation', question: 'What transformation do they want, in their words?' },
    { id: 'bj-05', area: 'bj', file: 'bj-05-obstacle.html', title: 'The obstacle', question: 'What is preventing it?' },
    { id: 'bj-06', area: 'bj', file: 'bj-06-stuck.html', title: 'How it feels, how long', question: 'How does the obstacle feel, and how long have they been stuck?' },
    { id: 'bj-07', area: 'bj', file: 'bj-07-urgency.html', title: 'Why now', question: 'Why is it urgent right now, in their words?' },
    { id: 'bj-08', area: 'bj', file: 'bj-08-cost-of-inaction.html', title: 'Cost of inaction', question: 'Where will they be in 6 months and in 6 years if nothing changes?' },
    { id: 'bj-09', area: 'bj', file: 'bj-09-spend.html', title: 'What they spend on now', question: 'What do they spend money on now to get past the obstacle?' },
    { id: 'bj-10', area: 'bj', file: 'bj-10-loves.html', title: 'What they love', question: 'What do they love about those purchases?' },
    { id: 'bj-11', area: 'bj', file: 'bj-11-hates.html', title: 'What they hate', question: 'What do they hate about those purchases?' },
    { id: 'bj-12', area: 'bj', file: 'bj-12-market-gap.html', title: 'Market gap', question: 'How do competing solutions fail to deliver the transformation?' },
    { id: 'bj-13', area: 'bj', file: 'bj-13-actually-want.html', title: 'What they actually want', question: 'What do they actually want?' },
    { id: 'bj-14', area: 'bj', file: 'bj-14-usp.html', title: 'Our USP', question: 'How do we deliver the transformation when nobody else can?' },
    { id: 'ca-01', area: 'ca', file: 'ca-01-competitors.html', title: 'Competitors', question: "Who are the competitors, and how do they answer the Buyer's Journey questions?" },
    { id: 'ca-02', area: 'ca', file: 'ca-02-social.html', title: 'Social by stage', question: "What do they post for each buyer's-journey stage?" },
    { id: 'ca-03', area: 'ca', file: 'ca-03-hooks.html', title: 'Hooks and angles', question: 'What hooks and angles do they use?' },
    { id: 'ca-04', area: 'ca', file: 'ca-04-ad-words.html', title: 'Ad words by stage', question: 'What words do their paid ads use at each awareness stage?' },
    { id: 'ca-05', area: 'ca', file: 'ca-05-offers.html', title: 'Their offers', question: 'What offers do they make?' },
    { id: 'ca-06', area: 'ca', file: 'ca-06-funnels.html', title: 'Funnels mapped', question: 'How do their funnels work, step by step?' },
    { id: 'ca-07', area: 'ca', file: 'ca-07-media.html', title: 'Scroll-stopping media', question: 'What media stops the scroll?' },
    { id: 'ca-08', area: 'ca', file: 'ca-08-channels.html', title: 'Distribution channels', question: 'Where do they distribute?' },
    { id: 'mc-mission', area: 'copy', file: 'copy-mission.html', title: 'Mission statement', question: "Why does this business exist, in the customer's words?" },
    { id: 'mc-pitch', area: 'copy', file: 'copy-pitch.html', title: 'Elevator pitch', question: 'How do you explain what you do in one sentence?' },
    { id: 'mc-story', area: 'copy', file: 'copy-story.html', title: 'Marketing story', question: 'What story earns trust?' },
    { id: 'mc-cta', area: 'copy', file: 'copy-cta.html', title: 'Call to action', question: 'What are the three simple steps to get started?' },
    { id: 'mc-journey', area: 'copy', file: 'copy-journey.html', title: "Buyer's journey messaging", question: 'What do they think and need at each of the five stages?' },
    { id: 'mc-story-ads', area: 'copy', file: 'copy-story-ads.html', title: 'Story ads funnel', question: 'Which story ads move them from cold to hot?' },
    { id: 'mc-posts', area: 'copy', file: 'copy-posts.html', title: 'A week of posts', question: 'What seven posts, one per format, speak to them?' },
    { id: 'sm-strategy', area: 'social', file: 'social-strategy.html', title: 'Social strategy', question: 'How do we turn organic social into booked appointments?' },
    { id: 'sm-audit', area: 'social', file: 'social-audit.html', title: 'Social audit', question: 'What you are doing well, what holds you back, and what to fix first.' },
    { id: 'sm-places', area: 'social', file: 'social-places.html', title: 'Where to post', question: 'Where does this audience already gather, and what does each place allow?' },
    { id: 'sm-group-posts', area: 'social', file: 'social-group-posts.html', title: 'Group posts', question: 'Which booster and value posts earn trust in the groups?' },
    { id: 'sm-profile-posts', area: 'social', file: 'social-profile-posts.html', title: 'Profile posts', question: 'Which solution, results and offer posts go on your personal profile?' },
    { id: 'sm-scripts', area: 'social', file: 'social-scripts.html', title: 'DM and pre-call scripts', question: 'What do you say in messages, from friend request to booked call?' },
    { id: 'sm-calendar', area: 'social', file: 'social-calendar.html', title: 'Posting calendar', question: 'What do we post, where, and when?' },
    { id: 'sm-tracker', area: 'social', file: 'social-tracker.html', title: 'Prospecting tracker', question: 'Which posts and places book appointments?' },
    { id: 'website-overview', area: '', file: 'website.html', title: 'Your website', summary: 'Visitors arrive with five questions. Your site answers them in order, page by page, in three steps: plan, assessment, implementation.' },
    { id: 'wb-home', area: 'website', file: 'homepage.html', title: 'Homepage', question: 'Does your homepage answer the five questions every visitor arrives with?' },
    { id: 'wb-results', area: 'website', file: 'website-results.html', title: 'Results', question: 'What proof shows a visitor like this one gets results?' },
    { id: 'wb-sales', area: 'website', file: 'website-sales-page.html', title: 'Sales page', question: 'Does one page clearly sell your primary offer?' },
    { id: 'wb-policies', area: 'website', file: 'website-policies.html', title: 'Policy pages', question: 'Which policy pages does your jurisdiction call for, and which do you have?' },
    { id: 'wb-contact', area: 'website', file: 'website-contact.html', title: 'Contact', question: 'Can a visitor see where you are and reach you in one tap?' },
    { id: 'wb-services', area: 'website', file: 'website-services.html', title: 'Products or services', question: 'Does a visitor know exactly what you sell?' },
    { id: 'wb-about', area: 'website', file: 'website-about.html', title: 'About', question: 'What is your origin story, and what is your mission?' },
    { id: 'wb-team', area: 'website', file: 'website-team.html', title: 'Team', question: 'Who are the real people behind the business, and what are their credentials?' },
    { id: 'wb-audit', area: 'website', file: 'website-audit.html', title: 'Website audit', question: 'What your current site does well, what holds it back, and what to fix first.' },
    { id: 'wb-implement', area: 'website', file: 'website-implementation.html', title: 'Website implementation plan', question: 'Every gap from your audit, as a step you can tick off.' },
    { id: 'pr-customer', area: 'practice', file: 'practice-customer.html', title: 'Customer conversations', question: 'Every practice conversation with a customer, and what you learned.' },
    { id: 'pr-cold', area: 'practice', file: 'practice-cold-call.html', title: 'Cold call practice', question: 'How each practice cold call went, and what to do better.' },
    { id: 'pr-sales', area: 'practice', file: 'practice-sales-call.html', title: 'Sales call practice', question: 'How each practice sales call went, and what to do better.' },
    { id: 'funnel-placeholder', area: '', file: 'funnel.html', title: 'Funnel', placeholder: true, placeholderText: 'Coming later' },
  ].map((p) => (p.area && !('dataFile' in p) ? Object.assign({ id: p.id, area: p.area, file: p.file, dataFile: `data/${p.id}.js` }, p) : p));

  // Social Media area: the post kinds each post page holds, group statuses, and the counts the tracker keeps.
  // sm-strategy, sm-calendar and sm-tracker are the method (source "method"), not evidence.
  const SOCIAL = {
    kinds: { 'sm-group-posts': ['booster', 'value'], 'sm-profile-posts': ['solution', 'results', 'offer'], 'sm-scripts': ['friend-request', 'dm-opener', 'booking', 'pre-call'] },
    labels: { booster: 'Booster', value: 'Value', solution: 'Solution', results: 'Results', offer: 'Offer', 'friend-request': 'Friend request', 'dm-opener': 'DM opener', booking: 'Booking reply', 'pre-call': 'Pre-call message', replies: 'Helpful replies' },
    statuses: ['Active posting', 'Active commenting', 'Watch only', 'Archived'],
    counts: [['comments', 'Comments'], ['friendRequests', 'Friend requests'], ['dms', 'DMs'], ['appointments', 'Appointments']],
    // A calendar entry's status: scheduled until the user reports it posted or skipped. Entries are never deleted.
    postStatus: { scheduled: 'Scheduled', posted: 'Posted', skipped: 'Skipped' },
    methodPages: ['sm-strategy', 'sm-calendar', 'sm-tracker'],
    // The sm-strategy steps, in order, with each step's helper page; data/sm-strategy.js plan.steps holds each step's how-to and tick.
    plan: [
      ['S1', 'Join your audience’s groups', 'sm-places'],
      ['S2', 'Post in your active groups', 'sm-group-posts'],
      ['S3', 'Send friend requests and follows', 'sm-scripts', 'friend-request'],
      ['S4', 'Post on your personal profile', 'sm-profile-posts'],
      ['S5', 'Start Messenger conversations', 'sm-scripts', 'dm-opener'],
      ['S6', 'Book the call yourself', 'sm-scripts', 'booking'],
      ['S7', 'Send your sales page video', 'sm-scripts', 'pre-call']
    ]
  };

  // Every external URL the generated site emits lives here, and nowhere else. Informational only: no pricing, sign-up or urgency.
  // youtube stays empty until the channel exists; the Plan area shows its card only when it is set.
  const SITE_LINKS = {
    offer: { href: 'https://praxeic.com/services/', text: 'About Praxeic AI Employees' },
    footer: [['Support', 'https://praxeic.com/support/'], ['Contact', 'https://praxeic.com/contact/'], ['Privacy Policy', 'https://praxeic.com/privacy/']],
    header: ['Star The Git Repo', 'https://github.com/praxeic/marketing'],
    credit: { href: 'https://praxeic.com/', text: "Made with Read Your Customers' Minds by Praxeic" },
    youtube: '',
    sheet: { href: 'https://docs.google.com/spreadsheets/d/1nRQ_4IPkNxO33dSKGJqeDk9XjnJXIv_OgopoSzWfsc0/copy', label: 'Get the Google Sheets tracker:', text: 'Make your own copy' },
    notice: 'Fill in a row after each post to see which places and posts lead to booked calls.'
  };

  const DATA_FILES = ['data/map.js', 'data/marketing.js', 'data/owner.js', 'data/business.js'];
  // Optional plan data (0.10.0); older sites have none, and a missing file is not an error.
  const PLAN_FILES = ['data/implementation-plan.js', 'data/implementation-report.js', 'data/practice-customer.js'];

  const BUSINESS_FIELDS = [
    { key: 'name', label: 'Business name' },
    { key: 'website', label: 'Website', type: 'url' },
    { key: 'phone', label: 'Phone', type: 'tel' },
    { key: 'email', label: 'Email', type: 'email' },
    { key: 'contact', label: 'Other ways to reach you' },
    { key: 'address', label: 'Address' },
    { key: 'city', label: 'Town or city' },
    { key: 'serviceArea', label: 'Service area' },
    { key: 'hours', label: 'Hours' },
    { key: 'license', label: 'License or qualifications' },
    { key: 'ownerName', label: 'Your name' },
    { key: 'ownerTitle', label: 'Your title' },
    { key: 'offerName', label: 'Offer name' },
    { key: 'offerPrice', label: 'Offer price' },
    { key: 'guarantee', label: 'Guarantee' },
    { key: 'cta', label: 'Primary call to action' },
    { key: 'landingUrl', label: 'Landing page', type: 'url' },
    { key: 'bookingUrl', label: 'Appointment or booking page', type: 'url' },
    { key: 'social', label: 'Social profiles', type: 'links' },
    { key: 'logo', label: 'Logo', type: 'path' },
    { key: 'photo', label: 'Photo of you', type: 'path' }
  ];

  const OWNER_KEYS = ['audience', 'know', 'target', 'websites', 'offer', 'obstacle', 'desire'];
  const PERSPECTIVE_AREAS = ['av', 'bj'];
  const VERDICTS = {
    competitors: { confirm: 'Competitors confirm it', contradict: 'Competitors contradict it', mixed: 'Mixed', silent: 'Competitors are silent' },
    owner: { match: 'Your view matches', partial: 'Your view partly matches', miss: 'Your view misses', 'not-said': 'You did not say' }
  };

  // "tags" are the exact item tags a list must hold, one item each; "labels" are the exact field labels in order.
  const LIKELIHOODS = ['high', 'medium', 'low'];
  const AVATAR_SECTIONS = [
    { heading: 'Demographics', type: 'fields', labels: ['Age', 'Gender', 'Household', 'Education', 'Role'] },
    { heading: 'Geographics', type: 'fields', labels: ['Where', 'Setting', 'Local factors'] },
    { heading: 'Psychographics', type: 'fields', labels: ['Values', 'Beliefs', 'Fears', 'Identity', 'Confidence doing it alone'] },
    { heading: 'Personality (DISC)', type: 'list', tags: ['D', 'I', 'S', 'C'] },
    { heading: 'How they talk and decide', type: 'fields', labels: ['How they talk', 'How they decide'] },
    { heading: 'Financial picture', type: 'fields', labels: ['Gross', 'After payroll or tax', 'After bills', 'Typical budget for this purchase', 'How they pay'] },
    { heading: 'Money situation', type: 'list', tags: ['struggling', 'tight', 'comfortable', 'wealthy'] },
    { heading: 'Time situation', type: 'list', tags: ['buried', 'stretched', 'has room'] },
    { heading: 'Where the money sits', type: 'list', tags: ['cash', 'earmarked', 'credit card', '401k', 'HELOC', 'loan'] },
    { heading: 'Who else decides', type: 'list', tags: ['solo', 'spouse or partner', 'co-founder or business partner', 'exec team or board', 'finance controller'] },
    { heading: 'Likely objections', type: 'list', tags: ['Time', 'Finance', 'Decision power', 'Trust'] },
    { heading: 'Likely trust walls', type: 'list', tags: ['seller', 'company', 'product works', 'works for me', 'price or value', 'past burn', 'support', 'risk', 'self'] },
    { heading: 'A to B', type: 'fields', labels: ['A: where they are now', 'B: where they want to be', 'The gap as they say it', 'The gap as it really is'] },
    { heading: 'Buying behaviour', type: 'fields', labels: ['How they research', 'Buying cycle', 'What triggers a purchase', 'What makes them walk away'] },
    { heading: 'Current alternatives they trust', type: 'list', minItems: 1 },
    { heading: 'Media and channels', type: 'fields', labels: ['Where they talk', 'What they read, watch or listen to', 'Who they trust for advice'] },
    { heading: 'Day in the life', type: 'steps', minItems: 3 },
    { heading: 'Industry avatar', type: 'fields', labels: ['Industry size', 'Typical revenue', 'Typical margins', 'Seasonality', 'Regulation and licensing', 'Tech adoption', 'Trends and threats', 'Typical team size', 'Buying cycle'],
      household: { type: 'text' } }
  ];

  const CREDIT = SITE_LINKS.credit;

  class Html {
    static CONFIRM_LABEL = 'Confirm before publishing';
    static CONFIRM_CLASS = 'confirm-before-publishing';
    static CONFIRM_MARKER = /\[Confirm before publishing:([^\]]+)\]/g;

    static esc(value) {
      return String(value == null ? '' : value)
        .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
    }

    static safeUrl(value) {
      const url = String(value || '').trim();
      return /^https?:\/\//i.test(url) ? url : '';
    }

    static safeInputType(value) {
      const allowed = ['text', 'email', 'tel', 'url', 'number', 'textarea'];
      const v = String(value || 'text').toLowerCase().trim();
      return allowed.includes(v) ? v : 'text';
    }

    static safeComment(value) {
      return Html.esc(value).replace(/-{2,}/g, ' - ').replace(/^-|-$/g, '');
    }

    static slug(value) {
      return String(value || '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    }

    static plural(n, word) {
      return `${n} ${word}${n === 1 ? '' : 's'}`;
    }

    static hostOf(url) {
      const m = /^https?:\/\/([^/?#]+)/i.exec(url || '');
      return m ? m[1].replace(/^www\./, '') : '';
    }

    // Turns escaped "[Confirm before publishing: ...]" markers into a visible highlighted span.
    static confirmMarkers(escaped) {
      return String(escaped == null ? '' : escaped).replace(Html.CONFIRM_MARKER, (all, body) =>
        `<span class="${Html.CONFIRM_CLASS}"><strong>${Html.CONFIRM_LABEL}:</strong> ${body.trim()}</span>`);
    }

    // Escapes plain text, then renders confirm markers.
    static text(value) {
      return Html.confirmMarkers(Html.esc(value));
    }

    static likelihood(value) {
      const v = String(value || '').trim().toLowerCase();
      return LIKELIHOODS.includes(v) ? `<span class="px-tag ${v === 'high' ? 'ok' : 'plain'} likelihood-${v}">Likely: ${v}</span>` : '';
    }

    // Short verdict tags and their tone; the long VERDICTS labels stay the data vocabulary.
    static TAGS = { match: ['Matches', 'ok'], partial: ['Partly matches', 'warn'], miss: ['Misses', 'bad'], 'not-said': ['You did not say', 'plain'],
      confirm: ['Confirm it', 'ok'], contradict: ['Contradict it', 'bad'], mixed: ['Mixed', 'warn'], silent: ['Silent', 'plain'] };

    static verdict(kind, value) {
      const v = String(value || '').trim();
      const tag = VERDICTS[kind] && VERDICTS[kind][v] ? Html.TAGS[v] : null;
      return tag ? `<span class="px-tag ${tag[1]}" title="${VERDICTS[kind][v]}">${tag[0]}</span>` : '';
    }

    // Builder flags shown to the owner in plain words (REVIEW problem 7).
    static FLAGS = { inference: ['Check this', 'warn'], exploratory: ['Not proven yet', 'warn'], unproven: ['Not proven yet', 'warn'], 'from your answers': ['From your answers', 'plain'] };

    static badge(flag) {
      const value = String(flag || '').trim();
      if (!value) return '';
      const f = Html.FLAGS[value.toLowerCase()] || [value, 'plain'];
      return `<span class="px-tag ${f[1]}">${Html.esc(f[0])}</span>`;
    }

    static MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

    // "2026-01-22" -> "Jan 22, 2026"; anything else is returned as given.
    static date(value) {
      const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(value || ''));
      return m ? `${Html.MONTHS[+m[2] - 1].slice(0, 3)} ${+m[3]}, ${m[1]}` : String(value || '');
    }

    static ICONS = { menu: 'M4 7h16M4 12h16M4 17h10', x: 'M6 6l12 12M18 6 6 18', arrow: 'M5 12h14M13 6l6 6-6 6', copy: 'M8 8h12v12H8zM16 8V4H4v12h4',
      bulb: 'M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.7.7 1 1.5 1 2.5h6c0-1 .3-1.8 1-2.5A6 6 0 0 0 12 3z', warn: 'M12 9v4M12 17h.01M10.3 3.9 2.6 17.5A2 2 0 0 0 4.3 20.5h15.4a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z',
      prev: 'm15 6-6 6 6 6', next: 'm9 6 6 6-6 6', print: 'M7 9V3h10v6M7 17H4v-7h16v7h-3M7 14h10v7H7z', check: 'M5 12l5 5 9-10', down: 'M12 5v14M6 13l6 6 6-6', eye: 'M3 3l18 18M10.6 6.1A9.9 9.9 0 0 1 12 6c5 0 8.5 4 9.5 6a13 13 0 0 1-2.7 3.4M6.5 7.6A13 13 0 0 0 2.5 12c1 2 4.5 6 9.5 6a9.7 9.7 0 0 0 4.5-1.1', lock: 'M7 10.5h10a2 2 0 0 1 2 2V18a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-5.5a2 2 0 0 1 2-2zM8 10.5V8a4 4 0 0 1 8 0v2.5', open: 'M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5' };

    // A small Copy button for the element the selector names; SiteUi copies its text and shows a toast.
    static copy(target) { return `<button class="px-btn sm" data-copy="${target}">${Html.icon('copy')}Copy</button>`; }
    static obj(v) { return Boolean(v) && typeof v === 'object'; }
    static EXT = ' target="_blank" rel="noopener noreferrer"';
    // A section heading: title, optional line under it, optional right-hand side, optional id for aria-labelledby.
    static hd(title, sub, side, id) { return `<div class="px-sec-hd"><div><h2 class="px-h2"${id ? ` id="${id}"` : ''}>${title}</h2>${sub ? `<p>${sub}</p>` : ''}</div>${side || ''}</div>`; }
    static arr(v) { return Array.isArray(v) ? v : []; }

    static icon(name) {
      return `<svg class="px-ic" viewBox="0 0 24 24" aria-hidden="true"><path d="${Html.ICONS[name]}"/></svg>`;
    }
  }

  class BusinessInfo {
    // Short placeholders (lowercase, no brackets) that a business field fills on the sales page.
    static FILLS = {
      'company': 'name', 'your business': 'name', 'your business name': 'name', 'your name': 'ownerName', 'your title': 'ownerTitle',
      'your city': 'city', 'your price': 'offerPrice', 'your guarantee': 'guarantee', 'your phone': 'phone', 'your email': 'email',
      'your website': 'website', 'your hours': 'hours', 'your service area': 'serviceArea', 'your qualifications': 'license',
      'your offer': 'offerName', 'your booking link': 'bookingUrl'
    };

    constructor(data) {
      this.data = Html.obj(data) && !Array.isArray(data) ? data : {};
    }

    // Ready mode: a business.js with a name was saved, so the sales page carries no placeholders.
    ready() { return Boolean(this.get('name')); }

    get(key) {
      const v = this.data[key];
      return typeof v === 'string' ? v.trim() : '';
    }

    social() {
      return Html.arr(this.data.social)
        .filter((s) => Html.obj(s) && Html.safeUrl(s.url))
        .map((s) => ({ label: String(s.label || Html.hostOf(s.url)).trim(), url: Html.safeUrl(s.url) }));
    }

    url(key) { return Html.safeUrl(this.get(key)); }

    // A local image path (no scheme, no leading slash, no ".."), or ''.
    path(key) {
      const v = this.get(key);
      return v && !/^[a-z][a-z0-9+.-]*:|^\/|(?:^|\/)\.\.(?:\/|$)/i.test(v) ? v : '';
    }

    tel() {
      const digits = this.get('phone').replace(/[^0-9+]/g, '');
      return digits.replace(/\D/g, '').length >= 3 ? `tel:${digits}` : '';
    }

    mailto() {
      return /^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]+$/.test(this.get('email')) ? `mailto:${this.get('email')}` : '';
    }

    // Where every "YES!" button goes: the booking page, else the landing page, else the contact block.
    actionHref() { return this.url('bookingUrl') || this.url('landingUrl') || '#get-started'; }

    hasChannel() { return Boolean(this.url('bookingUrl') || this.url('landingUrl') || this.tel() || this.mailto()); }

    // Fills known short placeholders, drops any left over, and tidies the spacing they leave behind.
    fill(text) {
      const filled = String(text == null ? '' : text).replace(/\[([^\[\]]+)\]/g, (all, inner) => {
        const key = BusinessInfo.FILLS[inner.trim().toLowerCase()];
        return key ? this.get(key) : '';
      });
      return filled.replace(/[ \t]+([.,;:!?])/g, '$1').replace(/[ \t]{2,}/g, ' ').replace(/^[ \t,;:]+|[ \t,;]+$/gm, '').trim();
    }
  }

  // Validates and merges request-specific research areas without changing the core site registry.
  class SpecialRequests {
    constructor(areas, pages) {
      this.areas = areas;
      this.pages = pages;
      this.baseAreas = areas.slice();
      this.basePages = pages.slice();
    }

    slug(value) {
      const normalized = String(value == null ? '' : value).toLowerCase()
        .replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 24).replace(/-+$/g, '');
      return normalized || 'request';
    }

    label(value) {
      const words = String(value == null ? '' : value).replace(/[^\p{L}\p{N}'’&+\-]+/gu, ' ').trim().split(/\s+/).filter(Boolean);
      if (!words.length) return 'Request';
      const full = words.join(' ');
      if (full.length <= 16) return full;
      const limit = 15;
      let short = '';
      for (const word of words) {
        const next = short ? `${short} ${word}` : word;
        if (next.length <= limit) short = next;
        else {
          if (!short) short = word.slice(0, limit);
          break;
        }
      }
      return `${short.replace(/\s+$/g, '')}…`;
    }

    groupsFor(entry, pageIds) {
      const allowed = new Set(pageIds);
      const grouped = new Set();
      const groups = Html.arr(entry.groups).map((group) => {
        const title = Array.isArray(group) ? group[0] : group && group.title;
        const rawPages = Array.isArray(group) ? group[1] : group && group.pages;
        const ids = (Array.isArray(rawPages) ? rawPages : String(rawPages || '').split(/\s+/))
          .map((id) => String(id || '').trim()).filter((id) => allowed.has(id) && !grouped.has(id));
        ids.forEach((id) => grouped.add(id));
        return { title: String(title || ''), pages: ids };
      }).filter((group) => group.pages.length);
      const ungrouped = pageIds.filter((id) => !grouped.has(id));
      if (ungrouped.length) groups.push({ title: groups.length ? 'More' : '', pages: ungrouped });
      return groups;
    }

    register(entries) {
      const ordered = Html.arr(entries).map((entry, index) => ({ entry, index }))
        .sort((a, b) => Number(a.entry && a.entry.order || 0) - Number(b.entry && b.entry.order || 0) || a.index - b.index);
      const areas = this.baseAreas.slice();
      const pages = this.basePages.slice();
      const areaIds = new Set(areas.map((area) => area.id));
      const pageIds = new Set(pages.map((page) => page.id));
      const files = new Set(pages.map((page) => page.file));
      const dataFiles = new Set(pages.map((page) => page.dataFile).filter(Boolean));
      const slugs = new Set();
      const requests = [];

      for (const { entry } of ordered) {
        if (!entry || typeof entry !== 'object') continue;
        const name = String(entry.name || '').trim() || 'Request';
        const order = Number(entry.order);
        const slug = this.slug(entry.slug || name);
        const areaId = `rq-${slug}`;
        const rawPages = Array.isArray(entry.pages) ? entry.pages : [];
        const nextPageIds = rawPages.map((page) => page && String(page.id || '')).filter(Boolean);
        if (!Number.isInteger(order) || order < 1 || rawPages.length < 3 || rawPages.length > 7
          || slugs.has(slug) || areaIds.has(areaId) || nextPageIds.length !== rawPages.length) continue;
        const localIds = new Set();
        const localFiles = new Set();
        const localDataFiles = new Set();
        const cleanPages = [];
        let invalid = false;
        for (const page of rawPages) {
          const id = String(page.id || '');
          const file = String(page.file || '');
          const dataFile = String(page.dataFile || '');
          const pagePrefix = `rq-${slug}-`;
          if (!id.startsWith(pagePrefix) || !/^\d{2}$/.test(id.slice(pagePrefix.length))
            || !new RegExp(`^${pagePrefix}[0-9]{2}-[a-z0-9-]+\\.html$`).test(file)
            || dataFile !== `data/${id}.js` || pageIds.has(id) || files.has(file) || dataFiles.has(dataFile)
            || localIds.has(id) || localFiles.has(file) || localDataFiles.has(dataFile)) {
            invalid = true;
            break;
          }
          localIds.add(id);
          localFiles.add(file);
          localDataFiles.add(dataFile);
          cleanPages.push({ id, area: areaId, file, dataFile, title: String(page.title || id), question: String(page.question || '') });
        }
        if (invalid) continue;
        const groups = this.groupsFor(entry, nextPageIds);
        const title = this.label(entry.label || name);
        const area = { id: areaId, title, titleText: name, special: true, groups, pages: groups.flatMap((group) => group.pages) };
        if (!area.pages.length || area.pages.length !== cleanPages.length) continue;
        areas.splice(areas.findIndex((item) => item.id === 'research') + 1 + requests.length, 0, area);
        pages.push(...cleanPages);
        areaIds.add(areaId);
        cleanPages.forEach((page) => { pageIds.add(page.id); files.add(page.file); dataFiles.add(page.dataFile); });
        slugs.add(slug);
        requests.push({ slug, name, label: title, order, built: String(entry.built || ''), areaId, pages: cleanPages });
      }

      this.areas.splice(0, this.areas.length, ...areas);
      this.pages.splice(0, this.pages.length, ...pages);
      this.entries = requests;
      return requests;
    }
  }

  // Page views that a later script (assets/plan.js) plugs in: EmpathyMap.views.register(pageId, ViewClass).
  class ViewRegistry {
    constructor() { this.views = {}; }
    register(pageId, ViewClass) { if (pageId && typeof ViewClass === 'function') this.views[String(pageId)] = ViewClass; }
    get(pageId) { return this.views[String(pageId)] || null; }
  }

  // localStorage for this site only: every file:// site shares one store, so each key carries the site folder ("px-plan@/Users/me/site/").
  // Old unscoped keys can't be traced to a site, so they are ignored, never moved or deleted.
  class SiteStorage {
    constructor(s, loc) { this.s = s; this.at = String(loc && loc.pathname || '').replace(/[^/]*$/, ''); }
    getItem(k) { return this.s.getItem(`${k}@${this.at}`); }
    setItem(k, v) { this.s.setItem(`${k}@${this.at}`, v); }
  }

  // The owner's plan: data/implementation-plan.js is the source of truth; ticks are a localStorage overlay (px-plan).
  class PlanState {
    static KEY = 'px-plan';

    constructor(data, storage) {
      this.data = data && Array.isArray(data.phases) ? data : null;
      this.storage = storage || null;
      const d = new Date();
      this.today = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
      this.steps = this.data ? this.data.phases.flatMap((ph) => Html.arr(ph.steps).filter((st) => st && st.id).map((st) => Object.assign({}, st, { ph }))) : [];
      this.over = this.read();
    }

    read() {
      try { const v = JSON.parse(this.storage && this.storage.getItem(PlanState.KEY) || '{}'); return Html.obj(v) && !Array.isArray(v) ? v : {}; } catch (e) { return {}; }
    }

    has() { return this.steps.length > 0; }
    isDone(step) { return step.id in this.over ? Boolean(this.over[step.id]) : Boolean(step.d); }
    doneOn(step) { return (step.id in this.over ? this.over[step.id] : step.d) || ''; }
    count(list) { return (list || this.steps).filter((st) => this.isDone(st)).length; }
    pct() { return this.steps.length ? Math.round((this.count() / this.steps.length) * 100) : 0; }
    next() { return this.steps.find((st) => !this.isDone(st)) || null; }

    set(id, value, doc) {
      const step = this.steps.find((st) => st.id === id);
      if (!step) return;
      if (Boolean(value) === Boolean(step.d)) delete this.over[id]; else this.over[id] = value ? this.today : '';
      try { if (this.storage) this.storage.setItem(PlanState.KEY, JSON.stringify(this.over)); } catch (e) { /* private mode: ticks last for this visit */ }
      if (doc && doc.dispatchEvent && typeof CustomEvent === 'function') doc.dispatchEvent(new CustomEvent('px-plan'));
    }
  }

  class MapStore {
    constructor() {
      this.overviewData = {};
      this.marketingData = {};
      this.ownerData = {};
      this.businessData = {};
      this.pages = {};
      this.specialRequests = new SpecialRequests(AREAS, PAGES);
      this.views = new ViewRegistry();
    }

    business(data) {
      this.businessData = Html.obj(data) ? data : {};
    }

    businessInfo() {
      return new BusinessInfo(this.businessData);
    }

    owner(data) {
      this.ownerData = Html.obj(data) ? data : {};
    }

    ownerAnswer(key) {
      const list = Array.isArray(this.ownerData.answers) ? this.ownerData.answers : [];
      return list.find((a) => a && a.key === String(key)) || null;
    }

    overview(data) {
      this.overviewData = Html.obj(data) ? data : {};
    }

    marketing(data) {
      this.marketingData = Html.obj(data) ? data : {};
    }

    requests(data) {
      this.specialRequests.register(data);
    }

    page(data) {
      if (data && data.id) this.pages[String(data.id)] = data;
    }

    getPage(id) {
      return this.pages[String(id)] || null;
    }

    pageMeta(id) {
      return PAGES.find((p) => p.id === String(id)) || null;
    }

    commandFor(areaId) {
      return (areaId === 'av' || areaId === 'bj' || areaId === 'ca' || String(areaId || '').startsWith('rq-')) ? '/marketing-research' : '/marketing';
    }

    ownQuotes(pageId) {
      const data = this.getPage(pageId);
      if (!data || !Array.isArray(data.quotes)) return [];
      return data.quotes
        .filter((q) => Html.obj(q))
        .map((q) => Object.assign({ pageId: String(pageId) }, q));
    }

    allQuotes() {
      let out = [];
      for (const p of PAGES) {
        if (p.area) out = out.concat(this.ownQuotes(p.id));
      }
      return out;
    }

    parseRef(ref, defaultPageId) {
      const raw = String(ref || '').trim();
      if (!raw) return null;
      const parts = raw.split(/\s+/);
      if (parts.length >= 2) {
        return { pageId: parts[0], qid: parts[1] };
      }
      if (defaultPageId) {
        return { pageId: String(defaultPageId), qid: parts[0] };
      }
      return null;
    }

    resolveQuote(ref, defaultPageId) {
      const parsed = this.parseRef(ref, defaultPageId);
      if (!parsed) return null;
      const pageData = this.getPage(parsed.pageId);
      if (!pageData || !Array.isArray(pageData.quotes)) return null;
      const quote = pageData.quotes.find((q) => q && String(q.id) === parsed.qid);
      if (!quote) return null;
      const meta = this.pageMeta(parsed.pageId);
      return {
        pageId: parsed.pageId,
        pageFile: meta ? meta.file : '',
        pageTitle: meta ? meta.title : parsed.pageId,
        quote: Object.assign({ pageId: parsed.pageId }, quote)
      };
    }

    answerMap() {
      const map = {};
      const list = Array.isArray(this.marketingData.answers) ? this.marketingData.answers : [];
      for (const item of list) {
        if (item && item.key != null) map[String(item.key)] = item;
      }
      return map;
    }
  }

  // Prose helpers. Internal quote refs ("(bj-05 Q01, bj-05 Q02)") are stripped from prose; each quote carries its ref as a quiet tag instead.
  class TextRenderer {
    static REF = '(?:(?:av|bj|ca|of|mc|sm)-[a-z0-9-]+\\s+Q\\d{1,3}|rq-[a-z0-9-]+-\\d{2}\\s+Q\\d{1,3}|Q\\d{1,3})';
    static GROUP = new RegExp(`\\s*\\((?:\\s*(?:see|e\\.g\\.)?\\s*${TextRenderer.REF}\\s*(?:[,;]|and)?)+\\s*\\)`, 'gi');
    static BARE = new RegExp(`\\s*\\b(?:(?:av|bj|ca|of|mc|sm)-[a-z0-9-]+|rq-[a-z0-9-]+-\\d{2})\\s+Q\\d{1,3}\\b`, 'gi');

    strip(text) {
      return String(text == null ? '' : text).replace(TextRenderer.GROUP, '').replace(TextRenderer.BARE, '').replace(/[ \t]+([.,;:!?])/g, '$1');
    }

    inline(text) { return Html.text(this.strip(text)); }

    paragraphs(text) {
      return String(text || '').split(/\n\s*\n/).filter((p) => p.trim()).map((p) => `<p>${this.inline(p).replace(/\n/g, '<br>')}</p>`).join('');
    }

    // Sentences of a stripped text, for leads such as "What this means".
    sentences(text) { return this.strip(text).match(/[^.!?]+[.!?]+["”’)]*|[^.!?]+$/g) || []; }
  }

  // Quotes as figures (mockup .px-qt): verbatim text, who, where, when, source link and a quiet mono ref tag.
  class QuoteRenderer {
    constructor(store, text) { this.store = store; this.text = text; }

    // Every quote a page shows: its own, then its quoteRefs, then any extra refs; de-duplicated, each tagged with its page.
    collect(pageId, data, extraRefs) {
      const seen = new Set(), out = [];
      const add = (hit) => { const key = `${hit.pageId} ${hit.quote.id}`; if (!seen.has(key)) { seen.add(key); out.push(hit); } };
      Html.arr(data.quotes).filter((q) => Html.obj(q)).forEach((q) => add({ pageId, quote: q, own: true }));
      [].concat(data.quoteRefs || [], extraRefs || []).forEach((ref) => { const hit = this.store.resolveQuote(ref, pageId); if (hit) add(hit); });
      return out;
    }

    figure(hit, attrs) {
      const q = hit.quote, url = Html.safeUrl(q.url), voice = String(q.voice || '').toLowerCase();
      const raw = String(q.text || '').trim();
      const text = /^["“][\s\S]*["”]$/.test(raw) ? raw : `“${raw}”`;
      const from = hit.own ? '' : `<a href="${hit.pageFile}#${Html.esc(q.id)}">From ${Html.esc(hit.pageTitle)}</a>`;
      const cap = (VOICES.includes(voice) ? `<span class="voice-${voice}">${voice === 'data' ? 'Public data' : voice[0].toUpperCase() + voice.slice(1)}</span>` : '') + [q.author, q.platform].filter(Boolean).map((x) => `<span>${Html.esc(x)}</span>`).join('') +
        (q.date ? `<span class="px-n">${Html.esc(Html.date(q.date))}</span>` : '') +
        (url ? `<a href="${Html.esc(url)}"${Html.EXT}>${Html.esc(Html.hostOf(url))}</a>` : '') + from +
        `<code>${Html.esc(hit.pageId)}·${Html.esc(q.id)}</code>`;
      return `<figure class="px-qt ${voice === 'competitor' ? 'co' : (voice === 'data' ? 'da' : 'au')}"${hit.own ? ` id="${Html.esc(q.id)}"` : ''}${attrs || ''}><blockquote>${Html.esc(text)}</blockquote><figcaption>${cap}</figcaption></figure>`;
    }

    // "Based on N quotes": the cited quotes behind a disclosure, replacing the old ref pills.
    sources(refs, pageId, label) {
      const hits = Html.arr(refs).map((r) => this.store.resolveQuote(r, pageId)).filter(Boolean);
      return hits.length ? `<details class="px-src"><summary>${label || `Based on ${Html.plural(hits.length, 'quote')}`}</summary>${hits.map((h) => this.figure(h)).join('')}</details>` : '';
    }

    answers(keys) {
      const map = this.store.answerMap();
      const rows = keys.map((key) => {
        const e = map[String(key)], skipped = !e || e.skipped || !String(e.answer || '').trim();
        return `<div><dt>${Html.esc(e && e.question ? e.question : key)}</dt><dd>${skipped ? '<span class="px-muted">Not answered yet</span>' : `<p>${Html.esc(e.answer)}</p>`}</dd></div>`;
      }).join('');
      return `<section class="px-sec">${Html.hd('From your answers')}<div class="px-panel px-blk">${rows ? `<dl class="px-fl">${rows}</dl>` : '<p>Built from your interview answers.</p>'}</div></section>`;
    }
  }

  // Generic data blocks (text, fields, list, cards, steps, table) in the shared panel style. Copy mode adds a Copy button per item.
  class BlockRenderer {
    constructor(text, quotes) { this.text = text; this.quotes = quotes; this.n = 0; }

    renderAll(blocks, pageId, copy) {
      return Html.arr(blocks).map((b) => this.render(b, pageId, copy)).join('');
    }

    render(b, pageId, copy) {
      if (!b || typeof b !== 'object') return '';
      const items = Array.isArray(b.items) ? b.items.filter((i) => i && (typeof i === 'object' || typeof i === 'string')) : [];
      const fn = { text: () => this.text.paragraphs(b.text), fields: () => this.fields(items, pageId), list: () => this.list(items, pageId, copy),
        cards: () => this.cards(items, pageId, copy), steps: () => this.steps(items, pageId), table: () => this.table(b) }[b.type];
      const body = fn ? fn() : '';
      if (!body && !b.heading) return '';
      const head = b.heading || b.flag ? `<div class="px-sec-hd"><h2 class="px-h2">${Html.esc(b.heading || '')}</h2>${Html.badge(b.flag)}</div>` : '';
      return `<section class="px-sec">${head}<div class="px-panel px-blk px-blk-${Html.esc(b.type)}">${body}</div></section>`;
    }

    copyBtn(id) { return `${Html.copy(`#${id}`)}`; }

    fields(items, pageId) {
      return items.length ? `<dl class="px-fl">${items.map((i) => `<div><dt>${Html.esc(i.label || '')} ${Html.badge(i.flag)}</dt><dd>${this.text.paragraphs(i.text)}${this.quotes.sources(i.quoteRefs, pageId)}</dd></div>`).join('')}</dl>` : '';
    }

    list(items, pageId, copy) {
      return items.length ? `<ul class="px-li">${items.map((i) => {
        if (typeof i === 'string') return `<li><p>${this.text.inline(i)}</p></li>`;
        const id = `cp-${(this.n += 1)}`;
        const head = i.tag || i.likelihood || i.flag ? `<div class="px-li-hd">${i.tag ? `<b>${Html.esc(i.tag)}</b>` : ''}${Html.likelihood(i.likelihood)}${Html.badge(i.flag)}</div>` : '';
        return `<li>${head}<div id="${id}">${this.text.paragraphs(i.text)}</div>${copy ? this.copyBtn(id) : ''}${this.quotes.sources(i.quoteRefs, pageId)}</li>`;
      }).join('')}</ul>` : '';
    }

    cards(items, pageId, copy) {
      return items.length ? `<div class="px-cards">${items.map((i) => {
        const id = `cp-${(this.n += 1)}`;
        const links = Html.arr(i.links).filter((l) => l && Html.safeUrl(l.url))
          .map((l) => `<a href="${Html.esc(Html.safeUrl(l.url))}"${Html.EXT}>${Html.esc(l.label || Html.hostOf(l.url))}</a>`).join(' · ');
        return `<article class="px-card"><div class="px-card-hd">${i.title ? `<h3>${Html.esc(i.title)}</h3>` : ''}${i.tag ? `<span class="px-tag plain">${Html.esc(i.tag)}</span>` : ''}${Html.badge(i.flag)}</div>
<div id="${id}">${this.text.paragraphs(i.body)}</div>${i.meta ? `<p class="px-muted">${this.text.inline(i.meta)}</p>` : ''}${links ? `<p class="px-links">${links}</p>` : ''}${copy ? this.copyBtn(id) : ''}${this.quotes.sources(i.quoteRefs, pageId)}</article>`;
      }).join('')}</div>` : '';
    }

    steps(items, pageId) {
      return items.length ? `<ol class="px-steps">${items.map((i, n) => {
        const url = Html.safeUrl(i.url);
        return `<li><em>${n + 1}</em><div><b>${Html.esc(i.label || `Step ${n + 1}`)}</b> ${Html.badge(i.flag)}${this.text.paragraphs(i.text)}${url ? `<p><a href="${Html.esc(url)}"${Html.EXT}>${Html.esc(Html.hostOf(url))}</a></p>` : ''}${this.quotes.sources(i.quoteRefs, pageId)}</div></li>`;
      }).join('')}</ol>` : '';
    }

    cell(v) {
      const raw = String(v == null ? '' : v).trim(), url = !/\s/.test(raw) ? Html.safeUrl(raw) : '';
      return url ? `<a href="${Html.esc(url)}"${Html.EXT}>${Html.esc(Html.hostOf(url))}</a>` : this.text.inline(v);
    }

    table(b) {
      const cols = Array.isArray(b.columns) ? b.columns : [], rows = Array.isArray(b.rows) ? b.rows : [];
      if (!cols.length && !rows.length) return '';
      return `<div class="px-tw"><table class="px-tbl">${cols.length ? `<thead><tr>${cols.map((c) => `<th>${Html.esc(c)}</th>`).join('')}</tr></thead>` : ''}<tbody>${rows.map((r) => `<tr>${(Array.isArray(r) ? r : [r]).map((c) => `<td>${this.cell(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
    }
  }

  // Library read ticks ("Mark as read / used"): a localStorage overlay under px-done, never the headline progress.
  class ReadState {
    static KEY = 'px-done';
    constructor(storage) {
      this.storage = storage;
      try { this.ids = new Set(JSON.parse(storage && storage.getItem(ReadState.KEY) || '[]')); } catch (e) { this.ids = new Set(); }
    }
    has(id) { return this.ids.has(id); }
    toggle(id) {
      if (this.ids.has(id)) this.ids.delete(id); else this.ids.add(id);
      try { if (this.storage) this.storage.setItem(ReadState.KEY, JSON.stringify([...this.ids])); } catch (e) { /* private mode */ }
      return this.ids.has(id);
    }
  }

  // Shared chrome: header, top menu, sidebar (with the drawer's area chips), breadcrumb, pager, Mark as read, footer, titles.
  class Layout {
    constructor(store, plan, read) { this.store = store; this.plan = plan; this.read = read; }

    meta(id) { return PAGES.find((p) => p.id === id) || null; }
    href(id) { const p = id === 'home' ? null : this.meta(id); return p ? p.file : 'index.html'; }
    pagesForArea(areaId) { const a = AREAS.find((x) => x.id === areaId); return a ? a.pages.map((id) => this.meta(id)).filter(Boolean) : []; }
    real(area) { return area.soon ? [] : this.pagesForArea(area.id).filter((p) => !p.placeholder && p.id !== 'overview'); }
    // The home (overview) belongs to no area, as in the approved mockup.
    areaOf(id) { return id === 'overview' ? null : AREAS.find((a) => a.pages.includes(id)) || null; }
    groupOf(area, id) { return (area.groups || []).find((g) => g.pages.includes(id)) || null; }
    // Plan is the home: its link is index.html, and the home counts as Plan in the menus.
    areaHref(area) { const first = area.id !== 'plan' && (this.real(area)[0] || this.pagesForArea(area.id)[0]); return first ? first.file : 'index.html'; }
    navArea(id) { return this.areaOf(id) || AREAS[0]; }
    // Funnel and Ads: visible, greyed and not clickable.
    areaLink(a, cur, inner) { return a.soon ? `<a class="soon" aria-disabled="true" title="Coming later">${inner}</a>` : `<a href="${this.areaHref(a)}"${a === cur ? ' aria-current="page"' : ''}${a.id === 'plan' ? ` class="plan" title="${this.plan.pct()}% of your plan done"` : ''}>${inner}</a>`; }

    business() {
      const o = this.store.overviewData || {}, m = this.store.marketingData || {};
      return this.store.businessInfo().get('name') || o.business || m.business || '';
    }

    homeTitle() { const name = this.store.businessInfo().get('name'); return name ? `${name} Audience` : 'Your Audience'; }

    // "<page> · <area> · <business>"; the home keeps "<Company> Audience".
    title(id) {
      const page = this.meta(id), area = this.areaOf(id);
      if (!page || id === 'overview') return this.homeTitle();
      return [...new Set([page.title, area ? area.titleText || area.title : '', this.business()])].filter(Boolean).join(' · ');
    }

    planLine() { return this.plan.has() ? `${this.plan.count()} of ${this.plan.steps.length} done` : 'Not built yet'; }

    header(id) {
      const cur = this.navArea(id), page = this.meta(id), [text, href] = SITE_LINKS.header, p = this.plan.pct();
      const top = AREAS.map((a) => this.areaLink(a, cur, `${a.id === 'plan' ? `<i class="${p === 100 ? 'd' : 'p'}" data-plan-pip style="--p:${p}%"></i>` : ''}${Html.esc(a.title)}`)).join('');
      return `<header class="px-hd"><div class="px-hd-in"><a class="px-wm" href="index.html" aria-label="Home">praxe<span class="px-i">ı</span>c</a>
<button class="px-mb" aria-expanded="false" aria-controls="px-sb">${Html.icon('menu')}<b>${Html.esc(cur.title)}</b><span>${page && id !== 'overview' ? Html.esc(page.title) : 'Home'}</span></button>
<nav class="px-top" aria-label="Areas">${top}</nav><span class="px-sp"></span><a class="px-sup" href="${Html.esc(href)}"${Html.EXT}>${Html.esc(text)}</a></div></header>`;
    }

    state(p, plan) { return p.placeholder ? 'soon' : (plan ? 'plan' : (this.read.has(p.id) ? 'done' : 'todo')); }

    sidebar(id) {
      const area = this.areaOf(id);
      const chips = `<div class="px-areas"><div class="px-areas-hd"><span class="px-eyebrow">Areas</span><button class="px-x" data-nav-close aria-label="Close menu">${Html.icon('x')}</button></div>
<nav>${AREAS.map((a) => this.areaLink(a, this.navArea(id), Html.esc(a.title))).join('')}</nav></div>`;
      if (!area) return `<aside class="px-sb home" id="px-sb" aria-label="Areas">${chips}${this.nextCard(id)}</aside>`;
      const plan = area.id === 'plan';
      const head = plan
        ? `<div class="px-sb-hd"><div class="px-eyebrow">${Html.esc(this.business() || 'Your business')}</div><div class="px-sb-t">Your plan<small class="px-n" data-plan-count>${this.planLine()}</small></div><div class="px-meter"><i data-plan-meter style="--p:${this.plan.pct()}%"></i></div></div>`
        : `<div class="px-sb-hd"><div class="px-eyebrow">Library</div><div class="px-sb-t">${Html.esc(area.titleText || area.title)}<small class="px-n">${Html.plural(this.real(area).length, 'page')}</small></div></div>`;
      const groups = (area.groups || [{ title: '', pages: area.pages }]).map((g) => {
        const list = g.pages.map((pid) => this.meta(pid)).filter(Boolean);
        return `<div class="px-grp">${g.title && !plan ? `<h4>${Html.esc(g.title)}<span class="px-n">${list.filter((p) => !p.placeholder).length}</span></h4>` : ''}<ul>${list.map((p) =>
          `<li><a class="px-pg" data-id="${p.id}" href="${p.file}" data-s="${this.state(p, plan)}"${p.id === id ? ' aria-current="page"' : ''}><span class="px-st" aria-hidden="true"></span>${Html.esc(p.id === 'overview' ? 'Empathy Map overview' : p.title)}${p.placeholder ? '<small>Coming later</small>' : ''}</a></li>`).join('')}</ul></div>`;
      }).join('');
      return `<aside class="px-sb" id="px-sb" aria-label="${Html.esc(area.title)} pages">${chips}${head}${groups}${this.nextCard(id)}</aside>`;
    }

    // Next open plan step; with no plan data, the next unread library page (Up next).
    nextCard(id) {
      const d = id === 'sm-audit' && this.store.getPage(id), u = Html.obj(d) && new SocialAuditPage({ layout: this }, d).up();
      if (u) return `<div class="px-next"><a href="${this.href(SOCIAL.plan[u.k - 1][2])}" data-next-step><span class="px-eyebrow">Next in your plan · from your audit</span><b><span>${Html.esc(u.t)}</span> ${Html.icon('arrow')}</b></a></div>`;
      const st = this.plan.next();
      if (st) return `<div class="px-next"><a href="${this.href(st.a)}" data-next-step><span class="px-eyebrow">Next in your plan${st.ph && st.ph.t ? ` · ${Html.esc(st.ph.t)}` : ''}</span><b><span>${Html.esc(st.t)}</span> ${Html.icon('arrow')}</b></a></div>`;
      const list = AREAS.filter((a) => a.id !== 'plan').flatMap((a) => this.real(a));
      const i = list.findIndex((p) => p.id === id);
      const nx = list.slice(i + 1).concat(list.slice(0, i + 1)).find((p) => p.id !== id && !this.read.has(p.id));
      return nx ? `<div class="px-next"><a href="${nx.file}"><span class="px-eyebrow">Up next</span><b><span>${Html.esc(nx.title)}</span> ${Html.icon('arrow')}</b></a></div>` : '';
    }

    crumb(id) {
      const area = this.areaOf(id);
      if (!area) return '';
      const g = this.groupOf(area, id), real = this.real(area), i = real.findIndex((p) => p.id === id);
      return `<div class="px-crumb"><a href="${this.areaHref(area)}">${Html.esc(area.titleText || area.title)}</a>${g && g.title ? `<span class="sep">/</span><span>${Html.esc(g.title)}</span>` : ''}${i > -1 ? `<span class="pos">Page ${i + 1} of ${real.length}</span>` : ''}</div>`;
    }

    // Breadcrumb, title and the page's question.
    head(id, question, tools) {
      const page = this.meta(id) || { title: '' };
      const h = `<h1 class="px-h1">${Html.esc(page.title)}</h1>${question || page.question ? `<p class="px-q">${Html.esc(question || page.question)}</p>` : ''}`;
      return `${this.crumb(id)}${tools ? `<div class="px-head"><div>${h}</div><div class="sc-tools">${tools}</div></div>` : h}`;
    }

    pager(id) {
      const area = this.areaOf(id);
      const list = area ? this.real(area) : [], i = list.findIndex((p) => p.id === id);
      if (i < 0) return '';
      const prev = list[i - 1], next = list[i + 1];
      return `<nav class="px-pager" aria-label="Previous and next page">${prev ? `<a href="${prev.file}"><small>← Previous</small><b>${Html.esc(prev.title)}</b></a>` : '<span></span>'}${next ? `<a class="nx" href="${next.file}"><small>Next →</small><b>${Html.esc(next.title)}</b></a>` : ''}</nav>`;
    }

    // "Mark as read" (research) or "Mark as used" (copy) at the foot of a library page.
    done(id, use) {
      const on = this.read.has(id), label = use ? 'Mark as used' : 'Mark as read', state = use ? 'In use' : 'Read';
      return `<div class="px-done"><p>${use ? 'Using it somewhere? Tick it off so you know what’s live.' : 'Read it? Tick it off and the sidebar keeps your place.'}</p><button class="px-btn pri" data-mark="${id}" data-label="${label}" data-on="${state}" aria-pressed="${on}">${on ? `✓ ${state}` : label}</button></div>`;
    }

    footer() {
      const links = [[SITE_LINKS.offer.text, SITE_LINKS.offer.href], ...SITE_LINKS.footer].map((l) => `<a href="${l[1]}"${Html.EXT}>${Html.esc(l[0])}</a>`).join('');
      return `<footer class="px-foot"><span class="px-wm sm" aria-label="Praxeic">praxe<span class="px-i">ı</span>c</span><a href="${CREDIT.href}"${Html.EXT}>${Html.esc(CREDIT.text)}</a><nav aria-label="Praxeic">${links}</nav></footer>`;
    }
  }

  // Research pages (avatar, buyer's journey, competitors, special requests): the point first, then findings, views and evidence.
  class ResearchPage {
    constructor(r) { this.r = r; this.text = r.text; this.quotes = r.quotes; }

    // The first three tagged items of blocks[0], by quote count.
    findings(data) {
      const b = Array.isArray(data.blocks) ? data.blocks[0] : null;
      const items = b && b.type === 'list' && Array.isArray(b.items) ? b.items.filter((i) => Html.obj(i) && i.tag) : [];
      return { block: items.length ? b : null, items, top: items.map((it, i) => ({ it, i, n: (it.quoteRefs || []).length })).sort((a, z) => z.n - a.n || a.i - z.i).slice(0, 3).map((x) => x.it) };
    }

    render(page, data) {
      const f = this.findings(data), cv = Html.obj(data.competitorView) ? data.competitorView : null;
      const hits = this.quotes.collect(page.id, data, cv ? cv.quoteRefs : []);
      const coKeys = new Set((cv && cv.quoteRefs || []).map((r) => { const p = this.r.store.parseRef(r, page.id); return p ? `${p.pageId} ${p.qid}` : ''; }));
      const keysOf = (h) => f.items.filter((it) => (it.quoteRefs || []).some((r) => { const p = this.r.store.parseRef(r, page.id); return p && p.pageId === h.pageId && p.qid === h.quote.id; }))
        .map((it) => Html.slug(it.tag)).concat(coKeys.has(`${h.pageId} ${h.quote.id}`) || String(h.quote.voice) === 'competitor' ? ['co'] : []);
      const ev = hits.map((h) => ({ h, k: keysOf(h) }));
      const top = f.top.length ? `<div class="rp-top">${f.top.map((it, i) => {
        const n = ev.filter((e) => e.k.includes(Html.slug(it.tag))).length;
        return `<div class="rp-f"><b><em>${i + 1}</em>${Html.esc(it.tag)}</b><p>${this.text.inline(it.text)}</p>${n ? `<button data-jump="${Html.slug(it.tag)}">See ${Html.plural(n, 'quote')}</button>` : ''}</div>`;
      }).join('')}</div>` : '';
      const rest = Html.arr(data.blocks).filter((b) => b !== f.block);
      const body = page.area === 'av' ? this.r.avatarBody(data, page.id) : this.r.blocks.renderAll(rest, page.id);
      const answerKeys = Array.isArray(data.answerKeys) ? data.answerKeys.filter(Boolean) : [];
      return `${this.r.statement(data, 'In one sentence')}${top}${this.views(page, data, f, ev, cv)}${body}${this.evidence(f, ev)}${data.source === 'answers' || answerKeys.length ? this.quotes.answers(answerKeys) : ''}${this.r.ideas(data, page.id)}`;
    }

    // Owner, audience and competitors side by side, each with a verdict tag, then "What this means".
    views(page, data, f, ev, cv) {
      const ov = Html.obj(data.ownerView) ? data.ownerView : null, c = Html.obj(data.confirmation) ? data.confirmation : {};
      if (!ov && !cv && !data.confirmation) return '';
      const v = (k) => (c[k] && typeof c[k] === 'object' ? c[k] : {});
      const quote = (text, who) => (text ? `<blockquote>“${Html.esc(String(text).replace(/^["“]|["”]$/g, ''))}”<small>${Html.esc(who)}</small></blockquote>` : '');
      const notYet = (what) => `<p class="px-muted">Not added yet. Run <code>/marketing-research</code> to add ${what}.</p>`;
      const ans = (ov && Array.isArray(ov.answerKeys) ? ov.answerKeys : []).map((k) => this.r.store.ownerAnswer(k)).find((a) => a && !a.skipped && String(a.answer || '').trim());
      const aud = ev.filter((e) => !e.k.includes('co'));
      const lead = (f.top[0] && aud.find((e) => e.k.includes(Html.slug(f.top[0].tag)))) || aud[0];
      const coLead = ev.find((e) => e.k.includes('co'));
      const who = (e) => [e.h.quote.author, e.h.quote.platform].filter(Boolean).join(', ');
      const audClaim = f.top.length ? `${f.top.map((it) => it.tag).join(', ').replace(/, ([^,]*)$/, ' and $1')}.` : (this.text.sentences((data.statement && data.statement.text) || data.statement)[0] || '');
      const mean = this.text.sentences(v('owner').text), strong = mean.pop();
      const meaning = strong || v('competitors').text ? `<div class="rp-mean"><span class="px-eyebrow">What this means</span><p>${mean.length ? `${Html.text(mean.join(' '))} ` : ''}${strong ? `<strong>${Html.text(strong)}</strong> ` : ''}${this.text.inline(v('competitors').text)}</p></div>` : '';
      return `<section class="px-sec" aria-labelledby="rp-pv">${Html.hd('Three points of view', 'Where you, your customers and your competitors agree, and where they don’t.', '', 'rp-pv')}
<div class="px-panel"><div class="rp-pv">
<div class="rp-col you"><h3>What you said ${Html.verdict('owner', v('owner').verdict)}</h3>${ov ? `<p>${this.text.inline(ov.text)}</p>${ans ? quote(ans.answer, 'Your interview answer') : ''}` : notYet('the owner interview')}</div>
<div class="rp-col"><h3>Your audience says <span class="px-tag plain px-n">${Html.plural(aud.length, 'quote')}</span></h3><p>${Html.esc(audClaim)}</p>${lead ? quote(lead.h.quote.text, who(lead)) : ''}</div>
<div class="rp-col"><h3>Competitors say ${Html.verdict('competitors', v('competitors').verdict)}</h3>${cv ? `<p>${this.text.inline(cv.text)}</p>${coLead ? quote(coLead.h.quote.text, who(coLead)) : ''}` : notYet('competitor research')}</div>
</div>${meaning}</div></section>`;
    }

    evidence(f, ev) {
      if (!ev.length) return `<section class="px-sec">${Html.hd('The evidence')}<p class="px-muted">No quotes are attached to this page yet.</p></section>`;
      const chips = f.items.map((it) => [Html.slug(it.tag), it.tag]).concat([['co', 'Competitors']])
        .map(([k, t]) => [k, t, ev.filter((e) => e.k.includes(k)).length]).filter((x) => x[2]);
      const seg = chips.length ? `<div class="px-seg" data-target="#rp-list" role="group" aria-label="Filter quotes"><button data-v="all" aria-pressed="true">All<span>${ev.length}</span></button>${chips.map(([k, t, n]) => `<button data-v="${k}">${Html.esc(t)}<span>${n}</span></button>`).join('')}</div>` : '';
      return `<section class="px-sec" aria-labelledby="rp-ev"><div class="px-sec-hd"><div><h2 class="px-h2" id="rp-ev">The evidence, in their own words</h2><p>Every quote is copied exactly and links to where it was said.</p></div>${seg}</div>
<div class="px-panel rp-ev" id="rp-list">${ev.map((e) => this.quotes.figure(e.h, ` data-k="${e.k.join(' ') || 'none'}"`)).join('')}</div></section>`;
    }
  }

  // Copy pages (General, offer, sales page, posts): a copy sheet with Copy, Full/Short, word count, and why it's worded this way.
  class CopyPage {
    static SLOTS = { audience: 'Who', desire: 'What they want', problem: 'What’s in the way', solution: 'How you fix it' };
    static SHORT = /^A short(?:er)?\b[^:]*:\s*(.+)$/i;
    static COPY = { 'mc-pitch': 'Copy pitch' };

    constructor(r) { this.r = r; this.text = r.text; this.quotes = r.quotes; }

    short(data) {
      if (typeof data.short === 'string' && data.short.trim()) return data.short.trim();
      const hit = Html.arr(data.explore).map((x) => this.text.strip(typeof x === 'string' ? x : x && x.text)).map((t) => CopyPage.SHORT.exec(t)).find(Boolean);
      return hit ? hit[1].trim() : '';
    }

    // Wraps each slot's words, where they appear in the sentence, in a <mark> the slot list can light up.
    marked(full, slots) {
      let out = '', at = 0;
      slots.map((s, i) => ({ s, i, at: full.toLowerCase().indexOf(String(s.text || '').toLowerCase()) })).filter((x) => x.at > -1 && x.s.text).sort((a, z) => a.at - z.at)
        .forEach((x) => { if (x.at < at) return; out += Html.text(full.slice(at, x.at)) + `<mark data-s="s${x.i}">${Html.esc(full.substr(x.at, x.s.text.length))}</mark>`; at = x.at + x.s.text.length; });
      return out + Html.text(full.slice(at));
    }

    render(page, data) {
      const full = this.text.strip((data.statement && data.statement.text) || (typeof data.statement === 'string' ? data.statement : ''));
      const short = this.short(data), blocks = Array.isArray(data.blocks) ? data.blocks : [];
      const slotBlock = blocks.find((b) => b && b.type === 'fields' && /^slots$/i.test(String(b.heading || '')));
      const slots = slotBlock ? (slotBlock.items || []).filter((i) => Html.obj(i)) : [];
      const words = (t) => (t.match(/\S+/g) || []).length;
      const checks = slots.filter((s) => s.flag === 'inference');
      const sheet = full ? `<section class="px-panel gp-sheet" aria-label="Your words" data-sheet>
<div class="gp-bar">${short ? `<div class="px-seg" data-ver role="group" aria-label="Version"><button data-v="full" aria-pressed="true">Full sentence</button><button data-v="short">Short, said out loud</button></div>` : '<span class="px-eyebrow">In one sentence</span>'}
<button class="px-btn lime" data-copy="#gp-full">${Html.icon('copy')}${CopyPage.COPY[page.id] || 'Copy'}</button></div>
<p class="gp-txt" id="gp-full" contenteditable="true" spellcheck="false">${slots.length ? this.marked(full, slots) : Html.text(full)}</p>${short ? `<p class="gp-txt" id="gp-short" contenteditable="true" spellcheck="false" hidden>${Html.esc(short)}</p>` : ''}
<div class="gp-ft"><span><b class="px-n" data-wc>${Html.plural(words(full), 'word')}</b> · <span class="px-n" data-sec>about ${Math.max(2, Math.round(words(full) / 2.5))} seconds</span> out loud</span><span>Click the text to change the wording, then copy.</span></div></section>` : '';
      const note = checks.length || (data.statement && data.statement.flag === 'inference')
        ? `<div class="px-note">${Html.icon('warn')}<span><b>Check one thing before you use it.</b> ${checks.length ? checks.map((s) => `The “${Html.esc((CopyPage.SLOTS[String(s.label).toLowerCase()] || s.label).toLowerCase())}” part, <i>${Html.esc(s.text)}</i>,`).join(' ') + ' is our proposal from the research.' : 'Part of this is our proposal from the research.'} Make sure it describes what you actually deliver.</span></div>` : '';
      const why = slots.length ? `<section class="px-sec" aria-labelledby="gp-hb">${Html.hd('Why it’s worded this way', 'Each part answers one question, using your customers’ own words. Point at a part to see it in the sentence.', '', 'gp-hb')}
<ul class="px-panel gp-slots">${slots.map((s, i) => `<li class="gp-slot" data-s="s${i}" tabindex="0"><span>${Html.esc(CopyPage.SLOTS[String(s.label).toLowerCase()] || s.label)}</span><p>${this.text.inline(s.text)}${s.flag === 'inference' ? ' <span class="px-tag warn">Check this</span>' : ''}</p>${this.quotes.sources(s.quoteRefs, page.id, 'Why: see the quote')}</li>`).join('')}</ul></section>` : '';
      const others = this.r.blocks.renderAll(blocks.filter((b) => b !== slotBlock), page.id, true);
      return `${sheet}${note}${why}${others}${this.r.extras(page, data)}${this.quotes.sources(data.quoteRefs, page.id, 'The research behind this page')}${this.ask(page)}${this.r.ideas(data, page.id)}`;
    }

    // "End with one ask", straight from the business details; it is also this copy's business strip (CTA, booking page, phone).
    ask(page) {
      const info = this.r.store.businessInfo(), cta = info.get('cta');
      if (!info.ready() || !cta) return page.area === 'copy' ? this.r.businessStrip() : '';
      const book = info.url('bookingUrl'), tel = info.tel(), ph = info.get('phone');
      const where = [book && `<a href="${Html.esc(book)}"${Html.EXT}>${Html.esc(book.replace(/^https?:\/\/(www\.)?/, ''))}</a>`, ph && (tel ? `<a href="${Html.esc(tel)}">${Html.esc(ph)}</a>` : Html.esc(ph))].filter(Boolean).join(' · ');
      return `<section class="px-sec">${Html.hd('End with one ask', 'From your business details. Say it straight after.')}
<div class="px-panel gp-cta business-strip" aria-label="Business details used in this copy"><p><span id="gp-ask">${Html.esc(cta)}</span>${where ? `<small>${where}</small>` : ''}</p><button class="px-btn sm" data-copy="#gp-ask">Copy</button><a class="px-btn sm" href="business.html">Edit business details</a></div></section>`;
    }
  }

  // Picks the page type and assembles its body; shared sections (statement, ideas, notes, business) live here.
  class PageRenderer {
    constructor(store, layout) {
      this.store = store;
      this.layout = layout;
      this.text = new TextRenderer();
      this.quotes = new QuoteRenderer(store, this.text);
      this.blocks = new BlockRenderer(this.text, this.quotes);
    }

    render(id) {
      const page = this.store.pageMeta(id);
      if (!page) return '<h1 class="px-h1">Page not found</h1><p class="px-q">This page is not part of the site map.</p>';
      const L = this.layout, data = this.store.getPage(id);
      const research = ['av', 'bj', 'ca'].includes(page.area) || String(page.area).startsWith('rq-');
      let body;
      if (page.placeholder) body = `<div class="px-panel px-soon"><b>${Html.esc(page.placeholderText || 'Coming later')}</b><p>This page arrives in a later update.</p></div>`;
      else if (page.summary) body = new WebsiteOverview(this.layout).render(page);
      else if (page.area === 'plan') body = this.notBuilt('/marketing', 'to build your plan');
      else if (id === 'overview') return this.overview();
      else if (id === 'business') body = this.businessPage();
      else if (!data) body = this.notBuilt(...(id === 'sm-audit' ? ['/social-audit', 'with screenshots of your own accounts'] : [this.store.commandFor(page.area), 'to build this page']));
      else if (WebsitePlan.IDS.includes(id)) body = new WebsitePlan(this, data).render();
      else if (id === 'sm-audit') return new SocialAuditPage(this, data).render(id) + L.pager(id);
      else if (id === 'sm-strategy') return new SocialStrategyPage(this, data).render(id) + L.pager(id);
      else if (research) body = new ResearchPage(this).render(page, data);
      else if (page.area === 'copy') body = new CopyPage(this).render(page, data);
      else body = `${this.statement(data, 'In one sentence')}${page.area === 'social' ? new SocialRenderer(this).render(page.id, data) : ''}${page.area === 'social' && SOCIAL.methodPages.includes(id) ? '' : this.blocks.renderAll(data.blocks, id)}${this.ideas(data, id)}`;
      const notes = data && Array.isArray(data.notes) ? data.notes.filter((n) => String(n || '').trim()) : [];
      const built = data && data.built ? `<p class="px-meta">${notes.map((n) => this.text.inline(n)).join(' ')} Built ${Html.esc(Html.date(data.built))}.</p>` : '';
      const use = page.area === 'copy' || page.area === 'social';
      const tools = data && (id === 'sm-calendar' || id === 'sm-tracker') ? SocialRenderer.TOOLS[id] : '';
      return `${id === 'sm-tracker' && data ? new SocialRenderer(this).notice() : ''}${L.head(id, '', tools)}${body}${built}${page.placeholder || !page.area || page.area === 'plan' ? '' : L.done(id, use)}${L.pager(id)}`;
    }

    notBuilt(cmd, what) {
      return `<div class="px-panel px-empty"><p>Not built yet. Run <code>${Html.esc(cmd)}</code> ${what}.</p></div>`;
    }

    // Minimal home when no home view is registered (assets/plan.js missing).
    overview() {
      const areas = AREAS.filter((a) => this.layout.real(a).length).map((a) => `<li><a href="${this.layout.areaHref(a)}">${Html.esc(a.titleText || a.title)}</a></li>`).join('');
      const av = this.store.getPage('av-01'), st = av && (typeof av.statement === 'string' ? av.statement : av.statement && av.statement.text);
      return `<h1 class="px-h1">${Html.esc(this.layout.homeTitle())}</h1><p class="px-q">${Html.esc((this.store.overviewData || {}).audience || '')}</p>${st ? `<a class="px-panel px-blk overview-avatar" href="avatar.html"><b>Customer avatar →</b><p>${this.text.inline(st)}</p></a>` : ''}<div class="px-panel px-blk"><ul class="px-li">${areas}</ul></div>`;
    }

    statement(data, label) {
      const st = typeof data.statement === 'string' ? { text: data.statement } : (data.statement || {});
      if (st.text && data.source === 'method') return `<p class="px-lead"><span class="px-pill">The method, not evidence</span>${this.text.inline(st.text)}</p>`;
      return st.text ? `<section class="rp-ess"><div class="px-eyebrow">${label} ${Html.badge(st.flag)}</div><p>${this.text.inline(st.text)}</p></section>` : '';
    }

    ideas(data, pageId) {
      const items = Html.arr(data.explore).filter(Boolean).map((x) => (typeof x === 'string' ? { text: x } : x));
      return items.length ? `<section class="px-sec" aria-labelledby="rp-id">${Html.hd('Ideas worth testing', 'Hunches from the research. Not proven yet.', '', 'rp-id')}
<ul class="rp-ideas">${items.map((x) => `<li>${Html.icon('bulb')}<div>${this.text.inline(x.text)}${this.quotes.sources(x.quoteRefs, pageId)}</div></li>`).join('')}</ul></section>` : '';
    }

    businessValue(info, f) {
      if (f.type === 'links') return info.social().map((s) => `<a href="${Html.esc(s.url)}"${Html.EXT}>${Html.esc(s.label)}</a>`).join(' · ');
      const v = info.get(f.key);
      if (!v) return '';
      const href = f.type === 'url' ? info.url(f.key) : (f.type === 'tel' ? info.tel() : (f.type === 'email' ? info.mailto() : ''));
      if (!href) return f.type === 'path' ? `<code>${Html.esc(v)}</code>` : Html.esc(v);
      return `<a href="${Html.esc(href)}"${f.type === 'url' ? Html.EXT : ''}>${Html.esc(v)}</a>`;
    }

    businessPage() {
      const info = this.store.businessInfo(), d = info.data, skipped = new Set(Html.arr(d.skipped));
      if (!info.ready()) return this.notBuilt('/marketing', 'to save your business details from the owner interview');
      const rows = BUSINESS_FIELDS.map((f) => `<div><dt>${Html.esc(f.label)}</dt><dd>${this.businessValue(info, f) || `<span class="px-muted">${skipped.has(f.key) ? 'Skipped' : 'Not given yet'}</span>`}</dd></div>`).join('');
      return `${d.note ? `<div class="px-note">${Html.icon('warn')}<span><b>Check your details.</b> ${Html.esc(d.note)}</span></div>` : ''}
<section class="px-sec" id="business-details"><div class="px-sec-hd"><div><h2 class="px-h2">${Html.esc(info.get('name'))}</h2><p><span class="px-tag plain">Your statements, not evidence</span> As you gave them${d.updated ? ` · updated ${Html.esc(Html.date(d.updated))}` : ''}. The sales page, copy and posts use them. Change them in <code>data/business.js</code>; your site pages update automatically when you reload.</p></div></div><div class="px-panel px-blk"><dl class="px-fl">${rows}</dl></div></section>`;
    }

    // Copy pages: the contact details and call to action this copy uses.
    businessStrip() {
      const info = this.store.businessInfo();
      if (!info.ready()) return '<div class="px-note">' + Html.icon('warn') + '<span>No business details yet, so this copy may still hold placeholders. Run <code>/marketing</code> to add them on the <a href="business.html">Business details</a> page.</span></div>';
      const rows = BUSINESS_FIELDS.filter((f) => ['cta', 'bookingUrl', 'landingUrl', 'phone', 'email', 'website'].includes(f.key))
        .map((f) => [f.label, this.businessValue(info, f)]).filter((x) => x[1]).map(([l, v]) => `<div><dt>${Html.esc(l)}</dt><dd>${v}</dd></div>`).join('');
      return `<section class="px-panel px-blk business-strip" aria-label="Business details used in this copy"><div class="px-li-hd"><b>Your details in this copy</b><span class="px-tag plain">Your statements</span><a href="business.html">Edit →</a></div><dl class="px-fl">${rows}</dl></section>`;
    }

    avatarBody(data, pageId) {
      const blocks = Html.arr(data.blocks).filter((b) => Html.obj(b));
      const anchor = (h) => `av-${Html.slug(h)}`;
      const glance = AVATAR_SECTIONS.filter((s) => s.tags).map((s) => {
        const b = blocks.find((x) => x.type === s.type && x.heading === s.heading);
        const likely = (b && Array.isArray(b.items) ? b.items : []).filter((i) => i && String(i.likelihood || '').toLowerCase() === 'high');
        return likely.length ? `<div><dt><a href="#${anchor(s.heading)}">${Html.esc(s.heading)}</a></dt><dd>${likely.map((i) => `<span class="px-tag plain">${Html.esc(i.tag || '')}</span>`).join(' ')}</dd></div>` : '';
      }).join('');
      const toc = blocks.filter((b) => b.heading).map((b) => `<a class="px-chip" href="#${anchor(b.heading)}">${Html.esc(b.heading)}</a>`).join('');
      const type = { household: 'Audience: households', business: 'Audience: businesses' }[String(data.audienceType || '').trim().toLowerCase()];
      return `${glance ? `<section class="px-sec"><div class="px-sec-hd"><h2 class="px-h2">Most likely, at a glance</h2>${type ? `<span class="px-tag plain">${type}</span>` : ''}</div><div class="px-panel px-blk"><dl class="px-fl">${glance}</dl></div></section>` : ''}
${toc ? `<nav class="px-toc" aria-label="On this page">${toc}</nav>` : ''}${blocks.map((b) => (b.heading ? `<div id="${anchor(b.heading)}">${this.blocks.render(b, pageId)}</div>` : this.blocks.render(b, pageId))).join('')}`;
    }

    extras(page, data) { return page.id === 'mc-posts' ? this.posts(data.posts, page.id) : ''; }

    posts(posts, pageId) {
      const list = Html.arr(posts).filter((p) => Html.obj(p));
      return list.length ? `<section class="px-sec">${Html.hd('The posts')}${list.map((p, i) => {
        const format = POST_FORMATS.find((f) => f.id === p.format), id = `post-${i + 1}`;
        const text = Html.arr(p.parts).map((x) => String(x && x.text || '')).join('\n\n');
        return `<article class="px-panel sp-post"><div class="sp-hd"><h3>${Html.esc(p.title || '')}</h3>${format ? `<span class="px-tag plain">${Html.esc(format.title)}</span>` : ''}${Html.badge(p.flag)}${Html.copy(`#${id}`)}</div>
<div class="sp-txt" id="${id}">${text.split('\n').map((line) => (line.trim() ? `<p>${this.text.inline(line)}</p>` : '')).join('')}</div>${this.quotes.sources(p.quoteRefs, pageId)}</article>`;
      }).join('')}</section>` : '';
    }
  }

  // Copy a Website plan frame reuses instead of repeating: "<pageId>" is its statement, "wb-sales <part>" is a sales-page part.
  class SavedCopy {
    constructor(store) { this.store = store; this.biz = store.businessInfo(); }

    get(ref) {
      const [pid, part] = String(ref || '').split(' '), d = this.store.getPage(pid);
      if (!d) return {};
      if (!part) return { p: (d.statement || {}).text };
      const l = d.landing || {}, v = l[part], o = Html.obj(v) ? v : {}, f = (x) => (this.biz.ready() ? this.biz.fill(x) : x);
      if (part === 'headline') return { h: f(l.headline), p: f(l.subhead) };
      if (part === 'faq') {
        const items = SalesWireframe.answeredFaq(l.faq, this.biz).map((x) => ({ t: x.question, p: x.answer }));
        return items.length ? { h: 'Common questions', items } : { items: [] };
      }
      if (part === 'form') return { form: Html.arr(o.fields).filter(Html.obj).map((x) => x.label), button: (l.cta || {}).button };
      const it = (x) => {
        const item = Html.obj(x) ? x : {};
        return item.question ? { t: f(item.question), p: f(item.answer) || 'Answer to add' } : item.name ? { t: f(item.name), p: f(item.description) } : item.aside ? { t: f(item.text), p: f(item.aside) } : f(item.text || x);
      };
      const paragraphs = Html.arr(o.paragraphs).filter((x) => x != null).map((x) => Html.obj(x) ? x.text : x);
      const items = Html.arr(Array.isArray(v) ? v : o.items || o.steps || o.perfectFor || o.imagine).filter((x) => x != null);
      return { h: f(o.subhead || o.name), p: [o.tagline, ...paragraphs, o.result, o.signoff, o.from].filter(Boolean).map(f), q: Html.arr(o.pullQuotes).filter(Html.obj).map((x) => ({ i: f(x.intro), t: f(x.text), w: f(x.who) })), items: items.map(it) };
    }
  }

  // Website plan pages (wb-*): the blurb, the owner's page as a full-length browser-frame wireframe, then what each section does.
  class WebsitePlan {
    static IDS = 'wb-home wb-results wb-sales wb-policies wb-contact wb-services wb-about wb-team'.split(' ');
    static NAV = 'Home Services Results About Team Contact'.split(' ');
    static HAVE = { true: ['ok', 'You have it'], false: ['bad', 'You need it'], null: ['warn', 'Check if you have it'] };
    static LANDING_BEATS = {
      headline: ['headline', 'subhead', 'cta'], opener: ['opener'], cost: ['cost'], 'market-gap': ['marketGap'],
      'better-way': ['betterWay'], clarity: ['clarity'], benefits: ['benefits'], 'offer-1': ['valueStack'],
      features: ['features'], plan: ['plan'], 'offer-2': ['valueStack'], guarantee: ['guarantee'], urgency: ['urgency'],
      faq: ['faq'], letter: ['letter'], 'offer-final': ['valueStack', 'cta', 'form']
    };

    constructor(r, data) { this.r = r; this.d = data; this.biz = r.store.businessInfo(); this.copy = new SavedCopy(r.store); this.salesWireframe = null; }

    t(v) { return this.r.text.inline(v); }
    cards(list) { return list.length ? `<div class="px-cards">${list.map((x) => `<div class="px-card">${Html.obj(x) ? `<h3>${this.t(x.t)}</h3><p>${this.t(x.p)}</p>` : `<p>${this.t(x)}</p>`}</div>`).join('')}</div>` : ''; }
    rows(list) { return list.filter((x) => x[1]).map((x) => `<div><dt>${x[0]}</dt><dd>${x[1]}</dd></div>`).join(''); }

    render() {
      const d = this.d, secs = Html.arr(d.sections).filter(Html.obj), b = this.biz, ph = b.get('phone');
      const salesData = d.id === 'wb-sales' && Html.obj(d.landing) ? d.landing : null;
      this.salesWireframe = salesData ? new SalesWireframe(this.r.store) : null;
      const page = this.salesWireframe ? this.salesWireframe.render(salesData, secs) : secs.map((s, i) => this.sec(s, i)).join('');
      const frame = `<div class="px-panel wb-frame"><div class="wb-bar"><i></i><i></i><i></i><span>${Html.esc((Html.hostOf(b.url('website')) || 'yourbusiness.com') + (d.path || '/'))}</span></div>
<div class="wb-nav"><b>${Html.esc(b.get('name') || 'Your business')}</b><span>${WebsitePlan.NAV.map((n, i) => `<i${WebsitePlan.IDS.indexOf(d.id) === [0, 5, 1, 6, 7, 4][i] ? ' class="on"' : ''}>${n}</i>`).join('')}</span><a href="${Html.esc(b.tel())}">${Html.esc(ph || 'Your phone')}</a></div>${page}</div>`;
      const laws = Html.arr(d.laws).filter(Html.obj);
      return `${d.blurb ? `<section class="rp-ess"><div class="px-eyebrow">Step 1 · Your website plan</div><p>${this.t(d.blurb)}</p></section>` : ''}
<section class="px-sec">${Html.hd('Your page, section by section', 'A wireframe with your own copy. Each grey box is a real photo you add.')}${frame}</section>
<section class="px-sec">${Html.hd('What each section does', 'What it is, why it’s there, what your copy says and where it came from.')}<div class="px-panel px-blk"><ol class="px-li">${secs.map((s, i) => this.part(s, i)).join('')}</ol></div></section>
${salesData ? this.beforePublish(salesData) : ''}
${laws.length ? `<section class="px-sec">${Html.hd('The laws you’re under', 'Only where your business is based, never where your visitors are.')}<div class="px-panel px-blk"><dl class="px-fl">${this.rows(laws.map((x) => [Html.esc(x.t), this.t(x.p)]))}</dl></div>
<div class="px-note">${Html.icon('warn')}<span><b>This is not legal advice.</b> It shows what each page is for. Ask a lawyer where you are to confirm what applies to you.</span></div></section>` : ''}`;
    }

    beforePublish(landing) {
      const items = Html.arr(landing.beforePublish).map((x) => String(x || '').trim()).filter(Boolean);
      const note = String(landing.connectNote || '').trim();
      if (!items.length && !note) return '';
      return `<section class="px-sec">${Html.hd('Before you publish')}<div class="px-panel px-blk">${items.length ? `<ul class="px-li">${items.map((item) => `<li><p>${this.t(item)}</p></li>`).join('')}</ul>` : ''}${note ? `<div class="px-note">${Html.icon('warn')}<span>${this.t(note)}</span></div>` : ''}</div></section>`;
    }

    sec(s, i) {
      const own = Html.obj(s.frame) ? s.frame : {}, f = Object.assign(this.copy.get(own.reuse), ...Object.keys(own).filter((k) => own[k]).map((k) => ({ [k]: own[k] })));
      const btn = [f.button && `<span class="px-btn pri sm">${Html.esc(f.button)}</span>`, f.tel && `<a class="px-btn sm" href="${Html.esc(this.biz.tel())}">Call ${Html.esc(this.biz.get('phone') || 'your number')}</a>`].filter(Boolean).join(' ');
      return `<div class="wb-s" id="wb-${Html.esc(s.id)}"><span class="px-eyebrow">${i + 1} · ${Html.esc(s.name)}</span>${f.h ? `<h3>${this.t(f.h)}</h3>` : ''}${[].concat(f.p || []).map((p) => `<p>${this.t(p)}</p>`).join('')}${Html.arr(f.q).map((x) => `${x.i ? `<p>${this.t(x.i)}</p>` : ''}<blockquote>${this.t(x.t)}${x.w ? ` <cite>${this.t(x.w)}</cite>` : ''}</blockquote>`).join('')}${this.cards(Html.arr(f.items))}
${Html.arr(f.photo).map((x) => `<div class="wb-ph">Real photo: ${Html.esc(x)}</div>`).join('')}${Html.arr(f.form).map((x) => `<label class="wb-in">${Html.esc(x)}<i class="wb-ph"></i></label>`).join('')}${btn ? `<p>${btn}</p>` : ''}</div>`;
    }

    landingQuoteRefs(section) {
      const refs = Html.arr(section.quoteRefs).slice();
      const keys = WebsitePlan.LANDING_BEATS[String(section.id)] || [String(section.id)];
      keys.forEach((key) => this.collectQuoteRefs(this.d.landing && this.d.landing[key], refs));
      if (String(section.id) === 'clarity') this.collectQuoteRefs(this.d.landing && this.d.landing.betterWay && this.d.landing.betterWay.imagine, refs);
      return [...new Set(refs.map((ref) => String(ref || '').trim()).filter(Boolean))];
    }

    collectQuoteRefs(value, refs) {
      if (Array.isArray(value)) { value.forEach((item) => this.collectQuoteRefs(item, refs)); return; }
      if (!Html.obj(value)) return;
      Html.arr(value.quoteRefs).forEach((ref) => refs.push(ref));
      if (value.quoteRef) refs.push(value.quoteRef);
      Object.entries(value).forEach(([key, item]) => {
        if (key !== 'quoteRefs' && key !== 'quoteRef') this.collectQuoteRefs(item, refs);
      });
    }

    quoteTrace(section) {
      if (this.d.id !== 'wb-sales') return this.r.quotes.sources(Html.arr(section.from).filter((ref) => /\s/.test(ref)), this.d.id);
      const refs = [...new Set([...Html.arr(section.from).filter((ref) => /\s/.test(ref)), ...this.landingQuoteRefs(section)])];
      return this.r.quotes.sources(refs, this.d.id) || '<span class="px-tag warn">No buyer quote: your claim, confirm it</span>';
    }

    part(s, i) {
      const from = Html.arr(s.from), ids = from.filter((x) => !/\s/.test(x)).concat(s.frame && s.frame.reuse ? s.frame.reuse.split(' ')[0] : []);
      const links = [...new Set(ids)].map((id) => this.r.store.pageMeta(id)).filter(Boolean).map((p) => `<a class="px-chip" href="${p.file}">${Html.esc(p.title)}</a>`).join(' ');
      const checks = Html.arr(s.checklist).filter(Html.obj).map((c) => { const [k, l] = WebsitePlan.HAVE[typeof c.have === 'boolean' ? c.have : null]; return `<li><div class="px-li-hd"><b>${this.t(c.t)}</b><span class="px-tag ${k}">${l}</span></div><p>${this.t(c.p)}</p></li>`; }).join('');
      const choices = Html.arr(s.choices).filter(Html.obj);
      const hasSalesAnchor = !this.salesWireframe || this.salesWireframe.renderedBeats.has(String(s.id));
      const jump = hasSalesAnchor ? `<a href="#wb-${Html.esc(s.id)}">See it in the page ↑</a>` : '';
      return `<li><div class="px-li-hd"><b>${i + 1} · ${Html.esc(s.name)}</b>${jump}</div><dl class="px-fl">${this.rows([['What it is', s.what], ['Why it’s there', s.why], ['Your copy says', s.says], ['You provide', s.owner], ['Site-wide rule', s.rule]].map(([k, v]) => [k, v && this.t(v)]).concat([['Where it came from', links]]))}</dl>
${choices.length ? `<p class="px-eyebrow">Pick one you can honor</p>${this.cards(choices)}` : ''}${checks ? `<ul class="px-li">${checks}</ul>` : ''}${this.quoteTrace(s)}</li>`;
    }
  }

  // Website build-out overview: the five visitor questions in order, trust behind all of them, then the three steps.
  class WebsiteOverview {
    static Q = [['What is it?', 'A plain headline, a get-started button, your phone in the top menu.'], ['How does it work?', 'A case study or your method: the pain, what they want, what makes you different.'],
      ['Does it get results, and will it for me?', 'Results from customers like this visitor.'], ['How do I get started?', 'Three easy steps, ending with life after.'], ['Is there a guarantee?', 'A promise you can keep that takes the risk off them.']];
    static STEPS = [['Plan', 'Every page your site needs, from your research.', 'wb-home'], ['Assessment', 'Run /website-audit to check your site against the plan.', 'wb-audit'], ['Implementation', 'Every gap as a step you can tick off.', 'wb-implement']];

    constructor(layout) { this.layout = layout; }

    render(page) {
      return `<section class="rp-ess"><p>${Html.esc(page.summary)}</p></section>
<section class="px-sec">${Html.hd('The five questions, in order', 'Your homepage answers one per section, top to bottom.')}<div class="px-panel px-blk"><ol class="px-steps">${WebsiteOverview.Q.map(([q, a], i) => `<li><em>${i + 1}</em><div><b>${q}</b><p>${a}</p></div></li>`).join('')}</ol></div>
<div class="px-note">${Html.icon('warn')}<span><b>Trust is behind every one.</b> It isn’t a section: plain, honest words, real photos of real people and a feedback form earn it on every page.</span></div></section>
<section class="px-sec">${Html.hd('Three steps')}<div class="px-cards">${WebsiteOverview.STEPS.map(([t, p, id], i) => `<a class="px-card" href="${this.layout.href(id)}"><h3>Step ${i + 1} · ${t}</h3><p>${p}</p></a>`).join('')}</div></section>`;
    }
  }

  // Local calendar dates as "YYYY-MM-DD" strings; weeks start on Monday.
  class Day {
    static iso(d) { return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; }
    static today() { return Day.iso(new Date()); }
    // The page's own clock: the device date, or the data's built/today date when that is later.
    static at(d) { return [Day.today(), d && d.built, d && d.today].filter((x) => /^\d{4}-\d{2}-\d{2}$/.test(x || '')).sort().pop(); }
    static of(s) { return new Date(`${s}T12:00:00`); }
    static add(s, n) { const d = Day.of(s); d.setDate(d.getDate() + n); return Day.iso(d); }
    static monday(s) { return Day.add(s, -((Day.of(s).getDay() + 6) % 7)); }
    static wd(s) { return ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][Day.of(s).getDay()]; }
    static short(s) { return `${Day.wd(s)} ${Html.MONTHS[+s.slice(5, 7) - 1].slice(0, 3)} ${+s.slice(8, 10)}`; }
    static month(m) { return `${Html.MONTHS[+m.slice(5, 7) - 1] || ''} ${m.slice(0, 4)}`; }
  }

  // Social Media pages: places, posts and scripts with Copy, plus the calendar and tracker.
  class SocialRenderer {
    static TOOLS = {
      'sm-calendar': `<div class="px-seg" data-cal-view role="group" aria-label="View"><button data-v="month" aria-pressed="true">Month</button><button data-v="week">Week</button></div><button class="px-btn sm" data-print>${Html.icon('print')}Print</button>`,
      'sm-tracker': `<a class="px-btn sm" href="social-calendar.html">Calendar</a><button class="px-btn sm" data-print>${Html.icon('print')}Print worksheet</button>`
    };

    constructor(r) { this.r = r; this.store = r.store; this.text = r.text; }

    render(pageId, data) {
      if (pageId === 'sm-places') return this.places(data.places, pageId);
      if (SOCIAL.kinds[pageId]) return `${this.posts(data.posts, pageId)}${this.authorSections(pageId)}`;
      if (pageId === 'sm-calendar') return new CalendarView(this, data, Day.at(data)).render();
      if (pageId === 'sm-tracker') return new TrackerView(this, data, Day.at(data)).render();
      return '';
    }

    list(v) { return Array.isArray(v) ? v.filter((x) => Html.obj(x)) : []; }

    // The tracker notice: a neutral note, the About Praxeic AI Employees link and the Google Sheets tracker copy link (0.9.1).
    notice() {
      return `<aside class="sc-note tracker-notice"><span>${Html.esc(SITE_LINKS.notice)} <a href="${SITE_LINKS.offer.href}"${Html.EXT}>${Html.esc(SITE_LINKS.offer.text)} →</a></span><span class="tracker-sheet">${Html.esc(SITE_LINKS.sheet.label)} <a href="${SITE_LINKS.sheet.href}"${Html.EXT}>${Html.esc(SITE_LINKS.sheet.text)}</a></span></aside>`;
    }

    places(places, pageId) {
      const rows = (p) => [['Size', p.size], ['Activity', p.activity], ['Self-promotion rules', p.rules], ['Posts that fit', Html.arr(p.fits).map((k) => SOCIAL.labels[k] || k).join(', ')], ['Move them to your audience', p.move], ['Checked', p.checked]]
        .filter((x) => String(x[1] || '').trim()).map((x) => `<div><dt>${x[0]}</dt><dd>${this.text.inline(x[1])}</dd></div>`).join('');
      const cards = this.list(places).map((p) => {
        const url = Html.safeUrl(p.url);
        return `<article class="px-panel sp-post" id="${Html.esc(p.id || '')}"><div class="sp-hd"><h3>${Html.esc(p.name || '')}</h3><span class="px-tag plain">${Html.esc(p.platform || '')}</span>${p.status ? `<span class="px-tag${/^Active/.test(p.status) ? ' ok' : ''}">${Html.esc(p.status)}</span>` : ''}${Html.badge(p.flag)}</div>
${url ? `<p class="px-links"><a href="${Html.esc(url)}"${Html.EXT}>${Html.esc(Html.hostOf(url) + url.replace(/^https?:\/\/[^/]+/, ''))}</a></p>` : ''}<dl class="px-fl">${rows(p)}</dl>${this.r.quotes.sources(p.quoteRefs, pageId)}</article>`;
      }).join('');
      return cards ? `<section class="px-sec">${Html.hd('The places')}${cards}</section>` : '';
    }

    posts(posts, pageId) {
      const cards = this.list(posts).map((p) => {
        const id = Html.esc(p.id || ''), meta = [['Where', p.where], ['Image', p.image]].filter((x) => String(x[1] || '').trim()).map((x) => `<span><b>${x[0]}</b> ${this.text.inline(x[1])}</span>`).join('') +
          (p.next ? `<span><b>Then post</b> <a href="#${Html.esc(p.next)}">${Html.esc(p.next)}</a></span>` : '');
        return `<article class="px-panel sp-post" id="${id}"><div class="sp-hd"><h3><code>${id}</code>${Html.esc(p.title || '')}</h3><span class="px-tag plain">${Html.esc(SOCIAL.labels[p.kind] || p.kind || '')}</span>${Html.badge(p.flag)}${Html.copy(`#t-${id}`)}</div>
${meta ? `<p class="sp-meta">${meta}</p>` : ''}<div class="sp-txt" id="t-${id}">${String(p.text || '').split('\n').map((l) => (l.trim() ? `<p>${this.text.inline(l)}</p>` : '')).join('')}</div>${this.r.quotes.sources(p.quoteRefs, pageId)}</article>`;
      }).join('');
      return cards ? `<section class="px-sec"><div class="px-sec-hd"><h2 class="px-h2">${pageId === 'sm-scripts' ? 'The scripts' : 'The posts'}</h2></div>${cards}</section>` : '';
    }

    // Copy-ready formats belong only to the matching built social page; scripts teach the method used in the DM skeleton.
    authorSections(pageId) {
      if (pageId === 'sm-group-posts' || pageId === 'sm-profile-posts') return this.postTemplateSection(pageId);
      return pageId === 'sm-scripts' ? this.spinGuide() : '';
    }

    postTemplateSection(pageId) {
      const group = pageId === 'sm-group-posts';
      const templates = group ? [
        {
          id: 'tpl-booster', format: 'Booster',
          reminder: 'No pitch or links inside groups; no offers. Booster today → Value tomorrow.',
          text: 'True or false: [common belief about getting the result] is the best way to [goal]?\nPhoto cue: [a relevant, non-promotional detail or scene].'
        },
        {
          id: 'tpl-value', format: 'Value',
          reminder: 'Use the customer’s words, share one useful step, and keep it link- and offer-free. Booster today → Value tomorrow.',
          text: 'You said, “[customer’s words about the myth or pain].”\nTry this one useful step: [specific action or short checklist].\nWhat have you tried so far?'
        }
      ] : [
        {
          id: 'tpl-solution', format: 'Solution',
          reminder: 'Open with work, result, or offer — never pain; no booking links.',
          text: 'I’m working on [specific work or mechanism] by [how you do it].\nUnlike [common approach], I [what makes this approach different].\nPhoto cue: [show the work, tool, or useful detail].'
        },
        {
          id: 'tpl-results', format: 'Results',
          reminder: 'Open with work, result, or offer — never pain; no booking links.',
          text: '[Permission-safe customer description] reached [real outcome or milestone].\nWhat changed: [specific action or mechanism] led to [verifiable result].\nIt’s a good reminder that [soft, reflective takeaway].'
        },
        {
          id: 'tpl-offer', format: 'Offer',
          reminder: 'Open with work, result, or offer — never pain; no booking links. Lead with the offer or open spots; end with Comment [WORD] or message me.',
          text: '[Offer name] has [number] spots open for [time period].\nIt’s for [who it is for] and helps you [key promise]. [State only a real guarantee, if offered.]\nComment [WORD] or message me and I’ll send the details.'
        }
      ];
      const cards = templates.map((template) => `<article class="px-panel sp-post"><div class="sp-hd"><h3>${template.format}</h3><span class="px-tag plain">${template.format}</span>${Html.copy(`#${template.id}`)}</div>
<p class="sp-meta"><span><b>Rule</b> ${Html.esc(template.reminder)}</span></p><div class="sp-txt" id="${template.id}">${template.text.split('\n').map((line) => `<p>${Html.esc(line)}</p>`).join('')}</div></article>`).join('');
      return `<section class="px-sec">${Html.hd('Write your own', 'Post format templates')}${cards}</section>`;
    }

    spinGuide() {
      const stages = [
        ['Situation', 'Understand what they do now before suggesting a change.', 'Listen for their current process, goals, and constraints.', 'What are you using today for [task]?'],
        ['Pain / Problem', 'Let them name a difficulty in their own words; don’t insert one for them.', 'Listen for friction, gaps, or something they wish worked better.', 'What part of [current approach] is hardest?'],
        ['Implication', 'Explore why the difficulty matters, one gentle question at a time.', 'Listen for effects on time, cost, confidence, or the result they want.', 'When [problem] happens, what does it make harder?'],
        ['Need-payoff', 'Help them describe what a useful improvement would mean to them.', 'Listen for the change they value and how they would notice it.', 'If [change] worked, what would that make possible?'],
        ['Close (hand-booked call)', 'Invite a specific phone call after they have described a useful change; book it yourself, never with a link.', 'Listen for whether they are ready and which day and time they agree to; accept a no or not-now.', 'Would [day] at [clock time] work for a [duration]-minute phone call about [their goal]?']
      ];
      const stageCards = stages.map((stage, index) => `<article class="px-panel sp-post"><div class="sp-hd"><h3>${stage[0]}</h3><span class="px-tag plain">${index === stages.length - 1 ? 'Hand-booked close' : 'SPIN stage'}</span></div><div class="sp-txt"><p><b>What it does:</b> ${stage[1]}</p><p><b>Listen for:</b> ${stage[2]}</p><p><b>Example question:</b> ${stage[3]}</p></div></article>`).join('');
      const script = [
        'Situation: What are you doing now to [goal]?',
        'Or: What does [current approach] look like today?',
        '(wait for their reply)',
        '',
        'Pain: What part of [current approach] is hardest?',
        'Or: Where does it get stuck?',
        '(wait for their reply)',
        '',
        'Implication: When [problem] happens, what does it make harder?',
        'Or: If it stays this way, what becomes harder?',
        '(wait for their reply)',
        '',
        'Need: If [change] worked, what would that make possible?',
        'Or: What would improve first?',
        '(wait for their reply)',
        '',
        'Close: Would [day] at [clock time] work for a [duration]-minute phone call about [their goal]? I’ll add it to my calendar.'
      ].join('\n');
      return `<section class="px-sec" aria-labelledby="spin-method"><div class="px-sec-hd"><div><h2 class="px-h2" id="spin-method">Learn the SPIN method</h2><p>SPIN leads to calls by helping the other person describe a problem, why it matters, and the change they want—not by pitching. When a call makes sense, invite them to one concrete day and time and book it yourself; no booking link.</p></div></div>
<div class="px-panel sp-post"><div class="sp-hd"><h3>Keep the conversation human</h3><span class="px-tag plain">DM rules</span></div><div class="sp-txt"><p>Send one short question per message, then wait for their reply. If you offer an “Or” line, use it instead of the first question—never ask both.</p><p>Mirror their exact words before moving to the next letter.</p><p>Stay curious; this is a conversation, not an interrogation.</p><p>Never drop a booking link. If it fits, agree a day and clock time and add the call to your own calendar.</p></div></div>
${stageCards}<article class="px-panel sp-post"><div class="sp-hd"><h3>SPIN DM skeleton</h3><span class="px-tag plain">Copyable template</span>${Html.copy('#tpl-spin')}</div><p class="sp-meta"><span><b>Use</b> Ask one question, wait, then mirror their words before the next stage. The close is hand-booked; never send a booking link.</span></p><div class="sp-txt" id="tpl-spin">${script.split('\n').map((line) => line ? `<p>${Html.esc(line)}</p>` : '<p><br></p>').join('')}</div></article></section>`;
    }

    // "sm-group-posts G01" -> the post, its page file and whether it is a group or profile post.
    entry(ref) {
      const [pageId, id] = String(ref || '').trim().split(/\s+/), meta = this.store.pageMeta(pageId);
      const post = this.list((this.store.getPage(pageId) || {}).posts).find((p) => p.id === id) || {};
      return { id: id || String(ref || ''), file: meta ? `${meta.file}#${id}` : '', grp: pageId === 'sm-group-posts', title: post.title || '', kind: SOCIAL.labels[post.kind] || post.kind || '' };
    }

    link(e) { return e.file ? `<a class="sc-ttl" href="${e.file}"><code>${Html.esc(e.id)}</code>${Html.esc(e.title)}</a>` : `<span class="sc-ttl">${Html.esc(e.id)}</span>`; }
  }

  // Browser storage that never throws: blocked or full localStorage just means ticks last for this visit.
  class SafeJson {
    constructor(s) { this.s = s; }
    get(k) { try { const v = JSON.parse(this.s.getItem(k)); return Html.obj(v) ? v : {}; } catch (e) { return {}; } }
    set(k, v) { try { this.s.setItem(k, JSON.stringify(v)); } catch (e) { /* private mode */ } }
  }

  // The key number of a daily-rhythm line ("3 to 5", "up to 100", "90-second", "One post a day"); clock times ("at 2", "2pm") never count.
  // rest: the words after a leading number ("1 to 2 profile posts" -> "profile posts"), else the whole line.
  class KeyNumber {
    static RE = /(up to |under )?(?<!\bat )\b(\d+)(?:\s?(?:to|–|-(?=\d))\s?(\d+)\b|-(min|sec)\w*)?(?![\d:]|\s?[ap]\.?m\b)|\b(one|two)\b(?= (?:\w+ ){0,2}?(?:a|per|each|every) day\b)|^daily\b/i;
    constructor(t) {
      const m = /\d\s?\+\s?\d/.test(t) ? null : KeyNumber.RE.exec(t);
      this.html = m ? `<span class="sg-num">${m[1] && m[2] ? `<em>${m[1].trim()}</em>` : ''}${m[5] ? (/one/i.test(m[5]) ? 1 : 2) : m[2] ? m[2] + (m[3] ? '–' + m[3] : m[4] ? ` ${m[4]}` : '') : 'Daily'}</span>` : '';
      this.rest = m && !m.index ? t.slice(m[0].length).trim() : t;
    }
  }

  // The Social strategy page (approved mockup, Dec 31 2026). Titles and helper pages: SOCIAL.plan. Step ticks: data plan.steps[].done
  // plus a browser overlay (px-sg, by step id or position); daily rhythm ticks last one day (px-sg-day, by a hash of the line).
  class SocialStrategyPage {
    // Method copy per step, the same for every business: [path word, unit after the step's key, summary, stage].
    static M = {
      S1: ['Join', 'groups', 'Go where they already gather, and read each group’s pinned rules before you post.', 0],
      S2: ['Post', 'post a day, per group', 'The booster gets people arguing in the comments; the value post unpacks the real answer.', 1],
      S3: ['Connect', 'requests or follows a day', 'Across all platforms, always from your personal profile.', 1],
      S4: ['Share', 'profile posts a day', 'A solution, results or offer post. Open with what you’re working on, a result or the offer, never the pain.', 1],
      S5: ['Talk', 'new conversations a day', 'Only with people you’ve already friended. Open with a short friendly line, not a pitch.', 1],
      S6: ['Book', 'phone call, booked by hand', 'Ask one or two questions until the pain surfaces, then suggest a specific day and time by phone.', 2],
      S7: ['Prepare', 'video before the call', 'They watch it first, so the call is about them and not an explainer.', 2]
    };
    static RULES = [['Never pitch inside a group', 'Groups usually ban offers, and most ban links and self-promotion.'], ['Never send a booking link', 'No booking page, no scheduling link. Agree a time and put it in your own calendar.'],
      ['Personal profile, never a business page', 'Pages get almost no reach.'], ['Only message people you’ve friended', 'A group that forbids DMs is off-limits.']];

    constructor(r, d) {
      const b = Html.arr(d.blocks).filter(Html.obj), l = b.filter((x) => x.type === 'list');
      const it = Html.arr((l.find((x) => /rhythm/i.test(x.heading)) || l[0] || {}).items).map((i) => String(Html.obj(i) ? i.text || '' : i || '').trim()).filter(Boolean);
      Object.assign(this, { r, d, L: r.layout, over: {}, day: {}, au: SocialAuditPage.of(r.store), T: b.find((x) => x.type === 'table' && Html.arr(x.rows).length), A: it.filter((x) => /\bahead\b|before you start/i.test(x)) });
      this.R = it.filter((x) => !this.A.includes(x));
      // Each step: { s: data step, c: method copy, t: title, p: helper page, k: key html, u: unit, id: tick key, a: anchor }. The key is only the step's
      // own optional key (unit overrides c[1]); it is never read from the step text, and no key shows no number and no unit.
      this.S = Html.arr(d.plan && d.plan.steps).filter(Html.obj).map((s, i) => {
        const p = SOCIAL.plan.find((x) => x[0] === s.id) || [], c = SocialStrategyPage.M[s.id] || ['', '', '', +!!i], k = this.val(s.key);
        return { s, c, t: p[1] || `Step ${i + 1}`, p: this.L.meta(p[2]), k: k && `<span class="sg-num">${Html.esc(k).replace(/^(\D+?)\s+(?=\d)/, '<em>$1</em>')}</span>`, u: k && Html.esc(this.val(s.unit) || c[1]), id: this.val(s.id) || `#${i + 1}`, a: `step-${Html.slug(s.id || i + 1)}` };
      });
    }

    sec(id, h, sub, side, body) { return `<section class="px-sec" aria-labelledby="sg-${id}">${Html.hd(h, sub, side, `sg-${id}`)}${body}</section>`; }
    ck(l) { return `<button class="px-ck" type="button" role="checkbox" aria-checked="false" aria-label="${Html.esc(l)}"><svg viewBox="0 0 16 16"><path d="M3.5 8.5l3 3 6-7"/></svg></button>`; }
    // A label over the plan path, spanning grid columns a up to z; every label after the first gets a divider.
    lab(t, a, z) { return `<li class="sg-l px-eyebrow${a > 1 ? ' r' : ''}" style="grid-column:${a}/${z}">${t}</li>`; }
    chip(p, l) { return p ? `<a class="px-chip" href="${p.file}">${Html.icon('open')}${l || p.title}</a> ` : ''; }
    // A step is ticked by its data, or because the latest audit found it Doing; the owner's px-sg tick or untick wins.
    base(x) { return x.s.done === true || Boolean(this.au && this.au.by[x.s.id] === 'doing'); }
    on(x) { return x.id in this.over ? Boolean(this.over[x.id]) : this.base(x); }
    val(v) { return typeof v === 'string' || Number.isFinite(v) ? String(v).trim() : ''; }
    // A rhythm line's tick key: a hash of its text, so ticks stay on their line when lines move.
    hash(t) { let h = 5381; for (const c of t) h = h * 33 ^ c.codePointAt(0); return `h${(h >>> 0).toString(36)}`; }

    // The page body; mount() paints the ticks, the ring and the counts into it.
    render(id) {
      const E = Html.esc, L = this.L, t = this.r.text, D = this.d, s = D.statement, f = String(Html.obj(s) ? s.text || '' : s || '').trim(), S = this.S, a = S.length, T = this.T, R = this.R, w = ',one,two,three,four,five,six,seven,eight,nine,ten'.split(',')[a] || a;
      const cols = T && Html.arr(T.columns), notes = Html.arr(D.notes).filter((x) => String(x || '').trim()).map((x) => /^([^:.;]{3,40}):\s+([\s\S]+)$/.exec(x) || [0, '', x]);
      const ideas = Html.arr(D.explore).map((x) => (Html.obj(x) ? x.text : x)).filter((x) => String(x || '').trim()), one = ideas[1] ? 'Ideas' : 'Idea';
      return `${L.crumb(id)}<header class="ip-hd sg-hd"><div><h1 class="px-h1">${E(L.meta(id).title)}</h1><p class="px-q">${E(L.meta(id).question)}</p><p class="sg-lead">Go where your audience already is, help them for free, and move the people who engage into real conversations.</p>${f ? `<details class="px-src sg-more"><summary>Read the full strategy</summary><p>${t.inline(f)}</p><p><span class="px-tag plain">The method, not evidence</span></p></details>` : ''}</div>${a ? '<div class="px-panel ip-sum" data-sg></div>' : ''}</header>
${a ? this.sec('path', 'From group to booked call', `<span class="sg-w">${w}</span> step${a > 1 ? 's' : ''}, with the number to aim for where there is one.`, '', `<ol class="px-panel sg-path" style="grid-template-columns:repeat(${a},1fr)">${S.map((x, i) => {
        let e = i; while (S[e + 1] && S[e + 1].c[3] === x.c[3]) e += 1;
        return `${i && S[i - 1].c[3] === x.c[3] ? '' : this.lab(['Set up', 'Every day', 'When they’re ready'][x.c[3]], i + 1, e + 2)}<li style="grid-area:2/${i + 1}"><a href="#${x.a}"><i>${i + 1}</i><strong>${E(x.c[0] || x.t)}</strong>${x.k}${x.u ? `<small>${x.u}</small>` : ''}</a></li>`;
      }).join('')}</ol>`) : ''}
${R.length + this.A.length ? this.sec('day', 'Your daily rhythm', 'Work through these today. The ticks clear every morning.', R.length ? '<span class="px-tag plain px-n" data-sg-dn></span>' : '', `${R.length ? `<ul class="px-panel sg-day">${R.map((x) => { const k = new KeyNumber(x); return `<li data-k="${this.hash(x)}">${this.ck(x)}${k.html || '<span></span>'}<span>${t.inline(k.rest)}</span></li>`; }).join('')}</ul>` : ''}${this.A.map((x) => `<div class="dy-later sg-ahead"><svg class="px-ic" viewBox="0 0 24 24"><path d="M4 20h4L19 9l-4-4L4 16zM13 7l4 4"/></svg><span>${t.inline(x)}</span><a class="px-btn sm" href="${L.href('daily')}">Open today’s list</a></div>`).join('')}`) : ''}
${a ? this.sec('steps', a > 1 ? `The ${w} steps` : 'The step', 'Tick one off when it’s up and running, or tell your AI and it ticks it for you.', '<span class="px-tag plain px-n" data-sg-c></span>', `<ol class="px-panel ip-steps">${S.map((x, i) => `<li><div class="ip-st sg-st" id="${x.a}">${this.ck(x.t)}<div><b>${i + 1}. ${E(x.t)}</b>${x.c[2] ? `<p>${x.c[2]}</p>` : ''}${this.au && this.au.by[x.s.id] === 'doing' ? `<p class="sa-un">Your audit on ${Html.esc(Html.date(this.au.on))} found this running. Not yet? Untick it. <a href="social-audit.html">See the audit</a></p>` : ''}${x.s.text ? `<details class="px-src sg-more"><summary>How to do it</summary><p>${t.inline(x.s.text).replace(/https?:\/\/[^\s<]*[\w/]/g, (u) => `<a href="${u}"${Html.EXT}>${u}</a>`)}</p></details>` : ''}</div><div class="c">${this.chip(x.p)}${x.s.id === 'S7' ? this.chip(L.meta('wb-sales'), 'Your sales page') : ''}</div>${x.k ? `<span class="t">${x.k}${x.u}</span>` : ''}</div></li>`).join('')}</ol>`) : ''}
${T ? this.sec('plat', 'Per-platform plan', 'Same method everywhere. What changes is where they gather and how you reach out.', '', `<div class="px-panel"><table class="sg-tb"><thead><tr>${cols.map((x) => `<th class="px-eyebrow">${E(x)}</th>`).join('')}</tr></thead><tbody>${T.rows.filter(Array.isArray).map((r) => `<tr><th>${t.inline(r[0])}</th>${r.slice(1).map((x, i) => `<td data-l="${E(cols[i + 1] || '')}">${this.r.blocks.cell(x)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`) : ''}
${this.sec('rules', 'Rules to keep', 'These protect your accounts and your welcome in each group.', '', `<ul class="px-note sg-rules">${[...SocialStrategyPage.RULES, ...notes.map((m) => [m[1], m[1] ? m[2][0].toUpperCase() + m[2].slice(1) : m[2]])].map((r, i) => `<li><svg class="px-ic" viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5"/><path d="${i < 2 ? 'M6 6l12 12' : 'M8 12.5l2.7 2.7L16 9.5'}"/></svg><span><b>${E(r[0])}</b>${t.inline(r[1])}</span></li>`).join('')}</ul>`)}
${ideas.length ? `<div class="px-sec px-panel sg-idea"><span class="px-tag warn">${one} worth testing: not proven yet</span>${ideas.map((x) => `<p>${t.inline(x)}</p>`).join('')}</div>` : ''}${L.done(id)}`;
    }

    // After render: an older shell without plan.css gets it, saved ticks are painted, and ticks start working.
    mount(app, doc, storage, ui) {
      Object.assign(this, { app, ui, store: new SafeJson(storage) });
      this.over = this.store.get('px-sg');
      if (!doc.querySelector('[href$="plan.css"]')) doc.head.insertAdjacentHTML('beforeend', '<link rel="stylesheet" href="assets/plan.css">');
      app.addEventListener('click', (e) => this.click(e));
      this.paint();
    }

    today() { const t = Day.today(); if (this.day.on !== t) { this.day = this.store.get('px-sg-day'); if (this.day.on !== t) this.day = { on: t }; } return this.day; }

    click(e) {
      const b = e.target.closest('.sg-st .px-ck'), li = e.target.closest('.sg-day li'), d = this.today();
      if (b) {
        const x = this.S[[...this.app.querySelectorAll('.sg-st .px-ck')].indexOf(b)], v = !this.on(x);
        if (v === this.base(x)) delete this.over[x.id]; else this.over[x.id] = v;
        this.store.set('px-sg', this.over);
        if (v) this.ui.say(`Done · ${this.S.filter((y) => this.on(y)).length}/${this.S.length} steps`);
      } else if (li) { d[li.dataset.k] = !d[li.dataset.k]; this.store.set('px-sg-day', d); } else return;
      this.paint();
    }

    // Ticks, the 0/N ring, "Up next" and the counts, all from one place.
    paint() {
      // Up next: the audit's first open step when an audit exists, else the first open step.
      const S = this.S, a = S.length, on = S.map((x) => this.on(x)), n = on.filter(Boolean).length, o = Html.arr(this.au && this.au.o).map((id) => S.findIndex((y) => y.s.id === id)).filter((i) => i > -1 && !on[i]), x = o.length ? o[0] : on.indexOf(false), d = this.today(), q = (s, f) => this.app.querySelectorAll(s).forEach(f), set = (s, v) => q(s, (el) => { el.innerHTML = v; });
      let k = 0;
      q('.sg-st', (el, i) => { el.className = `ip-st sg-st${on[i] ? ' done' : ''}${i === x ? ' next' : ''}`; el.firstChild.setAttribute('aria-checked', on[i]); const u = el.querySelector('.sa-un'); if (u) u.hidden = !on[i]; });
      q('.sg-path a', (el, i) => el.classList.toggle('done', on[i]));
      q('.sg-day li', (el) => { const o = Boolean(d[el.dataset.k]); k += o; el.classList.toggle('done', o); el.firstChild.setAttribute('aria-checked', o); });
      set('[data-sg-c]', `${n} of ${a} done`); set('[data-sg-dn]', `${k} of ${this.R.length} today`);
      set('[data-sg]', `<span class="px-ring" style="--rp:${(n / a) * 100}"><span><b class="px-n">${n}/${a}</b><small>steps done</small></span></span><div><div class="px-eyebrow">${x < 0 ? 'All set up' : `${n ? 'Next, step' : 'Start with step'} ${x + 1}`}</div><b>${x < 0 ? 'Every step is done. Keep the daily rhythm going.' : Html.esc(S[x].t)}</b>${x < 0 ? '' : `<a href="#${S[x].a}">Go to the step ${Html.icon('arrow')}</a>`}</div>`);
    }
  }

  // The Social audit page (approved mockup, Dec 31 2026): data/sm-audit.js, from the owner's own screenshots and answers, scored against the
  // SOCIAL.plan steps. Steps and platforms with no evidence say "Not checked" and never show a number. history holds earlier runs, oldest
  // first ({ on, steps: { S1: state } }); the last one is compared with this run. Copy buttons use SiteUi's data-copy.
  class SocialAuditPage {
    // state: [tag tone, label, rank]; "no" is every state that is not doing, partly or not-yet.
    static T = { doing: ['ok', 'Doing', 2], partly: ['warn', 'Partly', 1], 'not-yet': ['bad', 'Not yet', 0], no: ['plain', 'Not checked'] };
    static st(v) { return /^(doing|partly|not-yet)$/.test(v) ? v : 'no'; }
    // The platform table's two columns.
    static C = ['What we saw', 'What to change'];

    // What the Social strategy page reads: each step's state, the audit date and its plan order.
    static of(store) {
      const d = store.getPage('sm-audit'), by = {};
      if (!Html.obj(d)) return null;
      Html.arr(d.steps).filter(Html.obj).forEach((s) => { by[s.id] = s.state; });
      return { by, on: (Html.obj(d.basis) && d.basis.on) || d.built, o: Html.arr(d.order) };
    }

    // The screenshot checklist ticks for this visit only.
    static mount(app) { app.addEventListener('click', (e) => { const b = e.target.closest('.sa-ask .px-ck'); if (b) b.setAttribute('aria-checked', b.getAttribute('aria-checked') !== 'true'); }); }

    constructor(r, d) {
      const o = SOCIAL.plan.map((p) => p[0]), by = {};
      Html.arr(d.steps).filter(Html.obj).forEach((s) => { by[s.id] = s; });
      Object.assign(this, { d, L: r.layout, G: SocialStrategyPage.prototype, b: Html.obj(d.basis) ? d.basis : {}, F: Html.arr(d.fixes).filter(Html.obj).slice(0, 3), H: Html.arr(d.history).filter((h) => Html.obj(h) && Html.obj(h.steps)) });
      this.S = SOCIAL.plan.map((p, i) => Object.assign({}, by[p[0]], { id: p[0], k: i + 1, t: p[1], v: SocialStrategyPage.M[p[0]][0], st: SocialAuditPage.st((by[p[0]] || {}).state) }));
      this.n = this.c(this.S.map((s) => s.st));
      // The plan order: the audit's order (known ids, once each), then any missing step; ticked steps first.
      const q = [...new Set(Html.arr(d.order).concat(o))].filter((id) => o.includes(id)).map((id) => this.S[o.indexOf(id)]);
      this.Q = q.filter((s) => s.st === 'doing').concat(q.filter((s) => s.st !== 'doing'));
    }

    c(a) { return a.filter((s) => s === 'doing').length; }
    // The first open step in audit order (the sidebar card and Up next).
    up() { return this.Q[this.n]; }
    day(v) { return Html.esc(Html.date(v).replace(/, \d+$/, '').replace(' ', '\u00a0')); }
    tag(s, p = '') { const t = SocialAuditPage.T[s]; return `<span class="px-tag ${t[0]}">${p}${t[1]}</span>`; }
    sec(id, h, sub, body, side) { return this.G.sec(id, h, sub, side, body); }
    ey(t) { return `<span class="px-eyebrow">${t}</span>`; }
    src(t) { t = this.G.val(t); return t && ` <span class="sa-src">${Html.esc(t)}</span>`; }
    basisLine() {
      const count = Number(this.b.screenshots), hasScreenshots = Number.isInteger(count) && count > 0;
      const basis = hasScreenshots ? `${count} screenshot${count === 1 ? '' : 's'}${this.b.answers ? ' and your answers' : ''}` : (this.b.answers ? 'your answers' : 'your screenshots');
      return `Based on ${basis}${this.b.on ? `, ${this.day(this.b.on)}` : ''}`;
    }

    // Escapes text and wraps the first match of each phrase (never overlapping) in <mark>.
    mark(t, a, c) {
      const r = [];
      let o = '', p = 0;
      t = this.G.val(t);
      Html.arr(a).forEach((w) => { w = this.G.val(w); const i = w ? t.indexOf(w) : -1; if (i > -1 && !r.some((x) => i < x[1] && x[0] < i + w.length)) r.push([i, i + w.length]); });
      r.sort((x, y) => x[0] - y[0]).forEach((x) => { o += `${Html.esc(t.slice(p, x[0]))}<mark${c}>${Html.esc(t.slice(...x))}</mark>`; p = x[1]; });
      return o + Html.esc(t.slice(p));
    }

    // Change since the last run: the count, each step that moved (only when both runs checked it), every run, the next date.
    since() {
      const h = this.H[this.H.length - 1], T = SocialAuditPage.T;
      if (!h) return '';
      const w = this.S.map((s) => SocialAuditPage.st(h.steps[s.id])), p = this.c(w), runs = this.H.map((x) => [x.on, this.c(this.S.map((s) => x.steps[s.id]))]).concat([[this.b.on, this.n]]);
      const m = this.S.filter((s, i) => w[i] !== 'no' && s.st !== w[i]).map((s) => { const f = w[s.k - 1], c = s.st === 'no' ? '' : T[s.st][2] > T[f][2] ? 'ok' : 'bad'; return `<li><span class="${c}">${Html.icon(c ? (c === 'ok' ? 'check' : 'warn') : 'eye')}</span><span><b>${s.k}. ${s.t}</b>${T[f][1]} → ${c ? T[s.st][1] : 'not checked this time'}</span></li>`; }).join('');
      return this.sec('vs', 'Since your last audit', `${p === this.n ? 'Same as' : this.n > p ? 'Better than' : 'Fewer than'} last time${this.b.next ? `. Next re-run: ${this.day(this.b.next)}` : ''}.`, `<div class="px-panel sa-vs"><div>${this.ey('Steps doing')}<b class="sg-num">${p} of 7 → ${this.n} of 7</b><small>${runs.map((x) => `${this.day(x[0])}: ${x[1]}/7`).join(' · ')}</small></div><ul class="ir-list">${m || '<li>No step moved since last time.</li>'}</ul></div>`);
    }

    // Screenshot numbers as "Screenshots 2–4" for a run, "Screenshots 1, 3" otherwise, "Screenshot 2" for one.
    shots(a) { return a[1] ? `Screenshots ${a[a.length - 1] - a[0] === a.length - 1 ? `${a[0]}–${a[a.length - 1]}` : a.join(', ')}` : a[0] ? `Screenshot ${a[0]}` : ''; }

    // One of the seven steps: what we saw and where, its state, its fix link, and the owner's number against the aim.
    step(s) {
      const E = Html.esc, V = this.G.val;
      return `<li><div class="ip-st sg-st" id="${s.id}"><span class="sa-k">${s.k}</span><div><b>${s.t}</b><p>${E(V(s.saw) || 'We couldn’t check this step.')}${this.src(s.src)}</p></div><div class="c">${this.tag(s.st)}${s.fix > 0 && s.fix <= this.F.length ? `<a class="px-chip" href="#f${+s.fix}">Fix ${+s.fix}</a>` : ''}</div><span class="t">${s.st === 'no' ? '' : `${V(s.you) ? `<span class="sg-num">${E(s.you)}</span>` : ''}<span>${E(s.unit)}${V(s.aim) ? `<em>Aim: ${E(s.aim)}</em>` : ''}</span>`}</span></div></li>`;
    }

    // One "Fix these first" item: the quote or what we saw, the screenshot thumbnail with its box, why it hurts and what to do.
    fix(f, i) {
      const E = Html.esc, A = Html.arr, V = this.G.val, k = this.S.filter((s) => A(f.steps).includes(s.id)).map((s) => s.k), q = V(f.quote), sh = Html.obj(f.shot) ? f.shot : {}, x = A(sh.box).map(Number), y = Math.min(Math.max(x[0] || 0, 0), 50);
      return `<article class="ir-f sa-f" id="f${i + 1}"><div class="ir-f-hd"><span class="ir-n${i ? '' : ' lime'}">${i + 1}</span><div><h2>${E(f.title)}</h2>${k[0] ? `<p class="ir-why">Holds back step${k[1] ? 's' : ''} ${k.slice(0, -1).join(', ')}${k[1] ? ' and ' : ''}${k[k.length - 1]}</p>` : ''}</div></div><div class="px-panel ir-ev"><figure class="ir-qt">${this.ey(`What ${q ? 'you wrote' : 'we saw'}`)}<blockquote${q ? '' : ' class="st"'}>${E(q || f.seen)}</blockquote>${sh.n ? `<figcaption><i class="sa-th" style="--y:${y}px;--h:${Math.min(Math.max(x[1] || 12, 4), 56 - y)}px"></i><span><b>${E(sh.label)}</b>Screenshot ${E(sh.n)}</span></figcaption>` : ''}</figure><div class="ir-cell">${this.ey('Why it hurts')}<p>${E(f.why)}</p></div><div class="ir-cell">${this.ey('Do this')}<p class="sa-do">${E(f.do)}</p>${A(f.pages).map((p) => this.G.chip(this.L.meta(p))).join('')}</div></div></article>`;
    }

    // One post, before and after: problem phrases marked red, customer words lime, and a copy button for the rewrite.
    post(p, i) {
      const E = Html.esc;
      return `<article class="px-panel sa-p"><header><h3>${E(p.verdict)}</h3></header><div class="sa-ba"><div>${this.ey('You posted')}<p>${this.mark(p.before, p.bad, ' class="x"')}</p><small>${E(p.platform)}${p.on ? `, ${this.day(p.on)}` : ''}${p.shot ? ` · Screenshot ${E(p.shot)}` : ''}</small></div><div>${this.ey('Post this instead')}<p id="sa-rw${i}">${this.mark(p.after, p.words, '')}</p><small>${E(p.where)}${this.G.val(p.ref) ? `<br>Customer words: ${E(p.ref)}` : ''}</small><button class="px-btn sm" type="button" data-copy="#sa-rw${i}">${Html.icon('copy')}Copy post</button></div></div></article>`;
    }

    // One platform row, or a "Not checked" row when we had no screenshots for it.
    plat(p) {
      const E = Html.esc, V = this.G.val, C = SocialAuditPage.C, A = Html.arr;
      return V(p.saw) ? `<tr><th scope="row">${E(p.name)}</th><td data-l="${C[0]}">${E(p.saw)}${this.src(this.shots(A(p.shots).filter((x) => x > 0)))}</td><td data-l="${C[1]}">${E(p.change)}</td></tr>` : `<tr><th scope="row" class="sa-no">${E(p.name)}</th><td colspan="2"><span class="px-tag plain">Not checked</span></td></tr>`;
    }

    render(id) {
      const E = Html.esc, I = Html.icon, A = Html.arr, G = this.G, V = G.val, D = this.d, S = this.S, n = this.n, F = this.F, b = this.b, up = this.up(), rp = Html.obj(D.reply) ? D.reply : {};
      const f1 = F[0] && S.filter((s) => A(F[0].steps).includes(s.id)).pop(), pl = A(D.platforms).filter(Html.obj), an = A(D.answers).filter(Array.isArray), ps = A(D.posts).filter(Html.obj);
      return `${this.L.crumb(id)}<header class="ip-hd sg-hd sa-hd"><div><h1 class="px-h1">Your social audit</h1><p class="px-q">${this.basisLine()}</p><p class="sa-lead">You’re doing ${n} of 7.${V(D.gap) ? ` The biggest gap: <b>${E(D.gap)}</b>.` : ''}</p></div><div class="px-panel ip-sum"><span class="px-ring" style="--rp:${(n / 7) * 100}"><span><b class="px-n">${n}/7</b><small>steps doing</small></span></span><div><div class="px-eyebrow">${f1 ? 'Fix this first' : up ? 'Up next' : 'All running'}</div><b>${(f1 || up || { t: 'Keep the daily rhythm going.' }).t}</b>${f1 ? `<a href="#f1">See the fix ${I('down')}</a>` : ''}</div></div></header>
${V(D.blind) ? `<div class="px-note sa-blind">${I('eye')}<span><b>What we couldn’t see:</b> ${E(D.blind)}</span></div>` : ''}${this.since()}
${this.sec('score', 'You against the seven steps', 'The big number is you. Below it is the target.', `<ol class="px-panel ip-steps sa-s">${S.map((s) => this.step(s)).join('')}</ol>${V(rp.you) ? `<div class="dy-later"><span><b>Also checked: replies.</b> You answer comments ${E(rp.you)}. ${rp.ok ? 'Keep it up.' : 'Aim for within the hour, while they’re still looking.'}</span></div>` : ''}`, `<span class="sa-tally">${['doing', 'partly', 'not-yet'].map((k) => this.tag(k, `${S.filter((s) => s.st === k).length} `)).join('')}</span>`)}
${F[0] ? this.sec('fix', 'Fix these first', `${['One thing', 'Two things', 'Three things'][F.length - 1]}, biggest effect first. The rest can wait.`, F.map((f, i) => this.fix(f, i)).join('')) : ''}
${ps[0] ? this.sec('posts', 'Your posts, rewritten', 'Red marks the problem. Lime marks words your customers used themselves.', ps.map((p, i) => this.post(p, i)).join('')) : ''}
${pl[0] ? this.sec('plat', 'Platform by platform', 'Only the ones you gave us screenshots for.', `<div class="px-panel"><table class="sg-tb"><thead><tr>${['Platform', ...SocialAuditPage.C].map((c) => `<th class="px-eyebrow" scope="col">${c}</th>`).join('')}</tr></thead><tbody>${pl.filter((p) => V(p.saw)).concat(pl.filter((p) => !V(p.saw))).map((p) => this.plat(p)).join('')}</tbody></table></div>`) : ''}
${this.sec('plan', 'Your plan, updated', up ? (n ? `We ticked ${Html.plural(n, 'step')} for you and moved step ${up.k} to the front.` : `Start with step ${up.k}.`) : 'Every step is running.', `<ol class="px-panel sg-path sa-n" style="grid-template-columns:repeat(7,minmax(0,1fr))">${this.Q.map((s, i) => `${!i && n ? G.lab('Ticked', 1, n + 1) : ''}${i === n ? G.lab('Up next', n + 1, n + 2) : ''}${i === n + 1 ? G.lab('Then, in this order', n + 2, 8) : ''}<li style="grid-area:2/${i + 1}" class="${i < n ? 'done' : i === n ? 'next' : ''}"><a href="social-strategy.html#step-${s.id.toLowerCase()}"><i>${s.k}</i><strong>${s.v}</strong><small>${i < n ? 'Already running' : s.t}</small></a></li>`).join('')}</ol><div class="dy-later">Did we tick something that isn’t running yet? Untick it on Social strategy and it goes back in line.</div>`, '<a class="px-btn sm" href="social-strategy.html">Open Social strategy</a>')}
${this.sec('again', 'What to give us next time', 'About ten minutes: a few screenshots and seven short answers.', `<div class="ir-cols"><div class="px-panel"><div class="px-eyebrow sa-eb">Take these screenshots</div><ul class="sa-ask">${['Your own profile, top of the page', 'Your business page, if you have one', 'Your last three posts, wherever they went', 'One post you wrote in a group', 'Your Instagram profile and latest post', 'The same for LinkedIn, X or Reddit, if you use them'].map((t) => `<li>${G.ck(t)}<span>${t}</span></li>`).join('')}</ul></div>${an[0] ? `<div class="px-panel"><div class="px-eyebrow sa-eb"><span>Answer these</span><span>Last time</span></div><ul class="sa-ask">${an.map((a) => `<li><span>${E(a[0])}</span><small>${E(a[1])}</small></li>`).join('')}</ul></div>` : ''}</div><div class="px-note sa-blind">${I('lock')}<span>Crop out other people’s names and messages; nothing is posted or sent for you.</span></div><div class="ir-end sa-end"><div><h2>Run the audit again ${b.next ? `on ${this.day(b.next)}` : 'in two weeks'}</h2><p>Two weeks is enough to see if the fixes stuck. Drop the screenshots in the chat with this command.</p></div><span class="px-kbd"><span id="sa-cmd">/social-audit</span><button type="button" data-copy="#sa-cmd">Copy</button></span></div>`)}${this.L.done(id)}`;
    }
  }

  // Posting calendar (social-calendar-design.html): day panel, month/week grid, coming up, history by month.
  class CalendarView {
    static STATUS = { scheduled: 'Scheduled', posted: 'Posted', skipped: 'Skipped', unreported: 'Not reported' };

    constructor(social, data, today) {
      this.s = social;
      this.data = data;
      this.today = today;
      this.days = social.list(data.calendar).filter((d) => /^\d{4}-\d{2}-\d{2}$/.test(d.date)).sort((a, z) => (a.date < z.date ? -1 : 1));
      this.by = new Map(this.days.map((d) => [d.date, d]));
      this.months = [...new Set(this.days.map((d) => d.date.slice(0, 7)))];
      this.current = /^\d{4}-\d{2}$/.test(String(data.current || '')) ? data.current : today.slice(0, 7);
      this.view = 'month';
      this.month = this.current;
      this.sel = this.by.has(today) ? today : ((this.days.find((d) => d.date.startsWith(this.current)) || this.days[0] || { date: today }).date);
      this.ticks = {};
    }

    status(p, date) { const k = CalendarView.STATUS[p.status] ? p.status : 'scheduled'; return k === 'scheduled' && date < this.today ? 'unreported' : k; }
    st(k) { return `<span class="sc-st" data-s="${k}">${CalendarView.STATUS[k]}</span>`; }
    pl(e) { return `<i class="sc-pl${e.grp ? '' : ' p'}"></i>`; }
    posts(d) { return this.s.list(d && d.posts).map((p) => ({ p, e: this.s.entry(p.ref), k: this.status(p, d.date) })); }

    render() {
      if (!this.days.length) return this.s.r.notBuilt('/marketing', 'to plan your posting calendar');
      return `<div class="sc-plan"><aside class="sc-day" data-cal-day aria-live="polite">${this.dayPanel()}</aside>
<section class="px-panel sc-sheet"><div class="sc-sheet-hd"><h2 class="sc-month" data-cal-title>${this.title()}</h2><div class="sc-pn"><button data-d="-1" aria-label="Previous">${Html.icon('prev')}</button><button data-d="1" aria-label="Next">${Html.icon('next')}</button></div></div>
<div data-cal-grid>${this.grid()}</div><div class="sc-legend"><span><i class="sc-pl"></i>Group post</span><span><i class="sc-pl p"></i>Profile post</span><span><i class="sc-pl wk"></i>This week</span>${this.ahead()}</div></section></div>
${this.upcoming()}${this.history()}`;
    }

    title() {
      if (this.view === 'month') return `${Day.month(this.month)}<small>${this.month === this.current ? 'This month' : (this.month < this.current ? 'History' : 'Coming up')}</small>`;
      const a = Day.monday(this.sel);
      return `${Day.short(a).slice(4)} – ${Day.short(Day.add(a, 6)).slice(4)}<small>${a === Day.monday(this.today) ? 'This week' : 'Week'}</small>`;
    }

    grid() { return this.view === 'month' ? this.monthGrid() : this.weekGrid(); }

    monthGrid() {
      const start = Day.monday(`${this.month}-01`), wk = Day.monday(this.today);
      let h = `<div class="sc-dow">${['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((x) => `<div>${x}</div>`).join('')}</div><div class="sc-grid">`;
      for (let i = 0; i < 42; i += 1) {
        const s = Day.add(start, i), out = s.slice(0, 7) !== this.month, day = this.by.get(s);
        if (i === 35 && out) break;
        const cls = ['sc-cell', out ? 'out' : '', !out && Day.monday(s) === wk ? 'wk' : '', s === this.today ? 'today' : '', s === this.sel && !out ? 'sel' : ''].filter(Boolean).join(' ');
        h += `<button class="${cls}" data-date="${s}"${out ? ' tabindex="-1" aria-hidden="true"' : ` aria-label="${Day.short(s)}, ${day ? Html.plural(this.posts(day).length, 'post') : 'nothing planned'}"`}><span class="sc-dn"><b>${+s.slice(8)}</b></span>${out ? '' : `<span class="sc-evs">${this.posts(day).map(({ e, k }) => `<span class="sc-ev" data-s="${k}">${this.pl(e)}<b>${Html.esc(e.id)}</b><span>${Html.esc(e.title)}</span></span>`).join('')}</span>`}</button>`;
      }
      return `${h}</div>`;
    }

    weekGrid() {
      const a = Day.monday(this.sel);
      return `<div class="sc-week">${[0, 1, 2, 3, 4, 5, 6].map((i) => {
        const s = Day.add(a, i), day = this.by.get(s), list = this.posts(day);
        return `<button class="sc-wd${s === this.today ? ' today' : ''}${s === this.sel ? ' sel' : ''}" data-date="${s}"><h4>${Day.wd(s)}<b>${Day.short(s).slice(4)}</b></h4>${list.map(({ p, e, k }) => `<div class="sc-wc"><small>${this.pl(e)}${Html.esc(p.time || '')} · ${Html.esc(e.grp ? p.where || '' : 'Profile')}</small><b>${Html.esc(e.id)}</b> ${Html.esc(e.title)}<div>${this.st(k)}</div></div>`).join('')}<div class="sc-wa">${day ? Html.plural((day.agenda || []).length, 'task') : 'Nothing planned'}</div></button>`;
      }).join('')}</div>`;
    }

    dayPanel() {
      const s = this.sel, day = this.by.get(s), rel = s === this.today ? '<span class="sc-pill now">Today</span>' : `<span class="sc-pill">${s < this.today ? 'Past' : 'Upcoming'}</span>`;
      const hd = `<div class="sc-day-hd"><div class="px-eyebrow">${Day.wd(s)} ${rel}</div><h3>${Html.esc(Html.date(s))}</h3></div>`;
      if (!day) return `${hd}<div class="sc-empty">Nothing planned for this day. Ask your AI to plan the week.</div>`;
      const agenda = Html.arr(day.agenda).map((a, i) => `<li><label><input type="checkbox" data-tick="${s}-${i}"${this.ticks[`${s}-${i}`] ? ' checked' : ''}><span>${this.s.text.inline(a).replace(/\b([GSROD]\d\d)\b/g, '<b>$1</b>')}</span></label></li>`).join('');
      return `${hd}<ul class="sc-posts">${this.posts(day).map(({ p, e, k }) => `<li class="sc-post"><span class="sc-time">${Html.esc(p.time || '')}</span><div><div class="sc-where"><span>${this.s.text.inline(p.where || '')}</span><span class="sc-tag">${e.grp ? 'Group' : 'Profile'}</span></div>${this.s.link(e)}${this.st(k)} <span class="px-muted">· ${Html.esc(e.kind)}</span></div></li>`).join('')}</ul>
<div class="sc-agenda"><h4>${s === this.today ? 'Today’s list' : 'That day’s list'}</h4><ul>${agenda}</ul></div><div class="sc-day-ft"><a href="social-tracker.html">Log results on the tracker</a><a href="social-scripts.html">DM scripts</a></div>`;
    }

    ahead() {
      const last = this.days[this.days.length - 1].date, n = Math.max(0, Math.min(14, Math.round((Day.of(last) - Day.of(this.today)) / 864e5) + 1));
      return `<span class="sc-ahead"><span>${n} of 14 days written ahead</span><span class="px-meter"><i style="--p:${(n / 14) * 100}%"></i></span></span>`;
    }

    upcoming() {
      const list = this.days.filter((d) => d.date > this.today), last = this.days[this.days.length - 1].date, need = Day.add(this.today, 13);
      const rows = list.map((d) => `<li><div class="sc-up-d"><b>${Day.short(d.date)}</b>${d.date < Day.add(Day.monday(this.today), 7) ? 'This week' : 'Later'}</div><div class="sc-up-e">${this.posts(d).map(({ p, e, k }) => `<div>${this.pl(e)}<span class="px-muted">${Html.esc(p.time || '')} · ${this.s.text.inline(e.grp ? p.where || '' : 'Your profile')}</span>${this.s.link(e)}${this.st(k)}</div>`).join('')}</div></li>`).join('');
      const gap = last >= need ? 'Two full weeks are written ahead.' : `<span><b>Not planned yet:</b> ${Day.short(last < this.today ? this.today : Day.add(last, 1))} – ${Day.short(need)}. Keep two full weeks written ahead.</span><span class="px-muted">Ask your AI: “plan next week”</span>`;
      return `<section class="px-sec"><div class="sc-sec-hd"><h2 class="px-h2">Coming up</h2><span class="px-muted">${Html.plural(list.reduce((n, d) => n + this.posts(d).length, 0), 'post')} over the next ${Html.plural(list.length, 'day')}</span></div>${rows ? `<ul class="sc-up">${rows}</ul>` : ''}<div class="sc-gap">${gap}</div></section>`;
    }

    history() {
      const past = this.months.filter((m) => m < this.current).reverse();
      const months = past.map((m) => {
        const rows = this.days.filter((d) => d.date.startsWith(m)).flatMap((d) => this.posts(d).map((x) => Object.assign({ date: d.date }, x)));
        const c = { posted: 0, skipped: 0, unreported: 0, scheduled: 0 }, t = rows.length || 1;
        rows.forEach((x) => { c[x.k] += 1; });
        return `<details class="sc-hist" id="month-${m}"><summary><h3>${Day.month(m)}</h3><span class="sc-bar" aria-hidden="true"><i style="width:${(c.posted / t) * 100}%;background:var(--ok)"></i><i style="width:${(c.skipped / t) * 100}%;background:var(--faint)"></i><i style="width:${(c.unreported / t) * 100}%;background:var(--warn)"></i></span><span class="sc-counts"><span><b>${c.posted}</b> posted</span><span><b>${c.skipped}</b> skipped</span><span><b>${c.unreported}</b> not reported</span></span></summary>
<div class="px-tw"><table class="px-tbl"><thead><tr><th>Date</th><th>Time</th><th>Where</th><th>Post</th><th>Status</th></tr></thead><tbody>${rows.map(({ date, p, e, k }) => `<tr><td>${Day.short(date)}</td><td>${Html.esc(p.time || '')}</td><td>${this.s.text.inline(p.where || '')}</td><td>${this.s.link(e)}</td><td>${this.st(k)}</td></tr>`).join('')}</tbody></table></div></details>`;
      }).join('');
      return `<section class="px-sec"><div class="sc-sec-hd"><h2 class="px-h2">History by month</h2><span class="px-muted">Every earlier post stays here with its status. Tell your AI what you posted or skipped and it marks it in <code>data/sm-calendar.js</code>.</span></div>${months || '<p class="px-muted">Nothing earlier yet.</p>'}</section>`;
    }

    mount(root) {
      const q = (s) => root.querySelector(s), paint = () => { q('[data-cal-grid]').innerHTML = this.grid(); q('[data-cal-title]').innerHTML = this.title(); };
      if (!q('[data-cal-grid]') || !root.querySelector('[data-cal-view]')) return;
      root.querySelector('[data-cal-view]').addEventListener('pick', (e) => { this.view = e.detail; if (this.view === 'month') this.month = this.sel.slice(0, 7); paint(); });
      q('[data-cal-grid]').addEventListener('click', (e) => {
        const c = e.target.closest('[data-date]');
        if (!c || c.classList.contains('out')) return;
        this.sel = c.dataset.date; paint(); q('[data-cal-day]').innerHTML = this.dayPanel();
      });
      q('[data-cal-day]').addEventListener('change', (e) => { if (e.target.dataset.tick) this.ticks[e.target.dataset.tick] = e.target.checked; });
      root.querySelectorAll('.sc-pn button').forEach((b) => b.addEventListener('click', () => {
        const d = +b.dataset.d;
        if (this.view === 'month') { const m = this.months[this.months.indexOf(this.month) + d]; if (m) { this.month = m; this.sel = (this.days.find((x) => x.date.startsWith(m)) || {}).date || this.sel; } } else this.sel = Day.add(this.sel, 7 * d);
        paint(); q('[data-cal-day]').innerHTML = this.dayPanel();
      }));
    }
  }

  // Prospecting tracker (social-tracker-design.html): weekly goal and funnel, totals, where calls come from, and the post log.
  class TrackerView {
    constructor(social, data, today) {
      this.s = social;
      this.t = Html.obj(data.tracker) ? data.tracker : {};
      this.g = Html.obj(this.t.goal) ? this.t.goal : {};
      this.today = today;
      this.rows = social.list(this.t.rows).map((r) => Object.assign({ e: social.entry(r.ref) }, r));
    }

    num(v) { return Number.isInteger(v) && v >= 0 ? v : null; }
    sum(list) { return SOCIAL.counts.map((c) => list.reduce((n, r) => n + (this.num(r[c[0]]) || 0), 0)); }
    logged(r) { return SOCIAL.counts.some((c) => this.num(r[c[0]]) !== null); }

    render() {
      const f = (id, label, sub, v, unit) => `<div class="tr-f"><label for="g-${id}">${label}<small>${sub}</small></label><span class="tr-in"><input id="g-${id}" data-goal="${id}" type="number" min="0" inputmode="numeric" placeholder="—" value="${this.num(v) === null ? '' : v}"><i>${unit}</i></span></div>`;
      return `<section class="px-panel tr-goal" aria-labelledby="tr-goal"><div class="tr-gl"><h2 class="tr-h3" id="tr-goal">Your weekly goal</h2><div class="px-muted">Set these after your first two weeks.</div><div class="tr-fields">
${f('appointmentsPerWeek', 'Appointments per week', 'Booked calls you want', this.g.appointmentsPerWeek, '')}${f('replyRate', 'DM reply rate', 'Conversations that reply', this.g.replyRate, '%')}${f('bookingRate', 'Booking rate', 'Replies that book a call', this.g.bookingRate, '%')}${f('showRate', 'Show rate', 'Booked calls that happen', this.g.showRate, '%')}</div></div>
<div class="tr-gr"><h2 class="tr-h3">What that takes each week</h2><div data-funnel>${this.funnel()}</div><div class="tr-goal-ft">Tell your AI your numbers and it saves them in <code>data/sm-tracker.js</code>.</div></div></section>
<dl class="tr-kpis" data-kpis>${this.kpis()}</dl>
<section class="px-sec"><div class="sc-sec-hd"><h2 class="px-h2">Where appointments come from</h2><span class="px-muted">Totals update as you fill in the log.</span></div><div class="tr-split" data-split>${this.split()}</div></section>
<section class="px-sec"><div class="sc-sec-hd"><h2 class="px-h2">Post log</h2><span class="px-muted">Fill in a row after each post. Blank rows are for printing.</span></div><div class="px-panel px-tw"><table class="tr-log tracker-log" data-log>${this.log()}</table></div></section>`;
    }

    goal() { return ['appointmentsPerWeek', 'replyRate', 'bookingRate', 'showRate'].map((k) => this.num(this.g[k])); }

    funnel() {
      const [goal, reply, book, show] = this.goal(), ok = goal !== null && reply && book;
      const starts = ok ? Math.ceil(goal / ((reply / 100) * (book / 100))) : null;
      const vals = ok ? [starts, Math.round((starts * reply) / 100), goal, show ? Math.round((goal * show) / 100) : null] : [null, null, null, null];
      const rows = [['Conversations to start', ok ? `about ${Math.ceil(starts / 5)} per weekday` : 'per week'], ['Replies', reply ? `× ${reply}% reply` : '× reply rate'], ['Booked calls', book ? `× ${book}% book` : '× booking rate'], ['Calls that happen', show ? `× ${show}% show` : '× show rate']];
      return `<div class="px-muted">${ok ? `To book ${Html.plural(goal, 'call')} a week, start ${starts} DM conversations.` : 'Set the goal and both rates to work this out.'}</div><ul class="tr-fun${ok ? '' : ' empty'}">${rows.map(([l, sub], i) => `<li${i ? '' : ' class="key"'}><span class="lab">${l}<small>${sub}</small></span><span class="tr-track"><i style="width:${vals[i] === null ? 0 : Math.max(4, (vals[i] / starts) * 100)}%"></i></span><span class="val">${vals[i] === null ? '____' : vals[i]}</span></li>`).join('')}</ul>`;
    }

    kpis() {
      const s = this.sum(this.rows), n = this.rows.filter((r) => this.logged(r)).length, goal = this.goal()[0];
      const wk = this.sum(this.rows.filter((r) => Day.monday(String(r.date || this.today)) === Day.monday(this.today)))[3], per = s[2] ? Math.round((s[3] / s[2]) * 100) : null;
      return [['Posts logged', `${n}<small>of ${this.rows.length}</small>`], ['Comments', s[0]], ['Friend requests', s[1]], ['DMs', s[2]], ['Booked calls', `<span class="k">${s[3]}</span>${per !== null ? `<small>${per}% of DMs</small>` : ''}`, 'key'], ['This week', `${wk}<small>${goal ? `of ${goal} booked` : 'booked'}</small>`]]
        .map((k) => `<div class="tr-kpi${k[2] ? ` ${k[2]}` : ''}"><dt>${k[0]}</dt><dd>${k[1]}</dd></div>`).join('');
    }

    split() {
      const card = (title, grp, list) => {
        const s = this.sum(list), places = [...new Set(list.map((r) => r.where || ''))], n = list.filter((r) => this.logged(r)).length;
        return `<div class="px-panel tr-src"><div class="tr-src-hd"><h3 class="tr-h3"><i class="sc-pl${grp ? '' : ' p'}"></i>${title}</h3><span class="tr-booked">${s[3]}<small>booked</small></span></div>
<div class="px-tw"><table class="tr-mini"><thead><tr><th>Place</th><th>Posts</th><th>Comments</th><th>Requests</th><th>DMs</th><th>Booked</th></tr></thead><tbody>${places.map((p) => { const l = list.filter((r) => (r.where || '') === p); return `<tr><td>${this.s.text.inline(p)}</td><td>${l.length}</td>${this.sum(l).map((x) => `<td>${x}</td>`).join('')}</tr>`; }).join('')}${places.length > 1 ? `<tr class="tot"><td>All ${title.toLowerCase()}</td><td>${list.length}</td>${s.map((x) => `<td>${x}</td>`).join('')}</tr>` : ''}</tbody></table></div>
<div class="tr-cov"><span>${n} of ${list.length} logged</span><span class="px-meter"><i style="--p:${list.length ? (n / list.length) * 100 : 0}%"></i></span></div></div>`;
      };
      return card('Group posts', true, this.rows.filter((r) => r.e.grp)) + card('Profile posts', false, this.rows.filter((r) => !r.e.grp));
    }

    log() {
      const C = SOCIAL.counts.map((c, i) => [c[0], ['Comments', 'Friend req.', 'DMs', 'Booked'][i] || c[1]]), weeks = [...new Set(this.rows.map((r) => Day.monday(String(r.date || this.today))))];
      const cell = (r, i, c) => { const v = this.num(r[c[0]]); return `<td class="n"><input class="tr-c${v !== null ? ' set' : ''}" type="number" min="0" inputmode="numeric" aria-label="${c[1]} for ${Html.esc(r.e.id)}" data-r="${i}" data-c="${c[0]}" value="${v === null ? '' : v}" placeholder="·"></td>`; };
      const tot = (list) => this.sum(list).map((x, i) => `<td class="n">${x}</td>`).join('');
      let h = `<thead><tr><th>Date</th><th>Where</th><th>Post</th>${C.map((c) => `<th class="n">${c[1]}</th>`).join('')}</tr></thead><tbody>`;
      weeks.forEach((w) => {
        const list = this.rows.map((r, i) => [r, i]).filter(([r]) => Day.monday(String(r.date || this.today)) === w);
        h += `<tr class="wk"><td colspan="7">Week of ${Html.esc(Html.date(w))}<span>${Html.plural(list.length, 'post')}</span></td></tr>`;
        list.forEach(([r, i]) => { h += `<tr class="row"><td class="dt">${r.date ? Day.short(r.date) : ''}</td><td class="wh">${this.s.text.inline(r.where || '')}</td><td class="po">${this.s.link(r.e)}<small>${r.e.grp ? 'Group' : 'Profile'}${r.e.kind ? ` · ${Html.esc(r.e.kind)}` : ''}</small></td>${C.map((c) => cell(r, i, c)).join('')}</tr>`; });
        h += `<tr class="sub"><td class="lbl" colspan="3">Week total</td>${tot(list.map(([r]) => r))}</tr>`;
      });
      const blanks = Math.min(this.num(this.t.blankRows) || 0, 40);
      if (blanks) h += `<tr class="bl-hd"><td colspan="7">Extra rows · write in posts you add</td></tr>${'<tr class="bl"><td></td><td></td><td></td>'.concat(C.map((c) => `<td class="n"></td>`).join(''), '</tr>').repeat(blanks)}`;
      return `${h}</tbody><tfoot><tr><td class="lbl" colspan="3">All posts</td>${tot(this.rows)}</tr></tfoot>`;
    }

    mount(root) {
      const log = root.querySelector('[data-log]');
      if (!log) return;
      const val = (t) => (t.value === '' ? null : Math.max(0, Math.round(+t.value)));
      const paint = () => { root.querySelector('[data-funnel]').innerHTML = this.funnel(); root.querySelector('[data-kpis]').innerHTML = this.kpis(); root.querySelector('[data-split]').innerHTML = this.split(); };
      root.querySelectorAll('[data-goal]').forEach((i) => i.addEventListener('input', () => { this.g = Object.assign({}, this.g, { [i.dataset.goal]: val(i) }); paint(); }));
      log.addEventListener('change', (e) => { const t = e.target; if (!t.dataset.c) return; this.rows[+t.dataset.r][t.dataset.c] = val(t); log.innerHTML = this.log(); paint(); });
    }
  }

  class SalesWireframe {
    static KEEP = new Set(['beforePublish', 'connectNote', 'quoteRefs', 'quoteRef', 'introRefs']);
    static PLACEHOLDER = /^\s*\[[^\[\]]+\]\s*$/;

    static answeredFaq(faq, biz) {
      const fill = (value) => biz && biz.ready() ? biz.fill(String(value == null ? '' : value)) : String(value == null ? '' : value);
      return Html.arr(faq).filter(Html.obj).map((item) => Object.assign({}, item, {
        question: fill(item.question).trim(), answer: fill(item.answer).trim()
      })).filter((item) => item.question && item.answer && !SalesWireframe.PLACEHOLDER.test(item.question) && !SalesWireframe.PLACEHOLDER.test(item.answer));
    }

    constructor(store) {
      this.store = store;
      this.biz = typeof store.businessInfo === 'function' ? store.businessInfo() : new BusinessInfo({});
      this.ready = this.biz.ready();
      this.renderedBeats = new Set();
    }

    prepare(value, key) {
      if (!this.ready || SalesWireframe.KEEP.has(key)) return value;
      if (typeof value === 'string') return this.biz.fill(value);
      if (Array.isArray(value)) return value.map((item) => this.prepare(item, key));
      if (value && typeof value === 'object') {
        const out = {};
        for (const [name, item] of Object.entries(value)) out[name] = name === 'text' && ('quoteRef' in value || key === 'pullQuotes' || key === 'quotes') ? item : this.prepare(item, name);
        return out;
      }
      return value;
    }

    obj(value) { return value && typeof value === 'object' && !Array.isArray(value) ? value : {}; }
    list(value) { return Array.isArray(value) ? value.filter((item) => item != null && item !== '') : []; }

    textOf(item) {
      if (typeof item === 'string') return item;
      return item && typeof item === 'object' && typeof item.text === 'string' ? item.text : '';
    }

    paragraphs(value, cls) {
      const items = Array.isArray(value) ? value.map((item) => this.textOf(item)) : String(value || '').split(/\n\s*\n/);
      const attr = cls ? ` class="${Html.esc(cls)}"` : '';
      return items.filter((item) => String(item || '').trim()).map((item) => `<p${attr}>${Html.esc(item).replace(/\n/g, '<br>')}</p>`).join('\n');
    }

    subhead(text) {
      const title = String(text || '').trim();
      return title ? `<h2>${Html.esc(title)}</h2>` : '';
    }

    imagePlaceholder() {
      const img = this.biz.path('photo') || this.biz.path('logo');
      return img ? `<img class="wb-sf-photo" src="${Html.esc(img)}" alt="${Html.esc(this.biz.get('ownerName') || this.biz.get('name'))}">` : '<div class="wb-ph">[IMAGE]</div>';
    }

    placeholder(kind) { return `<div class="wb-ph">[${Html.esc(kind)}]</div>`; }
    href() { return (this.ready && this.biz.actionHref()) || '#get-started'; }
    externalAttrs(href) { return /^https?:\/\//i.test(String(href || '')) ? Html.EXT : ''; }

    beat(name, inner, cls) {
      if (!String(inner || '').trim()) return '';
      this.renderedBeats.add(name);
      return `<div class="wb-sf-beat${cls ? ` ${cls}` : ''}" data-beat="${Html.esc(name)}" id="wb-${Html.esc(name)}">${inner}</div>`;
    }

    headlineBeat(data) {
      const cta = this.obj(data.cta), button = String(cta.button || 'Get started').trim();
      const parts = [
        data.headline ? `<h1>${Html.esc(data.headline)}</h1>` : '',
        data.subhead ? `<p class="wb-sf-subhead">${Html.esc(data.subhead)}</p>` : '',
        `<p class="wb-sf-cta"><a class="wb-sf-btn" href="${Html.esc(this.href())}"${this.externalAttrs(this.href())}>${Html.esc(button)}</a></p>`,
        this.imagePlaceholder()
      ].filter(Boolean);
      return this.beat('headline', parts.join('\n'), 'wb-sf-hero');
    }

    openerBeat(opener) {
      const o = this.obj(opener);
      const paras = Array.isArray(o.paragraphs) ? o.paragraphs.map((item) => this.textOf(item)).filter((item) => String(item || '').trim()) : String(o.paragraphs || '').split(/\n\s*\n/).filter((item) => String(item || '').trim());
      const renderPara = (item) => `<p>${Html.esc(item).replace(/\n/g, '<br>')}</p>`;
      const quotes = this.list(o.pullQuotes).map((item) => (typeof item === 'string' ? { text: item } : this.obj(item))).filter((item) => this.textOf(item).trim()).map((item) => {
        const raw = this.textOf(item), who = String(item.who || '').trim(), intro = String(item.intro || '').trim();
        const figure = `<figure class="wb-sf-quote"><blockquote>${Html.esc(raw)}</blockquote>${who ? `<figcaption>${Html.esc(who)}</figcaption>` : ''}</figure>`;
        return intro ? `<p>${Html.esc(intro)}</p>${figure}` : figure;
      }).join('\n');
      const before = quotes && paras.length >= 2 ? paras.slice(0, -1).map(renderPara).join('\n') : paras.map(renderPara).join('\n');
      const after = quotes && paras.length >= 2 ? renderPara(paras[paras.length - 1]) : '';
      return this.beat('opener', [before, quotes, after].filter(Boolean).join('\n'));
    }

    proseBeat(name, section) {
      const data = this.obj(section), body = this.paragraphs(data.paragraphs);
      return this.beat(name, [this.subhead(data.subhead), body].filter(Boolean).join('\n'));
    }

    betterWayBeat(section) {
      const data = this.obj(section), body = this.paragraphs(data.paragraphs);
      return this.beat('better-way', [this.subhead(data.subhead), body].filter(Boolean).join('\n'));
    }

    joinList(items) {
      const clean = items.map((item) => Html.esc(item));
      if (clean.length <= 1) return clean.join('');
      if (clean.length === 2) return `${clean[0]} and ${clean[1]}`;
      return `${clean.slice(0, -1).join(', ')}, and ${clean[clean.length - 1]}`;
    }

    clarityBeat(clarity, fallbackImagine) {
      const data = this.obj(clarity), perfect = this.list(data.perfectFor).map((item) => String(item || '').trim()).filter(Boolean);
      const imagineSource = this.paragraphs(data.imagine) ? data.imagine : fallbackImagine;
      const imagine = this.paragraphs(imagineSource, 'wb-sf-imagine');
      const perfectLine = perfect.length ? `<p class="wb-sf-perfect"><strong>Perfect for</strong> ${this.joinList(perfect)}.</p>` : '';
      const parts = [
        data.name ? `<p class="wb-sf-offer-name"><strong>${Html.esc(data.name)}</strong></p>` : '',
        data.tagline ? `<p class="wb-sf-tagline">${Html.esc(data.tagline)}</p>` : '',
        this.paragraphs(data.paragraphs), perfectLine, imagine
      ].filter(Boolean);
      return this.beat('clarity', parts.join('\n'));
    }

    benefitsBeat(benefits) {
      const items = this.list(benefits).map((item) => {
        const data = typeof item === 'string' ? { text: item } : this.obj(item), text = String(data.text || '').trim();
        if (!text) return '';
        const aside = String(data.aside || '').trim();
        return `<li>${Html.esc(text)}${aside ? ` <span class="wb-sf-aside">(${Html.esc(aside)})</span>` : ''}</li>`;
      }).filter(Boolean).join('\n');
      return items ? this.beat('benefits', `<p><strong>You’ll be able to:</strong></p><ul class="wb-sf-list">${items}</ul>`) : '';
    }

    valueStackBeat(name, data, opts) {
      const stack = this.obj(data.valueStack), clarity = this.obj(data.clarity), cta = this.obj(data.cta);
      const items = this.list(stack.items).map((item) => (typeof item === 'string' ? { item } : this.obj(item)));
      const buttonText = String(cta.button || 'YES! I want my offer').trim();
      const price = String(stack.yourPrice || '').trim() || (this.ready ? this.biz.get('offerPrice') : '');
      const priceLine = price ? `<p class="wb-sf-price"><span>Your price</span><strong>${Html.esc(price)}</strong></p>` : '';
      const button = `<p class="wb-sf-cta"><a class="wb-sf-btn" href="${Html.esc(this.href())}"${this.externalAttrs(this.href())}>${Html.esc(buttonText)}</a></p>`;
      let stackInner = '';
      if (opts.full) {
        const priced = items.some((item) => String(item.elsewhere || '').trim());
        const rows = items.map((item) => `<tr><td>${Html.esc(item.item || '')}</td>${priced ? `<td>${Html.esc(item.elsewhere || '')}</td>` : ''}</tr>`).join('\n');
        stackInner = [
          stack.title ? `<p class="wb-sf-offer-lead"><strong>${Html.esc(stack.title)}</strong></p>` : '',
          rows ? `<div class="wb-sf-table-wrap"><table class="wb-sf-stack"><thead><tr><th scope="col">Included</th>${priced ? '<th scope="col">What others charge</th>' : ''}</tr></thead><tbody>${rows}</tbody></table></div>` : '',
          stack.elsewhereTotal ? `<p class="wb-sf-price"><span>Total value</span><strong>${Html.esc(stack.elsewhereTotal)}</strong></p>` : '',
          priceLine, button
        ].filter(Boolean).join('\n');
      } else if (opts.form) {
        const lead = (this.ready && this.biz.get('cta')) || String(stack.finalLead || '').trim() || (clarity.name ? `Start with ${clarity.name} below.` : 'Get started below.');
        const contact = this.biz.hasChannel() ? this.contactBlock(buttonText, false) : '';
        stackInner = `<p class="wb-sf-offer-lead"><strong>${Html.esc(lead)}</strong></p>${priceLine}<div class="wb-sf-final" id="get-started">${contact}${this.formBlock(data, buttonText)}</div>`;
      } else {
        const lead = String(stack.recapLead || '').trim() || (clarity.name ? `Ready for ${clarity.name}?` : 'Ready to get started?');
        const summary = String(stack.recapSummary || '').trim() || items.map((item) => String(item.item || '').trim()).filter(Boolean).join(' · ');
        stackInner = [
          `<p class="wb-sf-offer-lead"><strong>${Html.esc(lead)}</strong></p>`, summary ? `<p class="wb-sf-recap">${Html.esc(summary)}</p>` : '', priceLine, button
        ].filter(Boolean).join('\n');
      }
      const parts = [opts.image ? this.imagePlaceholder() : '', stackInner ? `<div class="wb-sf-offer${opts.full ? ' wb-sf-offer-full' : ' wb-sf-offer-recap'}">${stackInner}</div>` : ''].filter(Boolean);
      return this.beat(name, parts.join('\n'));
    }

    featuresBeat(features) {
      const data = this.obj(features), kind = data.mediaPlaceholder === 'IMAGE' ? 'IMAGE' : 'DEMONSTRATION VIDEO';
      const items = this.list(data.items).map((item) => {
        const row = typeof item === 'string' ? { name: item } : this.obj(item), name = String(row.name || '').trim(), desc = String(row.description || '').trim();
        return name || desc ? `<li>${name ? `<strong>${Html.esc(name)}.</strong> ` : ''}${Html.esc(desc)}</li>` : '';
      }).filter(Boolean).join('\n');
      if (!items && !data.result && !data.subhead && !data.mediaPlaceholder) return '';
      const media = kind === 'IMAGE' ? this.imagePlaceholder() : this.placeholder(kind);
      return this.beat('features', [this.subhead(data.subhead), media, items ? `<ul class="wb-sf-list">${items}</ul>` : '', data.result ? `<p>${Html.esc(data.result)}</p>` : ''].filter(Boolean).join('\n'));
    }

    planBeat(plan) {
      const data = this.obj(plan), steps = this.list(data.steps).map((item) => this.textOf(item).trim()).filter(Boolean).map((text, index) => `<li><strong>Step ${index + 1}:</strong> ${Html.esc(text)}</li>`).join('\n');
      if (!steps) return '';
      return this.beat('plan', [data.subhead ? `<p class="wb-sf-lead"><strong>${Html.esc(data.subhead)}</strong></p>` : '', `<ol class="wb-sf-steps">${steps}</ol>`].filter(Boolean).join('\n'));
    }

    faqBeat(faq) {
      const items = SalesWireframe.answeredFaq(faq, this.biz).map((item) => `<div class="wb-sf-faq-item"><p class="wb-sf-faq-q"><strong>${Html.esc(item.question)}</strong></p><p>${Html.esc(item.answer)}</p></div>`).join('\n');
      return items ? this.beat('faq', `<h2>Common questions</h2>${items}`) : '';
    }

    letterBeat(letter) {
      const data = this.obj(letter), body = this.paragraphs(data.paragraphs);
      if (!body) return '';
      const name = this.ready ? (this.biz.get('ownerName') || this.biz.get('name')) : '';
      const from = String(data.from || '').trim() || [name, this.biz.get('city')].filter(Boolean).join(', ');
      const signoff = String(data.signoff || '').trim() || [name, this.biz.get('ownerTitle')].filter(Boolean).join(', ');
      return this.beat('letter', [from ? `<p class="wb-sf-from">From the desk of ${Html.esc(from)}</p>` : '', body, signoff ? `<p class="wb-sf-signoff">${Html.esc(signoff)}</p>` : ''].filter(Boolean).join('\n'), 'wb-sf-letter');
    }

    contactBlock(buttonText, showButton = true) {
      const b = this.biz, shown = (url) => Html.esc(String(url).replace(/^https?:\/\//i, '').replace(/\/$/, ''));
      const link = (href, label) => `<a href="${Html.esc(href)}"${this.externalAttrs(href)}>${label}</a>`;
      const rows = [
        b.url('bookingUrl') ? `<li><strong>Book online</strong> ${link(b.url('bookingUrl'), shown(b.url('bookingUrl')))}</li>` : '',
        b.url('landingUrl') && !b.url('bookingUrl') ? `<li><strong>Start here</strong> ${link(b.url('landingUrl'), shown(b.url('landingUrl')))}</li>` : '',
        b.tel() ? `<li><strong>Call</strong> ${link(b.tel(), Html.esc(b.get('phone')))}</li>` : '',
        b.mailto() ? `<li><strong>Email</strong> ${link(b.mailto(), Html.esc(b.get('email')))}</li>` : '',
        b.get('contact') ? `<li>${Html.esc(b.get('contact'))}</li>` : '',
        b.get('hours') ? `<li><strong>Hours</strong> ${Html.esc(b.get('hours'))}</li>` : '',
        b.get('address') || b.get('serviceArea') ? `<li><strong>Where</strong> ${Html.esc([b.get('address'), b.get('serviceArea')].filter(Boolean).join(' · '))}</li>` : '',
        b.url('website') ? `<li><strong>Website</strong> ${link(b.url('website'), shown(b.url('website')))}</li>` : '',
        b.social().length ? `<li><strong>Follow</strong> ${b.social().map((item) => link(item.url, Html.esc(item.label))).join(' · ')}</li>` : ''
      ].filter(Boolean).join('\n');
      const href = b.url('bookingUrl') || b.url('landingUrl') || b.tel() || b.mailto() || '#get-started';
      const button = showButton ? `<p><a class="wb-sf-btn" href="${Html.esc(href)}"${this.externalAttrs(href)}>${Html.esc(buttonText)}</a></p>` : '';
      return `<section class="wb-sf-contact">${button}${rows ? `<ul class="wb-sf-contact-list">${rows}</ul>` : ''}</section>`;
    }

    formBlock(data, fallbackButton) {
      const form = this.obj(data.form), fields = Array.isArray(form.fields) && form.fields.length ? form.fields : [
        { name: 'name', label: 'Your name', type: 'text' }, { name: 'email', label: 'Email address', type: 'email' }, { name: 'message', label: 'How can we help?', type: 'textarea' }
      ];
      const inputs = fields.map((field, index) => {
        const id = `wb-sf-field-${index + 1}`, name = Html.esc(field && field.name || id), label = Html.esc(field && (field.label || field.name) || 'Field');
        const type = Html.safeInputType(field && field.type);
        const control = type === 'textarea' ? `<textarea id="${id}" name="${name}" rows="4"></textarea>` : `<input id="${id}" name="${name}" type="${type}">`;
        return `<label class="wb-sf-field" for="${id}"><span>${label}</span>${control}</label>`;
      }).join('\n');
      const button = String(form.button || fallbackButton || 'Get started').trim();
      return `<form class="wb-sf-form" method="post">${inputs}<div class="wb-sf-cta"><button class="wb-sf-btn" type="submit">${Html.esc(button)}</button></div></form>`;
    }

    guaranteeSection(guarantee) {
      const data = this.obj(guarantee);
      if (this.ready && !this.paragraphs(data.paragraphs) && this.biz.get('guarantee')) return Object.assign({}, data, { paragraphs: [{ text: this.biz.get('guarantee') }] });
      return data;
    }

    bodyFlow(data, sectionIds) {
      const showOfferTwo = sectionIds ? sectionIds.has('offer-2') : Boolean(data.valueStack && (data.valueStack.recapLead || data.valueStack.recapSummary));
      return [
        this.openerBeat(data.opener), this.placeholder('TESTIMONIAL'),
        this.proseBeat('cost', data.cost), this.proseBeat('market-gap', data.marketGap), this.betterWayBeat(data.betterWay),
        this.clarityBeat(data.clarity, data.betterWay && data.betterWay.imagine), this.benefitsBeat(data.benefits),
        this.valueStackBeat('offer-1', data, { full: true, image: true }), this.featuresBeat(data.features), this.planBeat(data.plan),
        showOfferTwo ? this.valueStackBeat('offer-2', data, { recap: true }) : '', this.proseBeat('guarantee', this.guaranteeSection(data.guarantee)),
        this.placeholder('TESTIMONIAL'), (!sectionIds || sectionIds.has('urgency')) ? this.proseBeat('urgency', data.urgency) : '', this.faqBeat(data.faq),
        this.letterBeat(data.letter), this.placeholder('TESTIMONIAL SECTION'), this.valueStackBeat('offer-final', data, { form: true })
      ].filter(Boolean).join('\n');
    }

    render(landing, sections) {
      this.renderedBeats = new Set();
      const data = this.prepare(this.obj(landing));
      const sectionIds = Array.isArray(sections) && sections.length ? new Set(sections.map((s) => String(s && s.id || '')).filter(Boolean)) : null;
      return `<div class="wb-sf-page">${this.headlineBeat(data)}${this.bodyFlow(data, sectionIds)}</div>`;
    }
  }



  // Page behaviour bound after render: drawer (+ #menu, scrim, Esc), segmented filters, Copy, Mark as read, toast, plan repaint.
  class SiteUi {
    constructor(doc, win, layout) { this.doc = doc; this.win = win; this.layout = layout; this.timer = 0; }

    say(msg) {
      const t = this.doc.querySelector && this.doc.querySelector('.px-toast');
      if (!t) return;
      t.textContent = msg; t.classList.add('on');
      clearTimeout(this.timer); this.timer = setTimeout(() => t.classList.remove('on'), 1800);
    }

    // Copies text (clipboard API, else a hidden textarea) and confirms on the button and in the toast.
    copy(text, btn) {
      const done = () => {
        if (btn) { const o = btn.innerHTML; btn.innerHTML = '✓ Copied'; setTimeout(() => { btn.innerHTML = o; }, 1400); }
        this.say('Copied to your clipboard');
      };
      const fallback = () => { const t = this.doc.createElement('textarea'); t.value = text; this.doc.body.append(t); t.select(); try { this.doc.execCommand('copy'); } catch (e) { /* nothing more to try */ } t.remove(); done(); };
      const nav = this.win.navigator;
      if (nav && nav.clipboard && nav.clipboard.writeText) nav.clipboard.writeText(text).then(done, fallback); else fallback();
    }

    drawer() {
      const body = this.doc.body, sb = this.doc.getElementById('px-sb'), mb = this.doc.querySelector('.px-mb');
      if (!sb || !mb) return;
      const set = (open) => {
        body.classList.add('px-anim'); void sb.offsetWidth; body.classList.toggle('px-open', open); mb.setAttribute('aria-expanded', String(open));
        if (open) { const c = sb.querySelector('[aria-current]'); if (c && c.scrollIntoView) c.scrollIntoView({ block: 'center' }); (sb.querySelector('.px-x') || sb).focus(); } else mb.focus();
      };
      sb.addEventListener('transitionend', () => { if (!body.classList.contains('px-open')) body.classList.remove('px-anim'); });
      mb.addEventListener('click', () => set(true));
      this.doc.querySelectorAll('[data-nav-close]').forEach((el) => el.addEventListener('click', () => set(false)));
      this.doc.addEventListener('keydown', (e) => { if (e.key === 'Escape' && body.classList.contains('px-open')) set(false); });
      if (this.win.location && this.win.location.hash === '#menu') set(true);
    }

    // Segmented controls with a sliding pill; data-target filters [data-k] items; a "pick" event carries the value.
    seg(seg) {
      const pill = this.doc.createElement('i'), btns = [...seg.querySelectorAll('button')];
      seg.prepend(pill);
      const move = (b) => { pill.style.width = `${b.offsetWidth}px`; pill.style.height = `${b.offsetHeight}px`; pill.style.transform = `translate(${b.offsetLeft}px,${b.offsetTop}px)`; };
      const pick = (b) => {
        btns.forEach((x) => x.setAttribute('aria-pressed', String(x === b))); move(b);
        const tgt = seg.dataset.target && this.doc.querySelector(seg.dataset.target);
        if (tgt) tgt.querySelectorAll('[data-k]').forEach((el) => { el.hidden = !(b.dataset.v === 'all' || el.dataset.k.split(' ').includes(b.dataset.v)); });
        seg.dispatchEvent(new CustomEvent('pick', { detail: b.dataset.v }));
      };
      btns.forEach((b) => b.addEventListener('click', () => pick(b)));
      const first = btns.find((b) => b.getAttribute('aria-pressed') === 'true') || btns[0];
      if (first) this.win.requestAnimationFrame(() => move(first));
      this.win.addEventListener('resize', () => { const on = btns.find((b) => b.getAttribute('aria-pressed') === 'true'); if (on) move(on); });
    }

    paintPlan() {
      const L = this.layout, p = L.plan.pct();
      this.doc.querySelectorAll('[data-plan-count]').forEach((el) => { el.textContent = L.planLine(); });
      this.doc.querySelectorAll('[data-plan-meter],[data-plan-pip]').forEach((el) => el.style.setProperty('--p', `${p}%`));
      this.doc.querySelectorAll('[data-plan-pip]').forEach((el) => { el.className = p === 100 ? 'd' : 'p'; });
      const nx = this.doc.querySelector('.px-next');
      if (nx) nx.outerHTML = L.nextCard(this.doc.body.getAttribute('data-page')) || '<div class="px-next"></div>';
    }

    bind() {
      const doc = this.doc, toast = doc.createElement('div');
      toast.className = 'px-toast'; toast.setAttribute('role', 'status'); doc.body.append(toast);
      this.drawer();
      doc.querySelectorAll('.px-seg').forEach((s) => this.seg(s));
      doc.querySelectorAll('.wb-sf-form').forEach((form) => form.addEventListener('submit', (e) => {
        e.preventDefault(); this.say('Preview form — connect this form when you publish your page.');
      }));
      doc.addEventListener('click', (e) => {
        const c = e.target.closest('[data-copy],[data-mark],[data-jump],[data-print]');
        if (!c) return;
        if (c.dataset.copy) { const el = doc.querySelector(c.dataset.copy); this.copy(el ? el.innerText.trim() : '', c); }
        if (c.dataset.print !== undefined) this.win.print();
        if (c.dataset.jump) { const b = doc.querySelector(`.px-seg [data-v="${c.dataset.jump}"]`); if (b) { b.click(); b.closest('section').scrollIntoView({ block: 'start' }); } }
        if (c.dataset.mark) {
          const on = this.layout.read.toggle(c.dataset.mark), label = c.dataset.on;
          c.setAttribute('aria-pressed', String(on)); c.textContent = on ? `✓ ${label}` : c.dataset.label;
          const s = doc.querySelector(`.px-pg[data-id="${c.dataset.mark}"]`); if (s) s.dataset.s = on ? 'done' : 'todo';
          if (on) this.say(`${label} · ticked in the sidebar`);
        }
      });
      doc.addEventListener('px-plan', () => this.paintPlan());
    }
  }

  // The copy sheet: Full/Short switch, live word count and spoken time, and slot highlighting.
  class CopySheet {
    constructor(root) { this.root = root; }

    mount() {
      const r = this.root, sheet = r.querySelector('[data-sheet]');
      if (!sheet) return;
      const full = r.querySelector('#gp-full'), short = r.querySelector('#gp-short'), btn = sheet.querySelector('[data-copy]');
      let el = full;
      const count = () => { const n = (el.innerText.trim().match(/\S+/g) || []).length; sheet.querySelector('[data-wc]').textContent = Html.plural(n, 'word'); sheet.querySelector('[data-sec]').textContent = `about ${Math.max(2, Math.round(n / 2.5))} seconds`; };
      const ver = sheet.querySelector('[data-ver]');
      if (ver && short) ver.addEventListener('pick', (e) => { el = e.detail === 'short' ? short : full; full.hidden = el !== full; short.hidden = el !== short; btn.dataset.copy = `#${el.id}`; count(); });
      [full, short].filter(Boolean).forEach((p) => p.addEventListener('input', count));
      r.querySelectorAll('.gp-slot').forEach((s) => {
        const m = full.querySelector(`mark[data-s="${s.dataset.s}"]`), on = (v) => m && m.classList.toggle('on', v);
        ['mouseenter', 'focusin'].forEach((t) => s.addEventListener(t, () => on(true)));
        ['mouseleave', 'focusout'].forEach((t) => s.addEventListener(t, () => on(false)));
      });
    }
  }

  class EmpathySite {
    static storage() {
      try { return root.localStorage && root.location && root.location.pathname ? new SiteStorage(root.localStorage, root.location) : null; } catch (e) { return null; }
    }

    constructor(store, doc) {
      this.store = store;
      this.doc = doc;
      this.plan = new PlanState(store.getPage('implementation-plan'), EmpathySite.storage());
      this.layout = new Layout(store, this.plan, new ReadState(EmpathySite.storage()));
      this.ui = new SiteUi(doc, root, this.layout);
    }

    // What a registered view gets: new ViewClass(context).render() returns the page body HTML; view.mount(appEl) runs after it is in the page.
    context(pageId) {
      return { pageId, page: this.store.pageMeta(pageId), store: this.store, data: this.store.getPage(pageId), business: this.store.businessInfo(), html: Html, layout: this.layout, kit: root.EmpathySiteKit, plan: this.plan, ui: this.ui, doc: this.doc };
    }

    // Returns the full HTML for one page; used by mount() and by scripts/validate.mjs.
    render(pageId) {
      const View = this.store.views.get(pageId), L = this.layout;
      this.view = View ? new View(this.context(pageId)) : null;
      const body = this.view ? this.view.render() + (this.view.full ? '' : L.pager(pageId)) : new PageRenderer(this.store, L).render(pageId);
      const full = this.view && this.view.full, wide = this.view ? this.view.wide : SocialRenderer.TOOLS[pageId];
      return `${L.header(pageId)}${L.sidebar(pageId)}<div class="px-scrim" data-nav-close></div><div class="px-shell"><main class="px-main${full ? ' full' : ''}"><div class="px-wrap${wide ? ' wide' : ''}">${body}</div>${L.footer()}</main></div>`;
    }

    mount() {
      let pageId = this.doc.body.getAttribute('data-page') || 'overview';
      if (pageId === 'website-homepage') pageId = 'wb-home'; // 0.11 shell
      const app = this.doc.getElementById('app');
      app.innerHTML = this.render(pageId);
      this.doc.title = this.layout.title(pageId);
      if (this.view && typeof this.view.mount === 'function') this.view.mount(app);
      if (this.view && typeof this.view.title === 'function') this.doc.title = this.view.title();
      if (!this.view) {
        const social = new SocialRenderer(new PageRenderer(this.store, this.layout)), data = this.store.getPage(pageId);
        if (pageId === 'sm-calendar' && data) new CalendarView(social, data, Day.at(data)).mount(app);
        if (pageId === 'sm-tracker' && data) new TrackerView(social, data, Day.at(data)).mount(app);
        if (pageId === 'sm-audit' && data) SocialAuditPage.mount(app);
        if (pageId === 'sm-strategy' && data) new SocialStrategyPage(social.r, data).mount(app, this.doc, EmpathySite.storage(), this.ui);
        new CopySheet(app).mount();
      }
      this.ui.bind();
      const hash = decodeURIComponent((root.location && root.location.hash || '').slice(1));
      const target = hash && hash !== 'menu' && this.doc.getElementById(hash);
      if (target && target.scrollIntoView) target.scrollIntoView();
    }
  }

  class ShellScripts {
    constructor(doc) { this.doc = doc; }

    missing(files) {
      const have = new Set(Array.from(this.doc.querySelectorAll('script[src]')).map((el) => el.getAttribute('src')));
      return files.filter((src) => src && !have.has(src));
    }

    // Loads scripts in order; a missing file (an older site, an optional plan file) settles like a loaded one.
    loadFiles(files, done) {
      const list = this.missing(files);
      let left = list.length;
      if (!left) { done(); return; }
      const settle = () => { left -= 1; if (left === 0) done(); };
      for (const src of list) {
        const el = this.doc.createElement('script');
        el.src = src; el.async = false; el.onload = settle; el.onerror = settle;
        this.doc.body.appendChild(el);
      }
    }

    load(done) {
      this.loadFiles(DATA_FILES.concat(PLAN_FILES), () => this.loadFiles(['data/requests.js'], () => this.loadFiles(PAGES.filter((p) => p.area && !PLAN_FILES.includes(p.dataFile)).map((p) => p.dataFile), done)));
    }
  }

  const store = new MapStore();
  root.EmpathyMap = store;
  root.EmpathySiteKit = { AREAS, DATA_AREAS, TOP_AREAS, PAGES, STAGES, VOICES, LIKELIHOODS, AVATAR_SECTIONS, POST_FORMATS, DATA_FILES, PLAN_FILES, OWNER_KEYS, BUSINESS_FIELDS, BusinessInfo, PlanState, ViewRegistry, Day, SpecialRequests, PERSPECTIVE_AREAS, VERDICTS, CREDIT, SITE_LINKS, MapStore, EmpathySite, SalesWireframe, Html, SOCIAL };
  if (root.document && root.document.addEventListener) {
    root.document.addEventListener('DOMContentLoaded', () => new ShellScripts(root.document).load(() => new EmpathySite(store, root.document).mount()));
  }
})(typeof window !== 'undefined' ? window : globalThis);
