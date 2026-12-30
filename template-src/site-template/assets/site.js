/* Empathy Map local website. Works from file:// with no server, no network and no dependencies.
   Every page shell loads only assets/site.js; site.js loads core data, the optional request registry, then every registered data/<id>.js itself. */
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
    { id: 'offer', title: 'Offer' },
    { id: 'copy', title: 'Marketing Copy' },
    { id: 'social', title: 'Social Media' }
  ];

  const AREAS = [
    { id: 'plan', title: 'Plan', groups: [['Your plan', 'implementation-report implementation-plan daily']] },
    { id: 'research', title: 'Research', groups: [['', 'overview'], ['Customer', 'av-01 bj-01'], ['Empathy map', 'bj-02 bj-03 bj-04 bj-05 bj-06 bj-07 bj-08 bj-13'], ['Spending', 'bj-09 bj-10 bj-11'], ['Market gap & USP', 'bj-12 bj-14'], ['Competitors', 'ca-01 ca-02 ca-03 ca-04 ca-05 ca-06 ca-07 ca-08']] },
    { id: 'general', title: 'General', groups: [['Your words', 'mc-mission mc-story mc-pitch mc-journey mc-cta']] },
    { id: 'social', title: 'Social Media', groups: [['Strategy', 'sm-strategy sm-places'], ['Posts', 'sm-group-posts sm-profile-posts mc-posts'], ['Conversations', 'sm-scripts'], ['Planning', 'sm-calendar sm-tracker']] },
    { id: 'website', title: 'Website', groups: [['Your site', 'website-overview mc-landing business'], ['Your offer', 'of-01 of-02 of-03'], ['Coming later', 'website-homepage']] },
    { id: 'email', title: 'Email', pages: 'em-overview em-drip em-broadcasts'.split(' ') },
    { id: 'ads', title: 'Ads', pages: ['mc-story-ads'] },
    { id: 'funnel', title: 'Funnel', pages: 'funnel-placeholder'.split(' ') }
  ].map((a) => {
    // Long areas are split into labelled sidebar groups; pages is the flat order used by the menu and pager.
    if (!a.groups) return a;
    const groups = a.groups.map(([title, ids]) => ({ title, pages: ids.split(' ') }));
    return { id: a.id, title: a.title, groups, pages: groups.flatMap((g) => g.pages) };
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

  const PAGES = [
    { id: 'overview', area: '', file: 'index.html', dataFile: 'data/map.js', title: 'Overview', question: '' },
    { id: 'implementation-report', area: 'plan', file: 'implementation-report.html', dataFile: 'data/implementation-report.js', title: 'Your focus report', question: 'What matters most, in order, and what to do about it.', optional: true },
    { id: 'implementation-plan', area: 'plan', file: 'implementation-plan.html', dataFile: 'data/implementation-plan.js', title: 'Implementation plan', question: 'Every step, in order, each linked to the page it uses.', optional: true },
    { id: 'daily', area: 'plan', file: 'daily.html', title: 'Daily marketing', question: 'What to do today, from your calendar and strategy.' },
    { id: 'av-01', area: 'av', file: 'avatar.html', dataFile: 'data/av-01.js', title: 'Customer avatar', question: 'Who exactly is this buyer: profile, personality, money, who else decides, and what stops them buying?' },
    { id: 'business', area: '', file: 'business.html', dataFile: 'data/business.js', title: 'Business details', question: 'Who you are, how people reach you, and what you ask them to do.' },
    { id: 'bj-01', area: 'bj', file: 'bj-01-audience.html', dataFile: 'data/bj-01.js', title: 'Audience profile', question: 'Who are they: demographic, geographic, psychographic and financial?' },
    { id: 'bj-02', area: 'bj', file: 'bj-02-surface-desire.html', dataFile: 'data/bj-02.js', title: 'Surface desire', question: 'What do they say they want?' },
    { id: 'bj-03', area: 'bj', file: 'bj-03-who-they-become.html', dataFile: 'data/bj-03.js', title: 'Who they want to become', question: 'Who do they want to become, and how would that feel?' },
    { id: 'bj-04', area: 'bj', file: 'bj-04-transformation.html', dataFile: 'data/bj-04.js', title: 'The transformation', question: 'What transformation do they want, in their words?' },
    { id: 'bj-05', area: 'bj', file: 'bj-05-obstacle.html', dataFile: 'data/bj-05.js', title: 'The obstacle', question: 'What is preventing it?' },
    { id: 'bj-06', area: 'bj', file: 'bj-06-stuck.html', dataFile: 'data/bj-06.js', title: 'How it feels, how long', question: 'How does the obstacle feel, and how long have they been stuck?' },
    { id: 'bj-07', area: 'bj', file: 'bj-07-urgency.html', dataFile: 'data/bj-07.js', title: 'Why now', question: 'Why is it urgent right now, in their words?' },
    { id: 'bj-08', area: 'bj', file: 'bj-08-cost-of-inaction.html', dataFile: 'data/bj-08.js', title: 'Cost of inaction', question: 'Where will they be in 6 months and in 6 years if nothing changes?' },
    { id: 'bj-09', area: 'bj', file: 'bj-09-spend.html', dataFile: 'data/bj-09.js', title: 'What they spend on now', question: 'What do they spend money on now to get past the obstacle?' },
    { id: 'bj-10', area: 'bj', file: 'bj-10-loves.html', dataFile: 'data/bj-10.js', title: 'What they love', question: 'What do they love about those purchases?' },
    { id: 'bj-11', area: 'bj', file: 'bj-11-hates.html', dataFile: 'data/bj-11.js', title: 'What they hate', question: 'What do they hate about those purchases?' },
    { id: 'bj-12', area: 'bj', file: 'bj-12-market-gap.html', dataFile: 'data/bj-12.js', title: 'Market gap', question: 'How do competing solutions fail to deliver the transformation?' },
    { id: 'bj-13', area: 'bj', file: 'bj-13-actually-want.html', dataFile: 'data/bj-13.js', title: 'What they actually want', question: 'What do they actually want?' },
    { id: 'bj-14', area: 'bj', file: 'bj-14-usp.html', dataFile: 'data/bj-14.js', title: 'Our USP', question: 'How do we deliver the transformation when nobody else can?' },
    { id: 'ca-01', area: 'ca', file: 'ca-01-competitors.html', dataFile: 'data/ca-01.js', title: 'Competitors', question: "Who are the competitors, and how do they answer the Buyer's Journey questions?" },
    { id: 'ca-02', area: 'ca', file: 'ca-02-social.html', dataFile: 'data/ca-02.js', title: 'Social by stage', question: "What do they post for each buyer's-journey stage?" },
    { id: 'ca-03', area: 'ca', file: 'ca-03-hooks.html', dataFile: 'data/ca-03.js', title: 'Hooks and angles', question: 'What hooks and angles do they use?' },
    { id: 'ca-04', area: 'ca', file: 'ca-04-ad-words.html', dataFile: 'data/ca-04.js', title: 'Ad words by stage', question: 'What words do their paid ads use at each awareness stage?' },
    { id: 'ca-05', area: 'ca', file: 'ca-05-offers.html', dataFile: 'data/ca-05.js', title: 'Their offers', question: 'What offers do they make?' },
    { id: 'ca-06', area: 'ca', file: 'ca-06-funnels.html', dataFile: 'data/ca-06.js', title: 'Funnels mapped', question: 'How do their funnels work, step by step?' },
    { id: 'ca-07', area: 'ca', file: 'ca-07-media.html', dataFile: 'data/ca-07.js', title: 'Scroll-stopping media', question: 'What media stops the scroll?' },
    { id: 'ca-08', area: 'ca', file: 'ca-08-channels.html', dataFile: 'data/ca-08.js', title: 'Distribution channels', question: 'Where do they distribute?' },
    { id: 'of-01', area: 'offer', file: 'offer-01-statement.html', dataFile: 'data/of-01.js', title: 'Core offer', question: 'What do we offer, by what mechanism, and how does it work?' },
    { id: 'of-02', area: 'offer', file: 'offer-02-building-blocks.html', dataFile: 'data/of-02.js', title: 'Headlines and benefits', question: 'What headlines, benefits and calls to action sell it?' },
    { id: 'of-03', area: 'offer', file: 'offer-03-offer-drop.html', dataFile: 'data/of-03.js', title: 'Offer drop', question: 'What three messages introduce the offer?' },
    { id: 'mc-mission', area: 'copy', file: 'copy-mission.html', dataFile: 'data/mc-mission.js', title: 'Mission statement', question: "Why does this business exist, in the customer's words?" },
    { id: 'mc-pitch', area: 'copy', file: 'copy-pitch.html', dataFile: 'data/mc-pitch.js', title: 'Elevator pitch', question: 'How do you explain what you do in one sentence?' },
    { id: 'mc-story', area: 'copy', file: 'copy-story.html', dataFile: 'data/mc-story.js', title: 'Marketing story', question: 'What story earns trust?' },
    { id: 'mc-cta', area: 'copy', file: 'copy-cta.html', dataFile: 'data/mc-cta.js', title: 'Call to action', question: 'What are the three simple steps to get started?' },
    { id: 'mc-journey', area: 'copy', file: 'copy-journey.html', dataFile: 'data/mc-journey.js', title: "Buyer's journey messaging", question: 'What do they think and need at each of the five stages?' },
    { id: 'mc-story-ads', area: 'copy', file: 'copy-story-ads.html', dataFile: 'data/mc-story-ads.js', title: 'Story ads funnel', question: 'Which story ads move them from cold to hot?' },
    { id: 'mc-landing', area: 'copy', file: 'copy-landing.html', dataFile: 'data/mc-landing.js', title: 'Sales page', question: 'How does the page turn a visitor into a lead?' },
    { id: 'mc-posts', area: 'copy', file: 'copy-posts.html', dataFile: 'data/mc-posts.js', title: 'A week of posts', question: 'What seven posts, one per format, speak to them?' },
    { id: 'sm-strategy', area: 'social', file: 'social-strategy.html', dataFile: 'data/sm-strategy.js', title: 'Social strategy', question: 'How do we turn organic social into booked appointments?' },
    { id: 'sm-places', area: 'social', file: 'social-places.html', dataFile: 'data/sm-places.js', title: 'Where to post', question: 'Where does this audience already gather, and what does each place allow?' },
    { id: 'sm-group-posts', area: 'social', file: 'social-group-posts.html', dataFile: 'data/sm-group-posts.js', title: 'Group posts', question: 'Which booster and value posts earn trust in the groups?' },
    { id: 'sm-profile-posts', area: 'social', file: 'social-profile-posts.html', dataFile: 'data/sm-profile-posts.js', title: 'Profile posts', question: 'Which solution, results and offer posts go on your personal profile?' },
    { id: 'sm-scripts', area: 'social', file: 'social-scripts.html', dataFile: 'data/sm-scripts.js', title: 'DM and pre-call scripts', question: 'What do you say in messages, from friend request to booked call?' },
    { id: 'sm-calendar', area: 'social', file: 'social-calendar.html', dataFile: 'data/sm-calendar.js', title: 'Posting calendar', question: 'What do we post, where, and when?' },
    { id: 'sm-tracker', area: 'social', file: 'social-tracker.html', dataFile: 'data/sm-tracker.js', title: 'Prospecting tracker', question: 'Which posts and places book appointments?' },
    { id: 'website-overview', area: '', file: 'website.html', title: 'Website', summary: 'Build a customer-facing website from your sales page and business details. A homepage is coming in a later update.' },
    { id: 'website-homepage', area: '', file: 'homepage.html', title: 'Homepage', placeholder: true },
    { id: 'em-overview', area: 'email', file: 'email-overview.html', dataFile: 'data/em-overview.js', title: 'Email overview', question: 'How do the drip sequence and the broadcasts work together?' },
    { id: 'em-drip', area: 'email', file: 'drip-emails.html', dataFile: 'data/em-drip.js', title: 'Drip sequence', question: 'Which 5 emails move a new subscriber from Problem Aware to Offer Aware?' },
    { id: 'em-broadcasts', area: 'email', file: 'broadcast-emails.html', dataFile: 'data/em-broadcasts.js', title: 'Broadcasts', question: 'Which one-off emails keep the whole list warm and buying?' },
    { id: 'funnel-placeholder', area: '', file: 'funnel.html', title: 'Funnel', placeholder: true },
  ];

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
    // The sm-strategy cover timeline, in order; data/sm-strategy.js plan.steps holds each step's how-to and tick.
    plan: [
      ['S1', 'Join groups that have your audience', 'sm-places'],
      ['S2', 'Post in each group daily: value and booster posts', 'sm-group-posts'],
      ['S3', 'Make connections: friend requests and follows, up to 100 a day', 'sm-scripts', 'friend-request'],
      ['S4', 'Post on your personal profile 1 to 2 times a day: solution, results and offer posts', 'sm-profile-posts'],
      ['S5', 'Start 10 to 20 new Messenger conversations a day, only with people you have friended', 'sm-scripts', 'dm-opener'],
      ['S6', 'In those conversations, find what they are dealing with, suggest a time to talk, and book the call yourself', 'sm-scripts', 'booking'],
      ['S7', 'After booking, send them your landing page video before the call', 'sm-scripts', 'pre-call']
    ]
  };

  // Generated-site links only (footer, tracker notice, Google Sheets tracker copy).
  const SITE_LINKS = {
    offer: { href: 'https://free-ai-employee.praxeic.com/', text: 'Get your free AI employee' },
    footer: [['Support', 'https://praxeic.com/support/'], ['Contact', 'https://praxeic.com/contact/'], ['Privacy Policy', 'https://praxeic.com/privacy/']],
    header: ['Get support', 'https://praxeic.com/services/?utm_source=marketing_site'],
    sheet: { href: 'https://docs.google.com/spreadsheets/d/1nRQ_4IPkNxO33dSKGJqeDk9XjnJXIv_OgopoSzWfsc0/copy', label: 'Get the Google Sheets tracker:', text: 'Make your own copy' },
    notice: 'Fill in this tracker to track your social media marketing progress. Want a free AI employee to help fill it in and keep you on a regular cadence of posts?'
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

  const CREDIT = {
    href: 'https://praxeic.com/',
    text: "Made with Read Your Customers' Minds by Praxeic"
  };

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

    /** Turns escaped "[Confirm before publishing: ...]" markers into a visible highlighted span. */
    static confirmMarkers(escaped) {
      return String(escaped == null ? '' : escaped).replace(Html.CONFIRM_MARKER, (all, body) =>
        `<span class="${Html.CONFIRM_CLASS}"><strong>${Html.CONFIRM_LABEL}:</strong> ${body.trim()}</span>`);
    }

    /** Escapes plain text, then renders confirm markers. */
    static text(value) {
      return Html.confirmMarkers(Html.esc(value));
    }

    static likelihood(value) {
      const v = String(value || '').trim().toLowerCase();
      return LIKELIHOODS.includes(v) ? `<span class="px-tag${v === 'high' ? ' ok' : ' plain'}">Likely: ${v}</span>` : '';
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

    /** "2026-01-22" -> "Jan 22, 2026"; anything else is returned as given. */
    static date(value) {
      const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(value || ''));
      return m ? `${Html.MONTHS[+m[2] - 1].slice(0, 3)} ${+m[3]}, ${m[1]}` : String(value || '');
    }

    static ICONS = { menu: 'M4 7h16M4 12h16M4 17h10', x: 'M6 6l12 12M18 6 6 18', arrow: 'M5 12h14M13 6l6 6-6 6', copy: 'M8 8h12v12H8zM16 8V4H4v12h4',
      bulb: 'M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.7.7 1 1.5 1 2.5h6c0-1 .3-1.8 1-2.5A6 6 0 0 0 12 3z', warn: 'M12 9v4M12 17h.01M10.3 3.9 2.6 17.5A2 2 0 0 0 4.3 20.5h15.4a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z',
      prev: 'm15 6-6 6 6 6', next: 'm9 6 6 6-6 6', print: 'M7 9V3h10v6M7 17H4v-7h16v7h-3M7 14h10v7H7z', check: 'M5 12l5 5 9-10' };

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
      this.data = data && typeof data === 'object' && !Array.isArray(data) ? data : {};
    }

    /** Ready mode: a business.js with a name was saved, so the sales page carries no placeholders. */
    ready() { return Boolean(this.get('name')); }

    get(key) {
      const v = this.data[key];
      return typeof v === 'string' ? v.trim() : '';
    }

    social() {
      return (Array.isArray(this.data.social) ? this.data.social : [])
        .filter((s) => s && typeof s === 'object' && Html.safeUrl(s.url))
        .map((s) => ({ label: String(s.label || Html.hostOf(s.url)).trim(), url: Html.safeUrl(s.url) }));
    }

    url(key) { return Html.safeUrl(this.get(key)); }

    /** A local image path (no scheme, no leading slash, no ".."), or ''. */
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

    /** Where every "YES!" button goes: the booking page, else the landing page, else the contact block. */
    actionHref() { return this.url('bookingUrl') || this.url('landingUrl') || '#get-started'; }

    hasChannel() { return Boolean(this.url('bookingUrl') || this.url('landingUrl') || this.tel() || this.mailto()); }

    /** Fills known short placeholders, drops any left over, and tidies the spacing they leave behind. */
    fill(text) {
      const filled = String(text == null ? '' : text).replace(/\[([^\[\]]+)\]/g, (all, inner) => {
        const key = BusinessInfo.FILLS[inner.trim().toLowerCase()];
        return key ? this.get(key) : '';
      });
      return filled.replace(/[ \t]+([.,;:!?])/g, '$1').replace(/[ \t]{2,}/g, ' ').replace(/^[ \t,;:]+|[ \t,;]+$/gm, '').trim();
    }
  }

  /** Validates and merges request-specific research areas without changing the core site registry. */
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
      const groups = (Array.isArray(entry.groups) ? entry.groups : []).map((group) => {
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
      const ordered = (Array.isArray(entries) ? entries : []).map((entry, index) => ({ entry, index }))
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

  /** Page views that a later script (assets/plan.js) plugs in: EmpathyMap.views.register(pageId, ViewClass). */
  class ViewRegistry {
    constructor() { this.views = {}; }
    register(pageId, ViewClass) { if (pageId && typeof ViewClass === 'function') this.views[String(pageId)] = ViewClass; }
    get(pageId) { return this.views[String(pageId)] || null; }
  }

  /** The owner's plan: data/implementation-plan.js is the source of truth; ticks are a localStorage overlay (px-plan). */
  class PlanState {
    static KEY = 'px-plan';

    constructor(data, storage) {
      this.data = data && Array.isArray(data.phases) ? data : null;
      this.storage = storage || null;
      const d = new Date();
      this.today = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
      this.steps = this.data ? this.data.phases.flatMap((ph) => (Array.isArray(ph.steps) ? ph.steps : []).filter((st) => st && st.id).map((st) => Object.assign({}, st, { ph }))) : [];
      this.over = this.read();
    }

    read() {
      try { const v = JSON.parse(this.storage && this.storage.getItem(PlanState.KEY) || '{}'); return v && typeof v === 'object' ? v : {}; } catch (e) { return {}; }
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
      this.businessData = data && typeof data === 'object' ? data : {};
    }

    businessInfo() {
      return new BusinessInfo(this.businessData);
    }

    owner(data) {
      this.ownerData = data && typeof data === 'object' ? data : {};
    }

    ownerAnswer(key) {
      const list = Array.isArray(this.ownerData.answers) ? this.ownerData.answers : [];
      return list.find((a) => a && a.key === String(key)) || null;
    }

    overview(data) {
      this.overviewData = data && typeof data === 'object' ? data : {};
    }

    marketing(data) {
      this.marketingData = data && typeof data === 'object' ? data : {};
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

    areaMeta(areaId) {
      return AREAS.find((a) => a.special && a.id === String(areaId)) || DATA_AREAS.find((a) => a.id === String(areaId)) || TOP_AREAS.find((a) => a.id === String(areaId)) || null;
    }

    commandFor(areaId) {
      return (areaId === 'av' || areaId === 'bj' || areaId === 'ca' || String(areaId || '').startsWith('rq-')) ? '/marketing-research' : '/marketing';
    }

    ownQuotes(pageId) {
      const data = this.getPage(pageId);
      if (!data || !Array.isArray(data.quotes)) return [];
      return data.quotes
        .filter((q) => q && typeof q === 'object')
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

  /** Prose helpers. Internal quote refs ("(bj-05 Q01, bj-05 Q02)") are stripped from prose; each quote carries its ref as a quiet tag instead. */
  class TextRenderer {
    static REF = '(?:(?:av|bj|ca|of|mc|sm|em)-[a-z0-9-]+\\s+Q\\d{1,3}|rq-[a-z0-9-]+-\\d{2}\\s+Q\\d{1,3}|Q\\d{1,3})';
    static GROUP = new RegExp(`\\s*\\((?:\\s*(?:see|e\\.g\\.)?\\s*${TextRenderer.REF}\\s*(?:[,;]|and)?)+\\s*\\)`, 'gi');
    static BARE = new RegExp(`\\s*\\b(?:(?:av|bj|ca|of|mc|sm|em)-[a-z0-9-]+|rq-[a-z0-9-]+-\\d{2})\\s+Q\\d{1,3}\\b`, 'gi');

    strip(text) {
      return String(text == null ? '' : text).replace(TextRenderer.GROUP, '').replace(TextRenderer.BARE, '').replace(/[ \t]+([.,;:!?])/g, '$1');
    }

    inline(text) { return Html.text(this.strip(text)); }

    paragraphs(text) {
      return String(text || '').split(/\n\s*\n/).filter((p) => p.trim()).map((p) => `<p>${this.inline(p).replace(/\n/g, '<br>')}</p>`).join('');
    }

    /** Sentences of a stripped text, for leads such as "What this means". */
    sentences(text) { return this.strip(text).match(/[^.!?]+[.!?]+["”’)]*|[^.!?]+$/g) || []; }
  }

  /** Quotes as figures (mockup .px-qt): verbatim text, who, where, when, source link and a quiet mono ref tag. */
  class QuoteRenderer {
    constructor(store, text) { this.store = store; this.text = text; }

    /** Every quote a page shows: its own, then its quoteRefs, then any extra refs; de-duplicated, each tagged with its page. */
    collect(pageId, data, extraRefs) {
      const seen = new Set(), out = [];
      const add = (hit) => { const key = `${hit.pageId} ${hit.quote.id}`; if (!seen.has(key)) { seen.add(key); out.push(hit); } };
      (Array.isArray(data.quotes) ? data.quotes : []).filter((q) => q && typeof q === 'object').forEach((q) => add({ pageId, quote: q, own: true }));
      [].concat(data.quoteRefs || [], extraRefs || []).forEach((ref) => { const hit = this.store.resolveQuote(ref, pageId); if (hit) add(hit); });
      return out;
    }

    figure(hit, attrs) {
      const q = hit.quote, url = Html.safeUrl(q.url), voice = String(q.voice || '').toLowerCase();
      const raw = String(q.text || '').trim();
      const text = /^["“][\s\S]*["”]$/.test(raw) ? raw : `“${raw}”`;
      const from = hit.own ? '' : `<a href="${hit.pageFile}#${Html.esc(q.id)}">From ${Html.esc(hit.pageTitle)}</a>`;
      const cap = [q.author, q.platform].filter(Boolean).map((x) => `<span>${Html.esc(x)}</span>`).join('') +
        (q.date ? `<span class="px-n">${Html.esc(Html.date(q.date))}</span>` : '') +
        (url ? `<a href="${Html.esc(url)}" target="_blank" rel="noopener">${Html.esc(Html.hostOf(url))}</a>` : '') + from +
        `<code>${Html.esc(hit.pageId)}·${Html.esc(q.id)}</code>`;
      return `<figure class="px-qt ${voice === 'competitor' ? 'co' : (voice === 'data' ? 'da' : 'au')}"${hit.own ? ` id="${Html.esc(q.id)}"` : ''}${attrs || ''}><blockquote>${Html.esc(text)}</blockquote><figcaption>${cap}</figcaption></figure>`;
    }

    /** "Based on N quotes": the cited quotes behind a disclosure, replacing the old ref pills. */
    sources(refs, pageId, label) {
      const hits = (Array.isArray(refs) ? refs : []).map((r) => this.store.resolveQuote(r, pageId)).filter(Boolean);
      return hits.length ? `<details class="px-src"><summary>${label || `Based on ${Html.plural(hits.length, 'quote')}`}</summary>${hits.map((h) => this.figure(h)).join('')}</details>` : '';
    }

    answers(keys) {
      const map = this.store.answerMap();
      const rows = keys.map((key) => {
        const e = map[String(key)], skipped = !e || e.skipped || !String(e.answer || '').trim();
        return `<div><dt>${Html.esc(e && e.question ? e.question : key)}</dt><dd>${skipped ? '<span class="px-muted">Not answered yet</span>' : `<p>${Html.esc(e.answer)}</p>`}</dd></div>`;
      }).join('');
      return `<section class="px-sec"><div class="px-sec-hd"><h2 class="px-h2">From your answers</h2></div><div class="px-panel px-blk">${rows ? `<dl class="px-fl">${rows}</dl>` : '<p>Built from your interview answers.</p>'}</div></section>`;
    }
  }

  /** Generic data blocks (text, fields, list, cards, steps, table) in the shared panel style. Copy mode adds a Copy button per item. */
  class BlockRenderer {
    constructor(text, quotes) { this.text = text; this.quotes = quotes; this.n = 0; }

    renderAll(blocks, pageId, copy) {
      return (Array.isArray(blocks) ? blocks : []).map((b) => this.render(b, pageId, copy)).join('');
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

    copyBtn(id) { return `<button class="px-btn sm" type="button" data-copy="#${id}">${Html.icon('copy')}Copy</button>`; }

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
        const links = (Array.isArray(i.links) ? i.links : []).filter((l) => l && Html.safeUrl(l.url))
          .map((l) => `<a href="${Html.esc(Html.safeUrl(l.url))}" target="_blank" rel="noopener">${Html.esc(l.label || Html.hostOf(l.url))}</a>`).join(' · ');
        return `<article class="px-card"><div class="px-card-hd">${i.title ? `<h3>${Html.esc(i.title)}</h3>` : ''}${i.tag ? `<span class="px-tag plain">${Html.esc(i.tag)}</span>` : ''}${Html.badge(i.flag)}</div>
<div id="${id}">${this.text.paragraphs(i.body)}</div>${i.meta ? `<p class="px-muted">${this.text.inline(i.meta)}</p>` : ''}${links ? `<p class="px-links">${links}</p>` : ''}${copy ? this.copyBtn(id) : ''}${this.quotes.sources(i.quoteRefs, pageId)}</article>`;
      }).join('')}</div>` : '';
    }

    steps(items, pageId) {
      return items.length ? `<ol class="px-steps">${items.map((i, n) => {
        const url = Html.safeUrl(i.url);
        return `<li><em>${n + 1}</em><div><b>${Html.esc(i.label || `Step ${n + 1}`)}</b> ${Html.badge(i.flag)}${this.text.paragraphs(i.text)}${url ? `<p><a href="${Html.esc(url)}" target="_blank" rel="noopener">${Html.esc(Html.hostOf(url))}</a></p>` : ''}${this.quotes.sources(i.quoteRefs, pageId)}</div></li>`;
      }).join('')}</ol>` : '';
    }

    cell(v) {
      const raw = String(v == null ? '' : v).trim(), url = !/\s/.test(raw) ? Html.safeUrl(raw) : '';
      return url ? `<a href="${Html.esc(url)}" target="_blank" rel="noopener">${Html.esc(Html.hostOf(url))}</a>` : this.text.inline(v);
    }

    table(b) {
      const cols = Array.isArray(b.columns) ? b.columns : [], rows = Array.isArray(b.rows) ? b.rows : [];
      if (!cols.length && !rows.length) return '';
      return `<div class="px-tw"><table class="px-tbl">${cols.length ? `<thead><tr>${cols.map((c) => `<th>${Html.esc(c)}</th>`).join('')}</tr></thead>` : ''}<tbody>${rows.map((r) => `<tr>${(Array.isArray(r) ? r : [r]).map((c) => `<td>${this.cell(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
    }
  }

  /** Library read ticks ("Mark as read / used"): a localStorage overlay under px-done, never the headline progress. */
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

  /** Shared chrome: header, top menu, sidebar (with the drawer's area chips), breadcrumb, pager, Mark as read, footer, titles. */
  class Layout {
    constructor(store, plan, read) { this.store = store; this.plan = plan; this.read = read; }

    meta(id) { return PAGES.find((p) => p.id === id) || null; }
    href(id) { const p = id === 'home' ? null : this.meta(id); return p ? p.file : 'index.html'; }
    pagesForArea(areaId) { const a = AREAS.find((x) => x.id === areaId); return a ? a.pages.map((id) => this.meta(id)).filter(Boolean) : []; }
    real(area) { return this.pagesForArea(area.id).filter((p) => !p.placeholder && p.id !== 'overview'); }
    /** The home (overview) belongs to no area, as in the approved mockup. */
    areaOf(id) { return id === 'overview' ? null : AREAS.find((a) => a.pages.includes(id)) || null; }
    groupOf(area, id) { return (area.groups || []).find((g) => g.pages.includes(id)) || null; }
    areaHref(area) { const first = this.real(area)[0] || this.pagesForArea(area.id)[0]; return first ? first.file : 'index.html'; }

    business() {
      const o = this.store.overviewData || {}, m = this.store.marketingData || {};
      return this.store.businessInfo().get('name') || o.business || m.business || '';
    }

    homeTitle() { const name = this.store.businessInfo().get('name'); return name ? `${name} Audience` : 'Your Audience'; }

    /** "<page> · <area> · <business>"; the home keeps "<Company> Audience". */
    title(id) {
      const page = this.meta(id), area = this.areaOf(id);
      if (!page || id === 'overview') return this.homeTitle();
      return [page.title, area ? area.titleText || area.title : '', this.business()].filter(Boolean).join(' · ');
    }

    planLine() { return this.plan.has() ? `${this.plan.count()} of ${this.plan.steps.length} done` : 'Not built yet'; }

    header(id) {
      const cur = this.areaOf(id), page = this.meta(id), [text, href] = SITE_LINKS.header, p = this.plan.pct();
      const top = AREAS.map((a) => {
        const soon = !this.real(a).length, plan = a.id === 'plan';
        const tip = soon ? 'Coming later' : (plan ? `${p}% of your plan done` : a.titleText || a.title);
        return `<a href="${this.areaHref(a)}" class="${soon ? 'soon' : ''}${plan ? ' plan' : ''}"${a === cur ? ' aria-current="page"' : ''} title="${Html.esc(tip)}">${plan ? `<i class="${p === 100 ? 'd' : 'p'}" data-plan-pip style="--p:${p}%"></i>` : ''}${Html.esc(a.title)}</a>`;
      }).join('');
      return `<header class="px-hd"><div class="px-hd-in"><a class="px-wm" href="index.html" aria-label="Home">praxe<span class="px-i">ı</span>c</a>
<button class="px-mb" type="button" aria-expanded="false" aria-controls="px-sb">${Html.icon('menu')}<b>${cur ? Html.esc(cur.title) : 'Menu'}</b><span>${cur && page ? Html.esc(page.title) : 'Home'}</span></button>
<nav class="px-top" aria-label="Areas">${top}</nav><span class="px-sp"></span><a class="px-sup" href="${href}" target="_blank" rel="noopener">${text}</a></div></header>`;
    }

    state(p, plan) { return p.placeholder ? 'soon' : (plan ? 'plan' : (this.read.has(p.id) ? 'done' : 'todo')); }

    sidebar(id) {
      const area = this.areaOf(id);
      const chips = `<div class="px-areas"><div class="px-areas-hd"><span class="px-eyebrow">Areas</span><button class="px-x" type="button" data-nav-close aria-label="Close menu">${Html.icon('x')}</button></div>
<nav><a href="index.html"${area ? '' : ' aria-current="page"'}>Home</a>${AREAS.map((a) => `<a href="${this.areaHref(a)}"${this.real(a).length ? '' : ' class="soon"'}${a === area ? ' aria-current="page"' : ''}>${Html.esc(a.title)}</a>`).join('')}</nav></div>`;
      if (!area) return `<aside class="px-sb home" id="px-sb" aria-label="Areas">${chips}${this.nextCard(id)}</aside>`;
      const plan = area.id === 'plan';
      const head = plan
        ? `<div class="px-sb-hd"><div class="px-eyebrow">${Html.esc(this.business() || 'Your business')}</div><div class="px-sb-t">Your plan<small class="px-n" data-plan-count>${this.planLine()}</small></div><div class="px-meter"><i data-plan-meter style="--p:${this.plan.pct()}%"></i></div></div>`
        : `<div class="px-sb-hd"><div class="px-eyebrow">Library</div><div class="px-sb-t">${Html.esc(area.titleText || area.title)}<small class="px-n">${Html.plural(this.real(area).length, 'page')}</small></div></div>`;
      const groups = (area.groups || [{ title: '', pages: area.pages }]).map((g) => {
        const list = g.pages.map((pid) => this.meta(pid)).filter(Boolean);
        return `<div class="px-grp">${g.title && !plan ? `<h4>${Html.esc(g.title)}<span class="px-n">${list.filter((p) => !p.placeholder).length}</span></h4>` : ''}<ul>${list.map((p) =>
          `<li><a class="px-pg" data-id="${p.id}" href="${p.file}" data-s="${this.state(p, plan)}"${p.id === id ? ' aria-current="page"' : ''}><span class="px-st" aria-hidden="true"></span>${Html.esc(p.id === 'overview' ? 'Research overview' : p.title)}${p.placeholder ? '<small>Coming later</small>' : ''}</a></li>`).join('')}</ul></div>`;
      }).join('');
      return `<aside class="px-sb" id="px-sb" aria-label="${Html.esc(area.title)} pages">${chips}${head}${groups}${this.nextCard(id)}</aside>`;
    }

    /** Next open plan step; with no plan data, the next unread library page (Up next). */
    nextCard(id) {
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

    /** Breadcrumb, title and the page's question. */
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

    /** "Mark as read" (research) or "Mark as used" (copy) at the foot of a library page. */
    done(id, use) {
      const on = this.read.has(id), label = use ? 'Mark as used' : 'Mark as read', state = use ? 'In use' : 'Read';
      return `<div class="px-done"><p>${use ? 'Using it somewhere? Tick it off so you know what’s live.' : 'Read it? Tick it off and the sidebar keeps your place.'}</p><button class="px-btn pri" type="button" data-mark="${id}" data-label="${label}" data-on="${state}" aria-pressed="${on}">${on ? `✓ ${state}` : label}</button></div>`;
    }

    footer() {
      const links = [[SITE_LINKS.offer.text, SITE_LINKS.offer.href], ...SITE_LINKS.footer].map((l) => `<a href="${l[1]}" target="_blank" rel="noopener">${Html.esc(l[0])}</a>`).join('');
      return `<footer class="px-foot"><span class="px-wm sm" aria-label="Praxeic">praxe<span class="px-i">ı</span>c</span><a href="${CREDIT.href}" target="_blank" rel="noopener">${Html.esc(CREDIT.text)}</a><nav aria-label="Praxeic">${links}</nav></footer>`;
    }
  }

  /** Research pages (avatar, buyer's journey, competitors, special requests): the point first, then findings, views and evidence. */
  class ResearchPage {
    constructor(r) { this.r = r; this.text = r.text; this.quotes = r.quotes; }

    /** The first three tagged items of blocks[0], by quote count. */
    findings(data) {
      const b = Array.isArray(data.blocks) ? data.blocks[0] : null;
      const items = b && b.type === 'list' && Array.isArray(b.items) ? b.items.filter((i) => i && typeof i === 'object' && i.tag) : [];
      return { block: items.length ? b : null, items, top: items.map((it, i) => ({ it, i, n: (it.quoteRefs || []).length })).sort((a, z) => z.n - a.n || a.i - z.i).slice(0, 3).map((x) => x.it) };
    }

    render(page, data) {
      const f = this.findings(data), cv = data.competitorView && typeof data.competitorView === 'object' ? data.competitorView : null;
      const hits = this.quotes.collect(page.id, data, cv ? cv.quoteRefs : []);
      const coKeys = new Set((cv && cv.quoteRefs || []).map((r) => { const p = this.r.store.parseRef(r, page.id); return p ? `${p.pageId} ${p.qid}` : ''; }));
      const keysOf = (h) => f.items.filter((it) => (it.quoteRefs || []).some((r) => { const p = this.r.store.parseRef(r, page.id); return p && p.pageId === h.pageId && p.qid === h.quote.id; }))
        .map((it) => Html.slug(it.tag)).concat(coKeys.has(`${h.pageId} ${h.quote.id}`) || String(h.quote.voice) === 'competitor' ? ['co'] : []);
      const ev = hits.map((h) => ({ h, k: keysOf(h) }));
      const top = f.top.length ? `<div class="rp-top" role="list" aria-label="Top findings">${f.top.map((it, i) => {
        const n = ev.filter((e) => e.k.includes(Html.slug(it.tag))).length;
        return `<div class="rp-f" role="listitem"><b><em>${i + 1}</em>${Html.esc(it.tag)}</b><p>${this.text.inline(it.text)}</p>${n ? `<button type="button" data-jump="${Html.slug(it.tag)}">See ${Html.plural(n, 'quote')}</button>` : ''}</div>`;
      }).join('')}</div>` : '';
      const rest = (Array.isArray(data.blocks) ? data.blocks : []).filter((b) => b !== f.block);
      const body = page.area === 'av' ? this.r.avatarBody(data, page.id) : this.r.blocks.renderAll(rest, page.id);
      const answerKeys = Array.isArray(data.answerKeys) ? data.answerKeys.filter(Boolean) : [];
      return `${this.r.statement(data, 'In one sentence')}${top}${this.views(page, data, f, ev, cv)}${body}${this.evidence(f, ev)}${data.source === 'answers' || answerKeys.length ? this.quotes.answers(answerKeys) : ''}${this.r.ideas(data, page.id)}`;
    }

    /** Owner, audience and competitors side by side, each with a verdict tag, then "What this means". */
    views(page, data, f, ev, cv) {
      const ov = data.ownerView && typeof data.ownerView === 'object' ? data.ownerView : null, c = data.confirmation && typeof data.confirmation === 'object' ? data.confirmation : {};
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
      return `<section class="px-sec" aria-labelledby="rp-pv"><div class="px-sec-hd"><div><h2 class="px-h2" id="rp-pv">Three points of view</h2><p>Where you, your customers and your competitors agree, and where they don’t.</p></div></div>
<div class="px-panel"><div class="rp-pv">
<div class="rp-col you"><h3>What you said ${Html.verdict('owner', v('owner').verdict)}</h3>${ov ? `<p>${this.text.inline(ov.text)}</p>${ans ? quote(ans.answer, 'Your interview answer') : ''}` : notYet('the owner interview')}</div>
<div class="rp-col"><h3>Your audience says <span class="px-tag plain px-n">${Html.plural(aud.length, 'quote')}</span></h3><p>${Html.esc(audClaim)}</p>${lead ? quote(lead.h.quote.text, who(lead)) : ''}</div>
<div class="rp-col"><h3>Competitors say ${Html.verdict('competitors', v('competitors').verdict)}</h3>${cv ? `<p>${this.text.inline(cv.text)}</p>${coLead ? quote(coLead.h.quote.text, who(coLead)) : ''}` : notYet('competitor research')}</div>
</div>${meaning}</div></section>`;
    }

    evidence(f, ev) {
      if (!ev.length) return `<section class="px-sec"><div class="px-sec-hd"><h2 class="px-h2">The evidence</h2></div><p class="px-muted">No quotes are attached to this page yet.</p></section>`;
      const chips = f.items.map((it) => [Html.slug(it.tag), it.tag]).concat([['co', 'Competitors']])
        .map(([k, t]) => [k, t, ev.filter((e) => e.k.includes(k)).length]).filter((x) => x[2]);
      const seg = chips.length ? `<div class="px-seg" data-target="#rp-list" role="group" aria-label="Filter quotes"><button type="button" data-v="all" aria-pressed="true">All<span>${ev.length}</span></button>${chips.map(([k, t, n]) => `<button type="button" data-v="${k}">${Html.esc(t)}<span>${n}</span></button>`).join('')}</div>` : '';
      return `<section class="px-sec" aria-labelledby="rp-ev"><div class="px-sec-hd"><div><h2 class="px-h2" id="rp-ev">The evidence, in their own words</h2><p>Every quote is copied exactly and links to where it was said.</p></div>${seg}</div>
<div class="px-panel rp-ev" id="rp-list">${ev.map((e) => this.quotes.figure(e.h, ` data-k="${e.k.join(' ') || 'none'}"`)).join('')}</div></section>`;
    }
  }

  /** Copy pages (General, offer, sales page, posts): a copy sheet with Copy, Full/Short, word count, and why it's worded this way. */
  class CopyPage {
    static SLOTS = { audience: 'Who', desire: 'What they want', problem: 'What’s in the way', solution: 'How you fix it' };
    static SHORT = /^A short(?:er)?\b[^:]*:\s*(.+)$/i;

    constructor(r) { this.r = r; this.text = r.text; this.quotes = r.quotes; }

    short(data) {
      if (typeof data.short === 'string' && data.short.trim()) return data.short.trim();
      const hit = (Array.isArray(data.explore) ? data.explore : []).map((x) => this.text.strip(typeof x === 'string' ? x : x && x.text)).map((t) => CopyPage.SHORT.exec(t)).find(Boolean);
      return hit ? hit[1].trim() : '';
    }

    /** Wraps each slot's words, where they appear in the sentence, in a <mark> the slot list can light up. */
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
      const slots = slotBlock ? (slotBlock.items || []).filter((i) => i && typeof i === 'object') : [];
      const words = (t) => (t.match(/\S+/g) || []).length;
      const checks = slots.filter((s) => s.flag === 'inference');
      const sheet = full ? `<section class="px-panel gp-sheet" aria-label="Your words" data-sheet>
<div class="gp-bar">${short ? `<div class="px-seg" data-ver role="group" aria-label="Version"><button type="button" data-v="full" aria-pressed="true">Full version</button><button type="button" data-v="short">Short, said out loud</button></div>` : '<span class="px-eyebrow">In one sentence</span>'}
<button class="px-btn lime" type="button" data-copy="#gp-full">${Html.icon('copy')}Copy</button></div>
<p class="gp-txt" id="gp-full" contenteditable="true" spellcheck="false">${slots.length ? this.marked(full, slots) : Html.text(full)}</p>${short ? `<p class="gp-txt" id="gp-short" contenteditable="true" spellcheck="false" hidden>${Html.esc(short)}</p>` : ''}
<div class="gp-ft"><span><b class="px-n" data-wc>${Html.plural(words(full), 'word')}</b> · <span class="px-n" data-sec>about ${Math.max(2, Math.round(words(full) / 2.5))} seconds</span> out loud</span><span>Click the text to change the wording, then copy.</span></div></section>` : '';
      const note = checks.length || (data.statement && data.statement.flag === 'inference')
        ? `<div class="px-note">${Html.icon('warn')}<span><b>Check one thing before you use it.</b> ${checks.length ? checks.map((s) => `The “${Html.esc((CopyPage.SLOTS[String(s.label).toLowerCase()] || s.label).toLowerCase())}” part, <i>${Html.esc(s.text)}</i>,`).join(' ') + ' is our proposal from the research.' : 'Part of this is our proposal from the research.'} Make sure it describes what you actually deliver.</span></div>` : '';
      const why = slots.length ? `<section class="px-sec" aria-labelledby="gp-hb"><div class="px-sec-hd"><div><h2 class="px-h2" id="gp-hb">Why it’s worded this way</h2><p>Each part answers one question, using your customers’ own words. Point at a part to see it in the sentence.</p></div></div>
<ul class="px-panel gp-slots">${slots.map((s, i) => `<li class="gp-slot" data-s="s${i}" tabindex="0"><span>${Html.esc(CopyPage.SLOTS[String(s.label).toLowerCase()] || s.label)}</span><p>${this.text.inline(s.text)}${s.flag === 'inference' ? ' <span class="px-tag warn">Check this</span>' : ''}</p>${this.quotes.sources(s.quoteRefs, page.id, 'Why: see the quote')}</li>`).join('')}</ul></section>` : '';
      const others = this.r.blocks.renderAll(blocks.filter((b) => b !== slotBlock), page.id, true);
      return `${sheet}${note}${page.area === 'copy' ? this.r.businessStrip() : ''}${why}${others}${this.r.extras(page, data)}${this.quotes.sources(data.quoteRefs, page.id, 'The research behind this page')}${this.ask()}${this.r.ideas(data, page.id, CopyPage.SHORT)}`;
    }

    /** "End with one ask", straight from the business details. */
    ask() {
      const info = this.r.store.businessInfo(), cta = info.get('cta');
      if (!cta) return '';
      const where = [Html.hostOf(info.url('bookingUrl')) && info.url('bookingUrl').replace(/^https?:\/\/(www\.)?/, ''), info.get('phone')].filter(Boolean).join(' · ');
      return `<section class="px-sec"><div class="px-sec-hd"><div><h2 class="px-h2">End with one ask</h2><p>From your business details. Say it straight after.</p></div></div>
<div class="px-panel gp-cta"><p id="gp-ask">${Html.esc(cta)}${where ? `<small>${Html.esc(where)}</small>` : ''}</p><button class="px-btn sm" type="button" data-copy="#gp-ask">Copy</button><a class="px-btn sm" href="business.html">Edit business details</a></div></section>`;
    }
  }

  /** Picks the page type and assembles its body; shared sections (statement, ideas, notes, business) live here. */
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
      if (page.placeholder) body = '<div class="px-panel px-soon"><b>Coming later</b><p>This page arrives in a later update.</p></div>';
      else if (page.summary) body = this.summaryPage(page);
      else if (page.area === 'plan') body = this.notBuilt('/marketing', 'to build your plan');
      else if (id === 'overview') return this.overview();
      else if (id === 'business') body = this.businessPage();
      else if (!data) body = this.notBuilt(this.store.commandFor(page.area), 'to build this page');
      else if (research) body = new ResearchPage(this).render(page, data);
      else if (page.area === 'copy' || page.area === 'offer') body = new CopyPage(this).render(page, data);
      else body = `${this.statement(data, 'In one sentence')}${page.area === 'social' ? new SocialRenderer(this).render(page.id, data) : ''}${page.area === 'email' ? new EmailRenderer(this).render(page.id, data) : ''}${page.area === 'social' && SOCIAL.methodPages.includes(id) ? '' : this.blocks.renderAll(data.blocks, id)}${this.ideas(data, id)}`;
      const notes = data && Array.isArray(data.notes) ? data.notes.filter((n) => String(n || '').trim()) : [];
      const built = data && data.built ? `<p class="px-meta">${notes.map((n) => this.text.inline(n)).join(' ')} Built ${Html.esc(Html.date(data.built))}.</p>` : '';
      const use = page.area === 'copy' || page.area === 'offer' || page.area === 'social' || page.area === 'email';
      const tools = data && (id === 'sm-calendar' || id === 'sm-tracker') ? SocialRenderer.TOOLS[id] : '';
      return `${id === 'sm-tracker' && data ? new SocialRenderer(this).notice() : ''}${L.head(id, '', tools)}${body}${built}${page.placeholder || !page.area || page.area === 'plan' ? '' : L.done(id, use)}${L.pager(id)}`;
    }

    notBuilt(cmd, what) {
      return `<div class="px-panel px-empty"><p>Not built yet. Run <code>${Html.esc(cmd)}</code> ${what}.</p></div>`;
    }

    /** Minimal home when no home view is registered (assets/plan.js missing). */
    overview() {
      const areas = AREAS.filter((a) => this.layout.real(a).length).map((a) => `<li><a href="${this.layout.areaHref(a)}">${Html.esc(a.titleText || a.title)}</a></li>`).join('');
      return `<h1 class="px-h1">${Html.esc(this.layout.homeTitle())}</h1><p class="px-q">${Html.esc((this.store.overviewData || {}).audience || '')}</p><div class="px-panel px-blk"><ul class="px-li">${areas}</ul></div>`;
    }

    statement(data, label) {
      const st = typeof data.statement === 'string' ? { text: data.statement } : (data.statement || {});
      if (st.text && data.source === 'method') return `<p class="px-lead"><span class="px-pill">The method, not evidence</span>${this.text.inline(st.text)}</p>`;
      return st.text ? `<section class="rp-ess"><div class="px-eyebrow">${label} ${Html.badge(st.flag)}</div><p>${this.text.inline(st.text)}</p></section>` : '';
    }

    ideas(data, pageId, skip) {
      const items = (Array.isArray(data.explore) ? data.explore : []).filter(Boolean).map((x) => (typeof x === 'string' ? { text: x } : x))
        .filter((x) => !(skip && skip.test(this.text.strip(x.text))));
      return items.length ? `<section class="px-sec" aria-labelledby="rp-id"><div class="px-sec-hd"><div><h2 class="px-h2" id="rp-id">Ideas worth testing</h2><p>Hunches from the research. Not proven yet.</p></div></div>
<ul class="rp-ideas">${items.map((x) => `<li>${Html.icon('bulb')}<div>${this.text.inline(x.text)}${this.quotes.sources(x.quoteRefs, pageId)}</div></li>`).join('')}</ul></section>` : '';
    }

    summaryPage(page) {
      const area = this.layout.areaOf(page.id);
      const links = (area ? this.layout.real(area) : []).filter((p) => p.id !== page.id).map((p) => `<li><a href="${p.file}">${Html.esc(p.title)}</a></li>`).join('');
      return `<section class="rp-ess"><p>${Html.esc(page.summary)}</p></section><div class="px-panel px-blk"><ul class="px-li">${links}</ul></div>`;
    }

    businessValue(info, f) {
      if (f.type === 'links') return info.social().map((s) => `<a href="${Html.esc(s.url)}" target="_blank" rel="noopener">${Html.esc(s.label)}</a>`).join(' · ');
      const v = info.get(f.key);
      if (!v) return '';
      const href = f.type === 'url' ? info.url(f.key) : (f.type === 'tel' ? info.tel() : (f.type === 'email' ? info.mailto() : ''));
      if (!href) return f.type === 'path' ? `<code>${Html.esc(v)}</code>` : Html.esc(v);
      return `<a href="${Html.esc(href)}"${f.type === 'url' ? ' target="_blank" rel="noopener"' : ''}>${Html.esc(v)}</a>`;
    }

    businessPage() {
      const info = this.store.businessInfo(), d = info.data, skipped = new Set(Array.isArray(d.skipped) ? d.skipped : []);
      if (!info.ready()) return this.notBuilt('/marketing', 'to save your business details from the owner interview');
      const rows = BUSINESS_FIELDS.map((f) => `<div><dt>${Html.esc(f.label)}</dt><dd>${this.businessValue(info, f) || `<span class="px-muted">${skipped.has(f.key) ? 'Skipped' : 'Not given yet'}</span>`}</dd></div>`).join('');
      return `${d.note ? `<div class="px-note">${Html.icon('warn')}<span><b>Check your details.</b> ${Html.esc(d.note)}</span></div>` : ''}
<section class="px-sec" id="business-details"><div class="px-sec-hd"><div><h2 class="px-h2">${Html.esc(info.get('name'))}</h2><p>Your own statements, as you gave them${d.updated ? ` · updated ${Html.esc(Html.date(d.updated))}` : ''}. The sales page, copy and posts use them. Change them in <code>data/business.js</code>, then rebuild <code>landing.html</code>.</p></div></div><div class="px-panel px-blk"><dl class="px-fl">${rows}</dl></div></section>`;
    }

    /** Copy pages: the contact details and call to action this copy uses. */
    businessStrip() {
      const info = this.store.businessInfo();
      if (!info.ready()) return '<div class="px-note">' + Html.icon('warn') + '<span>No business details yet, so this copy may still hold placeholders. Run <code>/marketing</code> to add them on the <a href="business.html">Business details</a> page.</span></div>';
      return '';
    }

    avatarBody(data, pageId) {
      const blocks = (Array.isArray(data.blocks) ? data.blocks : []).filter((b) => b && typeof b === 'object');
      const anchor = (h) => `av-${Html.slug(h)}`;
      const glance = AVATAR_SECTIONS.filter((s) => s.tags).map((s) => {
        const b = blocks.find((x) => x.type === s.type && x.heading === s.heading);
        const likely = (b && Array.isArray(b.items) ? b.items : []).filter((i) => i && String(i.likelihood || '').toLowerCase() === 'high');
        return likely.length ? `<div><dt><a href="#${anchor(s.heading)}">${Html.esc(s.heading)}</a></dt><dd>${likely.map((i) => `<span class="px-tag plain">${Html.esc(i.tag || '')}</span>`).join(' ')}</dd></div>` : '';
      }).join('');
      const toc = blocks.filter((b) => b.heading).map((b) => `<a class="px-chip" href="#${anchor(b.heading)}">${Html.esc(b.heading)}</a>`).join('');
      return `${glance ? `<section class="px-sec"><div class="px-sec-hd"><h2 class="px-h2">Most likely, at a glance</h2></div><div class="px-panel px-blk"><dl class="px-fl">${glance}</dl></div></section>` : ''}
${toc ? `<nav class="px-toc" aria-label="On this page">${toc}</nav>` : ''}${blocks.map((b) => (b.heading ? `<div id="${anchor(b.heading)}">${this.blocks.render(b, pageId)}</div>` : this.blocks.render(b, pageId))).join('')}`;
    }

    /** Sales page export + checklist + where each paragraph comes from; the week of posts. */
    extras(page, data) {
      if (page.id === 'mc-posts') return this.posts(data.posts, page.id);
      if (page.id !== 'mc-landing' || !data.landing || typeof data.landing !== 'object') return '';
      const l = data.landing, items = (Array.isArray(l.beforePublish) ? l.beforePublish : []).map((x) => String(x || '').trim()).filter(Boolean);
      if (l.connectNote && !items.some((i) => i.includes(l.connectNote))) items.push(String(l.connectNote));
      return `<div class="px-panel gp-cta"><p>Your standalone sales page<small>One page with inline styles, no scripts and no outside requests, ready to publish.</small></p><a class="px-btn pri sm" href="landing.html">Open landing.html</a></div>
${items.length ? `<section class="px-sec"><div class="px-sec-hd"><h2 class="px-h2">Before you publish</h2></div><div class="px-panel px-blk"><ul class="px-li">${items.map((i) => `<li><p>${this.text.inline(i)}</p></li>`).join('')}</ul></div></section>` : ''}${this.trace(l, page.id)}`;
    }

    trace(l, pageId) {
      const rows = [], obj = (x) => x && typeof x === 'object';
      const add = (label, text, refs) => { if (String(text || '').trim()) rows.push([label, text, refs]); };
      const paras = (label, s) => (obj(s) && Array.isArray(s.paragraphs) ? s.paragraphs : []).forEach((p, i) => add(`${label} · paragraph ${i + 1}`, obj(p) ? p.text : p, obj(p) ? p.quoteRefs : []));
      paras('Opening', l.opener);
      (obj(l.opener) && Array.isArray(l.opener.pullQuotes) ? l.opener.pullQuotes : []).filter(obj).forEach((q, i) => { add(`Pull-quote ${i + 1} intro`, q.intro, q.introRefs); add(`Pull-quote ${i + 1}`, q.text, q.quoteRef ? [q.quoteRef] : []); });
      paras('Cost of inaction', l.cost); paras('Why usual fixes miss', l.marketGap); paras('A better way', l.betterWay);
      (obj(l.betterWay) && Array.isArray(l.betterWay.imagine) ? l.betterWay.imagine : []).forEach((m, i) => add(`Imagine ${i + 1}`, obj(m) ? m.text : m, obj(m) ? m.quoteRefs : []));
      paras('Clarity', l.clarity);
      (Array.isArray(l.benefits) ? l.benefits : []).filter(obj).forEach((b, i) => add(`Benefit ${i + 1}`, b.aside ? `${b.text || ''} (${b.aside})` : b.text, b.quoteRefs));
      (obj(l.features) && Array.isArray(l.features.items) ? l.features.items : []).filter(obj).forEach((f, i) => add(`Feature ${i + 1}`, `${f.name || ''}: ${f.description || ''}`, f.quoteRefs));
      (obj(l.plan) && Array.isArray(l.plan.steps) ? l.plan.steps : []).forEach((s, i) => add(`Step ${i + 1}`, obj(s) ? s.text : s, obj(s) ? s.quoteRefs : []));
      paras('Guarantee', l.guarantee); paras('Why now', l.urgency);
      (Array.isArray(l.faq) ? l.faq : []).filter(obj).forEach((q, i) => add(`FAQ ${i + 1}`, `${q.question || ''} ${q.answer || ''}`.trim(), q.quoteRefs));
      paras('Closing letter', l.letter);
      return rows.length ? `<section class="px-sec"><div class="px-sec-hd"><div><h2 class="px-h2">Where each paragraph comes from</h2><p>The buyer quotes behind landing.html, paragraph by paragraph.</p></div></div><div class="px-panel px-blk"><ul class="px-li">${rows.map(([label, text, refs]) =>
        `<li><div class="px-li-hd"><b>${Html.esc(label)}</b></div><p>${Html.esc(this.text.strip(text))}</p>${this.quotes.sources(refs, pageId) || '<span class="px-tag warn">No buyer quote: your claim, confirm it</span>'}</li>`).join('')}</ul></div></section>` : '';
    }

    posts(posts, pageId) {
      const list = (Array.isArray(posts) ? posts : []).filter((p) => p && typeof p === 'object');
      return list.length ? `<section class="px-sec"><div class="px-sec-hd"><h2 class="px-h2">The posts</h2></div>${list.map((p, i) => {
        const format = POST_FORMATS.find((f) => f.id === p.format), id = `post-${i + 1}`;
        const text = (Array.isArray(p.parts) ? p.parts : []).map((x) => String(x && x.text || '')).join('\n\n');
        return `<article class="px-panel sp-post"><div class="sp-hd"><h3>${Html.esc(p.title || '')}</h3>${format ? `<span class="px-tag plain">${Html.esc(format.title)}</span>` : ''}${Html.badge(p.flag)}<button class="px-btn sm" type="button" data-copy="#${id}">${Html.icon('copy')}Copy</button></div>
<div class="sp-txt" id="${id}">${text.split('\n').map((line) => (line.trim() ? `<p>${this.text.inline(line)}</p>` : '')).join('')}</div>${this.quotes.sources(p.quoteRefs, pageId)}</article>`;
      }).join('')}</section>` : '';
    }
  }

  /** Local calendar dates as "YYYY-MM-DD" strings; weeks start on Monday. */
  class Day {
    static iso(d) { return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; }
    static today() { return Day.iso(new Date()); }
    static of(s) { return new Date(`${s}T12:00:00`); }
    static add(s, n) { const d = Day.of(s); d.setDate(d.getDate() + n); return Day.iso(d); }
    static monday(s) { return Day.add(s, -((Day.of(s).getDay() + 6) % 7)); }
    static wd(s) { return ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][Day.of(s).getDay()]; }
    static short(s) { return `${Day.wd(s)} ${Html.MONTHS[+s.slice(5, 7) - 1].slice(0, 3)} ${+s.slice(8, 10)}`; }
    static month(m) { return `${Html.MONTHS[+m.slice(5, 7) - 1] || ''} ${m.slice(0, 4)}`; }
  }

  /** Social Media pages: strategy steps, places, posts and scripts with Copy, plus the calendar and tracker. */
  class SocialRenderer {
    static TOOLS = {
      'sm-calendar': `<div class="px-seg" data-cal-view role="group" aria-label="View"><button type="button" data-v="month" aria-pressed="true">Month</button><button type="button" data-v="week">Week</button></div><button class="px-btn sm" type="button" data-print>${Html.icon('print')}Print</button>`,
      'sm-tracker': `<a class="px-btn sm" href="social-calendar.html">Calendar</a><button class="px-btn sm" type="button" data-print>${Html.icon('print')}Print worksheet</button>`
    };

    constructor(r) { this.r = r; this.store = r.store; this.text = r.text; }

    render(pageId, data) {
      if (pageId === 'sm-strategy') return this.cover(data.plan || {}) + this.r.blocks.renderAll(data.blocks, pageId);
      if (pageId === 'sm-places') return this.places(data.places, pageId);
      if (SOCIAL.kinds[pageId]) return this.posts(data.posts, pageId);
      if (pageId === 'sm-calendar') return new CalendarView(this, data, Day.today()).render();
      if (pageId === 'sm-tracker') return new TrackerView(this, data, Day.today()).render();
      return '';
    }

    list(v) { return Array.isArray(v) ? v.filter((x) => x && typeof x === 'object') : []; }

    /** The tracker notice, with the free AI employee offer and the Google Sheets tracker copy link (0.9.1). */
    notice() {
      return `<aside class="sc-note tracker-notice"><span>${Html.esc(SITE_LINKS.notice)} <a href="${SITE_LINKS.offer.href}" target="_blank" rel="noopener">${Html.esc(SITE_LINKS.offer.text)} →</a></span><span class="tracker-sheet">${Html.esc(SITE_LINKS.sheet.label)} <a href="${SITE_LINKS.sheet.href}" target="_blank" rel="noopener">${Html.esc(SITE_LINKS.sheet.text)}</a></span></aside>`;
    }

    stepHref(page, kind) {
      const meta = this.store.pageMeta(page);
      const hit = meta && kind ? this.list((this.store.getPage(page) || {}).posts).find((p) => p.kind === kind && p.id) : null;
      return meta ? (hit ? `${meta.file}#${hit.id}` : meta.file) : '';
    }

    /** Ticks live in data/sm-strategy.js (plan.steps[].done); the AI edits that file. */
    cover(plan) {
      const by = new Map(this.list(plan.steps).map((s) => [s.id, s]));
      const done = SOCIAL.plan.filter((p) => (by.get(p[0]) || {}).done === true).length;
      return `<section class="px-sec"><div class="px-sec-hd"><div><h2 class="px-h2">The goal: book more appointments</h2><p>Go where your audience already is, help them for free, and move the people who engage into real conversations.</p></div><span class="px-tag plain px-n">${done} of ${SOCIAL.plan.length} done</span></div>
<ol class="px-panel sc-tl">${SOCIAL.plan.map(([id, title, page, kind], i) => {
        const s = by.get(id) || {}, on = s.done === true, href = this.stepHref(page, kind), target = this.store.pageMeta(page);
        return `<li id="step-${id}"><span class="px-ck" role="img" aria-label="${on ? 'Done' : 'Not done yet'}" aria-checked="${on}">${on ? Html.icon('check') : i + 1}</span><div><b>${Html.esc(title)}</b>${s.text ? `<p>${this.text.inline(s.text)}</p>` : ''}<p class="px-links">${href ? `<a href="${href}">Open ${Html.esc(target.title)} →</a>` : ''}${id === 'S7' ? ' <a href="landing.html">Your sales page →</a>' : ''}${on && s.doneOn ? ` <span class="px-tag ok">Done ${Html.esc(Html.date(s.doneOn))}</span>` : ''}</p></div></li>`;
      }).join('')}</ol><p class="px-meta">Tell your AI when you finish a step and it ticks it in <code>data/sm-strategy.js</code>.</p></section>`;
    }

    places(places, pageId) {
      const rows = (p) => [['Size', p.size], ['Activity', p.activity], ['Self-promotion rules', p.rules], ['Posts that fit', (Array.isArray(p.fits) ? p.fits : []).map((k) => SOCIAL.labels[k] || k).join(', ')], ['Move them to your audience', p.move], ['Checked', p.checked]]
        .filter((x) => String(x[1] || '').trim()).map((x) => `<div><dt>${x[0]}</dt><dd>${this.text.inline(x[1])}</dd></div>`).join('');
      const cards = this.list(places).map((p) => {
        const url = Html.safeUrl(p.url);
        return `<article class="px-panel sp-post" id="${Html.esc(p.id || '')}"><div class="sp-hd"><h3>${Html.esc(p.name || '')}</h3><span class="px-tag plain">${Html.esc(p.platform || '')}</span>${p.status ? `<span class="px-tag${/^Active/.test(p.status) ? ' ok' : ''}">${Html.esc(p.status)}</span>` : ''}${Html.badge(p.flag)}</div>
${url ? `<p class="px-links"><a href="${Html.esc(url)}" target="_blank" rel="noopener">${Html.esc(Html.hostOf(url) + url.replace(/^https?:\/\/[^/]+/, ''))}</a></p>` : ''}<dl class="px-fl">${rows(p)}</dl>${this.r.quotes.sources(p.quoteRefs, pageId)}</article>`;
      }).join('');
      return cards ? `<section class="px-sec"><div class="px-sec-hd"><h2 class="px-h2">The places</h2></div>${cards}</section>` : '';
    }

    posts(posts, pageId) {
      const cards = this.list(posts).map((p) => {
        const id = Html.esc(p.id || ''), meta = [['Where', p.where], ['Image', p.image]].filter((x) => String(x[1] || '').trim()).map((x) => `<span><b>${x[0]}</b> ${this.text.inline(x[1])}</span>`).join('') +
          (p.next ? `<span><b>Then post</b> <a href="#${Html.esc(p.next)}">${Html.esc(p.next)}</a></span>` : '');
        return `<article class="px-panel sp-post" id="${id}"><div class="sp-hd"><h3><code>${id}</code>${Html.esc(p.title || '')}</h3><span class="px-tag plain">${Html.esc(SOCIAL.labels[p.kind] || p.kind || '')}</span>${Html.badge(p.flag)}<button class="px-btn sm" type="button" data-copy="#t-${id}">${Html.icon('copy')}Copy</button></div>
${meta ? `<p class="sp-meta">${meta}</p>` : ''}<div class="sp-txt" id="t-${id}">${String(p.text || '').split('\n').map((l) => (l.trim() ? `<p>${this.text.inline(l)}</p>` : '')).join('')}</div>${this.r.quotes.sources(p.quoteRefs, pageId)}</article>`;
      }).join('');
      return cards ? `<section class="px-sec"><div class="px-sec-hd"><h2 class="px-h2">${pageId === 'sm-scripts' ? 'The scripts' : 'The posts'}</h2></div>${cards}</section>` : '';
    }

    /** "sm-group-posts G01" -> the post, its page file and whether it is a group or profile post. */
    entry(ref) {
      const [pageId, id] = String(ref || '').trim().split(/\s+/), meta = this.store.pageMeta(pageId);
      const post = this.list((this.store.getPage(pageId) || {}).posts).find((p) => p.id === id) || {};
      return { id: id || String(ref || ''), file: meta ? `${meta.file}#${id}` : '', grp: pageId === 'sm-group-posts', title: post.title || '', kind: SOCIAL.labels[post.kind] || post.kind || '' };
    }

    link(e) { return e.file ? `<a class="sc-ttl" href="${e.file}"><code>${Html.esc(e.id)}</code>${Html.esc(e.title)}</a>` : `<span class="sc-ttl">${Html.esc(e.id)}</span>`; }
  }

  /** Posting calendar (social-calendar-design.html): day panel, month/week grid, coming up, history by month. */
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
<section class="px-panel sc-sheet"><div class="sc-sheet-hd"><h2 class="sc-month" data-cal-title>${this.title()}</h2><div class="sc-pn"><button type="button" data-d="-1" aria-label="Previous">${Html.icon('prev')}</button><button type="button" data-d="1" aria-label="Next">${Html.icon('next')}</button></div></div>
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
        h += `<button type="button" class="${cls}" data-date="${s}"${out ? ' tabindex="-1" aria-hidden="true"' : ` aria-label="${Day.short(s)}, ${day ? Html.plural(this.posts(day).length, 'post') : 'nothing planned'}"`}><span class="sc-dn"><b>${+s.slice(8)}</b></span>${out ? '' : `<span class="sc-evs">${this.posts(day).map(({ e, k }) => `<span class="sc-ev" data-s="${k}">${this.pl(e)}<b>${Html.esc(e.id)}</b><span>${Html.esc(e.title)}</span></span>`).join('')}</span>`}</button>`;
      }
      return `${h}</div>`;
    }

    weekGrid() {
      const a = Day.monday(this.sel);
      return `<div class="sc-week">${[0, 1, 2, 3, 4, 5, 6].map((i) => {
        const s = Day.add(a, i), day = this.by.get(s), list = this.posts(day);
        return `<button type="button" class="sc-wd${s === this.today ? ' today' : ''}${s === this.sel ? ' sel' : ''}" data-date="${s}"><h4>${Day.wd(s)}<b>${Day.short(s).slice(4)}</b></h4>${list.map(({ p, e, k }) => `<div class="sc-wc"><small>${this.pl(e)}${Html.esc(p.time || '')} · ${Html.esc(e.grp ? p.where || '' : 'Profile')}</small><b>${Html.esc(e.id)}</b> ${Html.esc(e.title)}<div>${this.st(k)}</div></div>`).join('')}<div class="sc-wa">${day ? Html.plural((day.agenda || []).length, 'task') : 'Nothing planned'}</div></button>`;
      }).join('')}</div>`;
    }

    dayPanel() {
      const s = this.sel, day = this.by.get(s), rel = s === this.today ? '<span class="sc-pill now">Today</span>' : `<span class="sc-pill">${s < this.today ? 'Past' : 'Upcoming'}</span>`;
      const hd = `<div class="sc-day-hd"><div class="px-eyebrow">${Day.wd(s)} ${rel}</div><h3>${Html.esc(Html.date(s))}</h3></div>`;
      if (!day) return `${hd}<div class="sc-empty">Nothing planned for this day. Ask your AI to plan the week.</div>`;
      const agenda = (Array.isArray(day.agenda) ? day.agenda : []).map((a, i) => `<li><label><input type="checkbox" data-tick="${s}-${i}"${this.ticks[`${s}-${i}`] ? ' checked' : ''}><span>${this.s.text.inline(a).replace(/\b([GSROD]\d\d)\b/g, '<b>$1</b>')}</span></label></li>`).join('');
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

  /** Prospecting tracker (social-tracker-design.html): weekly goal and funnel, totals, where calls come from, and the post log. */
  class TrackerView {
    constructor(social, data, today) {
      this.s = social;
      this.t = data.tracker && typeof data.tracker === 'object' ? data.tracker : {};
      this.g = this.t.goal && typeof this.t.goal === 'object' ? this.t.goal : {};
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
<section class="px-sec"><div class="sc-sec-hd"><h2 class="px-h2">Post log</h2><span class="px-muted">Fill in a row after each post. Blank rows are for printing.</span></div><div class="px-panel"><table class="tr-log" data-log>${this.log()}</table></div></section>`;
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
<table class="tr-mini"><thead><tr><th>Place</th><th>Posts</th><th>Comments</th><th>Requests</th><th>DMs</th><th>Booked</th></tr></thead><tbody>${places.map((p) => { const l = list.filter((r) => (r.where || '') === p); return `<tr><td>${this.s.text.inline(p)}</td><td>${l.length}</td>${this.sum(l).map((x) => `<td>${x}</td>`).join('')}</tr>`; }).join('')}${places.length > 1 ? `<tr class="tot"><td>All ${title.toLowerCase()}</td><td>${list.length}</td>${s.map((x) => `<td>${x}</td>`).join('')}</tr>` : ''}</tbody></table>
<div class="tr-cov"><span>${n} of ${list.length} logged</span><span class="px-meter"><i style="--p:${list.length ? (n / list.length) * 100 : 0}%"></i></span></div></div>`;
      };
      return card('Group posts', true, this.rows.filter((r) => r.e.grp)) + card('Profile posts', false, this.rows.filter((r) => !r.e.grp));
    }

    log() {
      const C = SOCIAL.counts.map((c, i) => [c[0], ['Comments', 'Friend req.', 'DMs', 'Booked'][i] || c[1]]), weeks = [...new Set(this.rows.map((r) => Day.monday(String(r.date || this.today))))];
      const cell = (r, i, c) => { const v = this.num(r[c[0]]); return `<td class="n" data-l="${c[1]}"><input class="tr-c${v !== null ? ' set' : ''}" type="number" min="0" inputmode="numeric" aria-label="${c[1]} for ${Html.esc(r.e.id)}" data-r="${i}" data-c="${c[0]}" value="${v === null ? '' : v}" placeholder="·"></td>`; };
      const tot = (list) => this.sum(list).map((x, i) => `<td class="n" data-l="${C[i][1]}">${x}</td>`).join('');
      let h = `<thead><tr><th>Date</th><th>Where</th><th>Post</th>${C.map((c) => `<th class="n">${c[1]}</th>`).join('')}</tr></thead><tbody>`;
      weeks.forEach((w) => {
        const list = this.rows.map((r, i) => [r, i]).filter(([r]) => Day.monday(String(r.date || this.today)) === w);
        h += `<tr class="wk"><td colspan="7">Week of ${Html.esc(Html.date(w))}<span>${Html.plural(list.length, 'post')}</span></td></tr>`;
        list.forEach(([r, i]) => { h += `<tr class="row"><td class="dt">${r.date ? Day.short(r.date) : ''}</td><td class="wh">${this.s.text.inline(r.where || '')}</td><td class="po">${this.s.link(r.e)}<small>${r.e.grp ? 'Group' : 'Profile'}${r.e.kind ? ` · ${Html.esc(r.e.kind)}` : ''}</small></td>${C.map((c) => cell(r, i, c)).join('')}</tr>`; });
        h += `<tr class="sub"><td class="lbl" colspan="3">Week total</td>${tot(list.map(([r]) => r))}</tr>`;
      });
      const blanks = Math.min(this.num(this.t.blankRows) || 0, 40);
      if (blanks) h += `<tr class="bl-hd"><td colspan="7">Extra rows · write in posts you add</td></tr>${'<tr class="bl"><td></td><td></td><td></td>'.concat(C.map((c) => `<td class="n" data-l="${c[1]}"></td>`).join(''), '</tr>').repeat(blanks)}`;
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

  /** Email pages: each email as a card with its subject lines, body, call to action and a Copy button. */
  class EmailRenderer {
    constructor(r) { this.r = r; this.text = r.text; }

    render(pageId, data) {
      const emails = (Array.isArray(data.emails) ? data.emails : []).filter((e) => e && typeof e === 'object');
      const before = (Array.isArray(data.beforePublish) ? data.beforePublish : []).map((x) => String(x || '').trim()).filter(Boolean);
      return `${emails.length ? `<section class="px-sec"><div class="px-sec-hd"><h2 class="px-h2">${pageId === 'em-drip' ? 'The drip sequence' : 'Broadcast emails'}</h2></div>${emails.map((e) => this.card(pageId, e)).join('')}</section>` : ''}${before.length ? `<section class="px-sec"><div class="px-sec-hd"><h2 class="px-h2">Before you publish</h2></div><div class="px-panel px-blk"><ul class="px-li">${before.map((i) => `<li><p>${this.text.inline(i)}</p></li>`).join('')}</ul></div></section>` : ''}`;
    }

    card(pageId, e) {
      const drip = pageId === 'em-drip', id = Html.esc(e.id || '');
      const rows = [['Subject', e.subject], ['Other subjects', Array.isArray(e.altSubjects) ? e.altSubjects.join(' · ') : ''], ['Preview', e.preview]].concat(drip ? [] : [['When', e.when], ['Purpose', e.purpose]])
        .filter((x) => String(x[1] || '').trim()).map((x) => `<div><dt>${x[0]}</dt><dd>${this.text.inline(x[1])}</dd></div>`).join('');
      return `<article class="px-panel sp-post" id="${id}"><div class="sp-hd"><h3>${Html.esc(drip ? `Day ${e.day} · ${e.stage || ''}` : `${e.type || ''} · ${e.title || ''}`)}</h3>${Html.badge(e.flag)}<button class="px-btn sm" type="button" data-copy="#b-${id}">${Html.icon('copy')}Copy</button></div>
<dl class="px-fl">${rows}</dl><div class="sp-txt" id="b-${id}">${this.text.paragraphs(e.body || '')}</div>${e.cta ? `<p class="sp-meta"><span><b>Call to action</b> ${this.text.inline(e.cta)}</span></p>` : ''}${this.r.quotes.sources(e.quoteRefs, pageId)}</article>`;
    }
  }
  class LandingPage {
    static CSS = `
:root{--ink:#0c1015;--ink-2:#334155;--muted:#64748b;--paper:#ffffff;--bg:#f8f9fa;--line:#e2e5e9;--lime:#ccf541;--lime-soft:#f3fccf;--font:system-ui,-apple-system,"Segoe UI",Roboto,"Helvetica Neue",Arial,sans-serif;--display:"Archivo","Helvetica Neue",Arial,system-ui,sans-serif}
*{box-sizing:border-box}
html{scroll-behavior:smooth}
body{margin:0;background:var(--paper);color:var(--ink);font:18px/1.7 var(--font);overflow-x:clip}
.letter-wrap{max-width:680px;margin:0 auto;padding:56px 22px 72px}
a{color:var(--ink);text-decoration:underline;text-decoration-color:var(--lime);text-decoration-thickness:3px;text-underline-offset:3px}
a:hover{background:var(--lime-soft)}
a:focus-visible,input:focus-visible,textarea:focus-visible,button:focus-visible{outline:3px solid var(--lime);outline-offset:2px}
.letter-head{margin:0 0 32px}
h1{font-family:var(--display);font-size:clamp(30px,5.5vw,46px);line-height:1.12;letter-spacing:-.03em;margin:0 0 16px;overflow-wrap:anywhere}
.subhead{font-size:20px;line-height:1.5;color:var(--ink-2);margin:0;overflow-wrap:anywhere}
h2{font-family:var(--display);font-size:clamp(22px,3.6vw,28px);line-height:1.25;letter-spacing:-.02em;margin:38px 0 14px;overflow-wrap:anywhere}
h3{font-size:18px;line-height:1.4;margin:0 0 6px;overflow-wrap:anywhere}
p{margin:0 0 18px;overflow-wrap:anywhere}
.beat{margin:0}
.pull-quote{margin:24px 0;padding:4px 0 4px 18px;border-left:3px solid var(--lime)}
.pull-quote blockquote{margin:0;font-size:19px;line-height:1.55;color:var(--ink)}
.pull-quote figcaption{margin:6px 0 0;font-size:14px;color:var(--muted)}
.placeholder{margin:24px 0;padding:10px 14px;border-left:3px dashed var(--line);color:var(--muted);font-size:14px;font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace}
.offer-name,.offer-lead,.lead-in{font-family:var(--display);font-size:21px;line-height:1.3;margin:28px 0 10px;overflow-wrap:anywhere}
.offer-stack .offer-lead{margin-top:0}
.recap-items{font-size:16px;color:var(--ink-2);margin:0 0 14px}
.faq-q{font-size:18px;line-height:1.4;margin:0 0 6px;overflow-wrap:anywhere}
.tagline{font-size:20px;font-weight:600;color:var(--ink-2);margin-bottom:14px}
.perfect-for{margin-top:10px}
.imagine-line{margin:0 0 14px}
.benefits,.features{margin:10px 0 24px;padding-left:22px}
.benefits li,.features li{margin:0 0 12px}
.aside{color:var(--ink-2)}
.offer-stack{margin:34px 0;padding:24px 0;border-top:2px solid var(--ink);border-bottom:2px solid var(--ink)}
.offer-stack h2{margin-top:0}
.stack{width:100%;border-collapse:collapse;margin:10px 0 14px;font-size:16px}
.stack th,.stack td{text-align:left;padding:9px 0;border-bottom:1px solid var(--line);vertical-align:top}
.stack .price,.stack th:last-child{text-align:right;padding-left:14px;white-space:nowrap}
.stack-line{display:flex;justify-content:space-between;gap:12px;font-weight:600;margin:8px 0}
.stack-yours{font-size:20px;margin-top:12px}
.cta-row{margin:20px 0 0}
.btn{display:inline-block;background:var(--lime);color:var(--ink);text-decoration:none;font-weight:700;font-size:17px;padding:13px 26px;border-radius:999px;border:1px solid var(--ink);cursor:pointer}
.btn:hover{background:#bfe92f}
.plan-steps{list-style:none;margin:14px 0 24px;padding:0}
.plan-steps li{margin:0 0 14px;padding-left:0}
.faq-item{margin:22px 0;padding-top:16px;border-top:1px solid var(--line)}
.faq-item:first-of-type{border-top:0;padding-top:0}
.closing-letter{margin-top:38px;padding-top:26px;border-top:1px solid var(--line)}
.from-desk{font-size:15px;font-weight:700;color:var(--muted);margin-bottom:16px}
.signoff{margin-top:20px;font-weight:600}
#get-started{margin-top:24px}
form{display:grid;gap:14px;margin-top:12px}
.field{display:flex;flex-direction:column;gap:6px;font-size:15px;font-weight:600}
.field input,.field textarea{width:100%;font:inherit;font-weight:400;padding:11px 12px;border:1px solid var(--line);border-radius:8px;background:var(--paper);color:var(--ink)}
.brand-line{display:flex;align-items:center;gap:12px;font-weight:700;color:var(--ink-2);margin:0 0 18px}
.brand-line img{max-height:48px;width:auto}
.owner-photo{display:block;max-width:100%;height:auto;margin:24px 0;border-radius:10px}
.contact-list{list-style:none;margin:16px 0 0;padding:0;font-size:16px}
.contact-list li{margin:0 0 8px}
@media (max-width:640px){.letter-wrap{padding:36px 16px 56px}body{font-size:17px}.stack .price,.stack th:last-child{white-space:normal}}
`.trim();

    constructor(store) {
      this.store = store;
      this.biz = typeof store.businessInfo === 'function' ? store.businessInfo() : new BusinessInfo({});
      this.ready = this.biz.ready();
    }

    // Keys whose strings are never filled: checklist and form notes stay as written for copy-landing.html.
    static KEEP = new Set(['beforePublish', 'connectNote', 'quoteRefs', 'quoteRef', 'introRefs']);

    prepare(value, key) {
      if (!this.ready || LandingPage.KEEP.has(key)) return value;
      if (typeof value === 'string') return this.biz.fill(value);
      if (Array.isArray(value)) return value.map((v) => this.prepare(v));
      if (value && typeof value === 'object') {
        const out = {};
        // A pull-quote's text is the buyer's verbatim words: never filled or trimmed.
        for (const [k, v] of Object.entries(value)) out[k] = k === 'text' && 'quoteRef' in value ? v : this.prepare(v, k);
        return out;
      }
      return value;
    }

    obj(value) {
      return value && typeof value === 'object' && !Array.isArray(value) ? value : {};
    }

    list(value) {
      return Array.isArray(value) ? value.filter((x) => x != null && x !== '') : [];
    }

    textOf(item) {
      if (typeof item === 'string') return item;
      if (item && typeof item === 'object' && typeof item.text === 'string') return item.text;
      return '';
    }

    paragraphs(value, cls) {
      const items = Array.isArray(value)
        ? value.map((p) => this.textOf(p))
        : String(value || '').split(/\n\s*\n/);
      const attr = cls ? ` class="${Html.esc(cls)}"` : '';
      return items.filter((p) => String(p || '').trim())
        .map((p) => `<p${attr}>${Html.esc(p).replace(/\n/g, '<br>')}</p>`).join('\n');
    }

    subhead(text) {
      const h = String(text || '').trim();
      return h ? `<h2>${Html.esc(h)}</h2>` : '';
    }

    placeholder(kind) {
      if (this.ready) {
        const img = kind === 'IMAGE' ? (this.biz.path('photo') || this.biz.path('logo')) : '';
        return img ? `<img class="owner-photo" src="${Html.esc(img)}" alt="${Html.esc(this.biz.get('ownerName') || this.biz.get('name'))}">` : '';
      }
      return `<p class="placeholder" data-placeholder="${Html.esc(kind)}">[${Html.esc(kind)}]</p>`;
    }

    href() {
      return this.ready ? this.biz.actionHref() : '#get-started';
    }

    beat(name, inner, extraClass) {
      if (!String(inner || '').trim()) return '';
      const cls = extraClass ? `beat ${extraClass}` : 'beat';
      return `<div class="${cls}" data-beat="${Html.esc(name)}">
${inner}
</div>`;
    }

    openerBeat(opener) {
      const o = this.obj(opener);
      const paraItems = Array.isArray(o.paragraphs)
        ? o.paragraphs.map((p) => this.textOf(p)).filter((p) => String(p || '').trim())
        : String(o.paragraphs || '').split(/\n\s*\n/).filter((p) => String(p || '').trim());
      const renderPara = (p) => `<p>${Html.esc(p).replace(/\n/g, '<br>')}</p>`;
      const pullQuotes = this.list(o.pullQuotes)
        .map((pq) => (typeof pq === 'string' ? { text: pq } : this.obj(pq)))
        .filter((pq) => this.textOf(pq).trim())
        .map((pq) => {
          const text = this.textOf(pq).trim();
          const who = String(pq.who || '').trim();
          const intro = String(pq.intro || '').trim();
          const fig = `<figure class="pull-quote"><blockquote>${Html.esc(text)}</blockquote>${who ? `<figcaption>${Html.esc(who)}</figcaption>` : ''}</figure>`;
          return intro ? `<p>${Html.esc(intro)}</p>\n${fig}` : fig;
        })
        .join('\n');
      if (pullQuotes && paraItems.length >= 2) {
        const before = paraItems.slice(0, -1).map(renderPara).join('\n');
        const after = renderPara(paraItems[paraItems.length - 1]);
        return this.beat('opener', [before, pullQuotes, after].filter(Boolean).join('\n'));
      }
      const body = paraItems.map(renderPara).join('\n');
      return this.beat('opener', [body, pullQuotes].filter(Boolean).join('\n'));
    }

    proseBeat(name, section) {
      const s = this.obj(section);
      const body = this.paragraphs(s.paragraphs);
      if (!body) return '';
      return this.beat(name, [this.subhead(s.subhead), body].filter(Boolean).join('\n'));
    }

    betterWayBeat(betterWay) {
      const b = this.obj(betterWay);
      const body = this.paragraphs(b.paragraphs);
      const imagine = this.paragraphs(b.imagine, 'imagine-line');
      if (!body && !imagine) return '';
      return this.beat('better-way', [this.subhead(b.subhead), body, imagine].filter(Boolean).join('\n'));
    }

    joinList(items) {
      const clean = items.map((x) => Html.esc(x));
      if (clean.length <= 1) return clean.join('');
      if (clean.length === 2) return `${clean[0]} and ${clean[1]}`;
      return `${clean.slice(0, -1).join(', ')}, and ${clean[clean.length - 1]}`;
    }

    clarityBeat(clarity) {
      const c = this.obj(clarity);
      const perfect = this.list(c.perfectFor).map((x) => String(x || '').trim()).filter(Boolean);
      const perfectLine = perfect.length
        ? `<p class="perfect-for"><strong>Perfect for</strong> ${this.joinList(perfect)}.</p>`
        : '';
      const parts = [
        c.name ? `<p class="offer-name"><strong>${Html.esc(c.name)}</strong></p>` : '',
        c.tagline ? `<p class="tagline">${Html.esc(c.tagline)}</p>` : '',
        this.paragraphs(c.paragraphs),
        perfectLine
      ].filter(Boolean);
      return this.beat('clarity', parts.join('\n'));
    }

    benefitsBeat(benefits) {
      const items = this.list(benefits).map((b) => {
        const v = typeof b === 'string' ? { text: b } : this.obj(b);
        const text = String(v.text || '').trim();
        if (!text) return '';
        const aside = String(v.aside || '').trim();
        return `<li>${Html.esc(text)}${aside ? ` <span class="aside">(${Html.esc(aside)})</span>` : ''}</li>`;
      }).filter(Boolean).join('\n');
      if (!items) return '';
      return this.beat('benefits', `<p><strong>You&#39;ll be able to:</strong></p>\n<ul class="benefits">${items}</ul>`);
    }

    valueStackBeat(name, data, opts) {
      const v = this.obj(data.valueStack);
      const c = this.obj(data.clarity);
      const cta = this.obj(data.cta);
      const items = this.list(v.items).map((it) => (typeof it === 'string' ? { item: it } : this.obj(it)));
      const btnLabel = String(cta.button || 'YES! I want my offer').trim();
      const price = String(v.yourPrice || '').trim() || (this.ready ? this.biz.get('offerPrice') : '');
      const priceLine = price ? `<p class="stack-line stack-yours"><span>Your price</span> <span>${Html.esc(price)}</span></p>` : '';
      const button = `<p class="cta-row"><a class="btn" href="${Html.esc(this.href())}">${Html.esc(btnLabel)}</a></p>`;
      let stackInner = '';
      if (opts.full) {
        const priced = !this.ready || items.some((row) => String(row.elsewhere || '').trim());
        const rows = items.map((row) => `<tr><td>${Html.esc(row.item || '')}</td>${priced ? `<td class="price">${Html.esc(row.elsewhere || '')}</td>` : ''}</tr>`).join('\n');
        stackInner = [
          v.title ? `<p class="offer-lead"><strong>${Html.esc(v.title)}</strong></p>` : '',
          rows ? `<table class="stack"><thead><tr><th scope="col">Included</th>${priced ? '<th scope="col">What others charge</th>' : ''}</tr></thead><tbody>${rows}</tbody></table>` : '',
          v.elsewhereTotal ? `<p class="stack-line"><span>Total value</span> <span>${Html.esc(v.elsewhereTotal)}</span></p>` : '',
          priceLine,
          button
        ].filter(Boolean).join('\n');
      } else if (opts.form) {
        const lead = (this.ready && this.biz.get('cta')) || String(v.finalLead || '').trim() || (c.name ? `Start with ${c.name} below.` : 'Get started below.');
        stackInner = [
          `<p class="offer-lead"><strong>${Html.esc(lead)}</strong></p>`,
          priceLine,
          this.ready && this.biz.hasChannel() ? this.contactBlock(btnLabel) : this.formBlock(data, btnLabel)
        ].filter(Boolean).join('\n');
      } else {
        const lead = String(v.recapLead || '').trim() || (c.name ? `Ready for ${c.name}?` : 'Ready to get started?');
        const summary = String(v.recapSummary || '').trim() || items.map((r) => String(r.item || '').trim()).filter(Boolean).join(' · ');
        stackInner = [
          `<p class="offer-lead"><strong>${Html.esc(lead)}</strong></p>`,
          summary ? `<p class="recap-items">${Html.esc(summary)}</p>` : '',
          priceLine,
          button
        ].filter(Boolean).join('\n');
      }
      const boxClass = opts.full ? 'offer-stack' : 'offer-stack offer-recap';
      const parts = [
        opts.image ? this.placeholder('IMAGE') : '',
        stackInner ? `<div class="${boxClass}">\n${stackInner}\n</div>` : ''
      ].filter(Boolean);
      return this.beat(name, parts.join('\n'));
    }

    featuresBeat(features) {
      const f = this.obj(features);
      const mediaKind = f.mediaPlaceholder === 'IMAGE' ? 'IMAGE' : 'DEMONSTRATION VIDEO';
      const items = this.list(f.items).map((it) => {
        const row = typeof it === 'string' ? { name: it } : this.obj(it);
        const name = String(row.name || '').trim();
        const desc = String(row.description || '').trim();
        if (!name && !desc) return '';
        return `<li>${name ? `<strong>${Html.esc(name)}.</strong> ` : ''}${Html.esc(desc)}</li>`;
      }).filter(Boolean).join('\n');
      if (!items && !f.result) return '';
      const parts = [
        this.subhead(f.subhead),
        this.placeholder(mediaKind),
        items ? `<ul class="features">${items}</ul>` : '',
        f.result ? `<p>${Html.esc(f.result)}</p>` : ''
      ].filter(Boolean);
      return this.beat('features', parts.join('\n'));
    }

    planBeat(plan) {
      const p = this.obj(plan);
      const steps = this.list(p.steps).map((s) => this.textOf(s).trim()).filter(Boolean)
        .map((text, idx) => `<li><strong>Step ${idx + 1}:</strong> ${Html.esc(text)}</li>`).join('\n');
      if (!steps) return '';
      const lead = String(p.subhead || '').trim() ? `<p class="lead-in"><strong>${Html.esc(p.subhead)}</strong></p>` : '';
      return this.beat('plan', [lead, `<ol class="plan-steps">${steps}</ol>`].filter(Boolean).join('\n'));
    }

    faqBeat(faq) {
      const items = this.list(faq).filter((o) => o && typeof o === 'object').map((o) => {
        const q = String(o.question || '').trim();
        const a = String(o.answer || '').trim();
        if (!q && !a) return '';
        return `<div class="faq-item">
  <p class="faq-q"><strong>${Html.esc(q)}</strong></p>
  <p>${Html.esc(a)}</p>
</div>`;
      }).filter(Boolean).join('\n');
      if (!items) return '';
      return this.beat('faq', `<h2>Common questions</h2>\n${items}`);
    }

    letterBeat(letter) {
      const l = this.obj(letter);
      const body = this.paragraphs(l.paragraphs);
      if (!body) return '';
      const b = this.biz;
      const name = this.ready ? (b.get('ownerName') || b.get('name')) : '';
      const from = String(l.from || '').trim() || [name, b.get('city')].filter(Boolean).join(', ');
      const signoff = String(l.signoff || '').trim() || [name, b.get('ownerTitle')].filter(Boolean).join(', ');
      const parts = [
        from ? `<p class="from-desk">From the desk of ${Html.esc(from)}</p>` : '',
        body,
        signoff ? `<p class="signoff">${Html.esc(signoff)}</p>` : ''
      ].filter(Boolean);
      return this.beat('letter', parts.join('\n'), 'closing-letter');
    }

    contactBlock(btnLabel) {
      const b = this.biz;
      const shown = (u) => Html.esc(String(u).replace(/^https?:\/\//i, '').replace(/\/$/, ''));
      const link = (href, text) => `<a href="${Html.esc(href)}">${text}</a>`;
      const items = [
        b.url('bookingUrl') ? `<li><strong>Book online</strong> ${link(b.url('bookingUrl'), shown(b.url('bookingUrl')))}</li>` : '',
        b.url('landingUrl') && !b.url('bookingUrl') ? `<li><strong>Start here</strong> ${link(b.url('landingUrl'), shown(b.url('landingUrl')))}</li>` : '',
        b.tel() ? `<li><strong>Call</strong> ${link(b.tel(), Html.esc(b.get('phone')))}</li>` : '',
        b.mailto() ? `<li><strong>Email</strong> ${link(b.mailto(), Html.esc(b.get('email')))}</li>` : '',
        b.get('contact') ? `<li>${Html.esc(b.get('contact'))}</li>` : '',
        b.get('hours') ? `<li><strong>Hours</strong> ${Html.esc(b.get('hours'))}</li>` : '',
        b.get('address') || b.get('serviceArea') ? `<li><strong>Where</strong> ${Html.esc([b.get('address'), b.get('serviceArea')].filter(Boolean).join(' · '))}</li>` : '',
        b.url('website') ? `<li><strong>Website</strong> ${link(b.url('website'), shown(b.url('website')))}</li>` : '',
        b.social().length ? `<li><strong>Follow</strong> ${b.social().map((s) => link(s.url, Html.esc(s.label))).join(' · ')}</li>` : ''
      ].filter(Boolean).join('\n');
      const href = b.url('bookingUrl') || b.url('landingUrl') || b.tel() || b.mailto();
      return `<div id="get-started">
  <p class="cta-row"><a class="btn" href="${Html.esc(href)}">${Html.esc(btnLabel)}</a></p>
  <ul class="contact-list">${items}</ul>
</div>`;
    }

    formBlock(data, fallbackBtn) {
      const form = this.obj(data.form);
      const fields = Array.isArray(form.fields) && form.fields.length ? form.fields : [
        { name: 'name', label: 'Your name', type: 'text' },
        { name: 'email', label: 'Email address', type: 'email' },
        { name: 'message', label: 'How can we help?', type: 'textarea' }
      ];
      const inputs = fields.map((f, idx) => {
        const id = `field-${idx + 1}`;
        const name = Html.esc((f && f.name) || id);
        const label = Html.esc((f && (f.label || f.name)) || 'Field');
        const type = Html.safeInputType(f && f.type);
        const ctrl = type === 'textarea'
          ? `<textarea id="${id}" name="${name}" rows="4"></textarea>`
          : `<input id="${id}" name="${name}" type="${type}">`;
        return `<label class="field" for="${id}"><span>${label}</span>${ctrl}</label>`;
      }).join('\n');
      const note = data.connectNote || 'Connect this form before publishing: set the form action attribute to your form handler or email tool.';
      const btnText = String(form.button || fallbackBtn || 'YES! I want my offer').trim();
      return `<div id="get-started">
  <!-- HOW TO CONNECT THIS FORM: ${Html.safeComment(note)} -->
  <form method="post">
    ${inputs}
    <div class="cta-row"><button class="btn" type="submit">${Html.esc(btnText)}</button></div>
  </form>
</div>`;
    }

    /** Ready mode: the owner's own guarantee from business.js when the copy left only a placeholder. */
    guaranteeSection(guarantee) {
      const g = this.obj(guarantee);
      if (!this.ready || this.paragraphs(g.paragraphs) || !this.biz.get('guarantee')) return g;
      return Object.assign({}, g, { paragraphs: [{ text: this.biz.get('guarantee') }] });
    }

    bodyFlow(data) {
      return [
        this.openerBeat(data.opener),
        this.placeholder('TESTIMONIAL'),
        this.proseBeat('cost', data.cost),
        this.proseBeat('market-gap', data.marketGap),
        this.betterWayBeat(data.betterWay),
        this.clarityBeat(data.clarity),
        this.benefitsBeat(data.benefits),
        this.valueStackBeat('offer-1', data, { full: true, image: true }),
        this.featuresBeat(data.features),
        this.planBeat(data.plan),
        this.valueStackBeat('offer-2', data, { recap: true }),
        this.proseBeat('guarantee', this.guaranteeSection(data.guarantee)),
        this.placeholder('TESTIMONIAL'),
        this.proseBeat('urgency', data.urgency),
        this.faqBeat(data.faq),
        this.letterBeat(data.letter),
        this.placeholder('TESTIMONIAL SECTION'),
        this.valueStackBeat('offer-final', data, { form: true })
      ].filter(Boolean).join('\n');
    }

    render() {
      const page = this.store.getPage('mc-landing');
      const data = page && page.landing && typeof page.landing === 'object' ? this.prepare(page.landing) : null;
      const m = this.store.marketingData || {};
      const o = this.store.overviewData || {};
      const business = (this.ready && this.biz.get('name')) || m.business || o.business || '';
      const logo = this.ready ? this.biz.path('logo') : '';
      const brand = this.ready
        ? `<p class="brand-line">${logo ? `<img src="${Html.esc(logo)}" alt="">` : ''}<span>${Html.esc(this.biz.get('name'))}</span></p>\n      `
        : '';
      if (!data) {
        return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Sales page</title>
  <link rel="icon" href="data:,">
  <style>${LandingPage.CSS}</style>
</head>
<body>
  <main class="letter-wrap"><h1>Sales page</h1><p>Not built yet. Run /marketing to write this page.</p></main>
</body>
</html>`;
      }
      const title = [String(data.headline || '').trim(), business].filter(Boolean).join(' · ') || 'Sales page';
      return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${Html.esc(title)}</title>
  <link rel="icon" href="data:,">
  <style>${LandingPage.CSS}</style>
</head>
<body>
  <main class="letter-wrap">
    <header class="letter-head" data-beat="headline">
      ${brand}<h1>${Html.esc(data.headline || '')}</h1>
      ${data.subhead ? `<p class="subhead">${Html.esc(data.subhead)}</p>` : ''}
    </header>
${this.bodyFlow(data)}
  </main>
</body>
</html>`;
    }
  }


  /** Page behaviour bound after render: drawer (+ #menu, scrim, Esc), segmented filters, Copy, Mark as read, toast, plan repaint. */
  class SiteUi {
    constructor(doc, win, layout) { this.doc = doc; this.win = win; this.layout = layout; this.timer = 0; }

    say(msg) {
      const t = this.doc.querySelector && this.doc.querySelector('.px-toast');
      if (!t) return;
      t.textContent = msg; t.classList.add('on');
      clearTimeout(this.timer); this.timer = setTimeout(() => t.classList.remove('on'), 1800);
    }

    /** Copies text (clipboard API, else a hidden textarea) and confirms on the button and in the toast. */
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

    /** Segmented controls with a sliding pill; data-target filters [data-k] items; a "pick" event carries the value. */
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

  /** The copy sheet: Full/Short switch, live word count and spoken time, and slot highlighting. */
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
    static LEGACY_PAGE_IDS = Object.freeze({ 'email-drip': 'em-drip', 'email-broadcast': 'em-broadcasts', 'mc-emails': 'em-drip' });

    static resolvePageId(rawPageId) { return EmpathySite.LEGACY_PAGE_IDS[rawPageId] || rawPageId; }

    static storage() {
      try { return root.localStorage || null; } catch (e) { return null; }
    }

    constructor(store, doc) {
      this.store = store;
      this.doc = doc;
      this.plan = new PlanState(store.getPage('implementation-plan'), EmpathySite.storage());
      this.layout = new Layout(store, this.plan, new ReadState(EmpathySite.storage()));
      this.ui = new SiteUi(doc, root, this.layout);
    }

    /** What a registered view gets: new ViewClass(context).render() returns the page body HTML; view.mount(appEl) runs after it is in the page. */
    context(pageId) {
      return { pageId, page: this.store.pageMeta(pageId), store: this.store, data: this.store.getPage(pageId), business: this.store.businessInfo(), html: Html, layout: this.layout, kit: root.EmpathySiteKit, plan: this.plan, ui: this.ui, doc: this.doc };
    }

    /** Returns the full HTML for one page; used by mount() and by scripts/validate.mjs. */
    render(pageId) {
      const View = this.store.views.get(pageId), L = this.layout;
      this.view = View ? new View(this.context(pageId)) : null;
      const body = this.view ? this.view.render() : new PageRenderer(this.store, L).render(pageId);
      const full = this.view && this.view.full, wide = this.view ? this.view.wide : SocialRenderer.TOOLS[pageId];
      return `${L.header(pageId)}${L.sidebar(pageId)}<div class="px-scrim" data-nav-close></div><div class="px-shell"><main class="px-main${full ? ' full' : ''}"><div class="px-wrap${wide ? ' wide' : ''}">${body}</div>${L.footer()}</main></div>`;
    }

    mount() {
      const pageId = EmpathySite.resolvePageId(this.doc.body.getAttribute('data-page') || 'overview');
      const app = this.doc.getElementById('app');
      this.doc.body.setAttribute('data-page', pageId);
      app.innerHTML = this.render(pageId);
      this.doc.title = this.layout.title(pageId);
      if (this.view && typeof this.view.mount === 'function') this.view.mount(app);
      if (this.view && typeof this.view.title === 'function') this.doc.title = this.view.title();
      if (!this.view) {
        const social = new SocialRenderer(new PageRenderer(this.store, this.layout)), data = this.store.getPage(pageId);
        if (pageId === 'sm-calendar' && data) new CalendarView(social, data, Day.today()).mount(app);
        if (pageId === 'sm-tracker' && data) new TrackerView(social, data, Day.today()).mount(app);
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

    /** Loads scripts in order; a missing file (an older site, an optional plan file) settles like a loaded one. */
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
      this.loadFiles(DATA_FILES.concat(PLAN_FILES), () => this.loadFiles(['data/requests.js'], () => this.loadFiles(PAGES.filter((p) => p.area).map((p) => p.dataFile), done)));
    }
  }

  const store = new MapStore();
  root.EmpathyMap = store;
  root.EmpathySiteKit = { AREAS, DATA_AREAS, TOP_AREAS, PAGES, STAGES, VOICES, LIKELIHOODS, AVATAR_SECTIONS, POST_FORMATS, DATA_FILES, PLAN_FILES, OWNER_KEYS, BUSINESS_FIELDS, BusinessInfo, PlanState, ViewRegistry, Day, SpecialRequests, PERSPECTIVE_AREAS, VERDICTS, CREDIT, SITE_LINKS, MapStore, EmpathySite, LandingPage, Html, SOCIAL };
  if (root.document && root.document.addEventListener) {
    root.document.addEventListener('DOMContentLoaded', () => new ShellScripts(root.document).load(() => new EmpathySite(store, root.document).mount()));
  }
})(typeof window !== 'undefined' ? window : globalThis);
