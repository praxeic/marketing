#!/usr/bin/env node
// Local checks for the Read Your Customers' Minds plugin (praxeic-marketing@praxeic) (SPEC v2). No dependencies, zero network.
// Run from the repo root: node scripts/validate.mjs [optional-root-dir]
// The plugin is plugin/; the website template and map tools are edited in template-src/ and packed into plugin/ as Markdown.
// Exit code 1 on any failure. Placeholders and pending v1 samples are reported as TODO.
import { readFileSync, readdirSync, existsSync, statSync, mkdtempSync, mkdirSync, rmSync, writeFileSync, cpSync } from 'node:fs';
import { join, relative, dirname, basename, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';
import { createHash } from 'node:crypto';
import { tmpdir } from 'node:os';
import { spawnSync } from 'node:child_process';
import { QuoteFingerprint } from '../template-src/fingerprint.mjs';
import { PluginFileAudit } from './audit-plugin-files.mjs';
import { TemplatePackSet } from './pack-templates.mjs';

class Spec {
  static CREDIT_TEXT = "Made with Read Your Customers' Minds by Praxeic";
  static CREDIT_URL = 'https://praxeic.com/';

  static STAGES = [
    'Totally Unaware',
    'Problem Aware',
    'Solution Aware',
    'Niche Aware',
    'Offer Aware'
  ];

  static DATA_AREAS = [
    { id: 'bj', title: "Buyer's Journey", navHeading: "BUYER'S JOURNEY" },
    { id: 'ca', title: 'Competitive Analysis', navHeading: 'COMPETITIVE ANALYSIS' },
    { id: 'copy', title: 'Marketing Copy', navHeading: 'MARKETING COPY' },
    { id: 'social', title: 'Social Media', navHeading: 'SOCIAL MEDIA' }
  ];

  static AREAS = [
    { id: 'plan', title: 'Plan', navHeading: 'PLAN', groups: [['Your plan', ['implementation-report','implementation-plan','daily']]] },
    { id: 'research', title: 'Empathy Map', navHeading: 'EMPATHY MAP', groups: [['', ['overview']], ['Customer', ['av-01','bj-01']], ['Empathy map', ['bj-02','bj-03','bj-04','bj-05','bj-06','bj-07','bj-08','bj-13']], ['Spending', ['bj-09','bj-10','bj-11']], ['Market gap & USP', ['bj-12','bj-14']], ['Competitors', ['ca-01','ca-02','ca-03','ca-04','ca-05','ca-06','ca-07','ca-08']], ['Practice', ['pr-customer']]] },
    { id: 'general', title: 'Marketing messaging', navHeading: 'MARKETING MESSAGING', groups: [['Your words', ['mc-mission','mc-story','mc-pitch','mc-journey','mc-cta']]] },
    { id: 'website', title: 'Website build-out', navHeading: 'WEBSITE BUILD-OUT', groups: [['Step 1 · Website plan', ['website-overview','wb-home','wb-results','wb-sales','wb-policies','wb-contact','wb-services','wb-about','wb-team']], ['Step 2 · Assessment', ['wb-audit']], ['Step 3 · Implementation', ['wb-implement']], ['Your details', ['business']]] },
    { id: 'social', title: 'Social media plan', navHeading: 'SOCIAL MEDIA PLAN', groups: [['Strategy', ['sm-strategy','sm-audit','sm-places']], ['Posts', ['sm-group-posts','sm-profile-posts','mc-posts']], ['Conversations', ['sm-scripts']], ['Planning', ['sm-calendar','sm-tracker']], ['Practice', ['pr-cold','pr-sales']]] },
    { id: 'funnel', title: 'Funnel', navHeading: 'FUNNEL', soon: true, pages: ['funnel-placeholder'] },
    { id: 'ads', title: 'Ads', navHeading: 'ADS', soon: true, pages: ['mc-story-ads'] }
  ].map((a) => (a.groups ? { ...a, groups: a.groups.map(([title, pages]) => ({ title, pages })), pages: a.groups.flatMap((g) => g[1]) } : a));

  static PAGES = [
    { id: 'overview', area: '', file: 'index.html', dataFile: 'data/map.js', title: 'Overview', question: '' },
    { id: 'implementation-report', area: 'plan', file: 'implementation-report.html', dataFile: 'data/implementation-report.js', title: 'Your focus report', question: 'What matters most, in order, and what to do about it.', optional: true },
    { id: 'implementation-plan', area: 'plan', file: 'implementation-plan.html', dataFile: 'data/implementation-plan.js', title: 'Implementation plan', question: 'Every step, in order, each linked to the page it uses.', optional: true },
    { id: 'daily', area: 'plan', file: 'daily.html', dataFile: '', title: 'Daily marketing', question: 'What to do today, from your calendar and strategy.' },
    { id: 'av-01', area: 'av', file: 'avatar.html', dataFile: 'data/av-01.js', title: 'Customer avatar', question: 'Who exactly is this buyer: profile, personality, money, who else decides, and what stops them buying?' },
    { id: 'business', area: '', file: 'business.html', title: 'Business details', question: 'Who you are, how people reach you, and what you ask them to do.' },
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
    { id: 'ca-01', area: 'ca', file: 'ca-01-competitors.html', dataFile: 'data/ca-01.js', title: 'Competitors', question: 'Who are the competitors, and how do they answer the Buyer\'s Journey questions?' },
    { id: 'ca-02', area: 'ca', file: 'ca-02-social.html', dataFile: 'data/ca-02.js', title: 'Social by stage', question: 'What do they post for each buyer\'s-journey stage?' },
    { id: 'ca-03', area: 'ca', file: 'ca-03-hooks.html', dataFile: 'data/ca-03.js', title: 'Hooks and angles', question: 'What hooks and angles do they use?' },
    { id: 'ca-04', area: 'ca', file: 'ca-04-ad-words.html', dataFile: 'data/ca-04.js', title: 'Ad words by stage', question: 'What words do their paid ads use at each awareness stage?' },
    { id: 'ca-05', area: 'ca', file: 'ca-05-offers.html', dataFile: 'data/ca-05.js', title: 'Their offers', question: 'What offers do they make?' },
    { id: 'ca-06', area: 'ca', file: 'ca-06-funnels.html', dataFile: 'data/ca-06.js', title: 'Funnels mapped', question: 'How do their funnels work, step by step?' },
    { id: 'ca-07', area: 'ca', file: 'ca-07-media.html', dataFile: 'data/ca-07.js', title: 'Scroll-stopping media', question: 'What media stops the scroll?' },
    { id: 'ca-08', area: 'ca', file: 'ca-08-channels.html', dataFile: 'data/ca-08.js', title: 'Distribution channels', question: 'Where do they distribute?' },
    { id: 'mc-mission', area: 'copy', file: 'copy-mission.html', dataFile: 'data/mc-mission.js', title: 'Mission statement', question: 'Why does this business exist, in the customer\'s words?' },
    { id: 'mc-pitch', area: 'copy', file: 'copy-pitch.html', dataFile: 'data/mc-pitch.js', title: 'Elevator pitch', question: 'How do you explain what you do in one sentence?' },
    { id: 'mc-story', area: 'copy', file: 'copy-story.html', dataFile: 'data/mc-story.js', title: 'Marketing story', question: 'What story earns trust?' },
    { id: 'mc-cta', area: 'copy', file: 'copy-cta.html', dataFile: 'data/mc-cta.js', title: 'Call to action', question: 'What are the three simple steps to get started?' },
    { id: 'mc-journey', area: 'copy', file: 'copy-journey.html', dataFile: 'data/mc-journey.js', title: 'Buyer\'s journey messaging', question: 'What do they think and need at each of the five stages?' },
    { id: 'mc-story-ads', area: 'copy', file: 'copy-story-ads.html', dataFile: 'data/mc-story-ads.js', title: 'Story ads funnel', question: 'Which story ads move them from cold to hot?' },
    { id: 'mc-posts', area: 'copy', file: 'copy-posts.html', dataFile: 'data/mc-posts.js', title: 'A week of posts', question: 'What seven posts, one per format, speak to them?' },
    { id: 'sm-strategy', area: 'social', file: 'social-strategy.html', dataFile: 'data/sm-strategy.js', title: 'Social strategy', question: 'How do we turn organic social into booked appointments?' },
    { id: 'sm-audit', area: 'social', file: 'social-audit.html', dataFile: 'data/sm-audit.js', title: 'Social audit', question: 'What you are doing well, what holds you back, and what to fix first.' },
    { id: 'sm-places', area: 'social', file: 'social-places.html', dataFile: 'data/sm-places.js', title: 'Where to post', question: 'Where does this audience already gather, and what does each place allow?' },
    { id: 'sm-group-posts', area: 'social', file: 'social-group-posts.html', dataFile: 'data/sm-group-posts.js', title: 'Group posts', question: 'Which booster and value posts earn trust in the groups?' },
    { id: 'sm-profile-posts', area: 'social', file: 'social-profile-posts.html', dataFile: 'data/sm-profile-posts.js', title: 'Profile posts', question: 'Which solution, results and offer posts go on your personal profile?' },
    { id: 'sm-scripts', area: 'social', file: 'social-scripts.html', dataFile: 'data/sm-scripts.js', title: 'DM and pre-call scripts', question: 'What do you say in messages, from friend request to booked call?' },
    { id: 'sm-calendar', area: 'social', file: 'social-calendar.html', dataFile: 'data/sm-calendar.js', title: 'Posting calendar', question: 'What do we post, where, and when?' },
    { id: 'sm-tracker', area: 'social', file: 'social-tracker.html', dataFile: 'data/sm-tracker.js', title: 'Prospecting tracker', question: 'Which posts and places book appointments?' },
    { id: 'website-overview', area: '', file: 'website.html', title: 'Your website', summary: 'Visitors arrive with five questions. Your site answers them in order, page by page, in three steps: plan, assessment, implementation.' },
    { id: 'wb-home', area: 'website', file: 'homepage.html', dataFile: 'data/wb-home.js', title: 'Homepage', question: 'Does your homepage answer the five questions every visitor arrives with?' },
    { id: 'wb-results', area: 'website', file: 'website-results.html', dataFile: 'data/wb-results.js', title: 'Results', question: 'What proof shows a visitor like this one gets results?' },
    { id: 'wb-sales', area: 'website', file: 'website-sales-page.html', dataFile: 'data/wb-sales.js', title: 'Sales page', question: 'Does one page clearly sell your primary offer?' },
    { id: 'wb-policies', area: 'website', file: 'website-policies.html', dataFile: 'data/wb-policies.js', title: 'Policy pages', question: 'Which policy pages does your jurisdiction call for, and which do you have?' },
    { id: 'wb-contact', area: 'website', file: 'website-contact.html', dataFile: 'data/wb-contact.js', title: 'Contact', question: 'Can a visitor see where you are and reach you in one tap?' },
    { id: 'wb-services', area: 'website', file: 'website-services.html', dataFile: 'data/wb-services.js', title: 'Products or services', question: 'Does a visitor know exactly what you sell?' },
    { id: 'wb-about', area: 'website', file: 'website-about.html', dataFile: 'data/wb-about.js', title: 'About', question: 'What is your origin story, and what is your mission?' },
    { id: 'wb-team', area: 'website', file: 'website-team.html', dataFile: 'data/wb-team.js', title: 'Team', question: 'Who are the real people behind the business, and what are their credentials?' },
    { id: 'wb-audit', area: 'website', file: 'website-audit.html', dataFile: 'data/wb-audit.js', title: 'Website audit', question: 'What your current site does well, what holds it back, and what to fix first.' },
    { id: 'wb-implement', area: 'website', file: 'website-implementation.html', dataFile: 'data/wb-implement.js', title: 'Website implementation plan', question: 'Every gap from your audit, as a step you can tick off.' },
    { id: 'pr-customer', area: 'practice', file: 'practice-customer.html', dataFile: 'data/pr-customer.js', title: 'Customer conversations', question: 'Every practice conversation with a customer, and what you learned.' },
    { id: 'pr-cold', area: 'practice', file: 'practice-cold-call.html', dataFile: 'data/pr-cold.js', title: 'Cold call practice', question: 'How each practice cold call went, and what to do better.' },
    { id: 'pr-sales', area: 'practice', file: 'practice-sales-call.html', dataFile: 'data/pr-sales.js', title: 'Sales call practice', question: 'How each practice sales call went, and what to do better.' },
    { id: 'funnel-placeholder', area: '', file: 'funnel.html', title: 'Funnel', placeholder: true, placeholderText: 'Coming later' }
  ];

  // Social Media area (must equal EmpathySiteKit.SOCIAL). sm-strategy, sm-calendar and sm-tracker are the method, not evidence.
  static SOCIAL = {
    kinds: { 'sm-group-posts': ['booster', 'value'], 'sm-profile-posts': ['solution', 'results', 'offer'], 'sm-scripts': ['friend-request', 'dm-opener', 'booking', 'pre-call'] },
    labels: { booster: 'Booster', value: 'Value', solution: 'Solution', results: 'Results', offer: 'Offer', 'friend-request': 'Friend request', 'dm-opener': 'DM opener', booking: 'Booking reply', 'pre-call': 'Pre-call message', replies: 'Helpful replies' },
    statuses: ['Active posting', 'Active commenting', 'Watch only', 'Archived'],
    counts: [['comments', 'Comments'], ['friendRequests', 'Friend requests'], ['dms', 'DMs'], ['appointments', 'Appointments']],
    // A calendar entry's status: scheduled until the user reports it posted or skipped. Entries are never deleted.
    postStatus: { scheduled: 'Scheduled', posted: 'Posted', skipped: 'Skipped' },
    methodPages: ['sm-strategy', 'sm-calendar', 'sm-tracker'],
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

  // Every external URL the generated site emits (must equal EmpathySiteKit.SITE_LINKS). Informational only: the footer and the
  // tracker notice link About Praxeic AI Employees; youtube ships empty and the Plan area shows its card only when it is set.
  static SITE_LINKS = {
    offer: { href: 'https://praxeic.com/services/', text: 'About Praxeic AI Employees' },
    footer: [['Support', 'https://praxeic.com/support/'], ['Contact', 'https://praxeic.com/contact/'], ['Privacy Policy', 'https://praxeic.com/privacy/']],
    header: ['Star The Git Repo', 'https://github.com/praxeic/marketing'],
    credit: { href: 'https://praxeic.com/', text: "Made with Read Your Customers' Minds by Praxeic" },
    youtube: '',
    sheet: { href: 'https://docs.google.com/spreadsheets/d/1nRQ_4IPkNxO33dSKGJqeDk9XjnJXIv_OgopoSzWfsc0/copy', label: 'Get the Google Sheets tracker:', text: 'Make your own copy' },
    notice: 'Fill in a row after each post to see which places and posts lead to booked calls.'
  };

  static siteLinkUrls() { return [Spec.CREDIT_URL, Spec.SITE_LINKS.offer.href, Spec.SITE_LINKS.header[1], Spec.SITE_LINKS.sheet.href, ...Spec.SITE_LINKS.footer.map((l) => l[1]), Spec.SITE_LINKS.youtube].filter(Boolean); }

  // Who is speaking in a quote. bj-* and the Offer / Marketing Copy evidence must be buyer or prospect
  // (first-person words of someone in the audience); ca-* may also quote competitor marketing.
  // The Customer avatar (av-01) may also quote "data": a verbatim line from a cited public source (official statistics, a trade or licensing body).
  static VOICES = ['buyer', 'prospect', 'competitor', 'data'];
  static AUDIENCE_VOICES = new Set(['buyer', 'prospect']);
  static voicesForArea(area) {
    if (area === 'ca') return new Set(['buyer', 'prospect', 'competitor']);
    if (area === 'av') return new Set(['buyer', 'prospect', 'data']);
    return Spec.AUDIENCE_VOICES;
  }

  // The Customer avatar keeps a separate summary block on Overview; navigation membership lives in AREAS.pages.
  static TOP_AREAS = [{ id: 'av', title: 'Customer avatar' }];
  static AVATAR_ID = 'av-01';
  static AUDIENCE_TYPES = new Set(['business', 'household']);
  static LIKELIHOODS = ['high', 'medium', 'low'];
  // A likelihood or a number nobody quoted is a judgment, never an observed fact.
  static JUDGMENT_FLAGS = new Set(['estimate', 'inference', 'unproven']);
  static AVATAR_SECTIONS = [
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

  // The owner interview (data/owner.js) and the three perspectives on every av-01 and bj-* page.
  static DATA_FILES = ['data/map.js', 'data/marketing.js', 'data/owner.js', 'data/business.js'];
  // Optional Plan data, loaded after DATA_FILES; a missing file is fine (must equal EmpathySiteKit.PLAN_FILES).
  static PLAN_FILES = ['data/implementation-plan.js', 'data/implementation-report.js', 'data/practice-customer.js'];
  // The Business page (data/business.js): the owner's own facts. They fill the sales page and the copy and never count as evidence.
  static BUSINESS_FIELDS = [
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
  static OWNER_KEYS = ['audience', 'know', 'target', 'websites', 'offer', 'obstacle', 'desire'];
  static PERSPECTIVE_AREAS = ['av', 'bj'];
  static VERDICTS = {
    competitors: { confirm: 'Competitors confirm it', contradict: 'Competitors contradict it', mixed: 'Mixed', silent: 'Competitors are silent' },
    owner: { match: 'Your view matches', partial: 'Your view partly matches', miss: 'Your view misses', 'not-said': 'You did not say' }
  };
  static PERSPECTIVE_HEADINGS = ['What you said', 'Your audience says', 'Competitors say', 'What this means'];
  static perspectivePages() { return Spec.PAGES.filter((p) => Spec.PERSPECTIVE_AREAS.includes(p.area)); }

  static CONFIRM_LABEL = 'Confirm before publishing';
  static CONFIRM_CLASS = 'confirm-before-publishing';

  static VALID_FLAGS = new Set(['', 'inference', 'from your answers', 'estimate', 'unproven']);
  static VALID_SOURCES = new Set(['research', 'answers', 'derived', 'method', 'audit']);
  static VALID_BLOCK_TYPES = new Set(['text', 'fields', 'list', 'cards', 'steps', 'table']);

  static OLD_V02_HTML = /^(?:0\db?-[^/]+\.html|quotes\.html|marketing-[^/]+\.html)$/;
  static OLD_V02_DATA = /^(?:0\db?\.js|mk-[^/]+\.js)$/;
  static OLD_V02_MD = /^0\db?-[^/]+\.md$/;

  static SLOTS = {
    'mc-mission': ['PROBLEM', 'AUDIENCE', 'DESIRE', 'EMPATHY'],
    'mc-pitch': ['AUDIENCE', 'DESIRE', 'PROBLEM', 'SOLUTION'],
    'mc-story': ['COMPANY', 'DESIRE', 'SOLUTION_NEED', 'PROBLEM', 'PAIN', 'FEAR', 'BELIEF', 'AUTHORITY_SOLUTION'],
    'mc-cta': ['RESULT', 'CONTACT', 'ACTION', 'DESIRE', 'PAIN']
  };

  static HEADLINE_VARS = [
    'Audience', '#1 keyword', '#2 keyword', 'What you sell', 'What it is',
    'Curiosity word', '#1 result', '#2 result', 'Magic-wand payoff',
    'Pain to avoid', 'Roadblock (even if...)', 'Timeframe'
  ];

  static JOURNEY_LABELS = [
    'Mindset', 'Info they need', 'Content to create',
    'Content to test', 'Key terms', 'Where to advertise'
  ];

  static STORY_AD_STAGES = [
    'Stage 1 · Cold: value',
    'Stage 2 · Warm: lead magnet',
    'Stage 3 · Hot: offer'
  ];

  // Social post formats for mc-posts, each with its parts in order (seven-question appears twice, on different myths).
  static POST_FORMATS = [
    { id: 'seven-question', parts: ['hook', 'credibility', 'problem', 'fix', 'benefits', 'perfect-for', 'spacer', 'switch', 'close'] },
    { id: 'backwards', parts: ['hook', 'authority', 'struggle', 'turning-point', 'reveal', 'prevailing', 'instead', 'cta'] },
    { id: 'problem-solution-story', parts: ['lesson', 'rollback', 'moment', 'realization', 'from-then'] },
    { id: 'tactical', parts: ['hook', 'why-fail', 'wants', 'process', 'signoff'] },
    { id: 'question-hook', parts: ['hook', 'questions', 'principle', 'ask'] },
    { id: 'life-update', parts: ['headline', 'story', 'close'] }
  ];

  // Canonical SalesWireframe beats rendered inside wb-sales, in top-to-bottom order.
  static LANDING_BEATS = [
    'headline',
    'opener',
    'cost',
    'market-gap',
    'better-way',
    'clarity',
    'benefits',
    'offer-1',
    'features',
    'plan',
    'offer-2',
    'guarantee',
    'urgency',
    'faq',
    'letter',
    'offer-final'
  ];
  static LANDING_OPTIONAL_BEATS = new Set(['offer-2', 'urgency']);

  // Research and library pages with their own data file; the Plan pages read the optional plan data files instead.
  static contentPages() { return Spec.PAGES.filter((p) => p.area !== '' && p.area !== 'plan'); }
  static pagesInArea(area) { return Spec.PAGES.filter((p) => p.area === area); }
  static pagesInNavArea(areaId) {
    const area = Spec.AREAS.find((item) => item.id === areaId);
    return area ? area.pages.map((id) => Spec.pageById(id)).filter(Boolean) : [];
  }
  static areaForPage(pageId) { return Spec.AREAS.find((area) => area.pages.includes(pageId)) || null; }
  static pageById(id) { return Spec.PAGES.find((p) => p.id === id) || null; }
  // Shells load only the shared script; site.js adds Spec.DATA_FILES and every page's data file itself.
  /** Plan pages (home + Plan area) load assets/plan.js after site.js; every other shell loads site.js only. */
  static expectedScripts(page) { return Spec.loadsPlan(page) ? ['assets/site.js', 'assets/plan.js'] : /^(wb-audit|wb-implement|pr-cold|pr-sales|pr-customer)$/.test(page && page.id) ? ['assets/site.js', 'assets/review.js'] : ['assets/site.js']; }
  static loadsPlan(page) { return Boolean(page) && (page.id === 'overview' || page.area === 'plan'); }
  static allDataFiles() { return [...Spec.DATA_FILES, ...Spec.PLAN_FILES, 'data/requests.js', ...Spec.contentPages().map((p) => p.dataFile)]; }
  static commandFor(area) { return (area === 'av' || area === 'bj' || area === 'ca') ? '/marketing-research' : '/marketing'; }
}

class Report {
  constructor() { this.errors = []; this.warnings = []; this.passes = 0; }
  error(msg) { this.errors.push(msg); }
  warn(msg) { this.warnings.push(msg); }
  check(ok, msg) { if (ok) this.passes += 1; else this.error(msg); return ok; }
  print() {
    for (const w of this.warnings) console.log(`TODO  ${w}`);
    for (const e of this.errors) console.log(`FAIL  ${e}`);
    console.log(`\n${this.passes} checks passed, ${this.errors.length} failed, ${this.warnings.length} TODO.`);
    return this.errors.length === 0;
  }
}

class Repo {
  constructor(root) { this.root = root; }
  path(rel) { return join(this.root, rel); }
  exists(rel) { return existsSync(this.path(rel)); }
  read(rel) { return readFileSync(this.path(rel), 'utf8'); }
  json(rel) { return JSON.parse(this.read(rel)); }
  listDir(rel) {
    const abs = this.path(rel);
    return existsSync(abs) ? readdirSync(abs) : [];
  }
  files(dir = '.') {
    const out = [];
    const walk = (abs) => {
      if (!existsSync(abs)) return;
      for (const name of readdirSync(abs)) {
        if (name === '.git' || name === 'node_modules') continue;
        const p = join(abs, name);
        if (statSync(p).isDirectory()) walk(p); else out.push(relative(this.root, p));
      }
    };
    walk(this.path(dir));
    return out;
  }
}

class HtmlUtils {
  static escape(value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  static decodeEntities(value) {
    return String(value == null ? '' : value)
      .replace(/&#39;|&apos;/g, "'")
      .replace(/&quot;/g, '"')
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>')
      .replace(/&amp;/g, '&');
  }

  static collapse(value) {
    return String(value == null ? '' : value).replace(/\s+/g, ' ').trim();
  }

  static stripTags(value) {
    return HtmlUtils.collapse(HtmlUtils.decodeEntities(String(value == null ? '' : value).replace(/<[^>]+>/g, ' ')));
  }

  static normalizeNav(navHtml) {
    return String(navHtml || '')
      .replace(/(<details\b[^>]*?)\s+open(?=[\s>])/g, '$1')
      .replace(/\s+aria-current="page"/g, '')
      .replace(/\s+class="([^"]*)"/g, (_, cls) => {
        const rest = cls.split(/\s+/).filter((c) => c && c !== 'active');
        return rest.length ? ` class="${rest.join(' ')}"` : '';
      })
      .replace(/\s+/g, ' ')
      .trim();
  }
}

/** Where things live: the plugin is the plugin/ folder; the repo root holds the marketplaces and tooling. */
class Layout {
  static PLUGIN = 'plugin';
  static CLAUDE = 'plugin/.claude-plugin/plugin.json';
  static CODEX = 'plugin/.codex-plugin/plugin.json';
  static CLAUDE_MARKET = '.claude-plugin/marketplace.json';
  static CODEX_MARKET = '.agents/plugins/marketplace.json';
  static MARKET_SOURCE = './plugin';
  static CLAUDE_ICON = './.claude-plugin/icon.png';
  static inPlugin(rel) { return join(Layout.PLUGIN, rel); }
}

class ManifestChecks {
  static PLUGIN_NAME = 'praxeic-marketing';
  static MARKETPLACE_NAME = 'praxeic';
  static PLACEHOLDER = 'placeholder.invalid';
  static SITE_URL = 'https://praxeic.com/';
  static SUPPORT_URL = 'https://github.com/praxeic/marketing/issues';
  static PROMO = /\b(free|pricing|price|trial|discount|upgrade|sulla)\b/i;
  static CODEX_PROMO = /\b(free|pricing|price|trial|discount|upgrade|sign up|sulla)\b/i;
  static DISPLAY_NAME = "Read Your Customers' Minds";
  static CLAUDE_LISTING_FIELDS = ['documentationUrl', 'supportUrl', 'privacyPolicyUrl', 'termsOfServiceUrl'];
  constructor(repo, report) { this.repo = repo; this.report = report; }

  run() {
    const files = [Layout.CLAUDE, Layout.CODEX, Layout.CLAUDE_MARKET, Layout.CODEX_MARKET];
    const m = {};
    for (const f of files) {
      if (!this.report.check(this.repo.exists(f), `${f} is missing`)) continue;
      try { m[f] = this.repo.json(f); this.report.check(true, ''); }
      catch (e) { this.report.error(`${f} is not valid JSON: ${e.message}`); }
    }
    const claude = m[Layout.CLAUDE], codex = m[Layout.CODEX];
    this.report.check(!this.repo.exists('plugin.json') && !this.repo.exists(Layout.inPlugin('plugin.json')), 'no agent-plugins root plugin.json (Claude ignores it; Codex reads .codex-plugin/plugin.json)');
    this.report.check(!this.repo.exists('.claude-plugin/plugin.json') && !this.repo.exists('.codex-plugin'), 'plugin manifests live only in plugin/, not at the repo root');
    if (claude && codex) this.identity(claude, codex);
    if (claude) { this.siteUrls(claude, Layout.CLAUDE); this.claudeListing(claude); }
    if (codex) { this.siteUrls(codex, Layout.CODEX); this.codex(codex); }
    if (m[Layout.CLAUDE_MARKET] && claude) this.claudeMarketplace(m[Layout.CLAUDE_MARKET], claude);
    if (m[Layout.CODEX_MARKET] && claude) this.codexMarketplace(m[Layout.CODEX_MARKET], claude);
    if (claude) this.changelog(claude.version);
    for (const [f, data] of Object.entries(m)) { this.placeholders(f, data); this.noExtensions(f, data); }
  }

  identity(...manifests) {
    for (const key of ['name', 'version', 'description']) {
      const values = new Set(manifests.map((x) => JSON.stringify(x[key])));
      this.report.check(values.size === 1, `"${key}" differs between the plugin manifests`);
    }
    const name = manifests[0].name;
    this.report.check(name === ManifestChecks.PLUGIN_NAME, `plugin name "${name}" must be "${ManifestChecks.PLUGIN_NAME}" (installs as ${ManifestChecks.PLUGIN_NAME}@${ManifestChecks.MARKETPLACE_NAME})`);
    this.report.check(/^[a-z0-9]+(-[a-z0-9]+)*$/.test(name || ''), `name "${name}" must be kebab-case`);
    this.report.check(/^\d+\.\d+\.\d+$/.test(manifests[0].version || ''), 'version must be semver');
    this.report.check(!ManifestChecks.PROMO.test(manifests[0].description || ''), 'description must not mention pricing, promotions or Sulla');
  }

  siteUrls(manifest, file) {
    const want = ManifestChecks.SITE_URL;
    this.report.check(manifest.homepage === want, `${file} homepage must be ${want}`);
    this.report.check(manifest.author && manifest.author.url === want, `${file} author.url must be ${want}`);
  }

  /** The directory reads the icon at .claude-plugin/icon.png and the listing URL fields. */
  claudeListing(c) {
    const r = this.report;
    r.check(c.displayName === ManifestChecks.DISPLAY_NAME, `${Layout.CLAUDE} displayName must be "${ManifestChecks.DISPLAY_NAME}"`);
    r.check(c.icon === Layout.CLAUDE_ICON, `${Layout.CLAUDE} icon must be "${Layout.CLAUDE_ICON}"`);
    r.check(this.repo.exists(Layout.inPlugin(Layout.CLAUDE_ICON)), `${Layout.CLAUDE_ICON} not found in plugin/`);
    for (const k of ManifestChecks.CLAUDE_LISTING_FIELDS) r.check(typeof c[k] === 'string' && c[k].startsWith('https://'), `${Layout.CLAUDE} ${k} must be HTTPS`);
    r.check(c.supportUrl === ManifestChecks.SUPPORT_URL, `${Layout.CLAUDE} supportUrl must be ${ManifestChecks.SUPPORT_URL}`);
  }

  codex(c) {
    const r = this.report;
    r.check(!('$schema' in c), `${Layout.CODEX} must omit $schema`);
    r.check(c.skills === './skills/', 'codex "skills" must be "./skills/"');
    const oa = (c.extensions && c.extensions['com.openai']) || {};
    if (oa.onboardingSkill) r.check(this.repo.exists(Layout.inPlugin(oa.onboardingSkill)), `onboardingSkill ${oa.onboardingSkill} not found in plugin/`);
    const i = c.interface || {};
    r.check(i.displayName === ManifestChecks.DISPLAY_NAME, `${Layout.CODEX} interface.displayName must be "${ManifestChecks.DISPLAY_NAME}"`);
    const limits = { displayName: 30, shortDescription: 30, longDescription: 4000, developerName: 80 };
    for (const [k, max] of Object.entries(limits)) r.check(typeof i[k] === 'string' && i[k].length > 0 && i[k].length <= max, `interface.${k} required, <=${max} chars`);
    r.check(!ManifestChecks.CODEX_PROMO.test([i.shortDescription, i.longDescription, ...(i.capabilities || []), ...(i.defaultPrompt || [])].join(' ')), 'codex interface text must not mention pricing, promotions or Sulla');
    r.check(Array.isArray(i.capabilities) && i.capabilities.length <= 20, 'interface.capabilities: array, <=20 items');
    const prompts = Array.isArray(i.defaultPrompt) ? i.defaultPrompt : [];
    r.check(prompts.length <= 3 && prompts.every((s) => s.length <= 128), 'interface.defaultPrompt: <=3, <=128 chars');
    for (const k of ['websiteURL', 'supportURL', 'privacyPolicyURL', 'termsOfServiceURL']) r.check(typeof i[k] === 'string' && i[k].startsWith('https://'), `interface.${k} must be HTTPS`);
    r.check(i.websiteURL === ManifestChecks.SITE_URL, `${Layout.CODEX} interface.websiteURL must be ${ManifestChecks.SITE_URL}`);
    r.check(i.supportURL === ManifestChecks.SUPPORT_URL, `${Layout.CODEX} interface.supportURL must be ${ManifestChecks.SUPPORT_URL}`);
    for (const k of ['composerIcon', 'logo']) {
      if (!i[k]) this.report.warn(`${Layout.CODEX} interface.${k} not set (icon pending, see docs/LISTING-PLACEHOLDERS.md)`);
      else r.check(this.repo.exists(Layout.inPlugin(i[k])), `interface.${k} file not found in plugin/`);
    }
  }

  claudeMarketplace(mk, plugin) {
    this.report.check(mk.name === ManifestChecks.MARKETPLACE_NAME, `${Layout.CLAUDE_MARKET} name must be "${ManifestChecks.MARKETPLACE_NAME}"`);
    this.report.check(Boolean(mk.owner && mk.owner.url === ManifestChecks.SITE_URL), `${Layout.CLAUDE_MARKET} owner.url must be ${ManifestChecks.SITE_URL}`);
    const entry = (mk.plugins || []).find((p) => p.name === plugin.name);
    if (!this.report.check(Boolean(entry), `${Layout.CLAUDE_MARKET} does not list the plugin`)) return;
    this.report.check(entry.source === Layout.MARKET_SOURCE, `Claude marketplace source must be "${Layout.MARKET_SOURCE}"`);
    this.report.check(entry.version === plugin.version, 'Claude marketplace version must match plugin version');
    this.report.check(Boolean(mk.metadata && mk.metadata.version === plugin.version), 'Claude marketplace metadata.version must match plugin version');
    this.report.check(!ManifestChecks.PROMO.test(entry.description || ''), 'Claude marketplace plugin description must not mention pricing, promotions or Sulla');
    this.report.check(!ManifestChecks.PROMO.test((mk.metadata && mk.metadata.description) || ''), 'Claude marketplace metadata description must not mention pricing, promotions or Sulla');
  }

  codexMarketplace(mk, plugin) {
    this.report.check(mk.name === ManifestChecks.MARKETPLACE_NAME, `${Layout.CODEX_MARKET} name must be "${ManifestChecks.MARKETPLACE_NAME}"`);
    const entry = (mk.plugins || []).find((p) => p.name === plugin.name);
    if (!this.report.check(Boolean(entry), `${Layout.CODEX_MARKET} does not list the plugin`)) return;
    this.report.check(entry.source && entry.source.path === Layout.MARKET_SOURCE, `Codex marketplace source.path must be "${Layout.MARKET_SOURCE}"`);
    this.report.check(Boolean(entry.policy && entry.policy.installation && entry.category), 'Codex marketplace entry needs policy and category');
    this.report.check(entry.version === plugin.version, 'Codex marketplace version must match plugin version');
  }

  /** The newest CHANGELOG entry is the manifest version; the root LICENSE copy matches the plugin's. */
  changelog(version) {
    const log = Layout.inPlugin('CHANGELOG.md');
    if (!this.report.check(this.repo.exists(log), `${log} is missing`)) return;
    const top = /^## (\d+\.\d+\.\d+)\b/m.exec(this.repo.read(log));
    this.report.check(Boolean(top) && top[1] === version, `${log} newest entry must be ${version} (found ${top && top[1]})`);
    for (const f of ['LICENSE', 'TRADEMARK.md', 'README.md']) this.report.check(this.repo.exists(Layout.inPlugin(f)), `plugin/${f} is missing`);
    this.report.check(this.repo.exists('LICENSE') && this.repo.read('LICENSE') === this.repo.read(Layout.inPlugin('LICENSE')), 'root LICENSE must equal plugin/LICENSE');
  }

  noExtensions(file, data) {
    const text = JSON.stringify(data);
    for (const key of ['"hooks"', '"mcpServers"', '"apps"', '"lspServers"', '"commands"', '"agents"'])
      this.report.check(!text.includes(key + ':'), `${file} must not declare ${key} (skills only)`);
  }

  placeholders(file, data) {
    const walk = (v, path) => {
      if (typeof v === 'string' && v.includes(ManifestChecks.PLACEHOLDER)) this.report.warn(`${file} ${path} is a placeholder`);
      else if (v && typeof v === 'object') for (const [k, x] of Object.entries(v)) walk(x, path ? `${path}.${k}` : k);
    };
    walk(data, '');
  }
}

class SkillChecks {
  static EXPECTED = ['marketing', 'marketing-research', 'marketing-copy', 'practice', 'practice-customer', 'practice-cold-call', 'practice-sales-call', 'social-audit', 'website-audit'];
  static URL = /(https?:\/\/|\bwww\.|\b[a-z0-9-]+\.(com|io|net|org|ai|app|dev)\b)/i;
  static PROMO = /(praxeic|free-ai-employee|utm_|ai employee|sign up|\bsubscribe\b|discount|pricing plan|upgrade|\bsulla\b)/i;
  static SKILLS = 'plugin/skills';
  static BROWSER_FALLBACK = 'marketing-research/browser-fallback.md';
  static OWNER_INTERVIEW = 'marketing-research/owner-interview.md';
  static OWNER_FILES = ['marketing-research/SKILL.md', 'marketing/SKILL.md', 'marketing-copy/SKILL.md', 'practice/session.md'];
  static OPENING = "Awesome. I'm going to do a deep dive on your target audience and your industry to find out exactly what drives your customers. But first I need to interview you as the business owner so I know my research is accurate. Ready for a quick interview?";
  static PRACTICE_MODES = { 'practice-customer': ['session.md', 'persona.md'], 'practice-cold-call': ['session.md', 'persona.md', 'report-format.md', 'report-site.md'], 'practice-sales-call': ['session.md', 'persona.md', 'report-format.md', 'report-site.md'] };
  static PRACTICE_TURN_RULE = /Spoken words only\. One to three short sentences/;
  static RESEARCH_FILES = ['marketing-research/SKILL.md', 'marketing-research/method.md', 'marketing-research/competitive.md', 'marketing-copy/SKILL.md', 'marketing/SKILL.md', 'marketing/social.md'];
  constructor(repo, report) { this.repo = repo; this.report = report; }

  /** Packed template files hold the site's own code (including the footer credit), checked as the template instead. */
  packedOutputs() { return new Set(new TemplatePackSet(this.repo.root).packs().map((p) => p.output)); }

  run() {
    const r = this.report, P = Layout.PLUGIN;
    r.check(!this.repo.exists(`${P}/hooks`) && !this.repo.exists(`${P}/hooks.json`) && !this.repo.exists(`${P}/.claude-plugin/hooks.json`), 'no hooks allowed');
    r.check(!this.repo.exists(`${P}/.mcp.json`) && !this.repo.exists(`${P}/.app.json`), 'no MCP servers or apps allowed');
    const skills = this.repo.listDir(SkillChecks.SKILLS).filter((d) => this.repo.exists(`${SkillChecks.SKILLS}/${d}/SKILL.md`)).sort();
    const expected = [...SkillChecks.EXPECTED].sort();
    r.check(
      skills.length === expected.length && expected.every((s, i) => skills[i] === s),
      `skills must be exactly [${expected.join(', ')}] (found [${skills.join(', ')}])`
    );
    for (const s of skills) this.frontmatter(s);
    const packed = this.packedOutputs();
    for (const f of this.repo.files(SkillChecks.SKILLS).filter((x) => x.endsWith('.md') && !packed.has(x))) this.instructions(f);
    this.browserFallback();
    this.ownerInterview();
    this.practiceShared();
    this.websiteAuditSkill();
    this.marketingFirstRun();
  }

  // Story: Jonathon can start the full marketing workflow once and get the complete avatar, social plan, and owner-evidence audit.
  // Asked: 2027-01-01 · Source: Memory/sulla/marketing-first-run-0-13-1/BRIEF.md & ACCEPTANCE.md B1, B3, B4
  // Catches: first-run or existing-map workflows omit the avatar, social deliverables, or truthful owner-only audit behavior.
  marketingFirstRun() {
    const file = `${SkillChecks.SKILLS}/marketing/SKILL.md`, r = this.report;
    if (!r.check(this.repo.exists(file), `${file} must exist`)) return;
    const text = this.repo.read(file).replace(/[‘’]/g, "'").replace(/[“”]/g, '"').replace(/`/g, '');
    r.check(/single first-run path/i.test(text) && /If no saved research map exists, run the full[\s\S]{0,250}marketing-research/i.test(text), `${file} must auto-run research when no saved map exists`);
    r.check(/continue directly[\s\S]{0,100}same run/i.test(text) && /Marketing messaging[\s\S]{0,250}wb-sales[\s\S]{0,150}Social media plan[\s\S]{0,150}Plan\/Report/i.test(text), `${file} must continue through messaging, wb-sales, social and Plan/Report`);
    r.check(/both evidence-only audits/i.test(text) && /do not write empty or stub wb-audit\.js or wb-implement\.js/i.test(text) && /do not write an empty or stub sm-audit\.js/i.test(text), `${file} must run owner-evidence audits and leave built-in fallback when skipped`);
    r.check(/Standalone[\s\S]{0,100}remain available for targeted reruns/i.test(text), `${file} must preserve standalone targeted reruns`);

    // Story: Jonathon gets a usable Customer Avatar on both fresh and existing research maps.
    // Asked: 2027-01-01 · Source: Memory/sulla/marketing-first-run-0-13-1/BRIEF.md & ACCEPTANCE.md B1
    // Catches: /marketing omits av-01 on first run, fails to backfill it, or leaves it out of research inputs.
    r.check(/no saved research map[\s\S]{0,300}Customer Avatar\s*\(av-01\)/i.test(text), `${file} must build av-01 on a fresh research map`);
    r.check(/every existing research map[\s\S]{0,180}data\/av-01\.js[\s\S]{0,220}backfill[\s\S]{0,180}marketing-research\/SKILL\.md[\s\S]{0,80}No avatar/i.test(text), `${file} must backfill missing av-01 on existing maps via the research skill's No avatar path`);
    r.check(/use[\s\S]{0,180}map\.js[\s\S]{0,100}owner\.js[\s\S]{0,100}business\.js[\s\S]{0,100}av-01\.js/i.test(text), `${file} must include av-01.js among research inputs`);

    // Story: Jonathon gets the full Social media plan during the first /marketing run.
    // Asked: 2027-01-01 · Source: Memory/sulla/marketing-first-run-0-13-1/BRIEF.md & ACCEPTANCE.md B3
    // Catches: a first run leaves a social deliverable missing or asks the owner to run a later command to get it.
    const socialDeliverables = ['sm-strategy', 'sm-places', 'sm-group-posts', 'sm-profile-posts', 'sm-scripts', 'sm-calendar', 'sm-tracker', 'mc-posts', 'SOCIAL-MEDIA.md'];
    r.check(/Every first run must build all Social media plan deliverables/i.test(text) && socialDeliverables.every((name) => text.includes(name)), `${file} must require every Social media plan deliverable on first run`);
    r.check(/backfill any missing social pages on existing maps/i.test(text), `${file} must backfill missing social pages on existing maps`);
    r.check(/never defer any part of the Social media plan to a later command/i.test(text), `${file} must not defer social deliverables to a later command`);

    // Story: Jonathon can run a truthful answers-only social assessment without scraping or auditing another person's account.
    // Asked: 2027-01-01 · Source: Memory/sulla/marketing-first-run-0-13-1/BRIEF.md & ACCEPTANCE.md B4
    // Catches: answers-only audits invent screenshot/post evidence, create a stub for a skipped owner, or access a third-party account.
    r.check(/answers without screenshots[\s\S]{0,500}basis\.screenshots[\s\S]{0,100}basis\.answers[\s\S]{0,100}posts[\s\S]{0,100}blind/i.test(text), `${file} must specify truthful answers-only audit fields`);
    r.check(/answer-supported steps checked with src: "Your answer"/i.test(text), `${file} must cite owner answers for answer-supported checked steps`);
    r.check(/mark unchecked steps not-checked with blank counts, units, aim, and evidence/i.test(text) && /Update sm-strategy\.js ticks for doing steps/i.test(text), `${file} must leave unchecked answers-only fields blank and update doing ticks`);
    r.check(/If the owner truly has no social accounts and skips all answers, do not write an empty or stub sm-audit\.js[\s\S]{0,100}This is the only case to skip writing it/i.test(text), `${file} must only skip sm-audit.js when the owner has no accounts and skips all answers`);
    r.check(/Never fetch, scrape, crawl, log into, or audit another person's account/i.test(text), `${file} must forbid accessing or auditing another person's social account`);
  }

  websiteAuditSkill() {
    const file = `${SkillChecks.SKILLS}/website-audit/SKILL.md`, r = this.report;
    if (!r.check(this.repo.exists(file), `${file} must exist`)) return;
    const text = this.repo.read(file), front = /^---\n([\s\S]*?)\n---\n/.exec(text);
    r.check(Buffer.byteLength(text, 'utf8') <= 5500, `${file} must be at most 5,500 bytes`);
    r.check(Boolean(front) && /^name:\s*website-audit\s*$/m.test(front ? front[1] : ''), `${file} must have valid website-audit frontmatter`);
    r.check(Boolean(front && /description:\s*"[^"]*audit my website[^\"]*"/i.test(front[1])), `${file} description must trigger on a website audit`);
    for (const heading of ['### Website plan pages (wb-*)', '### Website audit (wb-audit)', '### Website implementation (wb-implement)'])
      r.check(text.includes(heading), `${file} must reference ${heading} in data-format.md`);
    r.check(/Never (?:visit, )?fetch, scrape, crawl, or log into (?:any )?site/i.test(text), `${file} must restrict audits to owner-provided evidence`);
  }

  /** The three practice modes share one persona, session and report rule set in practice/; no mode keeps its own copy of the turn rules. */
  practiceShared() {
    const r = this.report, S = SkillChecks.SKILLS, shared = `${S}/practice/session.md`;
    for (const [mode, files] of Object.entries(SkillChecks.PRACTICE_MODES)) {
      const file = `${S}/${mode}/SKILL.md`;
      if (!r.check(this.repo.exists(file), `${file} must exist`)) continue;
      const text = this.repo.read(file);
      for (const f of files) r.check(text.includes(`../practice/${f}`), `${file} must point to ../practice/${f}`);
    }
    for (const f of this.repo.files(S).filter((x) => x.endsWith('.md') && x !== shared)) {
      r.check(!SkillChecks.PRACTICE_TURN_RULE.test(this.repo.read(f)), `${f} copies the shared practice turn rules; point to ../practice/session.md instead`);
    }
  }

  /** One shared owner-interview rule: the exact opening, the 7 questions in order, every map-reading skill or persona rule points to it, and no quick interview mode survives. */
  ownerInterview() {
    const r = this.report, S = SkillChecks.SKILLS, shared = `${S}/${SkillChecks.OWNER_INTERVIEW}`;
    if (!r.check(this.repo.exists(shared), `${shared} must exist (the shared owner-interview rule)`)) return;
    const text = this.repo.read(shared);
    r.check(text.includes(SkillChecks.OPENING), `${shared} must give the opening message word for word`);
    const keys = [...text.matchAll(/^\| \d \| `([a-z]+)` \|/gm)].map((m) => m[1]);
    r.check(JSON.stringify(keys) === JSON.stringify(Spec.OWNER_KEYS), `${shared} must list the ${Spec.OWNER_KEYS.length} owner questions in order [${Spec.OWNER_KEYS.join(', ')}] (found [${keys.join(', ')}])`);
    r.check(text.includes('## The business details (`data/business.js`)') && /one short batch/i.test(text), `${shared} must give the business details rule (prefill from the interview, one short batch)`);
    const mk = `${S}/marketing/SKILL.md`;
    r.check(this.repo.exists(mk) && this.repo.read(mk).replace(/[“”]/g, '"').includes('"The business details"'), `${mk} must point to "The business details" in owner-interview.md before writing copy`);
    for (const f of SkillChecks.OWNER_FILES) {
      const file = `${S}/${f}`;
      if (r.check(this.repo.exists(file), `${file} must exist`)) r.check(this.repo.read(file).includes('owner-interview.md'), `${file} must point to owner-interview.md`);
    }
    for (const f of this.repo.files(S).filter((x) => x.endsWith('.md') && x !== shared)) {
      r.check(!/10-question interview right now|short 10-question|Ready for a quick interview/i.test(this.repo.read(f)), `${f} keeps its own interview path or opening; there is no quick mode, point to owner-interview.md instead`);
    }
  }

  /** Every research skill points at the one shared browser-fallback rule, and no other skill file keeps its own copy. */
  browserFallback() {
    const S = SkillChecks.SKILLS, shared = `${S}/${SkillChecks.BROWSER_FALLBACK}`;
    if (!this.report.check(this.repo.exists(shared), `${shared} must exist (the shared browser-fallback rule)`)) return;
    for (const f of SkillChecks.RESEARCH_FILES) {
      const file = `${S}/${f}`;
      if (!this.report.check(this.repo.exists(file), `${file} must exist`)) continue;
      this.report.check(this.repo.read(file).includes('browser-fallback.md'), `${file} must point to browser-fallback.md`);
    }
    for (const f of this.repo.files(S).filter((x) => x.endsWith('.md') && x !== shared)) {
      this.report.check(!/verify you are human/i.test(this.repo.read(f)), `${f} repeats the browser-fallback triggers; point to browser-fallback.md instead`);
    }
  }

  frontmatter(skill) {
    const file = `${SkillChecks.SKILLS}/${skill}/SKILL.md`;
    const text = this.repo.read(file);
    const m = /^---\n([\s\S]*?)\n---\n/.exec(text);
    if (!this.report.check(Boolean(m), `${file} needs YAML frontmatter`)) return;
    const name = (/^name:\s*(.+)$/m.exec(m[1]) || [])[1];
    const raw = (/^description:\s*(.+)$/m.exec(m[1]) || [])[1] || '';
    this.report.check(name === skill, `${file}: frontmatter name must be "${skill}"`);
    const quoted = /^"((?:[^"\\]|\\.)*)"$/.exec(raw);
    if (this.report.check(Boolean(quoted), `${file}: description must be one double-quoted string (write \\" for a quote and \\\\ for a backslash)`)) {
      const desc = JSON.parse(`"${quoted[1]}"`);
      this.report.check(desc.length > 0 && desc.length <= 1024, `${file}: description required, <=1024 chars`);
    }
    this.report.check(!/^(hooks|allowed-tools|mcp):/m.test(m[1]), `${file}: frontmatter must not declare hooks, tools or MCP`);
  }

  instructions(file) {
    const lines = this.repo.read(file).split('\n');
    lines.forEach((line, i) => {
      this.report.check(!SkillChecks.URL.test(line), `${file}:${i + 1} contains a URL or domain (not allowed in skill instructions)`);
      this.report.check(!SkillChecks.PROMO.test(line), `${file}:${i + 1} contains promotional or forbidden text`);
    });
  }
}

/** No retired slash commands or old skill names may ship; saved user data paths stay named empathy-map/. */
class LegacyCommandChecks {
  static ROOTS = ['plugin', 'examples', '.claude-plugin', '.agents'];
  static EXPLICIT = ['README.md', 'docs/GUIDE.md', 'docs/LISTING-PLACEHOLDERS.md'];
  static CHANGELOG = 'plugin/CHANGELOG.md';
  static ALLOWED_CHANGELOG_LINE = '- Renamed: `/empathy-map` -> `/marketing-research`, `/empathy-map-ask` -> `/marketing-copy`; practice modes are now `/practice-customer`, `/practice-cold-call`, `/practice-sales-call` with `/practice` as router.';
  static IMAGES = new Set(['.png', '.jpg', '.jpeg', '.gif', '.webp', '.ico']);

  constructor(repo, report) { this.repo = repo; this.report = report; }

  files() {
    return [...new Set([
      ...LegacyCommandChecks.ROOTS.flatMap((root) => this.repo.files(root)),
      ...LegacyCommandChecks.EXPLICIT.filter((file) => this.repo.exists(file))
    ])].sort();
  }

  /** Returns old command/skill names, while allowing empathy-map/<slug>/ data paths. */
  legacyNames(line) {
    const names = [];
    const pattern = /\bempathy-map(?:-ask)?\b/g;
    for (const match of line.matchAll(pattern)) {
      const name = match[0], end = match.index + name.length;
      const dataPath = name === 'empathy-map' && line[end] === '/' && line[match.index - 1] !== '/';
      if (!dataPath) names.push(name);
    }
    return names;
  }

  run() {
    for (const file of this.files()) {
      const ext = file.slice(file.lastIndexOf('.')).toLowerCase();
      if (LegacyCommandChecks.IMAGES.has(ext)) continue;
      const lines = this.repo.read(file).split('\n');
      lines.forEach((line, i) => {
        if (file === LegacyCommandChecks.CHANGELOG && line === LegacyCommandChecks.ALLOWED_CHANGELOG_LINE) return;
        for (const name of this.legacyNames(line)) {
          this.report.check(false, `${file}:${i + 1} names retired command or skill "${name}"`);
        }
      });
    }
  }
}

/** Every file in plugin/ passes the directory's allowed-file rules (scripts/audit-plugin-files.mjs). */
class PluginFileChecks {
  constructor(repo, report) { this.repo = repo; this.report = report; }

  run() {
    const result = new PluginFileAudit(this.repo.path(Layout.PLUGIN)).run();
    for (const v of result.verdicts) this.report.check(v.allowed, `plugin/${v.path}: not an allowed plugin file (${v.denials.join('; ')})`);
    this.report.check(!result.overLimit, `plugin/: non-image files total ${result.nonImageBytes} bytes, over 500 KiB`);
  }
}

/** The packed Markdown matches template-src/, and the unpacker shipped in SKILL.md rebuilds template-src/ byte for byte. */
class PackRoundTripChecks {
  static SKILL = 'plugin/skills/marketing-research/SKILL.md';
  static SKILL_DIR = 'plugin/skills/marketing-research';
  static UNPACKERS = [
    { info: 'js', file: 'unpack.mjs', command: () => process.execPath },
    { info: 'python', file: 'unpack.py', command: () => 'python3' }
  ];
  constructor(repo, report) { this.repo = repo; this.report = report; this.packs = new TemplatePackSet(repo.root); }

  sha(buf) { return createHash('sha256').update(buf).digest('hex'); }

  /** The fenced block with this info string that defines class TemplateUnpacker. */
  extract(info) {
    const lines = this.repo.read(PackRoundTripChecks.SKILL).split('\n');
    for (let i = 0; i < lines.length; i += 1) {
      if (lines[i] !== '```' + info) continue;
      const end = lines.indexOf('```', i + 1);
      const body = lines.slice(i + 1, end).join('\n') + '\n';
      if (end > i && body.includes('class TemplateUnpacker')) return body;
    }
    return null;
  }

  available(cmd) { return spawnSync(cmd, ['--version'], { encoding: 'utf8' }).status === 0; }

  unpack(cmd, script, mode, to, flags = []) {
    const res = spawnSync(cmd, [script, mode, this.repo.path(PackRoundTripChecks.SKILL_DIR), to, ...flags], { encoding: 'utf8' });
    if (res.status !== 0) throw new Error((res.stderr || res.stdout || `exit ${res.status}`).trim());
    return res.stdout;
  }

  compareTree(label, gotDir, wantRel, files) {
    for (const f of files) {
      const got = join(gotDir, f);
      const ok = existsSync(got) && this.sha(readFileSync(got, 'utf8')) === this.sha(this.packs.packedContent(wantRel, f));
      this.report.check(ok, `${label}: unpacked ${f} differs from ${wantRel}/${f}`);
    }
    const extra = this.listAll(gotDir).filter((f) => !files.includes(f));
    this.report.check(extra.length === 0, `${label}: unpacker wrote unexpected files [${extra.join(', ')}]`);
  }

  listAll(dir) {
    const out = [];
    const walk = (abs) => { for (const n of readdirSync(abs)) { const p = join(abs, n); if (statSync(p).isDirectory()) walk(p); else out.push(relative(dir, p).split('\\').join('/')); } };
    if (existsSync(dir)) walk(dir);
    return out.sort();
  }

  /** Repeat runs keep user edits: shells are never overwritten, --assets replaces a differing asset after a .bak copy. */
  checkFlags(label, cmd, script, siteDir) {
    const shell = join(siteDir, 'index.html'), asset = join(siteDir, 'assets/site.css');
    writeFileSync(shell, 'edited by the user\n');
    writeFileSync(asset, 'old asset\n');
    this.unpack(cmd, script, 'site', siteDir);
    this.report.check(readFileSync(shell, 'utf8') === 'edited by the user\n' && readFileSync(asset, 'utf8') === 'old asset\n', `${label}: default unpack must not overwrite existing files`);
    this.unpack(cmd, script, 'site', siteDir, ['--assets']);
    this.report.check(readFileSync(shell, 'utf8') === 'edited by the user\n', `${label}: --assets must never overwrite an .html shell`);
    this.report.check(readFileSync(asset, 'utf8') === this.packs.packedContent(TemplatePackSet.TEMPLATE_DIR, 'assets/site.css'), `${label}: --assets must refresh a differing asset`);
    this.report.check(existsSync(`${asset}.bak`) && readFileSync(`${asset}.bak`, 'utf8') === 'old asset\n', `${label}: --assets must save the old asset as .bak first`);
  }

  run() {
    const r = this.report;
    const stale = this.packs.stale();
    r.check(stale.length === 0, `packed template files are out of date with template-src/ (run node scripts/pack-templates.mjs): ${stale.join(', ')}`);
    const templateFiles = this.packs.listFiles(TemplatePackSet.TEMPLATE_DIR);
    const tmp = mkdtempSync(join(tmpdir(), 'marketing-roundtrip-'));
    try {
      for (const u of PackRoundTripChecks.UNPACKERS) {
        const body = this.extract(u.info);
        if (!r.check(Boolean(body), `${PackRoundTripChecks.SKILL} must ship the ${u.file} unpacker in a \`\`\`${u.info} block`)) continue;
        const cmd = u.command();
        if (u.info !== 'js' && !this.available(cmd)) { console.log(`note  ${u.file} round trip skipped: ${cmd} not installed`); continue; }
        const dir = join(tmp, u.info), script = join(dir, u.file);
        const site = join(dir, 'site'), tools = join(dir, '.tools');
        mkdirSync(dir, { recursive: true });
        writeFileSync(script, body);
        const label = `round trip (${u.file})`;
        try {
          this.unpack(cmd, script, 'site', site);
          this.unpack(cmd, script, 'tools', tools);
        } catch (e) { r.error(`${label}: unpacker failed: ${e.message}`); continue; }
        this.compareTree(`${label} template`, site, TemplatePackSet.TEMPLATE_DIR, templateFiles);
        try { new vm.Script(readFileSync(join(site, 'assets/site.js'), 'utf8'), { filename: 'packed assets/site.js' }); }
        catch (e) { r.error(`${label}: packed site.js does not parse: ${e.message}`); }
        this.compareTree(`${label} tools`, tools, TemplatePackSet.TOOLS_DIR, TemplatePackSet.TOOL_FILES);
        this.checkFlags(label, cmd, script, site);
      }
    } finally {
      rmSync(tmp, { recursive: true, force: true });
    }
  }
}

class SiteRenderer {
  static PRIORITY_DATA = ['map.js', 'marketing.js', 'owner.js', 'business.js'];
  constructor(siteDir) { this.siteDir = siteDir; }

  orderedDataFiles(dataDir) {
    const all = readdirSync(dataDir).filter((x) => x.endsWith('.js')).sort();
    const out = [];
    for (const name of SiteRenderer.PRIORITY_DATA) if (all.includes(name)) out.push(name);
    for (const name of all) if (!SiteRenderer.PRIORITY_DATA.includes(name)) out.push(name);
    return out;
  }

  load(extraData) {
    const ctx = { console };
    ctx.globalThis = ctx;
    vm.createContext(ctx);
    vm.runInContext(readFileSync(join(this.siteDir, 'assets/site.js'), 'utf8'), ctx, { filename: 'assets/site.js' });
    const dataDir = join(this.siteDir, 'data');
    if (existsSync(dataDir)) {
      for (const f of this.orderedDataFiles(dataDir)) {
        vm.runInContext(readFileSync(join(dataDir, f), 'utf8'), ctx, { filename: `data/${f}` });
      }
    }
    if (extraData) vm.runInContext(extraData, ctx, { filename: 'fixture.js' });
    return ctx;
  }

  pages(ctx) {
    const site = new ctx.EmpathySiteKit.EmpathySite(ctx.EmpathyMap, {});
    return ctx.EmpathySiteKit.PAGES.map((p) => ({ page: p, html: site.render(p.id) }));
  }
}

class QuotePhraseScanner {
  static CLOSERS = {
    '"': ['"'],
    '\u201c': ['\u201d'],
    '\u201e': ['\u201c', '\u201d'],
    '\u00ab': ['\u00bb'],
    '\u300c': ['\u300d']
  };

  normalize(value) {
    return String(value == null ? '' : value)
      .normalize('NFC')
      .replace(/[\u2018\u2019]/g, "'")
      .replace(/\s+/g, ' ')
      .trim();
  }

  /** Extracts quoted phrases across the 5 delimiter pairs and returns text outside quotes. */
  scan(raw) {
    const text = String(raw == null ? '' : raw);
    const straightCount = (text.match(/"/g) || []).length;
    const oddStraightQuotes = straightCount % 2 !== 0;
    const phrases = [];
    const outsideParts = [];
    let i = 0;
    while (i < text.length) {
      const ch = text[i];
      const closers = QuotePhraseScanner.CLOSERS[ch];
      if (!closers) {
        outsideParts.push(ch);
        i += 1;
        continue;
      }
      let end = -1;
      for (let j = i + 1; j < text.length; j += 1) {
        if (closers.includes(text[j])) { end = j; break; }
      }
      if (end === -1) {
        outsideParts.push(ch);
        i += 1;
        continue;
      }
      phrases.push(text.slice(i + 1, end));
      outsideParts.push(' ');
      i = end + 1;
    }
    return { phrases, outside: outsideParts.join(''), oddStraightQuotes };
  }
}

/** The visible "[Confirm before publishing: ...]" marker for any commitment the user did not state. */
class ConfirmMarker {
  static PATTERN = /\[Confirm before publishing:([^\]]+)\]/g;

  static extract(text) {
    return [...String(text == null ? '' : text).matchAll(ConfirmMarker.PATTERN)].map((m) => HtmlUtils.collapse(m[1]));
  }

  static strip(text) {
    return String(text == null ? '' : text).replace(ConfirmMarker.PATTERN, ' ');
  }
}

class TextAuditor {
  static INLINE_REF = /\(((?:[a-z]{2}-[a-z0-9-]+|rq-[a-z0-9-]+-\d{2}))\s+(Q\d+)\)/g;
  static BANNED = new RegExp(`(praxeic|\\bsulla\\b|ai\\s+employee|utm_|free-ai-employee|${['fict', 'ional'].join('')})`, 'i');
  static STATS = [
    { name: 'percentage (%)', re: /%/ },
    { name: 'multiplier (Nx/N×)', re: /\b\d+(?:\.\d+)?[x×]\b/i },
    { name: 'dollar amount ($N)', re: /\$\s*\d/ },
    { name: 'customer/user count', re: /\b\d[\d,.]*\+?\s+(?:customers?|clients?|people|users?)\b/i }
  ];

  constructor(report, scanner) {
    this.report = report;
    this.scanner = scanner;
  }

  checkInlineRefs(itemLabel, text, quoteIndex) {
    const found = [];
    for (const m of String(text || '').matchAll(TextAuditor.INLINE_REF)) {
      const ref = `${m[1]} ${m[2]}`;
      this.report.check(quoteIndex.has(ref), `${itemLabel}: inline ref "(${ref})" does not resolve to any quote`);
      if (quoteIndex.has(ref)) found.push(ref);
    }
    return found;
  }

  audit(itemLabel, text, opts) {
    const r = this.report;
    const { quoteIndex, citedRefs, fallbackSources, checkBannedAndStats } = opts;
    const inlineRefs = this.checkInlineRefs(itemLabel, text, quoteIndex);

    if (checkBannedAndStats) {
      const banned = TextAuditor.BANNED.exec(text);
      r.check(!banned, `${itemLabel}: contains banned term "${banned && banned[0]}"`);
    }

    const scanned = this.scanner.scan(text);
    r.check(!scanned.oddStraightQuotes, `${itemLabel}: odd count of straight double quotes`);

    if (checkBannedAndStats) {
      // The owner's own business facts (a stated price, say) are their statements, not invented stats.
      const unmarked = ConfirmMarker.strip(this.business ? this.business.strip(scanned.outside) : scanned.outside);
      for (const stat of TextAuditor.STATS) {
        const m = stat.re.exec(unmarked);
        r.check(!m, `${itemLabel}: contains unquoted ${stat.name} "${m && m[0]}"`);
      }
    }

    if (scanned.phrases.length > 0) {
      const refPool = [...new Set([...(citedRefs || []), ...inlineRefs])];
      const citedTexts = refPool
        .filter((ref) => quoteIndex.has(ref))
        .map((ref) => this.scanner.normalize(quoteIndex.get(ref).text));
      const sources = citedTexts.length > 0 ? citedTexts : (fallbackSources || []);
      for (const rawPhrase of scanned.phrases) {
        const normPhrase = this.scanner.normalize(rawPhrase);
        r.check(
          normPhrase.length > 0 && sources.some((src) => src.includes(normPhrase)),
          `${itemLabel}: quoted phrase "${rawPhrase}" does not appear verbatim in any cited quote`
        );
      }
    }
  }
}

/** The 0.10.0 menu: a slim header with the area menu, a grouped always-open sidebar, and a phone drawer with area chips. */
class SidebarChecks {
  static WIDTH = '--sb';
  // The phone layout: the top menu hides, the Menu button and area chips show, and the sidebar becomes a drawer (covers <= 720px).
  static BREAKPOINT = /^@media\s*\(max-width:\s*(\d+)px\)\s*\{([\s\S]*?)\n\}/gm;

  constructor(report) { this.report = report; }

  // An area's menu link goes to its first built page (the overview is the home, not Research's first page).
  static areaFirst(area) {
    const pages = Spec.pagesInNavArea(area.id);
    return pages.find((p) => !p.placeholder && p.id !== 'overview') || pages[0] || null;
  }

  static links(html) { return [...(html || '').matchAll(/<a\b([^>]*\bhref="([^"#]+)"[^>]*)>([\s\S]*?)<\/a>/gi)]; }
  // The area menus in funnel order: Plan is the home (index.html); Funnel and Ads are greyed, with no link ("Coming later").
  static navLinks(html) { return [...(html || '').matchAll(/<a\b([^>]*)>([\s\S]*?)<\/a>/gi)].map((m) => ({ attrs: m[1], href: (/\bhref="([^"]*)"/.exec(m[1]) || [])[1], text: HtmlUtils.stripTags(m[2]).trim() })); }
  static navHref(a) { return a.soon ? undefined : a.id === 'plan' ? 'index.html' : (SidebarChecks.areaFirst(a) || {}).file; }
  static navArea(page) { return page.id === 'overview' ? Spec.AREAS[0] : Spec.areaForPage(page.id); }
  static navOk(links, a, i) { const l = links[i]; return Boolean(l) && l.href === SidebarChecks.navHref(a) && l.text.toUpperCase() === a.navHeading && (!a.soon || (/aria-disabled="true"/.test(l.attrs) && /title="Coming later"/.test(l.attrs))); }

  checkPage(label, page, html, sbHtml) {
    const r = this.report;
    const where = `${label}: ${page.file} sidebar`;
    const area = page.id === 'overview' ? null : Spec.areaForPage(page.id);
    const chips = /<div class="px-areas">[\s\S]*?<nav>([\s\S]*?)<\/nav>/i.exec(sbHtml);
    const chipLinks = SidebarChecks.navLinks(chips ? chips[1] : ''), nav = SidebarChecks.navArea(page);
    r.check(Boolean(chips) && chipLinks.length === Spec.AREAS.length && Spec.AREAS.every((a, i) => SidebarChecks.navOk(chipLinks, a, i)),
      `${where}: phone area switcher must show the ${Spec.AREAS.length} areas in funnel order (Plan is the home, Funnel and Ads greyed with no link), with no separate Home chip`);
    const curChip = chipLinks.filter((l) => /\baria-current="page"/.test(l.attrs));
    r.check(nav.soon ? curChip.length === 0 : curChip.length === 1 && curChip[0].text === nav.title, `${where}: area switcher must mark the current area`);
    r.check(/<button\b[^>]*data-nav-close/.test(sbHtml) && /<div class="px-scrim"/.test(html), `${where}: drawer needs a Close button and a scrim`);
    r.check(/<button class="px-mb"[^>]*aria-expanded="false"[^>]*aria-controls="px-sb"/.test(html), `${where}: needs a Menu button with aria-controls="px-sb" aria-expanded="false"`);
    r.check(/<div class="px-shell">/.test(html), `${where}: page content must sit in .px-shell beside the sidebar`);
    if (!area) return;
    const pageLinks = [...sbHtml.matchAll(/<a class="px-pg"([^>]*\bhref="([^"#]+)"[^>]*)>([\s\S]*?)<\/a>/gi)];
    const expected = Spec.pagesInNavArea(area.id);
    r.check(pageLinks.length === expected.length && expected.every((p, i) => pageLinks[i][2] === p.file),
      `${where}: sidebar must list only the ${area.title} area pages in area order`);
    const groups = [...sbHtml.matchAll(/<div class="px-grp"><h4>([^<]*)</g)].map((m) => HtmlUtils.stripTags(m[1]).replace(/&amp;/g, '&'));
    const wantGroups = area.id === 'plan' || !area.groups ? [] : area.groups.filter((g) => g.title).map((g) => g.title);
    r.check(JSON.stringify(groups) === JSON.stringify(wantGroups), `${where}: sidebar groups must be labelled in order (always open)`);
    const current = pageLinks.filter((l) => /\baria-current="page"/.test(l[1])).map((l) => l[2]);
    r.check(current.length === 1 && current[0] === page.file, `${where}: exactly one current-area page link, to ${page.file}, must have aria-current="page"`);
  }

  // Story: Jonathon can star the repository from every page header instead of the retired support action.
  // Asked: 2027-01-01 · Source: marketing-post-templates-0-13-2/BRIEF.md, ACCEPTANCE.md T8
  // Catches: wrong header destination/label, unsafe external tab attributes, or retained Get support action.
  checkTopMenu(label, page, html) {
    const r = this.report;
    const where = `${label}: ${page.file} header`;
    const header = (/<header class="px-hd">[\s\S]*?<\/header>/i.exec(html) || [''])[0];
    const [ctaText, ctaUrl] = Spec.SITE_LINKS.header;
    r.check(header.includes(`<a class="px-sup" href="${HtmlUtils.escape(ctaUrl)}" target="_blank" rel="noopener noreferrer">${ctaText}</a>`) && html.split(HtmlUtils.escape(ctaUrl)).length === 2,
      `${where}: header must end with one "${ctaText}" button to ${ctaUrl} opening in a new tab`);
    r.check(!/Get support/i.test(HtmlUtils.stripTags(header)), `${where}: retired Get support action must be absent`);
    r.check(!/brand-sub|site-identity/.test(header), `${where}: header stays one slim row (no business blurb)`);
    r.check(/<a class="px-wm"[^>]*>praxe<span class="px-i">ı<\/span>c<\/a>/.test(header), `${where}: must render the Praxeic wordmark in the generated-site header`);
    const menu = /<nav class="px-top" aria-label="Areas">([\s\S]*?)<\/nav>/i.exec(header);
    const links = SidebarChecks.navLinks(menu ? menu[1] : ''), area = SidebarChecks.navArea(page);
    r.check(Boolean(menu) && links.length === Spec.AREAS.length && Spec.AREAS.every((a, i) => SidebarChecks.navOk(links, a, i)),
      `${where}: top menu must show the ${Spec.AREAS.length} areas in funnel order (Plan first, linking to index.html; Funnel and Ads greyed with no link)`);
    const current = links.filter((l) => /\baria-current="page"/.test(l.attrs)).map((l) => l.href);
    r.check(area.soon ? current.length === 0 : current.length === 1 && current[0] === SidebarChecks.navHref(area), `${where}: top menu must mark the current page's area (Plan on the home page)`);
  }

  checkCss(label, css) {
    const r = this.report;
    const sb = (/\.px-sb\s*\{([^}]*)\}/.exec(css) || [])[1] || '';
    r.check(/position:\s*fixed/.test(sb) && /overflow-y:\s*auto/.test(sb) && /width:\s*var\(--sb\)/.test(sb), `${label}: site.css .px-sb must be a fixed var(--sb) sidebar with its own overflow-y: auto`);
    r.check(/\.px-main\s*\{[^}]*margin-left:\s*var\(--sb\)/.test(css), `${label}: site.css .px-main must be offset by the sidebar width`);
    r.check(/--display:\s*Archivo\b/.test(css) && /\.px-wm\s*\{[^}]*font:\s*800\b[^}]*var\(--display\)/s.test(css), `${label}: header wordmark must prefer installed Archivo at weight 800`);
    r.check(/\.px-i:{1,2}after\s*\{[^}]*width:\s*\.27em[^}]*height:\s*\.27em[^}]*background:\s*var\(--lime\)/s.test(css), `${label}: Praxeic wordmark must draw the i-dot as a lime square`);
    r.check(!/@font-face|url\s*\(/i.test(css), `${label}: site.css must not load a remote or packaged font`);
    const phone = [...css.matchAll(SidebarChecks.BREAKPOINT)].find((m) => +m[1] >= 720 && /\.px-top\s*\{[^}]*display:\s*none/.test(m[2]));
    r.check(Boolean(phone && /\.px-mb\s*\{[^}]*display:\s*inline-flex/.test(phone[2]) && /\.px-areas\s*\{[^}]*display:\s*block/.test(phone[2]) && /body\.px-open\s+\.px-sb/.test(phone[2])),
      `${label}: site.css needs a phone @media (max-width >= 720px) that hides the top menu, shows the Menu button and area switcher, and opens the drawer`);
  }

  checkScript(label, js) {
    this.report.check(/class SiteUi\b/.test(js) && /drawer\(\)/.test(js) && /'Escape'/.test(js) && /#menu/.test(js), `${label}: site.js must ship SiteUi.drawer (Menu drawer that Escape closes, opened by #menu)`);
  }
}

class SitePageChecks {
  constructor(repo, report) { this.repo = repo; this.report = report; this.sidebar = new SidebarChecks(report); }

  checkShell(siteRel, page, label, allowMissingData) {
    const r = this.report;
    const fileRel = join(siteRel, page.file);
    if (!r.check(this.repo.exists(fileRel), `${label}: ${page.file} is missing`)) return;
    const html = this.repo.read(fileRel);
    const bodyMatch = /<body\b[^>]*\bdata-page="([^"]*)"/i.exec(html);
    r.check(Boolean(bodyMatch && bodyMatch[1] === page.id), `${label}: ${page.file} must have <body data-page="${page.id}">`);

    const scripts = [...html.matchAll(/<script\b[^>]*\bsrc="([^"]*)"[^>]*>/gi)].map((m) => m[1]);
    const expected = Spec.expectedScripts(page);
    const sameOrder = scripts.length === expected.length && expected.every((s, i) => scripts[i] === s);
    r.check(sameOrder, `${label}: ${page.file} must load ${expected.join(' then ')} only; site.js adds the data files itself (found ${scripts.length} scripts)`);

    const refs = [...html.matchAll(/\b(?:src|href)="([^"]*)"/gi)].map((x) => x[1]);
    r.check(refs.every((u) => !/^(https?:)?\/\//i.test(u)), `${label}: ${page.file} loads something from the network`);
    r.check(!/@import|<iframe|<object|<embed/i.test(html), `${label}: ${page.file} has embedded external content`);
    const nonData = refs.filter((u) => !u.startsWith('data:') && !(allowMissingData && u.startsWith('data/')));
    r.check(nonData.every((u) => this.repo.exists(join(siteRel, u))), `${label}: ${page.file} references a missing local asset`);
  }

  checkRendered(siteRel, label, ctx) {
    const r = this.report;
    let rendered;
    try { rendered = new SiteRenderer(this.repo.path(siteRel)).pages(ctx); }
    catch (e) { r.error(`${label}: render threw: ${e.message}`); return null; }

    const expectedFiles = Spec.PAGES.map((p) => p.file);

    const creditTextHtml = HtmlUtils.escape(Spec.CREDIT_TEXT);
    for (const { page, html } of rendered) {
      r.check(html.split(creditTextHtml).length - 1 === 1, `${label}: ${page.file} must show the footer credit text exactly once`);
      r.check(html.split(`"${Spec.CREDIT_URL}"`).length - 1 === 1, `${label}: ${page.file} must link the footer credit URL exactly once`);
      const foot = (/<footer\b[\s\S]*?<\/footer>/i.exec(html) || [''])[0];
      for (const [text, url] of [[Spec.SITE_LINKS.offer.text, Spec.SITE_LINKS.offer.href], ...Spec.SITE_LINKS.footer]) {
        r.check(foot.includes(`href="${url}"`) && foot.includes(`>${HtmlUtils.escape(text)}</a>`), `${label}: ${page.file} footer must link "${text}" (${url})`);
      }
      const notices = html.split(HtmlUtils.escape(Spec.SITE_LINKS.notice)).length - 1;
      const tracker = page.id === 'sm-tracker' && html.includes('tracker-log');
      r.check(notices === (tracker ? 1 : 0), `${label}: ${page.file} must show the free AI employee tracker notice ${tracker ? 'once, at the top' : 'nowhere but a built Prospecting tracker'}`);
      const sheets = html.split(`href="${Spec.SITE_LINKS.sheet.href}"`).length - 1;
      r.check(sheets === (tracker ? 1 : 0) && (!tracker || html.includes(`>${HtmlUtils.escape(Spec.SITE_LINKS.sheet.text)}</a>`)), `${label}: ${page.file} links the Google Sheets tracker copy ${tracker ? 'once, in the tracker notice' : 'nowhere but a built Prospecting tracker'} (found ${sheets})`);
      const offers = html.split(`href="${Spec.SITE_LINKS.offer.href}"`).length - 1;
      r.check(offers === (tracker ? 2 : 1), `${label}: ${page.file} links the free AI employee only from the footer${tracker ? ' and the tracker notice' : ''} (found ${offers})`);

      const navMatch = /<aside class="px-sb[^"]*" id="px-sb"[^>]*>[\s\S]*?<\/aside>/i.exec(html);
      if (r.check(Boolean(navMatch), `${label}: ${page.file} must contain the sidebar <aside id="px-sb">`)) {
        this.sidebar.checkPage(label, page, html, navMatch[0]);
      }
      this.sidebar.checkTopMenu(label, page, html);
      if (page.placeholder) r.check(html.includes(HtmlUtils.escape(page.placeholderText || 'Coming in the next update')) && !html.includes('Not built yet'), `${label}: ${page.file} must render its shared placeholder copy without a data file`);
      if (page.summary) r.check(html.includes(HtmlUtils.escape(page.summary)), `${label}: ${page.file} must render its short overview copy`);

      const localLinks = [...html.matchAll(/href="([^"#]+)(?:#[^"]*)?"/gi)]
        .map((x) => x[1])
        .filter((u) => !/^(?:https?:\/\/|tel:|mailto:)/i.test(u) && !u.startsWith('data:'));
      r.check(
        localLinks.every((u) => expectedFiles.includes(u)),
        `${label}: ${page.file} has a broken local link (${localLinks.filter((u) => !expectedFiles.includes(u)).join(', ')})`
      );
    }

    this.checkAnchors(label, rendered);
    return new Map(rendered.map((x) => [x.page.id, x.html]));
  }

  /** Every local link with a #anchor lands on an id in the page it points to (timeline steps, calendar and tracker post links). */
  checkAnchors(label, rendered) {
    const byFile = new Map(rendered.map((x) => [x.page.file, x.html]));
    for (const { page, html } of rendered) {
      for (const m of html.matchAll(/href="([^"#:]*)#([^"]+)"/g)) {
        const target = m[1] ? byFile.get(m[1]) : html;
        if (target === undefined) continue;
        this.report.check(target.includes(`id="${m[2]}"`), `${label}: ${page.file} links to ${m[1] || page.file}#${m[2]}, which has no such anchor`);
      }
    }
  }
}

class TemplateChecks {
  static TEMPLATE = 'template-src/site-template';
  static MARKER = `[${Spec.CONFIRM_LABEL}: four-week trial <b>x</b>]`;

  /** A small bj-05 + mc-landing fixture with every short placeholder a sales page can hold. */
  static landingFixture() {
    const marker = TemplateChecks.MARKER;
    return [
      `EmpathyMap.page(${JSON.stringify({
        id: 'bj-05', built: '2026-12-27', source: 'research', statement: { text: 'Owners find out late.', flag: '' },
        quotes: [{ id: 'Q01', text: 'I found out in the fall.', url: 'https://example.com/a', platform: 'Forum', author: 'owner', voice: 'prospect', date: '2026-12-27' }],
        quoteRefs: [], answerKeys: [], explore: [{ text: 'Angle.', quoteRefs: [] }], blocks: [], notes: []
      })});`,
      `EmpathyMap.page(${JSON.stringify({
        id: 'wb-sales', built: '2026-12-28', source: 'derived', statement: { text: `Offer. ${marker}`, flag: 'inference' },
        quotes: [], quoteRefs: ['bj-05 Q01'], answerKeys: [], explore: [{ text: 'Angle.', quoteRefs: [] }], blocks: [], notes: [],
        landing: {
          headline: 'Now you can know every Monday even if books happen late',
          subhead: 'So that you can rest without guessing.',
          opener: { paragraphs: [{ text: 'One owner said "I found out in the fall."', quoteRefs: ['bj-05 Q01'] }, { text: 'You want calm Mondays.', quoteRefs: [] }], pullQuotes: [{ intro: 'As one owner put it:', text: 'I found out in the fall.', who: 'A coffee shop owner', quoteRef: 'bj-05 Q01' }] },
          cost: { subhead: 'You should not have to choose between the shop and your pay', paragraphs: [{ text: 'Waiting hurts.', quoteRefs: ['bj-05 Q01'] }] },
          marketGap: { paragraphs: [{ text: 'Reports look back.', quoteRefs: ['bj-05 Q01'] }] },
          betterWay: { subhead: "There's a better way.", paragraphs: [{ text: 'One plain note.', quoteRefs: [] }], imagine: [{ text: 'Imagine calm Mondays.', quoteRefs: [] }] },
          clarity: { name: 'The Monday note', tagline: 'Plain words every Monday.', paragraphs: [{ text: 'Built for one shop.', quoteRefs: [] }], perfectFor: ['one-shop owners'] },
          benefits: [{ text: 'Know where you stand', aside: 'without spreadsheets', quoteRefs: ['bj-05 Q01'], flag: '' }],
          valueStack: { title: 'Everything inside', recapLead: 'Ready for the Monday note?', finalLead: 'Start below.', items: [{ item: 'Weekly note', elsewhere: '[What others charge]' }], elsewhereTotal: '[Total value]', yourPrice: '[Your price]' },
          features: { subhead: 'What arrives each week', items: [{ name: 'Plain summary', description: 'Three clear lines.' }], result: 'At the end of the week you know.' },
          plan: { subhead: 'How it works', steps: [{ text: 'Tell us about your shop.' }, { text: 'Connect read-only.' }, { text: 'Read Monday morning.' }] },
          guarantee: { paragraphs: [{ text: '[Your guarantee]' }] },
          faq: [{ stage: 'Problem Aware', question: 'Do I need a new app?', answer: 'No.', quoteRefs: ['bj-05 Q01'], flag: '' }],
          letter: { from: '[Your name], [Your city]', paragraphs: [{ text: 'Ready to start?' }], signoff: '[Your name], [Your title]' },
          cta: { button: 'YES! I want my Monday note' },
          form: { fields: [{ name: 'email', label: 'Email', type: 'email' }], button: 'YES! I want my Monday note' },
          connectNote: 'Connect it.',
          beforePublish: ['Replace [Your price] with your real price.']
        }
      })});`
    ].join('\n');
  }
  constructor(repo, report) {
    this.repo = repo;
    this.report = report;
    this.pageChecks = new SitePageChecks(repo, report);
  }

  run() {
    const t = TemplateChecks.TEMPLATE, r = this.report;
    if (!r.check(this.repo.exists(`${t}/assets/site.js`), 'site template assets/site.js missing')) return;
    r.check(this.repo.exists(`${t}/assets/site.css`), 'site template assets/site.css missing');

    new SocialTemplateStoryChecks(this.repo, r).run(t);
    this.checkOfflineAssets(t);
    this.checkShellInventory(t);

    let ctx;
    try { ctx = new SiteRenderer(this.repo.path(t)).load(); r.check(true, ''); }
    catch (e) { r.error(`template: site.js failed to load: ${e.message}`); return; }

    if (!this.checkPinnedApi(ctx)) return;
    const htmlByPage = this.pageChecks.checkRendered(t, 'template', ctx);
    if (htmlByPage) this.checkUnbuiltPages(htmlByPage);
    this.checkEscaping(t);
    this.checkVoiceAndConfirm(t, ctx);
    const salesContext = new SiteRenderer(this.repo.path(t)).load(TemplateChecks.landingFixture());
    new SalesPageChecks(r).run('template: wb-sales', new salesContext.EmpathySiteKit.EmpathySite(salesContext.EmpathyMap, {}).render('wb-sales'));
    new RetiredCopyIndependenceChecks(this.repo, r).run(t);
    new AvatarTemplateChecks(this.repo, this.report).run(t);
    new PerspectiveTemplateChecks(this.repo, this.report).run(t);
    new BusinessTemplateChecks(this.repo, this.report).run(t);
  }

  checkOfflineAssets(t) {
    const r = this.report;
    const js = this.repo.read(`${t}/assets/site.js`);
    const css = this.repo.read(`${t}/assets/site.css`);
    r.check(!/\b(fetch|XMLHttpRequest|WebSocket|EventSource|sendBeacon|importScripts)\b|import\(/.test(js), 'site.js must make no network requests');
    r.check(!/url\(|@import|@font-face/i.test(css), 'site.css must load no fonts or images');
    this.pageChecks.sidebar.checkCss('template', css);
    this.pageChecks.sidebar.checkScript('template', js);
    const urls = [...js.matchAll(/https?:\/\/[^\s'"`)]+/g)].map((x) => x[0]);
    r.check(JSON.stringify(urls.sort()) === JSON.stringify(Spec.siteLinkUrls().sort()), `site.js must contain exactly the footer credit and SITE_LINKS URLs, each once (found ${urls.join(', ')})`);
  }

  checkShellInventory(t) {
    const r = this.report;
    const htmlFiles = this.repo.files(t).filter((f) => f.endsWith('.html')).map((f) => relative(t, f)).sort();
    const expectedHtml = Spec.PAGES.map((p) => p.file).sort();
    r.check(
      htmlFiles.length === expectedHtml.length && expectedHtml.every((f, i) => htmlFiles[i] === f),
      `template must have exact ${Spec.PAGES.length} SPEC v2 shells (found ${htmlFiles.length}; extra: [${htmlFiles.filter((f) => !expectedHtml.includes(f)).join(', ')}]; missing: [${expectedHtml.filter((f) => !htmlFiles.includes(f)).join(', ')}])`
    );
    for (const f of htmlFiles) {
      r.check(!Spec.OLD_V02_HTML.test(basename(f)), `template must not contain old v0.2 shell ${f}`);
      r.check(basename(f) !== 'landing.html', 'template must not ship landing.html');
    }

    const dataJs = this.repo.files(`${t}/data`).filter((f) => f.endsWith('.js'));
    r.check(dataJs.length === 0, `template must ship NO data/*.js stubs (found ${dataJs.join(', ')})`);

    for (const page of Spec.PAGES) {
      this.pageChecks.checkShell(t, page, 'template', true);
    }
  }

  checkPinnedApi(ctx) {
    const r = this.report, kit = ctx.EmpathySiteKit, store = ctx.EmpathyMap;
    const hasCore = r.check(Boolean(kit && store), 'site.js must expose EmpathySiteKit and EmpathyMap');
    if (!hasCore) return false;

    for (const fn of ['overview', 'marketing', 'owner', 'business', 'page', 'requests']) {
      r.check(typeof store[fn] === 'function', `EmpathyMap.${fn} must be a function`);
    }
    for (const cls of ['MapStore', 'EmpathySite', 'SalesWireframe', 'Html', 'BusinessInfo', 'SpecialRequests']) {
      r.check(typeof kit[cls] === 'function', `EmpathySiteKit.${cls} must be exported`);
    }
    r.check(
      Boolean(kit.CREDIT && kit.CREDIT.href === Spec.CREDIT_URL && kit.CREDIT.text === Spec.CREDIT_TEXT),
      'EmpathySiteKit.CREDIT must preserve exact Praxeic footer text and URL'
    );
    r.check(
      Array.isArray(kit.DATA_AREAS) && kit.DATA_AREAS.length === Spec.DATA_AREAS.length &&
      Spec.DATA_AREAS.every((a, i) => kit.DATA_AREAS[i] && kit.DATA_AREAS[i].id === a.id && kit.DATA_AREAS[i].title === a.title),
      'EmpathySiteKit.DATA_AREAS must preserve the content-data areas in scripts/validate.mjs'
    );
    r.check(
      Array.isArray(kit.AREAS) && kit.AREAS.length === Spec.AREAS.length &&
      Spec.AREAS.every((a, i) => kit.AREAS[i] && kit.AREAS[i].id === a.id && kit.AREAS[i].title === a.title && JSON.stringify(kit.AREAS[i].pages) === JSON.stringify(a.pages) && JSON.stringify(kit.AREAS[i].groups) === JSON.stringify(a.groups)),
      'EmpathySiteKit.AREAS must match the six site navigation areas in order'
    );
    r.check(
      Array.isArray(kit.STAGES) && kit.STAGES.length === Spec.STAGES.length &&
      Spec.STAGES.every((s, i) => kit.STAGES[i] === s),
      'EmpathySiteKit.STAGES must match the 5 awareness stages in order'
    );
    const pagesOk = Array.isArray(kit.PAGES) && kit.PAGES.length === Spec.PAGES.length &&
      Spec.PAGES.every((p, i) => {
        const g = kit.PAGES[i];
        return g && g.id === p.id && g.area === p.area && g.file === p.file && g.title === p.title && g.question === p.question &&
          g.placeholder === p.placeholder && g.placeholderText === p.placeholderText && g.summary === p.summary && (!p.area || g.dataFile === p.dataFile);
      });
    r.check(pagesOk, 'EmpathySiteKit.PAGES must match the complete template page spec in order');
    const siteAreas = Spec.AREAS.flatMap((a) => a.pages);
    r.check(Spec.PAGES.every((p) => siteAreas.filter((id) => id === p.id).length === 1) && siteAreas.length === Spec.PAGES.length && siteAreas.every((id) => Spec.pageById(id)) && new Set(siteAreas).size === Spec.PAGES.length,
      'every site page must be reachable from exactly one of the seven navigation areas');
    r.check(Spec.AREAS.filter((a) => a.groups).every((a) => a.pages.every((id) => a.groups.filter((g) => g.pages.includes(id)).length === 1)),
      'every page in a grouped area (Research, Social Media) must sit in exactly one sidebar group');
    r.check(JSON.stringify(kit.AVATAR_SECTIONS) === JSON.stringify(Spec.AVATAR_SECTIONS) && JSON.stringify(kit.LIKELIHOODS) === JSON.stringify(Spec.LIKELIHOODS) &&
      JSON.stringify(kit.TOP_AREAS) === JSON.stringify(Spec.TOP_AREAS),
      'EmpathySiteKit.AVATAR_SECTIONS, LIKELIHOODS and TOP_AREAS must match the Customer avatar spec in scripts/validate.mjs');
    r.check(Array.isArray(kit.POST_FORMATS) && kit.POST_FORMATS.length === Spec.POST_FORMATS.length &&
      Spec.POST_FORMATS.every((f, i) => kit.POST_FORMATS[i] && kit.POST_FORMATS[i].id === f.id && String(kit.POST_FORMATS[i].title || '').trim() &&
        Array.isArray(kit.POST_FORMATS[i].parts) && kit.POST_FORMATS[i].parts.join() === f.parts.join()),
      `EmpathySiteKit.POST_FORMATS must list the ${Spec.POST_FORMATS.length} post formats with their parts in order`);
    r.check(JSON.stringify(kit.DATA_FILES) === JSON.stringify(Spec.DATA_FILES) && JSON.stringify(kit.OWNER_KEYS) === JSON.stringify(Spec.OWNER_KEYS) &&
      JSON.stringify(kit.PERSPECTIVE_AREAS) === JSON.stringify(Spec.PERSPECTIVE_AREAS) && JSON.stringify(kit.VERDICTS) === JSON.stringify(Spec.VERDICTS),
      'EmpathySiteKit.DATA_FILES, OWNER_KEYS, PERSPECTIVE_AREAS and VERDICTS must match the owner interview spec in scripts/validate.mjs');
    r.check(JSON.stringify(kit.SOCIAL) === JSON.stringify(Spec.SOCIAL), 'EmpathySiteKit.SOCIAL must match Spec.SOCIAL in scripts/validate.mjs');
    r.check(JSON.stringify(kit.SITE_LINKS) === JSON.stringify(Spec.SITE_LINKS), 'EmpathySiteKit.SITE_LINKS must match Spec.SITE_LINKS in scripts/validate.mjs');
    r.check(JSON.stringify(kit.BUSINESS_FIELDS) === JSON.stringify(Spec.BUSINESS_FIELDS) && kit.BusinessInfo && JSON.stringify(kit.BusinessInfo.FILLS) === JSON.stringify(BusinessFacts.FILLS),
      'EmpathySiteKit.BUSINESS_FIELDS and BusinessInfo.FILLS must match the Business page spec in scripts/validate.mjs');
    return pagesOk;
  }

  checkUnbuiltPages(htmlByPage) {
    const r = this.report;
    for (const page of Spec.contentPages()) {
      const html = htmlByPage.get(page.id) || '';
      const cmd = page.id === 'sm-audit' ? '/social-audit' : Spec.commandFor(page.area);
      r.check(html.includes('Not built yet'), `template: unbuilt ${page.id} must render "Not built yet"`);
      r.check(html.includes(cmd), `template: unbuilt ${page.id} must mention ${cmd}`);
    }
  }

  // Story: Jonathon's site keeps sales copy inside the Website build-out wireframe so owners can review and publish one coherent page.
  // Asked: 2027-01-01 · Source: remove-general-copy/ACCEPTANCE.md A3–A4
  // Catches: moved sales content disappears from the frame, canonical beats are incomplete/out of order, or traceability/checklist vanish.
  checkVoiceAndConfirm(t, ctx) {
    const r = this.report, kit = ctx.EmpathySiteKit;
    r.check(Array.isArray(kit.VOICES) && kit.VOICES.length === Spec.VOICES.length && Spec.VOICES.every((v, i) => kit.VOICES[i] === v),
      `EmpathySiteKit.VOICES must be [${Spec.VOICES.join(', ')}]`);
    r.check(typeof kit.SalesWireframe === 'function', 'EmpathySiteKit must expose the SalesWireframe used by wb-sales');
    const css = this.repo.read(`${t}/assets/site.css`);
    r.check(css.includes(`.${Spec.CONFIRM_CLASS}`), `site.css must style .${Spec.CONFIRM_CLASS}`);
  }


  checkEscaping(t) {
    const payload = '<img src=x onerror=alert(1)><script>alert(1)</script><b>x</b>';
    const fixture = [
      `EmpathyMap.overview(${JSON.stringify({
        audience: payload, business: payload, industry: payload, offer: payload, created: '2026-12-27',
        intro: payload, areas: { bj: payload, ca: payload }, method: payload, gaps: [payload]
      })});`,
      `EmpathyMap.marketing(${JSON.stringify({
        business: payload, audience: payload, industry: payload, offer: payload, contact: payload,
        source: 'map', created: '2026-12-27', areas: { offer: payload, copy: payload }, answers: []
      })});`,
      `EmpathyMap.page(${JSON.stringify({
        id: 'bj-05', built: '2026-12-27', source: 'research',
        statement: { text: payload, flag: '' },
        quotes: [{ id: 'Q01', text: payload, url: 'javascript:alert(1)', platform: payload, author: payload, date: '2026-12-27', context: payload }],
        quoteRefs: [], answerKeys: [],
        explore: [{ text: payload, quoteRefs: ['bj-05 Q01'] }],
        blocks: [
          { type: 'text', heading: payload, text: payload, flag: '' },
          { type: 'fields', heading: payload, items: [{ label: payload, text: payload, flag: '', quoteRefs: ['bj-05 Q01'] }] },
          { type: 'list', heading: payload, items: [{ text: payload, tag: payload, flag: '', quoteRefs: ['bj-05 Q01'] }] },
          { type: 'cards', heading: payload, items: [{ title: payload, tag: payload, body: payload, meta: payload, flag: '', quoteRefs: ['bj-05 Q01'], links: [{ label: payload, url: 'javascript:alert(1)' }] }] },
          { type: 'steps', heading: payload, items: [{ label: payload, text: payload, url: 'javascript:alert(1)', flag: '', quoteRefs: ['bj-05 Q01'] }] },
          { type: 'table', heading: payload, columns: [payload], rows: [[payload]] }
        ],
        notes: [payload]
      })});`,
      `EmpathyMap.page(${JSON.stringify({
        id: 'wb-sales', built: '2026-12-27', source: 'derived',
        statement: { text: payload, flag: '' },
        quotes: [], quoteRefs: ['bj-05 Q01'], answerKeys: [],
        explore: [{ text: payload, quoteRefs: [] }], blocks: [], notes: [payload],
        landing: {
          headline: payload, subhead: payload,
          opener: { paragraphs: [{ text: payload, quoteRefs: ['bj-05 Q01'] }], pullQuotes: [{ intro: payload, text: payload, who: payload, quoteRef: 'bj-05 Q01' }] },
          cost: { subhead: payload, paragraphs: [{ text: payload, quoteRefs: ['bj-05 Q01'] }] },
          marketGap: { subhead: payload, paragraphs: [{ text: payload, quoteRefs: ['bj-05 Q01'] }] },
          betterWay: { subhead: payload, paragraphs: [{ text: payload, quoteRefs: ['bj-05 Q01'] }], imagine: [{ text: payload, quoteRefs: ['bj-05 Q01'] }] },
          clarity: { name: payload, tagline: payload, paragraphs: [{ text: payload, quoteRefs: ['bj-05 Q01'] }], perfectFor: [payload] },
          benefits: [{ text: payload, aside: payload, quoteRefs: ['bj-05 Q01'] }],
          valueStack: { title: payload, recapLead: payload, finalLead: payload, items: [{ item: payload, elsewhere: payload }], elsewhereTotal: payload, yourPrice: payload },
          features: { subhead: payload, items: [{ name: payload, description: payload, quoteRefs: ['bj-05 Q01'] }], result: payload },
          plan: { subhead: payload, steps: [{ text: payload, quoteRefs: ['bj-05 Q01'] }, { text: payload }, { text: payload }] },
          guarantee: { subhead: payload, paragraphs: [{ text: payload }] },
          urgency: { subhead: payload, paragraphs: [{ text: payload }] },
          faq: [{ stage: 'Problem Aware', question: payload, answer: payload, quoteRefs: ['bj-05 Q01'], flag: '' }],
          letter: { from: payload, paragraphs: [{ text: payload }], signoff: payload },
          cta: { button: payload },
          form: { fields: [{ name: 'email', label: payload, type: 'email' }], button: payload },
          connectNote: `${payload} --> <script>alert(2)</script>`,
          beforePublish: [payload]
        }
      })});`
    ].join('\n');

    const ctx = new SiteRenderer(this.repo.path(t)).load(fixture);
    const siteHtml = new SiteRenderer('').pages(ctx).map((x) => x.html).join('');
    const combined = siteHtml;
    this.report.check(!/<img|<script|<b>x|href="javascript:/i.test(combined), 'template: all page, block and quote HTML must be escaped and javascript: URLs dropped');
  }
}

/**
 * Functional checks for the Customer avatar: a complete fixture renders every section (likelihood chips, Public data voice,
 * at-a-glance summary, anchors, Overview card) and passes the data checks, and each broken variant is refused.
 */
class AvatarTemplateChecks {
  constructor(repo, report) { this.repo = repo; this.report = report; }

  quote(id, text, url, voice, context) {
    return { id, text, url, platform: voice === 'data' ? 'Public statistics' : 'Forum', author: voice === 'data' ? '' : 'owner', voice, date: '2026-12-27', context, fingerprint: QuoteFingerprint.compute(text, url) };
  }

  bjPage() {
    return {
      id: 'bj-05', built: '2026-12-27', source: 'research', statement: { text: 'Owners find out late.', flag: '' },
      quotes: [this.quote('Q01', 'I found out in the fall that I had been losing money all summer.', 'https://example.com/a', 'prospect', '')],
      quoteRefs: [], answerKeys: [], explore: [{ text: 'Angle.', quoteRefs: [] }], blocks: [], notes: []
    };
  }

  /** A complete, valid avatar built from the spec. Likelihoods rotate so every chip style renders. */
  avatar(type = 'business') {
    const refs = ['bj-05 Q01'];
    const blocks = Spec.AVATAR_SECTIONS.map((sec) => {
      if (type === 'household' && sec.household) return { type: 'text', heading: sec.heading, text: 'Skipped: the buyers are households, not businesses, so there is no industry to profile.', flag: '' };
      if (sec.type === 'fields') return { type: 'fields', heading: sec.heading, items: sec.labels.map((label) => ({ label, text: `${label} for this buyer.`, flag: 'estimate', quoteRefs: [] })) };
      if (sec.type === 'steps') return { type: 'steps', heading: sec.heading, items: ['Morning', 'Midday', 'Evening'].map((label) => ({ label, text: `${label} on shift.`, flag: 'inference', quoteRefs: refs })) };
      const tags = sec.tags || ['A tool they already pay for'];
      return { type: 'list', heading: sec.heading, items: tags.map((tag, i) => ({ tag, text: `Why ${tag} fits.`, likelihood: sec.tags ? Spec.LIKELIHOODS[i % 3] : undefined, flag: 'inference', quoteRefs: refs })) };
    });
    const fin = blocks.find((b) => b.heading === 'Financial picture');
    fin.items[0] = { label: 'Gross', text: 'Typical sales are "$1.2 million" a year for the category.', flag: '', quoteRefs: ['av-01 Q01'] };
    return {
      id: Spec.AVATAR_ID, built: '2026-12-27', source: 'research', audienceType: type,
      statement: { text: 'A one-shop owner who finds out late and decides with a spouse.', flag: 'inference' },
      quotes: [this.quote('Q01', 'Median annual sales were $1.2 million in the latest survey.', 'https://example.org/survey', 'data', 'Annual industry survey, 2025 edition')],
      quoteRefs: refs, answerKeys: [], explore: [{ text: 'Second-shop owners.', quoteRefs: [] }], blocks, notes: []
    };
  }

  load(t, pages) {
    return new SiteRenderer(this.repo.path(t)).load(pages.map((d) => `EmpathyMap.page(${JSON.stringify(d)});`).join('\n'));
  }

  /** Runs the page data checks on one avatar fixture and returns the failure messages. */
  failures(t, avatar, extraPages = []) {
    const sub = new Report();
    const checks = new PageDataChecks(sub, new QuotePhraseScanner());
    const ctx = this.load(t, [this.bjPage(), avatar, ...extraPages]);
    const pages = ctx.EmpathyMap.pages;
    const quoteIndex = checks.buildQuoteIndex(pages, 'fixture');
    const html = new ctx.EmpathySiteKit.EmpathySite(ctx.EmpathyMap, {}).render(Spec.AVATAR_ID);
    checks.checkPage(Spec.pageById(Spec.AVATAR_ID), pages[Spec.AVATAR_ID], { label: 'fixture', quoteIndex, renderedHtml: html });
    for (const extra of extraPages) checks.checkPage(Spec.pageById(extra.id), pages[extra.id], { label: 'fixture', quoteIndex });
    return sub.errors;
  }

  refuses(t, label, mutate, expect) {
    const d = this.avatar();
    mutate(d);
    const errs = this.failures(t, d);
    this.report.check(errs.some((e) => e.includes(expect)), `template avatar check: ${label} must be refused with "${expect}" (got ${errs.length ? errs.join(' | ') : 'no failure'})`);
  }

  /** A shell from before the avatar (no data/av-01.js, data/owner.js or data/business.js script) must still load the avatar data and show its link once site.js is refreshed;
      a current shell lists only assets/site.js and must get every data file added. */
  checkOlderShell(t) {
    const older = ['assets/site.js', 'data/map.js', 'data/marketing.js', ...Spec.contentPages().filter((p) => p.id !== Spec.AVATAR_ID).map((p) => p.dataFile)];
    const want = ['data/owner.js', 'data/business.js', ...Spec.PLAN_FILES, 'data/requests.js', 'data/av-01.js'];
    const got = this.shellLoad(t, older);
    this.report.check(JSON.stringify(got.added) === JSON.stringify(want), `template: on an older shell site.js must add exactly [${want.join(', ')}] (added [${got.added.join(', ')}])`);
    this.report.check(got.html.includes('href="avatar.html"') && got.hasAvatar, 'template: an older shell must render the Customer avatar link and load its data');
    this.report.check(!got.html.includes('href="business.html"'), 'template: an older Research shell must keep Business out of its current-area sidebar');
    const website = this.load(t, [this.bjPage(), this.avatar()]);
    const websiteHtml = new website.EmpathySiteKit.EmpathySite(website.EmpathyMap, {}).render('business');
    this.report.check(websiteHtml.includes('href="business.html"'), 'template: the Website sidebar must list Business');
    const current = this.shellLoad(t, ['assets/site.js']);
    this.report.check(JSON.stringify(current.added) === JSON.stringify(Spec.allDataFiles()) && current.ordered,
      `template: a shell that loads only assets/site.js must get all ${Spec.allDataFiles().length} data files added in order, not async (added ${current.added.length})`);
  }

  shellLoad(t, listed) {
    const avatar = JSON.stringify(this.avatar());
    const added = [];
    let ordered = true;
    let ready = null;
    const app = { innerHTML: '', querySelector: () => null, querySelectorAll: () => [] };
    // Enough of a browser document for mount(): page behaviour binds to stubs that do nothing.
    const stub = () => ({ setAttribute() {}, addEventListener() {}, append() {}, style: { setProperty() {} }, classList: { add() {}, remove() {}, toggle() {}, contains: () => false }, dataset: {} });
    const doc = {
      title: '',
      body: { ...stub(), getAttribute: () => 'bj-05', appendChild: (el) => { added.push(el.src); if (el.async !== false) ordered = false; if (el.src === 'data/av-01.js') vm.runInContext(`EmpathyMap.page(${avatar});`, ctx); if (el.src === 'data/requests.js') el.onerror(); else el.onload(); } },
      addEventListener: (name, fn) => { if (name === 'DOMContentLoaded') ready = fn; },
      querySelectorAll: (sel) => (sel === 'script[src]' ? listed.map((src) => ({ getAttribute: () => src })) : []),
      querySelector: () => null,
      createElement: () => stub(),
      getElementById: (id) => (id === 'app' ? app : null)
    };
    const ctx = { console, document: doc, location: { hash: '' } };
    ctx.globalThis = ctx;
    vm.createContext(ctx);
    vm.runInContext(this.repo.read(`${t}/assets/site.js`), ctx, { filename: 'assets/site.js' });
    if (ready) ready();
    return { added, ordered, html: app.innerHTML, hasAvatar: Boolean(ctx.EmpathyMap.getPage(Spec.AVATAR_ID)) };
  }

  run(t) {
    const r = this.report;
    const good = this.avatar();
    const ctx = this.load(t, [this.bjPage(), good]);
    const site = new ctx.EmpathySiteKit.EmpathySite(ctx.EmpathyMap, {});
    const html = site.render(Spec.AVATAR_ID);
    for (const sec of Spec.AVATAR_SECTIONS) {
      r.check(html.includes(`id="av-${sec.heading.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}"`) && html.includes(HtmlUtils.escape(sec.heading)),
        `template: avatar page must render section "${sec.heading}" with its own anchor`);
    }
    for (const lvl of Spec.LIKELIHOODS) r.check(html.includes(`likelihood-${lvl}">Likely: ${lvl}`), `template: avatar list items must show a "Likely: ${lvl}" chip`);
    r.check(html.includes('voice-data">Public data'), 'template: a data quote must be labelled "Public data"');
    r.check(html.includes('Most likely, at a glance') && html.includes('Audience: businesses'), 'template: avatar page must open with the at-a-glance summary and the audience type');
    const flat = HtmlUtils.collapse(html);
    r.check(flat.indexOf('Personality (DISC)') !== -1 && flat.indexOf('Personality (DISC)') < flat.indexOf('The evidence'), 'template: avatar sections must come before the evidence they cite');
    const overview = site.render('overview');
    r.check(/class="[^"]*overview-avatar"[\s\S]*href="avatar\.html"/.test(overview) && overview.includes('decides with a spouse'), 'template: Overview must show the Customer avatar card with its statement and link');
    r.check(overview.indexOf('overview-avatar') !== -1 && overview.indexOf('overview-avatar') < overview.indexOf('class="px-li"'), 'template: the Customer avatar card must sit above the area list on the Overview');

    const okErrs = this.failures(t, good);
    r.check(okErrs.length === 0, `template avatar check: a complete business avatar must pass (got ${okErrs.join(' | ')})`);
    const homeErrs = this.failures(t, this.avatar('household'));
    r.check(homeErrs.length === 0, `template avatar check: a complete household avatar must pass (got ${homeErrs.join(' | ')})`);

    const sec = (d, heading) => d.blocks.find((b) => b.heading === heading);
    this.refuses(t, 'a missing DISC style', (d) => { sec(d, 'Personality (DISC)').items.pop(); }, 'needs one item per tag [D, I, S, C]');
    this.refuses(t, 'a made-up likelihood', (d) => { sec(d, 'Likely objections').items[0].likelihood = 'maybe'; }, 'likelihood must be one of');
    this.refuses(t, 'an unflagged likelihood', (d) => { sec(d, 'Likely trust walls').items[0].flag = ''; }, 'a likelihood is a judgment');
    this.refuses(t, 'an unquoted dollar figure stated as fact', (d) => { sec(d, 'Financial picture').items[1] = { label: 'After payroll or tax', text: 'About $4,000 a month.', flag: '', quoteRefs: ['bj-05 Q01'] }; }, 'unquoted dollar amount');
    this.refuses(t, 'a guess with no quote and no flag', (d) => { sec(d, 'Demographics').items[0].flag = ''; }, 'never present a guess as fact');
    this.refuses(t, 'a business avatar without the industry section', (d) => { d.blocks = d.blocks.filter((b) => b.heading !== 'Industry avatar'); }, 'heading exactly "Industry avatar"');
    this.refuses(t, 'a household avatar that keeps industry fields', (d) => { d.audienceType = 'household'; }, 'requires a text block with heading exactly "Industry avatar"');
    this.refuses(t, 'sections out of order', (d) => { d.blocks.reverse(); }, 'must come after the sections before it');
    this.refuses(t, 'wrong field labels', (d) => { sec(d, 'Geographics').items[0].label = 'Country'; }, 'fields labels must be exactly [Where, Setting, Local factors]');
    this.refuses(t, 'an avatar that ignores the Buyer\'s Journey', (d) => { d.quoteRefs = []; d.blocks.forEach((b) => (b.items || []).forEach((i) => { i.quoteRefs = (i.quoteRefs || []).filter((x) => !x.startsWith('bj-')); if (!i.quoteRefs.length && !i.flag) i.flag = 'estimate'; })); }, 'must cite existing Buyer\'s Journey quotes');
    this.refuses(t, 'a missing audience type', (d) => { delete d.audienceType; }, 'audienceType must be "business" or "household"');
    this.refuses(t, 'a data quote without its publication', (d) => { d.quotes[0].context = ''; }, 'needs context naming the publication');
    this.checkOlderShell(t);
    const bjData = this.bjPage();
    bjData.id = 'bj-06';
    bjData.quotes = [this.quote('Q01', 'Median annual sales were $1.2 million in the latest survey.', 'https://example.org/survey', 'data', 'Survey')];
    const bjErrs = this.failures(t, good, [bjData]);
    r.check(bjErrs.some((e) => e.includes('bj-06 quote Q01: voice must be one of [buyer, prospect]')), 'template avatar check: "data" voice must be refused outside the Customer avatar');
  }
}

/** Template fixtures for the owner interview and the three perspectives: a complete page passes, and each broken rule is refused. */
class PerspectiveTemplateChecks {
  constructor(repo, report) { this.repo = repo; this.report = report; this.avatar = new AvatarTemplateChecks(repo, report); }

  owner() {
    const answers = Spec.OWNER_KEYS.map((key) => ({ key, question: `Owner question about ${key}?`, answer: `Owner answer about ${key}.`, skipped: false }));
    answers.find((a) => a.key === 'obstacle').answer = 'They hate bookkeeping and never know if they made money.';
    return { business: 'Sample Shop Check', created: '2026-12-29', answers };
  }

  caPage() {
    const q = (id, text, voice) => Object.assign(this.avatar.quote(id, text, `https://example.com/${id}`, voice, ''), { platform: 'Competitor website' });
    return { id: 'ca-03', built: '2026-12-29', source: 'research', statement: { text: 'Competitors sell speed.', flag: '' },
      quotes: [q('Q01', 'Waiting on the numbers is costing you margin', 'competitor'), q('Q02', 'I switched because the reports were late.', 'buyer')],
      quoteRefs: [], answerKeys: [], explore: [{ text: 'Angle.', quoteRefs: [] }], blocks: [], notes: [] };
  }

  bjPage() {
    return Object.assign(this.avatar.bjPage(), {
      ownerView: { text: 'You said they "hate bookkeeping" and never know if they made money.', answerKeys: ['obstacle'] },
      competitorView: { text: 'Competitors frame it as slow numbers (ca-03 Q01).', quoteRefs: ['ca-03 Q01'], flag: '' },
      confirmation: {
        competitors: { verdict: 'confirm', text: 'Competitors and owners agree the numbers come too late (bj-05 Q01).' },
        owner: { verdict: 'partial', text: 'You named the bookkeeping chore; the audience talks about finding out late.' }
      }
    });
  }

  failures(t, bj, owner = this.owner(), withRender = false) {
    const sub = new Report();
    const ctx = new SiteRenderer(this.repo.path(t)).load([`EmpathyMap.owner(${JSON.stringify(owner)});`, ...[this.caPage(), bj].map((d) => `EmpathyMap.page(${JSON.stringify(d)});`)].join('\n'));
    const pc = new PerspectiveChecks(sub, new QuotePhraseScanner());
    const info = pc.checkOwner('fixture', ctx.EmpathyMap.ownerData);
    const checks = new PageDataChecks(sub, new QuotePhraseScanner());
    const quoteIndex = checks.buildQuoteIndex(ctx.EmpathyMap.pages, 'fixture');
    const html = withRender ? new ctx.EmpathySiteKit.EmpathySite(ctx.EmpathyMap, {}).render('bj-05') : null;
    checks.checkPage(Spec.pageById('bj-05'), ctx.EmpathyMap.pages['bj-05'], { label: 'fixture', quoteIndex, owner: info, renderedHtml: html });
    return { errors: sub.errors, html };
  }

  refuses(t, label, mutate, expect, mutateOwner) {
    const bj = this.bjPage();
    const owner = this.owner();
    if (mutate) mutate(bj);
    if (mutateOwner) mutateOwner(owner);
    const errs = this.failures(t, bj, owner).errors;
    this.report.check(errs.some((e) => e.includes(expect)), `template perspective check: ${label} must be refused with "${expect}" (got ${errs.length ? errs.join(' | ') : 'no failure'})`);
  }

  run(t) {
    const r = this.report;
    const good = this.failures(t, this.bjPage(), this.owner(), true);
    r.check(good.errors.length === 0, `template perspective check: a complete page must pass (got ${good.errors.join(' | ')})`);
    const flat = HtmlUtils.collapse(good.html || '');
    r.check(flat.includes('Owner answer about') === false && flat.includes('They hate bookkeeping'), 'template: What you said must show the owner answers behind the page');
    r.check(flat.includes('From Hooks and angles') && flat.includes('voice-competitor'), 'template: Competitors say must render the cited competitor quote cards with their source');
    const old = new SiteRenderer(this.repo.path(t)).load(`EmpathyMap.page(${JSON.stringify(this.avatar.bjPage())});`);
    const oldHtml = new old.EmpathySiteKit.EmpathySite(old.EmpathyMap, {}).render('bj-05');
    r.check(!oldHtml.includes('What you said') && oldHtml.includes('The evidence'), 'template: an older page without the perspectives must render as before');

    this.refuses(t, 'a page with no owner view', (d) => { delete d.ownerView; }, 'ownerView.text must be non-empty');
    this.refuses(t, 'an owner view that cites a quote as evidence', (d) => { d.ownerView.text += ' (bj-05 Q01)'; }, "owner's view, never evidence");
    this.refuses(t, 'an owner view from an unknown answer', (d) => { d.ownerView.answerKeys = ['budget']; }, 'answerKey "budget" is not in data/owner.js');
    this.refuses(t, 'owner words the owner never said', (d) => { d.ownerView.text = 'You said they "love spreadsheets".'; }, 'quoted phrase "love spreadsheets"');
    this.refuses(t, 'a buyer quote passed off as a competitor line', (d) => { d.competitorView.quoteRefs = ['ca-03 Q02']; }, 'must be a competitor-voice quote on a ca-* page');
    this.refuses(t, 'an audience quote passed off as a competitor line', (d) => { d.competitorView.quoteRefs = ['bj-05 Q01']; }, 'must be a competitor-voice quote on a ca-* page');
    this.refuses(t, 'a competitor view with no competitor quote', (d) => { d.competitorView.quoteRefs = []; d.competitorView.text = 'Competitors frame it as slow numbers.'; }, 'needs at least one ca-* competitor quote');
    this.refuses(t, 'a "silent" verdict that still cites competitors', (d) => { d.confirmation.competitors.verdict = 'silent'; }, 'competitorView.quoteRefs must be empty');
    this.refuses(t, 'competitor words not in the cited quote', (d) => { d.competitorView.text = 'Competitors promise "instant books".'; }, 'quoted phrase "instant books"');
    this.refuses(t, 'a made-up verdict', (d) => { d.confirmation.owner.verdict = 'maybe'; }, 'confirmation.owner.verdict must be one of');
    this.refuses(t, 'a missing confirmation line', (d) => { d.confirmation.competitors.text = ''; }, 'confirmation.competitors.text must be non-empty');
    this.refuses(t, 'a match verdict on a skipped answer', null, 'verdict must be "not-said"', (o) => { const a = o.answers.find((x) => x.key === 'obstacle'); a.answer = ''; a.skipped = true; });
    this.refuses(t, 'owner answers out of order', null, 'answers must be the 7 interview keys in order', (o) => { o.answers.reverse(); });
  }
}

/** landing.html flows through the major sales-letter beats in top-to-bottom order without per-step card chrome or data-ppd markers. */
/** The owner's business facts (data/business.js) as the validator reads them, independent of site.js: values, safe links, and which short placeholders they fill. */
class BusinessFacts {
  static META_KEYS = ['skipped', 'asked', 'updated', 'note'];
  static RESULT_FIELD = /result|outcome|proof|case/i;
  static FILLS = {
    'company': 'name', 'your business': 'name', 'your business name': 'name', 'your name': 'ownerName', 'your title': 'ownerTitle',
    'your city': 'city', 'your price': 'offerPrice', 'your guarantee': 'guarantee', 'your phone': 'phone', 'your email': 'email',
    'your website': 'website', 'your hours': 'hours', 'your service area': 'serviceArea', 'your qualifications': 'license',
    'your offer': 'offerName', 'your booking link': 'bookingUrl'
  };
  static PHONE = /^\+?[0-9(][0-9 ().-]{5,22}[0-9](?:\s*(?:ext\.?|x)\s*\d{1,6})?$/i;
  static EMAIL = /^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]+$/;

  constructor(data) { this.data = data && typeof data === 'object' && !Array.isArray(data) ? data : {}; }
  ready() { return Boolean(this.get('name')); }
  get(key) { return typeof this.data[key] === 'string' ? this.data[key].trim() : ''; }
  url(key) { return /^https?:\/\/\S+$/i.test(this.get(key)) ? this.get(key) : ''; }
  social() { return (Array.isArray(this.data.social) ? this.data.social : []).filter((x) => x && typeof x === 'object' && /^https?:\/\/\S+$/i.test(String(x.url || '').trim())); }
  urls() { return new Set([this.url('website'), this.url('landingUrl'), this.url('bookingUrl'), ...this.social().map((x) => String(x.url).trim())].filter(Boolean)); }
  tel() {
    const digits = this.get('phone').replace(/[^0-9+]/g, '');
    return digits.replace(/\D/g, '').length >= 3 ? `tel:${digits}` : '';
  }
  mailto() { return BusinessFacts.EMAIL.test(this.get('email')) ? `mailto:${this.get('email')}` : ''; }
  actionHref() { return this.url('bookingUrl') || this.url('landingUrl') || '#get-started'; }
  hasChannel() { return Boolean(this.url('bookingUrl') || this.url('landingUrl') || this.tel() || this.mailto()); }
  path(key) {
    const v = this.get(key);
    return v && !/^[a-z][a-z0-9+.-]*:|^\/|(?:^|\/)\.\.(?:\/|$)/i.test(v) ? v : '';
  }
  /** A short placeholder this business can fill (the field is known and given). */
  fills(token) {
    const key = BusinessFacts.FILLS[String(token || '').replace(/^\[|\]$/g, '').trim().toLowerCase()];
    return Boolean(key && this.get(key));
  }
  /** Every fact the owner gave, as plain strings: these are owner statements, so the sales page may state them. */
  values() {
    const out = Spec.BUSINESS_FIELDS.filter((f) => f.type !== 'links').map((f) => this.get(f.key)).filter(Boolean);
    for (const [key, value] of Object.entries(this.data)) if (BusinessFacts.RESULT_FIELD.test(key) && typeof value === 'string' && value.trim()) out.push(value.trim());
    for (const x of this.social()) out.push(String(x.label || '').trim(), String(x.url).trim());
    return out.filter(Boolean).sort((a, b) => b.length - a.length);
  }
  /** Removes the owner's own facts from text before claim, price and commitment scans. */
  strip(text) {
    let out = String(text == null ? '' : text);
    for (const v of this.values()) out = out.split(v).join(' ');
    return out;
  }

  /** The same for rendered HTML, where the facts appear escaped. */
  stripHtml(html) {
    let out = String(html == null ? '' : html);
    for (const v of this.values()) out = out.split(HtmlUtils.escape(v)).join(' ').split(v).join(' ');
    return out;
  }
}

/** data/business.js shape, its BUSINESS.md mirror, the rendered Business page, and the business details on every copy page. */
class BusinessChecks {
  constructor(report, scanner) { this.report = report; this.scanner = scanner; }

  checkData(label, d) {
    const r = this.report, where = `${label}: data/business.js`;
    if (!r.check(Boolean(d && typeof d === 'object' && !Array.isArray(d)), `${where} must call EmpathyMap.business({...})`)) return new BusinessFacts({});
    const facts = new BusinessFacts(d);
    const keys = Spec.BUSINESS_FIELDS.map((f) => f.key);
    r.check(facts.ready(), `${where}: name (the business name) must be non-empty`);
    for (const k of Object.keys(d)) r.check(keys.includes(k) || BusinessFacts.META_KEYS.includes(k) || BusinessFacts.RESULT_FIELD.test(k), `${where}: unknown field "${k}"`);
    for (const [k, v] of Object.entries(d)) if (BusinessFacts.RESULT_FIELD.test(k)) {
      r.check(typeof v === 'string' && v.trim().length > 0, `${where}: ${k} must be non-empty plain text`);
    }
    for (const k of ['updated', 'asked']) {
      if (d[k] != null && d[k] !== '') r.check(/^\d{4}-\d{2}-\d{2}$/.test(String(d[k])), `${where}: ${k} must be YYYY-MM-DD`);
    }
    if (d.asked) {
      const missing = keys.filter((k) => !(k in d));
      r.check(missing.length === 0, `${where}: the missing details were asked on ${d.asked}, so every field must be saved (given, or "" and skipped); missing [${missing.join(', ')}]`);
    }
    const skipped = Array.isArray(d.skipped) ? d.skipped : [];
    r.check(d.skipped == null || Array.isArray(d.skipped), `${where}: skipped must be an array of field keys`);
    for (const k of skipped) r.check(keys.includes(k) && !facts.get(k) && !(k === 'social' && facts.social().length), `${where}: skipped "${k}" must be a known field with no value`);
    for (const f of Spec.BUSINESS_FIELDS) {
      const v = d[f.key];
      if (v == null) continue;
      if (f.type === 'links') {
        if (!r.check(Array.isArray(v), `${where}: social must be an array of { label, url }`)) continue;
        v.forEach((x, i) => r.check(Boolean(x && typeof x === 'object' && String(x.label || '').trim() && /^https?:\/\/\S+$/i.test(String(x.url || '').trim())),
          `${where}: social[${i}] needs a label and an http(s) url`));
        continue;
      }
      if (!r.check(typeof v === 'string', `${where}: ${f.key} must be a string`)) continue;
      const t = v.trim();
      r.check(!/[<>]/.test(t) && !/\[[^\[\]]*\]/.test(t), `${where}: ${f.key} must be plain text in the owner's words, with no HTML or [placeholder]`);
      if (!t) continue;
      if (f.type === 'url') r.check(Boolean(facts.url(f.key)), `${where}: ${f.key} must be an http(s) address`);
      if (f.type === 'tel') r.check(BusinessFacts.PHONE.test(t), `${where}: phone "${t}" must be a phone number`);
      if (f.type === 'email') r.check(BusinessFacts.EMAIL.test(t), `${where}: email "${t}" must be an email address`);
      if (f.type === 'path') r.check(Boolean(facts.path(f.key)), `${where}: ${f.key} must be a local file path inside the site (no http, no leading slash, no ..)`);
    }
    return facts;
  }

  checkMirror(label, md, facts) {
    const r = this.report;
    if (!r.check(md != null, `${label}: BUSINESS.md (the plain-text mirror of data/business.js) is missing`)) return;
    r.check(md.startsWith(`# Business · ${facts.get('name')}`), `${label}: BUSINESS.md must start with "# Business · ${facts.get('name')}"`);
    r.check(md.includes("These are the owner's statements, not evidence."), `${label}: BUSINESS.md must say "These are the owner's statements, not evidence."`);
    for (const v of facts.values()) r.check(md.includes(v), `${label}: BUSINESS.md is missing "${v}" from data/business.js`);
  }

  checkRendered(label, renderedById, facts) {
    const r = this.report;
    if (!renderedById) return;
    const page = renderedById.get('business') || '';
    r.check(page.includes('Your statements, not evidence'), `${label}: business.html must label the details as the owner's statements, not evidence`);
    for (const v of facts.values()) r.check(page.includes(HtmlUtils.escape(v)), `${label}: business.html must show "${v}"`);
    for (const meta of Spec.pagesInArea('copy')) {
      const html = renderedById.get(meta.id) || '';
      r.check(html.includes('business-strip') && html.includes('href="business.html"'), `${label}: ${meta.file} must show the business details it uses, linked to business.html`);
      if (facts.tel()) r.check(html.includes(`href="${facts.tel()}"`), `${label}: ${meta.file} must link the phone from data/business.js`);
      if (facts.url('bookingUrl')) r.check(html.includes(`href="${HtmlUtils.escape(facts.url('bookingUrl'))}"`), `${label}: ${meta.file} must link the booking page from data/business.js`);
    }
  }

  /** With business details saved, Offer and Marketing Copy data never keep a placeholder those details answer. */
  checkCopyData(label, pages, facts) {
    const r = this.report;
    for (const meta of [...[], ...Spec.pagesInArea('copy')]) {
      const d = pages[meta.id];
      if (!d) continue;
      const strings = new CommitmentChecks(r, this.scanner).strings(Object.assign({}, d, { landing: null }), '', []);
      for (const { path, text } of strings) {
        r.check(!/\[Not answered yet: how people contact you\]/i.test(text) || !facts.hasChannel(),
          `${label}: ${meta.id}.${path} still says how people contact you is not answered; use the contact details in data/business.js`);
        for (const m of text.matchAll(/\[([^\[\]:]+)\]/g)) {
          r.check(!facts.fills(m[1]), `${label}: ${meta.id}.${path} keeps the placeholder [${m[1]}]; data/business.js already answers it, so write the owner's detail`);
        }
      }
    }
  }
}

/** Business facts fill the wb-sales sales wireframe through the same site rendering path a reader opens. */
class BusinessTemplateChecks {
  constructor(repo, report) { this.repo = repo; this.report = report; }
  context(t, business) {
    const page = { id: 'wb-sales', built: '2027-01-01', source: 'derived', path: '/offer', blurb: 'Sales page', sections: [], landing: {
      headline: 'A clear page for [Company]', opener: { paragraphs: [{ text: 'Call [Phone] or visit [Website].', quoteRefs: [] }] },
      cost: { paragraphs: [{ text: 'A plain explanation.' }] }, marketGap: { paragraphs: [{ text: 'A better answer.' }] },
      betterWay: { paragraphs: [{ text: 'A simpler path.' }] }, clarity: { name: 'Offer', paragraphs: [] }, benefits: [], valueStack: {},
      features: { items: [] }, plan: { steps: [] }, guarantee: { paragraphs: [] }, faq: [], letter: { paragraphs: [] },
      cta: { button: 'Contact us' }, form: { fields: [], button: 'Contact us' }, beforePublish: []
    } };
    const extra = `EmpathyMap.page(${JSON.stringify(page)});${business ? `\nEmpathyMap.business(${JSON.stringify(business)});` : ''}`;
    return new SiteRenderer(this.repo.path(t)).load(extra);
  }
  run(t) {
    const r = this.report, plain = this.context(t), ready = this.context(t, { name: 'Corner Books', phone: '(555) 010-0199', website: 'https://example.com' });
    const render = (ctx) => new ctx.EmpathySiteKit.EmpathySite(ctx.EmpathyMap, {}).render('wb-sales');
    const before = render(plain), after = render(ready);
    r.check(before.includes('wb-frame') && before.includes('[Company]'), 'business template: wb-sales renders the sales wireframe with unfilled owner placeholders');
    r.check(after.includes('Corner Books') && after.includes('href="tel:5550100199"') && after.includes('(555) 010-0199'), 'business template: owner name and phone fill and link in wb-sales');
    r.check(!after.includes('[Company]') && !after.includes('[Phone]') && !after.includes('<b>x'), 'business template: ready business details replace placeholders and remain escaped');
    const plainSite = new plain.EmpathySiteKit.EmpathySite(plain.EmpathyMap, {});
    r.check(plainSite.render('business').includes('Not built yet'), 'business template: business.html renders Not built yet without owner data');
  }
}

class LandingBeatOrderCheck {
  constructor(report) { this.report = report; }

  run(label, html, optional = []) {
    const r = this.report;
    const raw = String(html || '');
    r.check(!/\bdata-ppd=/.test(raw), `${label}: landing.html must not use old data-ppd framework wrappers`);
    r.check(!/<section\b[^>]*\bclass="[^"]*\bsection\b/.test(raw), `${label}: landing.html must read as one flowing letter, not per-step .section cards`);

    const found = [...raw.matchAll(/\bdata-beat="([^"]*)"/g)].map((m) => m[1]);
    const required = Spec.LANDING_BEATS.filter((id) => !optional.includes(id) || found.includes(id));
    const allowed = new Set([...Spec.LANDING_BEATS, ...Spec.LANDING_OPTIONAL_BEATS]);
    const missing = required.filter((id) => !found.includes(id));
    const unknown = found.filter((id) => !allowed.has(id));
    r.check(missing.length === 0, `${label}: landing.html is missing major sales-letter beats [${missing.join(', ')}]`);
    r.check(unknown.length === 0 && found.length === new Set(found).size, `${label}: landing.html has unknown or repeated beats [${unknown.join(', ')}]`);

    const requiredFound = found.filter((id) => required.includes(id));
    r.check(
      requiredFound.length === required.length && required.every((id, i) => requiredFound[i] === id),
      `${label}: landing.html beats out of order (found ${found.join(' > ')})`
    );
    if (found.includes('urgency')) {
      const u = found.indexOf('urgency');
      const g = found.indexOf('guarantee');
      const f = found.indexOf('faq');
      r.check(f !== -1 && u > g && u < f, `${label}: optional urgency beat must sit between guarantee and faq`);
    }
  }
}

/** Builds a dynamic platform/author blocklist from map quotes plus generic platform names (zero sample-specific hardcoded outlets). */
class SourceTagChecker {
  static GENERIC_PLATFORMS = /\b(?:Reddit|Facebook|Yelp|YouTube|Instagram|TikTok|Twitter|LinkedIn|G2|Capterra|Amazon|Trustpilot|App Store|Hacker News|Quora|Substack|Public post)\b|\br\/[A-Za-z0-9_]+\b/i;
  static DOMAIN = /\b(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z]{2,}\b/i;
  static NAMED_SOURCE = /\b[Qq]uoted by\s+[A-Z][A-Za-z0-9&'’.-]*(?:\s+(?:[A-Z][A-Za-z0-9&'’.-]*|of|the|and|for)){0,6}|\b(?:[Aa]|[Tt]he)\s+(?:[a-z][a-z-]*\s+){0,2}(?:warning|post|article|report|study)\s+from\s+[A-Z][A-Za-z0-9&'’.-]*(?:\s+(?:[A-Z][A-Za-z0-9&'’.-]*|of|the|and|for)){0,6}/;
  static CONTEXTUAL_PLATFORMS = [
    /\b(?:on|via|from|in)\s+Google\b|\bGoogle\s+(?:reviews?|maps?|ratings?|business|profile|listing|post)\b/i,
    /\b(?:on|via|from|posted on|wrote on)\s+X\b|\bX\s+(?:post|thread|comment|reply|bio)\b/,
    /\b(?:on|via|from|in)\s+Medium\b|\bMedium\s+(?:post|article|essay|blog)\b/
  ];
  static STOP_WORDS = new Set([
    'owner', 'owners', 'former', 'co-owner', 'coffee', 'shop', 'shops', 'cafe', 'cafes', 'store',
    'business', 'small business', 'review', 'reviews', 'blog', 'post', 'posts', 'news', 'website',
    'app', 'apps', 'interview', 'essay', 'announcement', 'competitor', 'podcast', 'guide', 'channel',
    'description', 'about', 'page', 'profile', 'video', 'case study', 'summary', 'pricing', 'demo',
    'lead magnet', 'opt-in', 'public', 'media', 'radio', 'daily', 'weekly', 'monthly', 'team',
    'staff', 'group', 'work', 'when', 'home', 'check', 'note', 'monday', 'time', 'line', 'book',
    'books', 'payroll', 'pos', 'ipad', 'apple', 'us', 'anonymous', 'unknown', 'user', 'buyer',
    'prospect', 'customer', 'client', 'member', 'host', 'founder', 'forum', 'community', 'local',
    'national', 'public post', 'public company page', 'channel description', 'episode summary',
    'owner interview', 'owner essay', 'owner announcement', 'owner facebook post', 'owner instagram post',
    'competitor website', 'competitor pricing page', 'competitor demo page', 'competitor guide',
    'competitor lead magnet page', 'competitor opt-in page', 'competitor video case study',
    'competitor podcast page', 'podcast episode summary', 'apple app store review', 'trustpilot review'
  ]);

  constructor(quoteIndex, ownerDetails = null) {
    this.ownerHosts = this.collectOwnerHosts(ownerDetails);
    this.dynamicPatterns = this.buildPatterns(quoteIndex);
  }

  collectOwnerHosts(ownerDetails) {
    const fields = ownerDetails && typeof ownerDetails === 'object'
      ? [ownerDetails.contact, ownerDetails.business, ownerDetails.offer, ownerDetails.website, ownerDetails.site, ownerDetails.homepage, ownerDetails.url]
      : [];
    const hosts = new Set();
    for (const field of fields) {
      const text = typeof field === 'string' ? field : JSON.stringify(field || '');
      const matcher = new RegExp(SourceTagChecker.DOMAIN.source, 'gi');
      for (const match of text.matchAll(matcher)) {
        hosts.add(match[0].toLowerCase().replace(/^www\./, ''));
      }
    }
    return hosts;
  }

  isOwnerHost(host) {
    const normalized = String(host || '').toLowerCase().replace(/^www\./, '');
    return [...this.ownerHosts].some((ownerHost) => normalized === ownerHost || normalized.endsWith(`.${ownerHost}`));
  }

  static escapeRe(str) {
    return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }

  extractPlatformTerms(raw) {
    const out = [];
    const text = String(raw || '').trim();
    if (!text) return out;
    const quotedBy = /\bquoted by\s+([^(\n,]+)/i.exec(text);
    if (quotedBy) out.push(quotedBy[1].trim());
    for (const part of text.split(',')) {
      const cleaned = part
        .replace(/^(?:Owner|Competitor|Apple|Public|Podcast)\s+(?:interview|essay|Facebook post|Instagram post|announcement|website|pricing page|demo page|guide|lead magnet page|opt-in page|video case study|podcast page|episode summary|App Store review)\b[:,\s-]*/i, '')
        .replace(/^(?:quoted by|Trustpilot review|YouTube(?:\s+channel description)?|LinkedIn(?:\s+(?:public company page|About))?|Instagram(?:\s+public profile)?)\b[:,\s-]*/i, '')
        .trim();
      const withoutParens = cleaned.replace(/\([^)]*\)/g, '').trim();
      for (const candidate of [cleaned, withoutParens]) {
        const stripped = candidate.replace(/\s+(?:blog|app|review|post|website|page|channel|US|POS app)$/i, '').trim();
        if (stripped) out.push(stripped);
      }
      for (const m of part.matchAll(/\(([^)]+)\)/g)) {
        const inside = m[1].trim();
        if (inside && !/^[A-Za-z .'-]+,\s*[A-Z]{2}$/.test(inside) && !/^[A-Za-z .'-]+\s+[A-Z]{2}$/.test(inside)) {
          out.push(inside.replace(/^featuring\s+/i, '').trim());
        }
      }
    }
    return out;
  }

  extractAuthorTerms(raw) {
    const out = [];
    const text = String(raw || '').trim();
    if (!text) return out;
    const primary = text.split('(')[0].split('/')[0].trim();
    const fullBeforeParen = text.split('(')[0].trim();
    for (const candidate of [fullBeforeParen, primary]) {
      const stripped = candidate.replace(/\s+(?:owners?|co-owners?)$/i, '').trim();
      if (stripped) out.push(stripped);
    }
    return out;
  }

  extractUrlHosts(raw) {
    const out = [];
    const text = String(raw || '').trim();
    if (!text) return out;
    try {
      const withScheme = /^[a-z][a-z0-9+.-]*:\/\//i.test(text) ? text : `https://${text}`;
      const hostname = new URL(withScheme).hostname.toLowerCase();
      if (hostname) out.push(hostname);
      const withoutWww = hostname.replace(/^www\./, '');
      if (withoutWww && withoutWww !== hostname) out.push(withoutWww);
    } catch {}
    return out;
  }

  buildPatterns(quoteIndex) {
    if (!quoteIndex || typeof quoteIndex.values !== 'function') return [];
    const terms = new Set();
    for (const q of quoteIndex.values()) {
      if (!q) continue;
      for (const t of this.extractPlatformTerms(q.platform)) terms.add(t);
      for (const t of this.extractAuthorTerms(q.author)) terms.add(t);
      for (const t of this.extractUrlHosts(q.url)) terms.add(t);
    }
    const patterns = [];
    for (const rawTerm of terms) {
      const term = rawTerm.replace(/\s+/g, ' ').trim();
      const lower = term.toLowerCase();
      if (term.length < 3 || SourceTagChecker.STOP_WORDS.has(lower)) continue;
      if (this.isOwnerHost(lower)) continue;
      if (/^[a-z]+$/.test(term) && term.length < 4) continue;
      const isSingleTitleWord = /^[A-Z][a-z]{2,}$/.test(term);
      const flags = isSingleTitleWord ? '' : 'i';
      patterns.push(new RegExp(`(?<![A-Za-z0-9_])${SourceTagChecker.escapeRe(term)}(?![A-Za-z0-9_])`, flags));
    }
    return patterns;
  }

  findHit(text) {
    const s = String(text || '');
    const gen = SourceTagChecker.GENERIC_PLATFORMS.exec(s);
    if (gen) return gen[0];
    const named = SourceTagChecker.NAMED_SOURCE.exec(s);
    if (named) return named[0];
    const domainMatcher = new RegExp(SourceTagChecker.DOMAIN.source, 'gi');
    for (const domain of s.matchAll(domainMatcher)) {
      if (!this.isOwnerHost(domain[0])) return domain[0];
    }
    for (const re of SourceTagChecker.CONTEXTUAL_PLATFORMS) {
      const m = re.exec(s);
      if (m) return m[0];
    }
    for (const re of this.dynamicPatterns) {
      const m = re.exec(s);
      if (m) return m[0];
    }
    return null;
  }
}

/** Catches invented counts, result verbs, and credentials in landing copy unless the owner stated them in marketing.js. */
class LandingClaimAuditor {
  static NUMBER_WORD_PLURAL = '(?:two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|thirteen|fourteen|fifteen|sixteen|seventeen|eighteen|nineteen|twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety|hundreds?|thousands?|dozens?|millions?)(?:\\s+(?:hundred|thousand|million))?|(?:one|a)\\s+(?:hundred|thousand|million|dozen)';
  static NUMBER_WORD_ANY = '(?:\\d+(?:[.,]\\d+)?\\+?|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|thirteen|fourteen|fifteen|sixteen|seventeen|eighteen|nineteen|twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety|hundred|thousand|million|half)';
  static RULES = [
    {
      name: 'bare count',
      re: new RegExp(`\\b(?:(?:[2-9]\\d*|1\\d+[\\d,.]*|\\d+,\\d+|\\d+\\+|\\d+[kKmM])|(?:${LandingClaimAuditor.NUMBER_WORD_PLURAL}))\\s+(?:of\\s+)?(?:[a-z-]+\\s+){0,2}(?:owners|customers|shops|clients|businesses|cafes)\\b`, 'gi')
    },
    {
      name: 'result claim',
      re: new RegExp(`\\b(?:doubled|tripled|quadrupled|increased\\s+by\\b|(?:increased|grew|boosted|raised|lifted|reduced|slashed|lowered)\\s+(?:by\\s+)?${LandingClaimAuditor.NUMBER_WORD_ANY}|(?:saved|cut)\\s+\\$?${LandingClaimAuditor.NUMBER_WORD_ANY})\\b`, 'gi')
    },
    {
      name: 'credential claim',
      re: new RegExp(`\\b(?:${LandingClaimAuditor.NUMBER_WORD_ANY}\\s+years?\\b|certified\\b|CPAs?\\b|award[- ]winning\\b|licensed\\b|accredited\\b)`, 'gi')
    }
  ];

  constructor(report, scanner) {
    this.report = report;
    this.scanner = scanner;
  }

  check(label, outsideText, statedTexts) {
    const cleaned = ConfirmMarker.strip(outsideText).replace(/\[[^\[\]]+\]/g, ' ');
    const stated = Array.isArray(statedTexts) ? statedTexts : [];
    for (const rule of LandingClaimAuditor.RULES) {
      for (const m of cleaned.matchAll(rule.re)) {
        const hit = this.scanner.normalize(m[0]).toLowerCase();
        const fromOwner = stated.some((t) => t.includes(hit));
        this.report.check(
          fromOwner,
          `${label}: unstated ${rule.name} "${m[0]}" is not in owner-given marketing.js facts (use a bracket placeholder or remove it)`
        );
      }
    }
  }
}

/** Detects 8+ consecutive normalized words copied from any map quote outside quotation marks. */
class UnquotedQuoteSpanChecker {
  static SPAN_WORDS = 8;

  constructor(scanner, quoteIndex) {
    this.scanner = scanner;
    this.shingles = this.indexQuotes(quoteIndex);
  }

  wordsOf(text) {
    return this.scanner.normalize(text)
      .toLowerCase()
      .match(/[a-z0-9]+(?:'[a-z0-9]+)*/g) || [];
  }

  indexQuotes(quoteIndex) {
    const map = new Map();
    if (!quoteIndex || typeof quoteIndex.entries !== 'function') return map;
    const n = UnquotedQuoteSpanChecker.SPAN_WORDS;
    for (const [ref, q] of quoteIndex.entries()) {
      if (!q || !q.text) continue;
      const words = this.wordsOf(q.text);
      for (let i = 0; i + n <= words.length; i += 1) {
        const key = words.slice(i, i + n).join(' ');
        if (!map.has(key)) map.set(key, ref);
      }
    }
    return map;
  }

  findMatch(outsideText) {
    if (this.shingles.size === 0) return null;
    const cleaned = ConfirmMarker.strip(outsideText).replace(/\[[^\[\]]+\]/g, ' ');
    const words = this.wordsOf(cleaned);
    const n = UnquotedQuoteSpanChecker.SPAN_WORDS;
    for (let i = 0; i + n <= words.length; i += 1) {
      const span = words.slice(i, i + n).join(' ');
      if (this.shingles.has(span)) return { ref: this.shingles.get(span), span };
    }
    return null;
  }
}

/** A quote-introducing sentence must lead directly into the quote it promises. */
class LandingQuoteLeadInCheck {
  static LEAD_IN = /\b(?:put it(?: this way)?|said(?:\s+it(?:\s+(?:plainly|best|well))?)?|described\s+(?:it|the\s+\w+)|named this(?:\s+[\w’'-]+){0,7}|summed(?: it)? up|wrote|in\s+(?:\d+|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|thirteen|fourteen|fifteen|sixteen|seventeen|eighteen|nineteen|twenty)\s+words?)\s*([.!?:,])/gi;
  static QUOTE_START = /^(?:["“„«「]|&quot;|&ldquo;|&bdquo;|&#34;|&#x22;|&#8220;|&#x201c;)/i;
  static LAYOUT_TAG = /^(?:<\/(?:div|section|main|article|aside|header|footer|body)\s*>|<(?:div|section|main|article|aside|header|footer)\b[^>]*>)/i;

  constructor(report) { this.report = report; }

  startsWithQuote(value) {
    return LandingQuoteLeadInCheck.QUOTE_START.test(HtmlUtils.stripTags(value));
  }

  isInsideQuote(text, position) {
    let closers = null;
    for (let i = 0; i < position; i += 1) {
      const ch = text[i];
      if (!closers) {
        if (QuotePhraseScanner.CLOSERS[ch]) closers = QuotePhraseScanner.CLOSERS[ch];
      } else if (closers.includes(ch)) {
        closers = null;
      }
    }
    return Boolean(closers);
  }

  hasClosedQuoteInCurrentSentence(text, position) {
    let closers = null;
    let closedQuote = false;
    for (let i = 0; i < position; i += 1) {
      const ch = text[i];
      if (!closers) {
        if (QuotePhraseScanner.CLOSERS[ch]) closers = QuotePhraseScanner.CLOSERS[ch];
        else if (/[.!?]/.test(ch)) closedQuote = false;
      } else if (closers.includes(ch)) {
        closers = null;
        closedQuote = true;
      }
    }
    return closedQuote;
  }

  stripLeadingLayoutTags(value) {
    let remaining = String(value || '');
    for (let i = 0; i < 30; i += 1) {
      remaining = remaining.replace(/^\s+/, '');
      const comment = /^<!--[\s\S]*?-->/.exec(remaining);
      if (comment) { remaining = remaining.slice(comment[0].length); continue; }
      const layout = LandingQuoteLeadInCheck.LAYOUT_TAG.exec(remaining);
      if (layout) { remaining = remaining.slice(layout[0].length); continue; }
      break;
    }
    return remaining;
  }

  nextContentIsQuote(value) {
    const next = this.stripLeadingLayoutTags(value);
    if (/^<figure\b[^>]*\bclass=["'][^"']*\bpull-quote\b/i.test(next) || /^<blockquote\b/i.test(next)) return true;
    const element = /^<(p|h[1-6]|li)\b[^>]*>([\s\S]*?)<\/\1\s*>/i.exec(next);
    if (element) return this.startsWithQuote(element[2]);
    return this.startsWithQuote(next);
  }

  nextContentIsList(value) {
    return /^<(?:ul|ol|li)\b/i.test(this.stripLeadingLayoutTags(value));
  }

  nextContentIsTableOrOfferStack(value) {
    const next = this.stripLeadingLayoutTags(value);
    return /^<table\b/i.test(next) || /^<div\b[^>]*\bclass=["'][^"']*\boffer-stack\b/i.test(next);
  }

  isInsideOfferStack(html, position) {
    const stack = [];
    const prefix = String(html || '').slice(0, position);
    for (const tag of prefix.matchAll(/<\/?div\b[^>]*>/gi)) {
      if (/^<\//.test(tag[0])) stack.pop();
      else stack.push(/\bclass=["'][^"']*\boffer-stack\b/i.test(tag[0]));
    }
    return stack.includes(true);
  }

  run(label, bodyHtml) {
    const cleanedHtml = LandingFlowQualityCheck.stripPlaceholders(
      LandingFlowQualityCheck.stripCommentsAndStyle(bodyHtml)
    );
    const pullQuotes = [...cleanedHtml.matchAll(LandingFlowQualityCheck.PULL_QUOTE_EL)]
      .map((m) => ({ start: m.index, end: m.index + m[0].length }));

    for (const paragraph of cleanedHtml.matchAll(/<(p|li|h[1-6])\b[^>]*>([\s\S]*?)<\/\1\s*>/gi)) {
      if (pullQuotes.some((range) => paragraph.index >= range.start && paragraph.index < range.end)) continue;
      const text = HtmlUtils.stripTags(paragraph[2]);
      if (!text) continue;
      const markers = [...text.matchAll(LandingQuoteLeadInCheck.LEAD_IN)];
      const remainingHtml = cleanedHtml.slice(paragraph.index + paragraph[0].length);
      const trailingColonIsLeadIn = text.endsWith(':') && !/^h[1-6]$/i.test(paragraph[1])
        && !/\bclass=["'][^"']*\boffer-lead\b/i.test(paragraph[0])
        && !this.isInsideOfferStack(cleanedHtml, paragraph.index)
        && !this.nextContentIsTableOrOfferStack(remainingHtml);
      if (trailingColonIsLeadIn && !markers.some((m) => m.index + m[0].length === text.length)) {
        markers.push({ 0: ':', index: text.length - 1, length: 1 });
      }
      for (const marker of markers) {
        if (this.isInsideQuote(text, marker.index)) continue;
        if (this.hasClosedQuoteInCurrentSentence(text, marker.index)) continue;
        const afterLeadIn = text.slice(marker.index + marker[0].length).trimStart();
        if (this.startsWithQuote(afterLeadIn)) continue;
        const leadText = text.slice(0, marker.index + marker[0].length).trim();
        const isStepLabel = /^step\s+[\w-]+\s*:/i.test(leadText);
        const listAfterColon = marker[0].endsWith(':') && this.nextContentIsList(remainingHtml);
        const offerStackAfterColon = marker[0].endsWith(':') && this.nextContentIsTableOrOfferStack(remainingHtml);
        if (isStepLabel || listAfterColon || offerStackAfterColon) continue;
        if (!afterLeadIn && this.nextContentIsQuote(remainingHtml)) continue;
        this.report.check(false,
          `${label}: landing.html has dangling quote lead-in "${leadText}"; follow it immediately with the quote (inline quotation or a <figure class="pull-quote">/<blockquote>)`);
        break;
      }
    }
  }
}

/** Flow, voice, CTA, placeholder, anti-framework-label and anti-leak checks for landing.html. */
class LandingFlowQualityCheck {
  static PLACEHOLDER_EL = /<(?:p|div)\b[^>]*\bdata-placeholder="[^"]*"[^>]*>[\s\S]*?<\/(?:p|div)>/gi;
  static PULL_QUOTE_EL = /<figure\b[^>]*\bclass="[^"]*\bpull-quote\b[^"]*"[^>]*>[\s\S]*?<\/figure>|<blockquote\b[^>]*>[\s\S]*?<\/blockquote>/gi;
  static URGENCY_NUM = '(?:\\d+|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|thirteen|fourteen|fifteen|sixteen|seventeen|eighteen|nineteen|twenty)';
  static FAKE_URGENCY = new RegExp(
    `\\b(?:countdown|timer|offer (?:ends|closes)|(?:closes|ends) (?:on )?(?:monday|tuesday|wednesday|thursday|friday|saturday|sunday|tomorrow|tonight|today|soon|at midnight)|expires (?:tonight|today|tomorrow|soon|in)|only ${LandingFlowQualityCheck.URGENCY_NUM} (?:left|spots?|places?|seats?)|(?:${LandingFlowQualityCheck.URGENCY_NUM}\\s+)?(?:spots?|places?|seats?) (?:remain(?:ing)?|left)|${LandingFlowQualityCheck.URGENCY_NUM}\\s*(?:hours?|hrs?|minutes?|mins?|days?)\\s+(?:left|remaining|to order)|order (?:before|within|in the next)|limited time|limited (?:spots?|seats?|availability)|last chance|act now|hurry)\\b`,
    'i'
  );
  static FRAMEWORK_HEADING = /^(?:pain|their painful situation|painful situation|desire|desired solution|their desired solution|proof|proof callout|in their own words|obstacle|market gap|prevailing knowledge|prevailing knowledge, market gap, agitation|agitation|usp|unique selling proposition|what owners got|others['’] results|what you actually want|hero promise|page flow|page outline|clarity announcement|empathy and authority|cost of inaction|value stack|value stack and call to action|testimonial callout|testimonials section|closing letter|urgency and scarcity|3-step plan)$/i;
  static QUOTE_ID = /\b(?:(?:bj|ca|of|mc)-\d{2}\s+Q\d{1,3}|Q\d{2,3})\b/i;
  static DASH = /—|\s–\s|(?<!\d)–(?!\d)/;

  constructor(report, opts = {}) {
    this.report = report;
    this.sourceChecker = new SourceTagChecker(opts.quoteIndex, opts.ownerDetails);
    this.business = opts.business || new BusinessFacts({});
  }

  /** Ready mode (data/business.js saved): no placeholder of any kind, and every button goes where the owner said. */
  checkReady(label, cleanedHtml, visibleAll) {
    const r = this.report, b = this.business;
    r.check(!/\bdata-placeholder=/.test(cleanedHtml), `${label}: with business details saved, landing.html must render no [TESTIMONIAL], [IMAGE] or other placeholder blocks`);
    const token = /\[[^\[\]]+\]/.exec(visibleAll);
    r.check(!token, `${label}: with business details saved, landing.html must have no bracket placeholders (found "${token && token[0]}"); write the copy without it or add the detail on the Business page`);
    const hrefs = [...cleanedHtml.matchAll(/<a\b[^>]*\bclass="[^"]*\bbtn\b[^"]*"[^>]*\bhref="([^"]*)"/gi)].map((m) => HtmlUtils.decodeEntities(m[1]));
    const want = b.hasChannel() ? new Set([b.actionHref(), b.url('bookingUrl') || b.url('landingUrl') || b.tel() || b.mailto()]) : new Set(['#get-started']);
    r.check(hrefs.length >= 3 && hrefs.every((h) => want.has(h)), `${label}: every "YES!" button must go to ${[...want].join(' or ')} from data/business.js (found ${[...new Set(hrefs)].join(', ')})`);
    if (b.tel()) r.check(cleanedHtml.includes(`href="${b.tel()}"`) && visibleAll.includes(b.get('phone')), `${label}: landing.html must show and link the phone from data/business.js`);
    if (b.mailto()) r.check(cleanedHtml.includes(`href="${HtmlUtils.escape(b.mailto())}"`), `${label}: landing.html must link the email from data/business.js`);
    if (b.url('bookingUrl')) r.check(cleanedHtml.includes(`href="${HtmlUtils.escape(b.url('bookingUrl'))}"`), `${label}: landing.html must link the booking page from data/business.js`);
    if (b.get('cta')) r.check(HtmlUtils.collapse(visibleAll).includes(HtmlUtils.collapse(b.get('cta'))), `${label}: landing.html must show the primary call to action "${b.get('cta')}" from data/business.js`);
    if (b.get('offerPrice')) r.check(visibleAll.includes(b.get('offerPrice')), `${label}: landing.html must show the offer price from data/business.js`);
    if (b.get('guarantee')) r.check(cleanedHtml.includes('data-beat="guarantee"'), `${label}: landing.html must include the guarantee the owner gave`);
  }

  static stripPlaceholders(html) {
    return String(html || '').replace(LandingFlowQualityCheck.PLACEHOLDER_EL, ' ');
  }

  static stripCommentsAndStyle(html) {
    return String(html || '')
      .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, ' ')
      .replace(/<!--[\s\S]*?-->/g, ' ');
  }

  static normalizeHeading(raw) {
    return HtmlUtils.stripTags(raw)
      .trim()
      .replace(/[:.\-–—!?]+$/g, '')
      .trim()
      .replace(/^the\s+/i, '')
      .trim();
  }

  run(label, html) {
    const r = this.report;
    const bodyMatch = /<body\b[^>]*>([\s\S]*)<\/body>/i.exec(html);
    const bodyHtml = bodyMatch ? bodyMatch[1] : html;
    const cleanedHtml = LandingFlowQualityCheck.stripCommentsAndStyle(bodyHtml);
    const visibleAll = HtmlUtils.stripTags(cleanedHtml);
    const visibleNoPlaceholders = HtmlUtils.stripTags(LandingFlowQualityCheck.stripPlaceholders(cleanedHtml));
    const visibleOriginalCopy = HtmlUtils.stripTags(
      LandingFlowQualityCheck.stripPlaceholders(cleanedHtml).replace(LandingFlowQualityCheck.PULL_QUOTE_EL, ' ')
    );

    new LandingQuoteLeadInCheck(r).run(label, cleanedHtml);
    const ready = this.business.ready();
    if (ready) this.checkReady(label, cleanedHtml, visibleAll);

    // At least 3 "YES! I want my ..." buttons
    const buttons = [...cleanedHtml.matchAll(/<(?:a|button)\b[^>]*\bclass="[^"]*\bbtn\b[^"]*"[^>]*>([\s\S]*?)<\/(?:a|button)>/gi)]
      .map((m) => HtmlUtils.stripTags(m[1]));
    const yesButtons = buttons.filter((t) => /^YES!\s+I want my \S/i.test(t));
    r.check(yesButtons.length >= 3, `${label}: landing.html needs at least 3 "YES! I want my ..." buttons (found ${yesButtons.length})`);

    // No framework-label headings (h1-h6, kicker/label, or standalone <p><strong|b>..</strong|b></p>)
    const headings = [
      ...[...cleanedHtml.matchAll(/<h([1-6])\b[^>]*>([\s\S]*?)<\/h\1>/gi)].map((m) => HtmlUtils.stripTags(m[2])),
      ...[...cleanedHtml.matchAll(/<(div|p)\b[^>]*\bclass="[^"]*\b(?:kicker|label)\b[^"]*"[^>]*>([\s\S]*?)<\/\1>/gi)].map((m) => HtmlUtils.stripTags(m[2])),
      ...[...cleanedHtml.matchAll(/<p\b[^>]*>\s*<(strong|b)\b[^>]*>([\s\S]*?)<\/\1>\s*<\/p>/gi)].map((m) => HtmlUtils.stripTags(m[2]))
    ];
    for (const h of headings) {
      const norm = LandingFlowQualityCheck.normalizeHeading(h);
      r.check(!LandingFlowQualityCheck.FRAMEWORK_HEADING.test(norm), `${label}: landing.html heading "${h}" is a framework label, not persuasive copy`);
    }

    // Pull-quotes must render as <figure><blockquote>..</blockquote><figcaption>[generic role]</figcaption></figure>, never directly before [TESTIMONIAL]
    const barePullQuote = /<blockquote\b[^>]*\bclass="[^"]*\bpull-quote\b[^"]*"/i.test(cleanedHtml);
    r.check(!barePullQuote, `${label}: landing.html pull-quotes must render inside <figure class="pull-quote"> with <figcaption>, not bare <blockquote>`);
    const figures = [...cleanedHtml.matchAll(/<figure\b[^>]*\bclass="[^"]*\bpull-quote\b[^"]*"[^>]*>([\s\S]*?)<\/figure>/gi)];
    for (const fig of figures) {
      const inner = fig[1];
      const bq = /<blockquote\b[^>]*>([\s\S]*?)<\/blockquote>/i.exec(inner);
      const cap = /<figcaption\b[^>]*>([\s\S]*?)<\/figcaption>/i.exec(inner);
      const capText = cap ? HtmlUtils.stripTags(cap[1]) : '';
      r.check(Boolean(bq && HtmlUtils.stripTags(bq[1])), `${label}: pull-quote <figure> must contain a non-empty <blockquote>`);
      r.check(Boolean(capText), `${label}: pull-quote <figure> must include a generic-role <figcaption>`);
      if (capText) {
        const capSrc = this.sourceChecker.findHit(capText);
        r.check(!capSrc, `${label}: pull-quote <figcaption> "${capText}" must be a generic role only (found platform/author "${capSrc}")`);
      }
    }
    r.check(figures.length >= 1 && figures.length <= 3,
      `${label}: opener must include 1-3 role-only buyer pull-quotes (found ${figures.length})`);
    r.check(
      !/<\/(?:figure|blockquote)>\s*(?:<\/div>\s*)*<p\b[^>]*\bdata-placeholder="TESTIMONIAL"/i.test(cleanedHtml),
      `${label}: landing.html must not place a pull-quote directly before [TESTIMONIAL]`
    );

    const imagineLines = [...cleanedHtml.matchAll(/<p\b[^>]*\bclass="[^"]*\bimagine-line\b[^"]*"[^>]*>([\s\S]*?)<\/p>/gi)];
    r.check(imagineLines.length === 3,
      `${label}: better-way beat must contain exactly 3 Imagine lines (found ${imagineLines.length})`);
    for (const line of imagineLines) {
      r.check(/^\s*Imagine\b/i.test(HtmlUtils.stripTags(line[1])),
        `${label}: each better-way Imagine line must start with "Imagine"`);
    }

    // Value stack appears full once with "Total value" label (not repeating "What others charge" on the total line)
    const stackTables = [...cleanedHtml.matchAll(/<table\b[^>]*\bclass="[^"]*\bstack\b[^"]*"[^>]*>([\s\S]*?)<\/table>/gi)];
    r.check(stackTables.length === 1, `${label}: landing.html must render the full value-stack table once, using shorter recaps for the other offer blocks (found ${stackTables.length})`);
    if (stackTables[0]) {
      const headers = [...stackTables[0][1].matchAll(/<th\b[^>]*>([\s\S]*?)<\/th>/gi)].map((m) => HtmlUtils.stripTags(m[1]).trim());
      r.check((headers.length === 2 && headers[0] === 'Included' && headers[1] === 'What others charge') || (ready && headers.join() === 'Included'),
        `${label}: value-stack table needs the "Included" and "What others charge" columns${ready ? ' (or only "Included" when no prices were given)' : ''}`);
    }
    const twoColumns = Boolean(stackTables[0] && /What others charge/.test(stackTables[0][1]));
    const offerOnePosition = cleanedHtml.indexOf('data-beat="offer-1"');
    const offerOneEnd = cleanedHtml.indexOf('data-beat="features"', offerOnePosition);
    const imagePosition = cleanedHtml.indexOf('data-placeholder="IMAGE"', offerOnePosition);
    const offerTwoPosition = cleanedHtml.indexOf('data-beat="offer-2"');
    const afterOfferTwo = ['guarantee', 'urgency', 'faq'].map((id) => cleanedHtml.indexOf(`data-beat="${id}"`, offerTwoPosition)).find((pos) => pos !== -1);
    const guaranteePosition = cleanedHtml.indexOf('data-beat="guarantee"', offerTwoPosition);
    if (!ready) {
      r.check(offerOnePosition !== -1 && imagePosition > offerOnePosition && stackTables[0] && stackTables[0].index > imagePosition && stackTables[0].index < offerOneEnd,
        `${label}: [IMAGE] must appear before the first value-stack table inside offer-1`);
    }
    r.check(offerTwoPosition !== -1 && afterOfferTwo > offerTwoPosition && /\bYES!\s+I want my\b/i.test(cleanedHtml.slice(offerTwoPosition, afterOfferTwo)),
      `${label}: offer-2 recap must repeat the CTA before the guarantee`);
    const stackLines = [...cleanedHtml.matchAll(/<p\b[^>]*\bclass="[^"]*\bstack-line\b[^"]*"[^>]*>([\s\S]*?)<\/p>/gi)].map((m) => HtmlUtils.stripTags(m[1]));
    if (!ready || twoColumns) r.check(stackLines.some((line) => /\bTotal value\b/i.test(line)), `${label}: value stack needs a "Total value" line`);
    if (!ready || this.business.get('offerPrice')) r.check(stackLines.some((line) => /\bYour price\b/i.test(line)), `${label}: value stack needs a "Your price" line`);
    r.check(
      !stackLines.some((line) => /^What others charge\b/i.test(line)),
      `${label}: value-stack total row must say "Total value", not repeat "What others charge"`
    );

    // No Confirm before publishing, no source/platform tags, no quote IDs visible on landing.html
    r.check(!/confirm before publishing/i.test(visibleAll), `${label}: landing.html must not show "Confirm before publishing" text`);
    r.check(!/class="[^"]*\b(?:confirm-before-publishing|connect-note)\b/i.test(cleanedHtml), `${label}: wb-sales must not render confirm-before-publishing spans or a visible connect-note box`);
    r.check(!/\bbefore you publish\b/i.test(visibleAll), `${label}: "Before you publish" checklist belongs on copy-landing.html, not landing.html`);
    r.check(!/<cite\b|class="[^"]*\bproof-grid\b/i.test(cleanedHtml), `${label}: wb-sales must not render <cite> tags or a .proof-grid box`);
    const qidHit = LandingFlowQualityCheck.QUOTE_ID.exec(visibleAll);
    r.check(!qidHit, `${label}: landing.html must not show quote ID "${qidHit && qidHit[0]}" (keep traceability off-page)`);
    const srcHit = this.sourceChecker.findHit(visibleOriginalCopy);
    r.check(!srcHit, `${label}: landing.html must not name a source in prose (use a generic role only, and keep source details on the research site and in MARKETING-COPY.md; found "${srcHit}")`);

    // Voice rules on landing.html: no em-dashes or en-dashes used as dashes, no AI tells
    const dashHit = LandingFlowQualityCheck.DASH.exec(visibleAll);
    r.check(!dashHit, `${label}: landing.html must not use em-dashes or en-dashes as dashes (found "${dashHit && dashHit[0]}")`);
    const tellHit = PostChecks.AI_TELLS.exec(visibleOriginalCopy.replace(/\u2019/g, "'"));
    r.check(!tellHit, `${label}: landing.html contains AI-tell wording "${tellHit && tellHit[0]}"`);

    // Fake urgency and invented testimonial/review wording guards
    const fake = LandingFlowQualityCheck.FAKE_URGENCY.exec(visibleNoPlaceholders.replace(/\[[^\[\]]+\]/g, ' '));
    r.check(!fake, `${label}: landing.html has manufactured urgency "${fake && fake[0]}"`);
    const bannedWord = /\b(testimonials?|our customers|reviews)\b/i.exec(visibleNoPlaceholders);
    r.check(!bannedWord, `${label}: landing.html must not use "${bannedWord && bannedWord[0]}" outside asset placeholders`);

    // Required placeholders for unprovided media / real customer proof (ready mode has none: checkReady)
    if (!ready) this.checkPlaceholderSlots(label, cleanedHtml, guaranteePosition);

    // From-the-desk closing letter
    const letterMatch = /<div\b[^>]*data-beat="letter"[^>]*>([\s\S]*?)<\/div>/i.exec(cleanedHtml);
    r.check(Boolean(letterMatch && /From the desk of\s+\S/i.test(HtmlUtils.stripTags(letterMatch[1]))), `${label}: landing.html closing letter must start with "From the desk of ..."`);
  }

  checkPlaceholderSlots(label, cleanedHtml, guaranteePosition) {
    const r = this.report;
    for (const kind of ['TESTIMONIAL', 'IMAGE', 'TESTIMONIAL SECTION']) {
      r.check(cleanedHtml.includes(`data-placeholder="${kind}"`), `${label}: landing.html needs a [${kind}] placeholder`);
    }
    const testimonialCount = [...cleanedHtml.matchAll(/\bdata-placeholder="TESTIMONIAL"/g)].length;
    r.check(testimonialCount === 2, `${label}: landing.html needs [TESTIMONIAL] after the opener and guarantee (found ${testimonialCount})`);
    const testimonialPositions = [...cleanedHtml.matchAll(/\bdata-placeholder="TESTIMONIAL"/g)].map((m) => m.index);
    const openerPosition = cleanedHtml.indexOf('data-beat="opener"');
    const costPosition = cleanedHtml.indexOf('data-beat="cost"');
    const urgencyPosition = cleanedHtml.indexOf('data-beat="urgency"');
    r.check(testimonialPositions.length === 2 && testimonialPositions[0] > openerPosition && testimonialPositions[0] < costPosition
      && testimonialPositions[1] > guaranteePosition && testimonialPositions[1] < urgencyPosition,
    `${label}: testimonial placeholders must follow the opener and guarantee in the sales-letter flow`);
    const featuresMatch = /<div\b[^>]*data-beat="features"[^>]*>([\s\S]*?)<\/div>/i.exec(cleanedHtml);
    r.check(
      Boolean(featuresMatch && (/data-placeholder="DEMONSTRATION VIDEO"/.test(featuresMatch[1]) || /data-placeholder="IMAGE"/.test(featuresMatch[1]))),
      `${label}: landing.html features beat needs a [DEMONSTRATION VIDEO] or [IMAGE] placeholder`
    );
  }
}

/** The private sales page framework's worked examples and the post-format source's example posts and personal details never ship. Phrases are stored as SHA-256 hashes so this file does not publish them. */
/** The plugin never labels a site or its content as fictional (Jonathon, 2026-12-29): shipped skill text, the template and generated sample pages. */
class FictionalWordCheck {
  constructor(repo, report) { this.repo = repo; this.report = report; }
  run() {
    const files = [...this.repo.files('plugin'), ...this.repo.files('template-src'), ...this.repo.files('examples/sample-map')].filter((f) => /\.(md|json|js|html|bak)$/.test(f));
    const hits = files.filter((f) => /fictional/i.test(this.repo.read(f)));
    this.report.check(hits.length === 0, `no shipped skill text or generated site page may say "fictional" (found in: ${hits.join(', ')})`);
  }
}

class ExampleLeakageCheck {
  static HASHES = new Set([
    'ce2bf1f4ddd4bda4885b922f7d159ff58542940005df491ab2e1b028f4a674e6',
    '66d47582dde7592fb35efe7b31bb5158671947f034af0a608037df6b086fc307',
    '1fd7bb8c9801a72cce6c8b947ee5122ff0ac4fdec4693aba932ce88bac084ba1',
    '075df6526d32fae54653b2b8a6ca279c48f34fa08c8fb5ebda37bc8f06081602',
    'a557a0883f7ba1f2f4ff899aea481bec70e9fb58266185487148d1731372f2d0',
    'baff4fb62c8b1c5a7934aeb176930b58670bc06d1db866b398b7a511a6b90f25',
    'dc581aee4107045cf73deef028ac89d2cac987a3f2afeb4aafbda2ad002bc0f6',
    '8df224a062504f3f3107ff4c6698d9ef09840c854ce2837968543cfe383f31f9',
    '1763ec07ab6685c033dcf272e094897c0f3cb245a728aca72ba8326cf94ed712',
    '79c9d21dcdefac8edd366373a290520cdd1ac13f7b074bfd1c27389c209bb496',
    'b715bcb335d3f78273d66ccc0666a4e586699d7cb9028b864917406904f4f449',
    '862fcdc7ff820bd13004088c0911185375ff6ad28cbc0199e726d8f9f45ce0a5',
    'd1d44882dea3a4d446840d28659af4545f53fb045ded02d5d41075510aca135b',
    '53f2dd02643a17159de2094e926e97d25e66cfb9fef888da2c5bec89674d6ad7',
    '5344ae4677efc34b108f205590fcd8ba532c31a533bebd15b250ea671bad1fa5',
    '743598aceb5d73b958867c51d6387329c3dc447fcecfc2b5983e5616c733b8a0',
    'b73bc2f02e2ac025c929f99b1a1fc017019070112ee4a237e7b3e5d008e7f2a2',
    '16d1551686f4cb08f88335d39d505708f5618bd8762c62fba9f9d1d3f3bdb850',
    'a12f226257a54c0d4c93970bf214ee9d539bbc266e937b0f8466210f0dd3d80b',
    'a89b0c09b824591d5f6cc0065ec4fe1ebcccdbcf5468c6af6db263de18ec1d35'
  ]);
  static MAX_WORDS = 3;
  static SKIP = /\.(?:png|jpe?g|gif|ico|webp|pdf|zip)$/i;

  constructor(repo, report) { this.repo = repo; this.report = report; }

  hash(text) { return createHash('sha256').update(text).digest('hex'); }

  /** Lowercased word shingles of one to MAX_WORDS words. */
  shingles(text) {
    const words = String(text).toLowerCase().match(/[a-z0-9]+(?:'[a-z]+)?/g) || [];
    const out = new Set();
    for (let i = 0; i < words.length; i += 1) {
      let phrase = '';
      for (let n = 0; n < ExampleLeakageCheck.MAX_WORDS && i + n < words.length; n += 1) {
        phrase = n === 0 ? words[i] : `${phrase} ${words[i + n]}`;
        out.add(phrase);
      }
    }
    return out;
  }

  run() {
    const files = this.repo.files('.').filter((f) => !f.split('/').includes('.git') && !ExampleLeakageCheck.SKIP.test(f));
    let leaks = 0;
    for (const f of files) {
      for (const phrase of this.shingles(this.repo.read(f))) {
        if (ExampleLeakageCheck.HASHES.has(this.hash(phrase))) {
          leaks += 1;
          this.report.error(`${f}: contains private example copy or personal details from the framework sources (remove it; write original copy)`);
          break;
        }
      }
    }
    this.report.check(leaks === 0, 'repo ships no private example copy or personal details from the framework sources');
  }
}

class LandingPageChecks {
  constructor(repo, report, scanner) {
    this.repo = repo;
    this.report = report;
    this.scanner = scanner || new QuotePhraseScanner();
  }

  findPos(haystack, needle, from = 0) {
    // Confirm markers render as a highlighted span, so match the plain text before the first marker.
    const plain = String(needle == null ? '' : needle).split(`[${Spec.CONFIRM_LABEL}:`)[0];
    if (plain.trim()) needle = plain;
    const raw = HtmlUtils.collapse(needle);
    const esc = HtmlUtils.collapse(HtmlUtils.escape(needle));
    const p1 = haystack.indexOf(esc, from);
    if (p1 !== -1) return p1;
    return haystack.indexOf(raw, from);
  }

  collapseNoComments(html) {
    return HtmlUtils.collapse(String(html || '').replace(/<!--[\s\S]*?-->/g, ' '));
  }

  checkPublishPlaceholders(label, visibleText, landingData) {
    const assetSlots = new Set(['[IMAGE]', '[DEMONSTRATION VIDEO]', '[TESTIMONIAL]', '[TESTIMONIAL SECTION]']);
    const checklist = Array.isArray(landingData && landingData.beforePublish) ? landingData.beforePublish : [];
    const checklistText = checklist.map((item) => String(item || '').toLowerCase()).join(' ');
    const placeholders = new Set([...String(visibleText || '').matchAll(/\[[^\[\]]+\]/g)].map((match) => match[0]));
    for (const placeholder of placeholders) {
      if (assetSlots.has(placeholder.toUpperCase())) continue;
      this.report.check(checklistText.includes(placeholder.toLowerCase()),
        `${label}: landing.html placeholder "${placeholder}" must appear in wb-sales.landing.beforePublish`);
    }
  }

  /** Direct scan of visible landing.html text (covers the hand-written no-Node fallback as well as generated output). */
  auditVisibleHtml(label, html, { quoteIndex, statedTexts, business }) {
    const r = this.report;
    const bodyMatch = /<body\b[^>]*>([\s\S]*)<\/body>/i.exec(html);
    const facts = business || new BusinessFacts({});
    // The owner's own business facts (phone, price, guarantee, links) are their statements: leave them out of the claim scans.
    const bodyHtml = facts.stripHtml(bodyMatch ? bodyMatch[1] : html);
    const cleanedHtml = LandingFlowQualityCheck.stripCommentsAndStyle(bodyHtml);
    const noPlaceholders = LandingFlowQualityCheck.stripPlaceholders(cleanedHtml);

    const audienceTexts = quoteIndex
      ? [...quoteIndex.values()]
        .filter((q) => q && Spec.AUDIENCE_VOICES.has(q.voice))
        .map((q) => this.scanner.normalize(q.text))
      : [];

    // Every <blockquote> in landing.html must appear verbatim in a buyer/prospect quote
    for (const m of noPlaceholders.matchAll(/<blockquote\b[^>]*>([\s\S]*?)<\/blockquote>/gi)) {
      const text = HtmlUtils.stripTags(m[1]);
      if (text && audienceTexts.length > 0) {
        const norm = this.scanner.normalize(text);
        r.check(
          audienceTexts.some((src) => src.includes(norm)),
          `${label}: landing.html blockquote "${text}" does not appear verbatim in any buyer/prospect quote`
        );
      }
    }

    // Strip <blockquote> bodies (keeping <figcaption> and all surrounding prose) and scan directly
    const withoutBlockquotes = noPlaceholders.replace(/<blockquote\b[^>]*>[\s\S]*?<\/blockquote>/gi, ' ');
    const visibleText = HtmlUtils.stripTags(withoutBlockquotes);
    const scanned = this.scanner.scan(visibleText);
    r.check(!scanned.oddStraightQuotes, `${label}: landing.html visible text has an odd count of straight double quotes`);

    if (scanned.phrases.length > 0 && audienceTexts.length > 0) {
      for (const rawPhrase of scanned.phrases) {
        const normPhrase = this.scanner.normalize(rawPhrase);
        r.check(
          normPhrase.length > 0 && audienceTexts.some((src) => src.includes(normPhrase)),
          `${label}: landing.html quoted phrase "${rawPhrase}" does not appear verbatim in any buyer/prospect quote`
        );
      }
    }

    const outsideNoBrackets = ConfirmMarker.strip(scanned.outside).replace(/\[[^\[\]]+\]/g, ' ');
    const stated = Array.isArray(statedTexts) ? statedTexts : [];

    // Unstated commitments on visible landing.html text
    for (const m of CommitmentChecks.matchingTerms(outsideNoBrackets, true)) {
      const term = this.scanner.normalize(m[0]).toLowerCase();
      r.check(
        stated.some((t) => t.includes(term)),
        `${label}: landing.html visible text contains unstated commitment "${m[0]}" (replace it with a short bracket placeholder and add it to copy-landing.html's Before-you-publish checklist, or remove it)`
      );
    }

    // Unquoted stats ($, %, Nx, customer counts) on visible landing.html text
    for (const stat of TextAuditor.STATS) {
      const m = stat.re.exec(outsideNoBrackets);
      r.check(!m, `${label}: landing.html visible text contains unquoted ${stat.name} "${m && m[0]}"`);
    }

    // Unstated counts, result verbs, and credentials on visible landing.html text
    new LandingClaimAuditor(r, this.scanner).check(`${label}: landing.html`, scanned.outside, stated);

    // Unquoted 8+ consecutive words from any map quote
    const spanHit = new UnquotedQuoteSpanChecker(this.scanner, quoteIndex).findMatch(scanned.outside);
    r.check(
      !spanHit,
      `${label}: landing.html unquoted text "${spanHit && spanHit.span}" matches ${spanHit && spanHit.ref}; buyer words must be quoted and referenced, not presented as your own`
    );
  }

  run(siteRel, label, ctx, landingData, opts = {}) {
    const r = this.report;
    const landingRel = join(siteRel, 'landing.html');
    if (!r.check(this.repo.exists(landingRel), `${label}: landing.html is missing`)) return;

    const html = this.repo.read(landingRel);
    const business = opts.business || new BusinessFacts({});
    const ready = business.ready();
    const srcs = [...html.matchAll(/\bsrc\s*=\s*(?:"([^"]*)"|'([^']*)')/gi)].map((m) => HtmlUtils.decodeEntities(m[1] ?? m[2]));
    const hrefs = [...html.matchAll(/\bhref\s*=\s*(?:"([^"]*)"|'([^']*)')/gi)].map((m) => HtmlUtils.decodeEntities(m[1] ?? m[2]));
    const extSrcs = srcs.filter((u) => /^(https?:)?\/\//i.test(u));
    // Ready mode: links may go only to the owner's own pages, phone and email from data/business.js (clicks, never loads).
    const ownLinks = ready ? new Set([...business.urls(), business.tel(), business.mailto()].filter(Boolean)) : new Set();
    const extHrefs = hrefs.filter((u) => /^(?:(https?:)?\/\/|tel:|mailto:)/i.test(u) && !ownLinks.has(u));

    r.check(extSrcs.length === 0, `${label}: landing.html must have zero http(s) src (found ${extSrcs.join(', ')})`);
    r.check(extHrefs.length === 0, `${label}: landing.html must have zero http(s) href${ready ? ' other than the owner\'s own links in data/business.js' : ''} (found ${extHrefs.join(', ')})`);
    if (ready) {
      const images = new Set([business.path('logo'), business.path('photo')].filter(Boolean));
      r.check(srcs.every((u) => images.has(u)), `${label}: landing.html images must be the logo or photo path from data/business.js (found ${srcs.join(', ')})`);
    }
    r.check(!/@import|@font-face|<iframe|<object|<embed|url\(\s*['"]?(?:https?:)?\/\//i.test(html), `${label}: landing.html must not load external fonts, styles or embeds`);
    r.check(!/<script\b/i.test(html), `${label}: landing.html must not contain <script>`);
    r.check(!/<nav\b/i.test(html), `${label}: landing.html must not contain site <nav>`);
    r.check(!/site-nav|menu-toggle|nav-overlay|sidebar/i.test(html), `${label}: landing.html must not contain the site sidebar or Menu button`);
    r.check(/<style\b/i.test(html), `${label}: landing.html must use inline <style>`);
    r.check(/<meta\b[^>]*name=["']viewport["']/i.test(html), `${label}: landing.html needs a viewport meta tag`);

    r.check(!html.includes(Spec.CREDIT_TEXT) && !html.includes(HtmlUtils.escape(Spec.CREDIT_TEXT)) && !html.includes(Spec.CREDIT_URL), `${label}: landing.html must NOT include the footer credit`);
    const bannedBrand = TextAuditor.BANNED.exec(html);
    r.check(!bannedBrand, `${label}: landing.html contains banned term "${bannedBrand && bannedBrand[0]}"`);

    const formMatch = /<form\b([^>]*)>/i.exec(html);
    const contactOnly = ready && business.hasChannel();
    if (contactOnly) r.check(/id="get-started"/.test(html), `${label}: landing.html needs the #get-started contact block with the owner's booking page, phone or email`);
    else r.check(Boolean(formMatch), `${label}: landing.html must contain a <form>`);
    if (formMatch) {
      r.check(/\bmethod\s*=\s*["']post["']/i.test(formMatch[1]), `${label}: landing.html lead form must use method="post"`);
      r.check(!/\baction\s*=/i.test(formMatch[1]), `${label}: landing.html <form> must not set an action attribute`);
    }

    const bodyMatch = /<body\b[^>]*>([\s\S]*)<\/body>/i.exec(html);
    const bodyHtml = bodyMatch ? bodyMatch[1] : html;
    const flatBody = HtmlUtils.collapse(bodyHtml);
    const visibleBody = HtmlUtils.collapse(bodyHtml.replace(/<!--[\s\S]*?-->/g, ' '));
    const visibleText = HtmlUtils.stripTags(LandingFlowQualityCheck.stripCommentsAndStyle(bodyHtml));

    const quoteIndex = opts.quoteIndex || new Map();
    const statedTexts = Array.isArray(opts.statedTexts) ? opts.statedTexts : [];

    new LandingBeatOrderCheck(r).run(label, html, ready ? ['guarantee', 'urgency'] : []);
    new LandingFlowQualityCheck(r, { quoteIndex, ownerDetails: opts.marketing, business }).run(label, html);
    this.checkPublishPlaceholders(label, visibleText, landingData);
    this.auditVisibleHtml(label, html, { quoteIndex, statedTexts, business });

    if (landingData && typeof landingData === 'object') {
      if (landingData.headline && (!ready || !/\[/.test(landingData.headline))) r.check(this.findPos(visibleBody, landingData.headline, 0) !== -1, `${label}: landing.html must show the headline`);

      if (landingData.form && Array.isArray(landingData.form.fields) && !contactOnly) {
        for (const f of landingData.form.fields) {
          if (f && f.name) {
            r.check(new RegExp(`name=["']${f.name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}["']`, 'i').test(html), `${label}: landing.html form missing field "${f.name}"`);
          }
        }
      }

      if (typeof landingData.connectNote === 'string' && landingData.connectNote.trim() && !contactOnly) {
        const comments = [...flatBody.matchAll(/<!--([\s\S]*?)-->/g)].map((m) => HtmlUtils.collapse(m[1]));
        const noteSafe = HtmlUtils.collapse(HtmlUtils.escape(landingData.connectNote).replace(/-{2,}/g, ' - ').replace(/^-|-$/g, ''));
        const noteRaw = HtmlUtils.collapse(landingData.connectNote);
        const noteEsc = HtmlUtils.collapse(HtmlUtils.escape(landingData.connectNote));
        r.check(
          comments.some((c) => c.includes(noteSafe) || c.includes(noteRaw) || c.includes(noteEsc)),
          `${label}: landing.html must include connectNote inside an HTML comment`
        );
      }
    }

    if (ctx.EmpathySiteKit && typeof ctx.EmpathySiteKit.LandingPage === 'function') {
      try {
        const rendered = new ctx.EmpathySiteKit.LandingPage(ctx.EmpathyMap).render();
        r.check(
          typeof rendered === 'string' && /^\s*<!doctype html>/i.test(rendered) && /<\/html>\s*$/i.test(rendered),
          `${label}: LandingPage.render() must return a full HTML document`
        );
        if (landingData && typeof landingData === 'object') {
          r.check(
            this.collapseNoComments(html) === this.collapseNoComments(rendered),
            `${label}: landing.html must equal LandingPage.render() output (regenerate landing.html from site/data/mc-landing.js)`
          );
        }
      } catch (e) {
        r.error(`${label}: LandingPage.render() threw: ${e.message}`);
      }
    }
  }
}

/** The week of posts: seven posts in the post formats, each with its parts in order and the voice rules applied. */
class PostChecks {
  static OWNER_PARTS = { 'seven-question': ['credibility'], backwards: ['authority', 'struggle'], 'problem-solution-story': ['moment'], 'life-update': ['headline', 'story'] };
  static AI_TELLS = /\b(?:delve[sd]?|delving|game-?changers?|unlock(?:s|ed|ing)?|unleash(?:es|ed|ing)?|elevate[sd]?|elevating|landscapes?|tapestry|seamless(?:ly)?|robust|leverag(?:e|es|ed|ing))\b|in today's fast-paced|it's not just [^.\n]{1,60}, it's|let's dive in|here's the thing:|navigate the complexities|i hope this finds you|\bin (?:summary|conclusion)\b/i;
  static DASH = /—|\s–\s/;
  static EMOJI = /\p{Extended_Pictographic}/gu;
  static HASHTAG = /(?:^|\s)#[A-Za-z][\w-]*/g;
  static STYLED = /[\u{1D400}-\u{1D7FF}]/u;
  static FILLERS = /\b(?:[Hh]aha|lol|Yea|Ok)\b/g;
  static SENTENCE_END = /[.!?…]+["”')]*(?=\s|$)/g;

  constructor(report, auditor, scanner) { this.report = report; this.auditor = auditor; this.scanner = scanner; }

  nonEmpty(v) { return typeof v === 'string' && v.trim().length > 0; }

  text(post) { return (Array.isArray(post.parts) ? post.parts : []).map((p) => String((p && p.text) || '')).join('\n\n'); }

  part(post, id) {
    const p = (Array.isArray(post.parts) ? post.parts : []).find((x) => x && x.part === id);
    return p && typeof p.text === 'string' ? p.text.trim() : '';
  }

  /** Mechanical voice rules also shared by the audit's rewritten posts. */
  checkAuditVoice(pl, body) {
    const r = this.report;
    const plain = this.scanner.normalize(ConfirmMarker.strip(body)).replace(/’/g, "'");
    const dash = PostChecks.DASH.exec(body);
    r.check(!dash, `${pl}: no em-dashes or spaced en-dashes in posts`);
    const tell = PostChecks.AI_TELLS.exec(plain);
    r.check(!tell, `${pl}: AI-tell wording "${tell && tell[0]}"`);
    const emoji = body.match(PostChecks.EMOJI) || [];
    r.check(emoji.length <= 1, `${pl}: at most 1 emoji (found ${emoji.length})`);
    const lines = body.split('\n').map((l) => l.trim()).filter(Boolean);
    const tagLines = lines.filter((l) => PostChecks.HASHTAG.test(l)).length;
    PostChecks.HASHTAG.lastIndex = 0;
    const tags = body.match(PostChecks.HASHTAG) || [];
    const lastTags = (lines[lines.length - 1] || '').match(PostChecks.HASHTAG) || [];
    r.check(tags.length <= 3 && (tags.length === 0 || (tagLines === 1 && lastTags.length === tags.length)), `${pl}: 0 to 3 hashtags, only on the last line (found ${tags.length})`);
  }

  /** Format-independent voice checks for the post as published. */
  checkVoice(pl, body) {
    const r = this.report;
    const plain = this.scanner.normalize(ConfirmMarker.strip(body)).replace(/’/g, "'");
    const lines = body.split('\n').map((l) => l.trim()).filter(Boolean);
    this.checkAuditVoice(pl, body);
    const fillers = plain.match(PostChecks.FILLERS) || [];
    r.check(fillers.length <= 2, `${pl}: spoken fillers (Haha, Yea, Ok, lol) at most 2 (found ${fillers.length})`);
    ConfirmMarker.strip(body).split(/\n\s*\n/).forEach((para, i) => {
      const n = (para.trim().match(PostChecks.SENTENCE_END) || []).length;
      r.check(n <= 2, `${pl}: paragraph ${i + 1} has ${n} sentences (max 2)`);
    });
    const styled = lines.filter((l) => PostChecks.STYLED.test(l));
    r.check(styled.filter((l) => l !== lines[0]).length <= 1, `${pl}: Unicode bold or italic only on the hook and at most one other line (found ${styled.length} styled lines)`);
    r.check(!TextAuditor.INLINE_REF.test(body), `${pl}: cite quotes in the post's quoteRefs and the page notes, not inside the post`);
    TextAuditor.INLINE_REF.lastIndex = 0;
  }

  /** Format-specific structure the post must show. */
  checkShape(pl, post, format) {
    const r = this.report;
    const has = (id, re, what) => r.check(re.test(this.part(post, id)), `${pl}.${id}: ${what}`);
    const styled = (id) => r.check(PostChecks.STYLED.test(this.part(post, id).split('\n')[0]), `${pl}.${id}: first line is styled with Unicode bold`);
    if (format === 'seven-question') {
      const o = post.outline;
      if (r.check(Array.isArray(o) && o.length === 7 && o.every((x) => this.nonEmpty(x)), `${pl}: needs the 7-question outline (7 non-empty answers)`)) {
        const ex = o[3].split('\n').map((x) => x.trim()).filter(Boolean);
        r.check(ex.length === 2 && /^Yea but\b/i.test(ex[1]), `${pl}.outline[3]: objection must be a two-line exchange, the second line starting "Yea but"`);
      }
      styled('hook');
      has('problem', /^Everybody wants\b[\s\S]*\bThe problem is\b/, 'must read "Everybody wants ... The problem is ..."');
      r.check(/^[A-Z0-9][A-Z0-9' ]+$/.test(this.part(post, 'fix')) && this.part(post, 'fix').split(/\s+/).length >= 2 && this.part(post, 'fix').split(/\s+/).length <= 4, `${pl}.fix: the fix in CAPS, 2 to 4 words`);
      has('benefits', /^Once you start doing this you'll\b/, `must open "Once you start doing this you'll..."`);
      has('perfect-for', /^This is perfect for people who\b/, 'must read "This is perfect for people who ..."');
      r.check(this.part(post, 'spacer').split('\n').every((l) => l.trim() === '.'), `${pl}.spacer: spacer lines of just "."`);
      has('switch', /^Here's how you make the switch\b[\s\S]*#1[\s\S]*#2[\s\S]*#3/, `must open "Here's how you make the switch" then #1, #2, #3`);
    } else if (format === 'backwards') {
      styled('hook');
      styled('reveal');
      has('prevailing', /\bRUN\b/, 'must call out what "they" tell you with a blunt warning (RUN)');
    } else if (format === 'problem-solution-story') {
      has('rollback', /^Let's roll back the clock\.\.$/, `must be "Let's roll back the clock.."`);
      has('from-then', /^From that point on\b/, 'must open "From that point on..."');
    } else if (format === 'tactical') {
      has('hook', /^Here's how to\b/, `must open "Here's how to ..."`);
      has('wants', /Here's what [^\n]+ wants?:[\s\S]*Here's what [^\n]+ DO NOT want:/, `needs paired lists "Here's what ... wants:" / "Here's what ... DO NOT want:"`);
      const steps = (this.part(post, 'process').match(/^\d+[.)]\s/gm) || []).length;
      r.check(steps >= 4 && steps <= 6, `${pl}.process: a numbered process of 4 to 6 steps (found ${steps})`);
      has('signoff', /\bP\.S\./, 'needs a P.S.');
    } else if (format === 'question-hook') {
      has('hook', /^If you[^\n]*\?$/, 'stakes question as the first line ("If you ...?")');
      const qs = this.part(post, 'questions').split('\n').map((l) => l.trim()).filter(Boolean);
      r.check(qs.length >= 2 && qs.length <= 3 && qs.every((l) => l.endsWith('?')), `${pl}.questions: 2 or 3 follow-up questions`);
      styled('ask');
    }
  }

  run(prefix, d, audit, statedTexts, quoteIndex, checkRefs) {
    const r = this.report;
    const posts = d.posts;
    if (!r.check(Array.isArray(posts) && posts.length === 7, `${prefix}: requires a top-level "posts" array of exactly 7 posts`)) return;
    const counts = {};
    posts.forEach((p) => { const f = p && p.format; counts[f] = (counts[f] || 0) + 1; });
    r.check(Spec.POST_FORMATS.every((f) => counts[f.id] === (f.id === 'seven-question' ? 2 : 1)) && Object.keys(counts).every((k) => Spec.POST_FORMATS.some((f) => f.id === k)),
      `${prefix}: posts must be one per format plus a second 7-Question post (found ${JSON.stringify(counts)})`);
    const myths = posts.filter((p) => p && p.format === 'seven-question' && Array.isArray(p.outline)).map((p) => this.scanner.normalize(String(p.outline[1] || '')).toLowerCase());
    r.check(myths.length !== 2 || myths[0] !== myths[1], `${prefix}: the two 7-Question posts must take on different prevailing-knowledge myths`);

    posts.forEach((post, i) => {
      const pl = `${prefix}.posts[${i}]`;
      if (!r.check(Boolean(post && typeof post === 'object'), `${pl}: must be an object`)) return;
      const format = Spec.POST_FORMATS.find((f) => f.id === post.format);
      if (!r.check(Boolean(format), `${pl}: format "${post.format}" is not a known post format`)) return;
      r.check(this.nonEmpty(post.title), `${pl}: title must be non-empty`);
      const ids = (Array.isArray(post.parts) ? post.parts : []).map((p) => p && p.part);
      r.check(ids.length === format.parts.length && format.parts.every((id, j) => ids[j] === id), `${pl}: ${format.id} parts must be [${format.parts.join(', ')}] in order (found [${ids.join(', ')}])`);
      const refs = checkRefs(pl, post.quoteRefs, quoteIndex);
      if (d.source !== 'answers') r.check(refs.length > 0, `${pl}: map-mode post must cite the buyer quotes behind it in quoteRefs`);
      (Array.isArray(post.parts) ? post.parts : []).forEach((p, j) => {
        if (r.check(Boolean(p && this.nonEmpty(p.text)), `${pl}.parts[${j}]: text must be non-empty`)) audit(`${pl}.${p.part}`, p.text, refs);
      });
      (Array.isArray(post.outline) ? post.outline : []).forEach((o, j) => { if (this.nonEmpty(o)) audit(`${pl}.outline[${j}]`, o, refs); });
      for (const id of PostChecks.OWNER_PARTS[format.id] || []) {
        const t = this.part(post, id);
        const plain = this.scanner.normalize(ConfirmMarker.strip(t)).toLowerCase().replace(/[.\s]+$/, '');
        r.check(ConfirmMarker.extract(t).length > 0 || (plain && statedTexts.some((s) => s.includes(plain))),
          `${pl}.${id}: the owner's own credentials, numbers and stories need a [${Spec.CONFIRM_LABEL}: ...] marker unless they stated them`);
      }
      this.checkVoice(pl, this.text(post));
      this.checkShape(pl, post, format.id);
    });
  }
}

/**
 * The home page headline (implementation-report thesis.insight) is one sharp claim about the buyer.
 * data-format.md asks for 14 words or fewer; the validator fails over 16 (a 2-word tolerance, per the 0.10.1 brief).
 * It also fails parentheses, "N priorities", and a colon that introduces a list of 3+ items.
 */
class HeadlineRule {
  static MAX_WORDS = 16;
  static CARDINAL = '\\d+|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|thirteen|fourteen|fifteen|sixteen|seventeen|eighteen|nineteen|twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety|hundred|thousand|dozen';
  static PRIORITIES = new RegExp(`\\b(?:${HeadlineRule.CARDINAL})(?:[- ](?:${HeadlineRule.CARDINAL}))?\\s+(?:\\w+\\s+)?priorities\\b`, 'i');

  // A segment opening with one of these is a contrast or qualifier on the claim ("x and y, not z"), so its short pair is not split.
  static QUALIFIER = /^(?:not|but|yet|especially|even|unless|when|if|because|while|without|except|rather|so)\b/i;

  /** Items after a colon: every comma/semicolon segment counts; a short "x and y" counts as two unless another segment is a qualifier. */
  static listItems(suffix) {
    const segments = suffix.split(/\s*[;,]\s*/).map((part) => part.trim()).filter(Boolean);
    if (segments.length !== 2 || segments.some((part) => HeadlineRule.QUALIFIER.test(part))) return segments.length;
    const shortPair = (segment) => {
      const parts = segment.replace(/^(?:and|or)\s+/i, '').split(/\s+(?:and|or)\s+/i);
      return parts.length === 2 && parts.every((part) => part.split(/\s+/).length <= 2);
    };
    return segments.reduce((count, segment) => count + (shortPair(segment) ? 2 : 1), 0);
  }

  static problems(text) {
    const plain = String(text || '').replace(/[*~]/g, '').trim(), found = [];
    const words = plain.split(/\s+/).filter(Boolean).length;
    if (words > HeadlineRule.MAX_WORDS) found.push(`is ${words} words (max ${HeadlineRule.MAX_WORDS})`);
    if (/[()]/.test(plain)) found.push('contains parentheses');
    if (HeadlineRule.PRIORITIES.test(plain)) found.push('counts priorities instead of making a claim');
    const colon = plain.indexOf(':');
    if (colon >= 0 && HeadlineRule.listItems(plain.slice(colon + 1).replace(/[.!?]+$/, '')) >= 3) found.push('is a list after a colon');
    return found;
  }

  static selfTest(report) {
    const fails = (line) => HeadlineRule.problems(line).length > 0;
    const cases = [
      ['Five priorities, in order: set up for them, done-for-you (not credit-metered), human-in-the-loop, one recurring job, and after-hours urgency.', true, 'the Praxeic run-on priorities list fails'],
      ['Coffee shop owners find out *too late* that the shop stopped paying them.', false, 'the coffee-shop insight passes'],
      ['Owners want three things: speed, price, trust.', true, 'a comma colon list fails'],
      ['Owners want three things: speed, price and trust.', true, 'a colon list ending in "and" fails'],
      ['Owners need progress: faster service; lower costs; fewer missed calls.', true, 'a semicolon colon list fails'],
      ['Owners see the problem: when staff call out, managers stay late and miss dinner.', false, 'a colon followed by a normal clause passes'],
      ['Eleven priorities guide owners to keep their business open.', true, '"Eleven priorities" fails'],
      ['Owners have 12 ranked priorities for the season.', true, '"12 ranked priorities" fails'],
      ['Sixty priorities can bury a small shop owner in busywork.', true, '"Sixty priorities" fails'],
      ['Ninety-nine priorities can bury a small shop owner in busywork.', true, '"Ninety-nine priorities" fails'],
      ['Owners want three things: faster service and fewer mistakes, lower costs.', true, 'a list with its "and" pair first fails'],
      ['Owners want three things: faster service and fewer mistakes; lower costs.', true, 'the same list with a semicolon fails'],
      ['The hard part: owners and staff, not software.', false, 'a pair with a "not" contrast passes'],
      ['What matters: speed and trust, especially when cash is tight.', false, 'a pair with an "especially" qualifier passes'],
      ['Clinics lose patients: long waits, rushed visits, especially poor follow-up.', true, 'a 3-item list ending in a qualifier word fails'],
      ['Homeowners stop calling electricians: delayed quotes, high fees, not enough weekend availability.', true, 'a 3-item list ending in "not" fails'],
      ['Plumbers lose weekend jobs because nobody answers the phone after five on busy Fridays and holidays.', false, 'a 16-word line passes the tolerance'],
      ['Plumbers lose weekend jobs because nobody answers the phone after five on Fridays and holidays, every week.', true, 'a 17-word line fails']
    ];
    for (const [line, bad, label] of cases) report.check(fails(line) === bad, `headline self-test: ${label}`);
  }
}

/**
 * Jonathon's social method as plain checks: the cover timeline's 7 steps by meaning, solution-first profile posts,
 * and no booking or scheduling links anywhere in the Social area (calls are suggested in the chat and booked by hand).
 */
class SocialRules {
  // Per step: words its how-to must use (all), and words it must not (S4 is never about pain; S6 is never about the profile or a booking page).
  static STEP_MEANING = {
    S1: { must: [/\b(?:join|groups?|communit\w*|forums?|subreddits?)\b/i] },
    S2: { must: [/\bposts?\b/i, /\b(?:groups?|daily|each day|every day)\b/i, /\bvalue\b/i, /\bboosters?\b/i] },
    S3: { must: [/\b(?:friend|follow\w*|connect\w*)\b/i] },
    S4: { must: [/\bprofile\b/i, /\b(?:solution|results?|offers?)\b/i], not: /\b(?:trigger\w*|emotions?|pains?)\b/i },
    S5: { must: [/\b(?:messages?|messenger|conversations?|DMs?)\b/i, /\bfriend\w*\b/i] },
    S6: { must: [/\bSPIN\b/, /\b(?:call|phone)\b/i, /\b(?:time|day|Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday)\b/i], not: /\bprofile\b|booking (?:page|link)|scheduling|https?:\/\//i },
    S7: { must: [/\bbook\w*\b/i, /\b(?:landing|sales page|video)\b/i] }
  };
  static EMOTION_STEP = /\btrigger\w*\s+(?:\w+\s+){0,2}emotions?\b/i;
  // A negated clause ("never lead with pain", "don't send a booking link") rejects the old way, so it is not checked against the bans.
  static NEGATED = /\b(?:never|not|no|don'?t|do not|without|instead of)\b[^.;:!?\n]*/gi;
  static affirmative(text) { return String(text || '').replace(SocialRules.NEGATED, ' '); }
  // A profile post's first line leads with the solution, a result or the offer, never the pain.
  static PAIN_LEAD = /\b(?:struggl\w*|stress\w*|tired|sick of|frustrat\w*|overwhelm\w*|pains?|painful|problems?|worr\w*|afraid|scared|hate|losing|broke|burn(?:ed|t|ing)? out|burnout|exhaust\w*|bottleneck|drowning|nightmare|headache|panic\w*|fear\w*|wears? (?:\w+ )?down|slow weeks?|can'?t afford)\b/i;
  static BOOKING_URL = /calendly\.com|(?:^|[\/.])cal\.com|acuityscheduling|savvycal|tidycal|youcanbook|zcal\.co|meetings\.hubspot\.com|hubspot\.com\/meetings|calendar\.app\.google|calendar\.google\.com\/calendar\/appointments|setmore\.com|simplybook|booksy\.com|vagaro\.com|fresha\.com|\/(?:book|booking|bookings|schedule|appointments?)(?:[-\/?#.]|$)/i;
  static OFFER_CTA = /\b(?:comment|message me|send me a (?:message|note)|DM me|reply)\b/i;
  // A specific time = a day AND a clock time ("Thursday at 2", "tomorrow at 10:30am").
  static SUGGESTED_DAY = /\b(?:Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday|tomorrow|today)\b/i;
  static SUGGESTED_CLOCK = /\bat\s+\d{1,2}(?::\d{2})?\b|\b\d{1,2}(?::\d{2})?\s*(?:am|pm)\b|\bnoon\b/i;
  static suggestsTime(text) { return SocialRules.SUGGESTED_DAY.test(text) && SocialRules.SUGGESTED_CLOCK.test(text); }
  // The booking script is SPIN: Situation, Pain, Implication, Need questions, each with 1 to 2 "Or:" wordings and a wait, then the day+time close.
  static SPIN = ['Situation', 'Pain', 'Implication', 'Need'];
  static WAIT = /^\(?wait for their reply\)?\.?$/i;

  /** The problems with a booking script (empty when it is SPIN in order, then the close). */
  static spinProblems(text) {
    const lines = String(text || '').split('\n').map((l) => l.trim()).filter(Boolean), out = [];
    const label = (l) => (/^(\w+):/.exec(l) || [])[1] || '';
    let at = 0;
    for (const stage of SocialRules.SPIN) {
      // The next SPIN-labelled line must be this stage, so a stray or repeated stage label can't be skipped over.
      const i = lines.findIndex((l, k) => k >= at && SocialRules.SPIN.includes(label(l)));
      if (i < 0 || label(lines[i]) !== stage) { out.push(`needs a "${stage}:" question after the stages before it, with no other stage label in between`); return out; }
      let k = i + 1;
      while (k < lines.length && label(lines[k]) === 'Or') k++;
      const alts = lines.slice(i + 1, k);
      if (![lines[i], ...alts].every((l) => /\?$/.test(l))) out.push(`"${stage}:" and its "Or:" wordings each end with a question`);
      if (alts.length < 1 || alts.length > 2) out.push(`"${stage}:" needs 1 to 2 "Or:" alternative wordings (found ${alts.length})`);
      if (!SocialRules.WAIT.test(lines[k] || '')) out.push(`"${stage}:" is followed by "(wait for their reply)"`);
      at = k + 1;
    }
    const tail = lines.slice(at), close = tail.join(' ');
    if (tail.some((l) => SocialRules.SPIN.includes(label(l)))) out.push('no SPIN stage label repeats after "Need:"');
    if (label(tail[0] || '') !== 'Close') out.push('after "Need:" and its wait, the next line starts with "Close:"');
    if (!(close.includes('?') && /\b(?:call|phone)\b/i.test(close) && SocialRules.suggestsTime(close))) out.push('after "Need:", the close suggests a specific day and time for a call, such as "Could we hop on a quick call Thursday at 2?"');
    return out;
  }

  /** The problems with one timeline step's text (empty when it means its step). */
  static stepProblems(id, text) {
    const m = SocialRules.STEP_MEANING[id], t = String(text || '');
    if (!m) return [];
    const out = m.must.filter((re) => !re.test(t)).map((re) => `must say ${re.source.replace(/\\b|\(\?:|\)|\\w\*|\\/g, '')}`);
    const said = SocialRules.affirmative(t);
    const bad = m.not && m.not.exec(said);
    if (bad) out.push(`must not say "${bad[0]}"`);
    if (SocialRules.EMOTION_STEP.test(said)) out.push('"trigger emotions" is not a step');
    return out;
  }

  static firstLine(text) { return String(text || '').split('\n').map((l) => l.trim()).find(Boolean) || ''; }
  static painLead(text) { const m = SocialRules.PAIN_LEAD.exec(SocialRules.firstLine(text)); return m ? m[0] : ''; }

  /** Every booking or scheduling link or placeholder in a page's data. */
  static bookingLinks(d) {
    const json = JSON.stringify(d || {});
    // Full URLs, bare domains with a path (calendly.com/name) and relative routes (/book), not just http(s) links.
    const links = json.match(/(?:https?:\/\/)?(?:[a-z0-9-]+\.)+[a-z]{2,}(?:\/[^\s"\\)]*)?|(?:^|[\s"(])\/[a-z][\w/-]*/gi) || [];
    const urls = links.map((u) => u.trim().replace(/^["(]/, '')).filter((u) => SocialRules.BOOKING_URL.test(u.replace(/^(?:https?:\/\/)?((?:[a-z0-9-]+\.)+[a-z]{2,})/i, '/$1')));
    if (/bookingUrl/.test(json)) urls.push('bookingUrl');
    if (/\[Your booking link\]/i.test(json)) urls.push('[Your booking link]');
    return urls;
  }

  /** Proves the rules catch what they are for. */
  static selfTest(report) {
    report.check(SocialRules.stepProblems('S4', 'Trigger emotions with their own pains on your profile').length > 0, 'social self-test: an emotion-trigger step 4 fails');
    report.check(SocialRules.stepProblems('S4', 'Post 1 to 2 times a day on your profile: what you solved, results and offers.').length === 0, 'social self-test: a solution-focused step 4 passes');
    report.check(SocialRules.stepProblems('S6', 'Post an offer on your profile with your booking link').length > 0, 'social self-test: a step 6 about the profile or a booking link fails');
    report.check(SocialRules.stepProblems('S4', 'Post 1 to 2 times a day on your profile: the solution, results and offers. Never lead with pain, and do not trigger emotions.').length === 0, 'social self-test: a step 4 that rejects pain-led posts passes');
    report.check(SocialRules.stepProblems('S6', 'Ask SPIN questions, then suggest a call Thursday at 2 and book it yourself. Never send a booking page.').length === 0 && SocialRules.stepProblems('S6', 'Ask until they tell you the pain, then suggest a call Thursday at 2.').length > 0, 'social self-test: step 6 names SPIN and rejects booking pages');
    const spin = (o) => SocialRules.SPIN.map((st) => `${st}: ${st} question?\nOr: other ${st}?\n(wait for their reply)`).join('\n\n') + `\n\nClose: Could we hop on a quick call ${o}?`;
    report.check(SocialRules.spinProblems(spin('Thursday at 2')).length === 0 && SocialRules.spinProblems(spin('soon')).length > 0 && SocialRules.spinProblems(spin('Thursday at 2').replace('Pain: Pain question?', 'Pain: Pain statement.')).length > 0 && SocialRules.spinProblems('That sounds hard.\nCould we hop on a quick call Thursday at 2?').length > 0 && SocialRules.spinProblems('Pain: Is that hard?\nOr: Is it a burden?\n(wait for their reply)\n' + spin('Thursday at 2')).length > 0 && SocialRules.spinProblems(spin('Thursday at 2').replace('Close: Could we hop on a quick call Thursday at 2?', 'Would Thursday at 2 work?')).length > 0, 'social self-test: a booking script is SPIN questions in order (no stray stage labels), then a Close: line suggesting a call on a day and time');
    report.check(SocialRules.stepProblems('S2', 'Post daily in groups.').length > 0 && SocialRules.stepProblems('S2', 'Post daily in each group: a booster one day, its value post the next.').length === 0, 'social self-test: step 2 must name value and booster posts');
    report.check(SocialRules.suggestsTime('Could we hop on a quick call Thursday at 2?') && !SocialRules.suggestsTime('Could we talk Thursday?') && !SocialRules.suggestsTime('Could we talk at 2 pm?'), 'social self-test: a booking reply needs a day and a clock time');
    report.check(SocialRules.bookingLinks({ t: 'grab a slot at calendly.com/x' }).length === 1 && SocialRules.bookingLinks({ t: 'cal.com/shop' }).length === 1 && SocialRules.bookingLinks({ t: 'Go to /book to pick a time' }).length === 1 && SocialRules.bookingLinks({ t: 'See example.com/menu or reddit.com/r/smallbusiness' }).length === 0, 'social self-test: bare and relative booking links fail, other links pass');
    report.check(SocialRules.painLead('Tired of guessing whether the week paid you?') !== '' && SocialRules.painLead("Here's what I'm working on this month.") === '', 'social self-test: a pain-first profile post fails, a solution-first one passes');
    report.check(SocialRules.bookingLinks({ t: 'Book here: https://calendly.com/x' }).length === 1 && SocialRules.bookingLinks({ t: 'https://example.com/shop/book' }).length === 1 && SocialRules.bookingLinks({ t: 'https://www.reddit.com/r/smallbusiness/' }).length === 0, 'social self-test: booking links fail, other links pass');
    const schedulerUrls = [
      'https://meetings.hubspot.com/sam', 'https://calendar.app.google/abc', 'https://sam.setmore.com',
      'https://booksy.com/x', 'https://outlook.office365.com/owa/calendar/x/bookings/',
      'https://shop.com/book-a-call', 'https://shop.com/booking-form', 'https://shop.com/schedule-call'
    ];
    report.check(schedulerUrls.every((url) => SocialRules.bookingLinks({ url }).length === 1) &&
      SocialRules.bookingLinks({ text: 'Write a book about scheduling, then plan your calendar.' }).length === 0 &&
      SocialRules.bookingLinks({ url: 'https://shop.com/menu' }).length === 0,
      'social self-test: scheduler domains and booking paths fail while ordinary words and links pass');
  }
}

/**
 * The Social Media area (sm-*): verified places, ready-to-post group, profile and message posts with anchors,
 * a posting calendar whose entries link to real posts (booster before its value post), and a tracker of user-reported counts.
 */
/** Render actual pages with synthetic posts; no browser, network, or live customer data. */
class SocialTemplateStoryChecks {
  constructor(repo, report) { this.repo = repo; this.report = report; }

  element(html, id) {
    const tokens = [...html.matchAll(/<\/?([a-z][\w-]*)\b[^>]*>/gi)];
    const start = tokens.findIndex((m) => new RegExp(`\\bid="${id}"`).test(m[0]));
    if (start < 0) return '';
    const first = tokens[start];
    let depth = 1;
    for (const token of tokens.slice(start + 1)) {
      if (token[1].toLowerCase() !== first[1].toLowerCase()) continue;
      depth += token[0].startsWith('</') ? -1 : 1;
      if (!depth) return html.slice(first.index + first[0].length, token.index);
    }
    return '';
  }

  text(html) {
    return HtmlUtils.decodeEntities(html.replace(/<\/p\s*>/gi, '\n\n')
      .replace(/<br\s*\/?>|<\/(?:div|li|pre)>/gi, '\n').replace(/<[^>]+>/g, '')).trim();
  }

  // Story: Jonathon can copy each post/script template without losing the ready-made posts.
  // Asked: 2027-01-01 · Source: marketing-post-templates-0-13-2/BRIEF.md, ACCEPTANCE.md T3
  // Catches: missing/ambiguous copy targets, wrong clipboard text, and broken delegated copy handling.
  copyTargets(ctx, html, label) {
    const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1]);
    this.report.check(new Set(ids).size === ids.length, `${label}: zero duplicate DOM IDs`);
    const copied = [], handlers = new Map(), timers = [];
    const doc = {
      body: { append() {} }, createElement: () => ({ setAttribute() {} }),
      getElementById: () => null, querySelectorAll: () => [],
      querySelector: (selector) => selector.startsWith('#') && ids.includes(selector.slice(1))
        ? { innerText: this.text(this.element(html, selector.slice(1))) } : null,
      addEventListener: (event, handler) => handlers.set(event, handler)
    };
    ctx.navigator = { clipboard: { writeText: (text) => { copied.push(text); return { then: (done) => done() }; } } };
    ctx.setTimeout = (fn) => { timers.push(fn); return timers.length; };
    ctx.clearTimeout = () => {};
    const site = new ctx.EmpathySiteKit.EmpathySite(ctx.EmpathyMap, doc);
    site.ui.bind();
    for (const match of html.matchAll(/<button\b[^>]*data-copy="([^"]+)"[^>]*>/gi)) {
      const selector = HtmlUtils.decodeEntities(match[1]), id = selector.slice(1);
      const expected = this.text(this.element(html, id));
      const button = { dataset: { copy: selector }, innerHTML: 'Copy' };
      const before = copied.length;
      handlers.get('click')({ target: { closest: () => button } });
      this.report.check(selector.startsWith('#') && ids.filter((x) => x === id).length === 1 && expected.length > 0 &&
        copied.length === before + 1 && copied[before] === expected && button.innerHTML === '✓ Copied',
        `${label}: Copy ${selector} copies its exact nonempty text with feedback`);
      while (timers.length) timers.shift()();
      this.report.check(button.innerHTML === 'Copy', `${label}: Copy ${selector} feedback resets`);
    }
  }

  // Story: Jonathon can write Group and Profile formats from copyable fill-in templates.
  // Asked: 2027-01-01 · Source: marketing-post-templates-0-13-2/BRIEF.md, ACCEPTANCE.md T1–T2
  // Catches: missing formats, empty templates, missing method guardrails or copy controls.
  posts(html, formats, group, label) {
    const text = HtmlUtils.stripTags(html);
    this.report.check(/Write your own/i.test(text), `${label}: offers Write your own templates`);
    for (const format of formats) {
      const id = `tpl-${format}`, content = this.text(this.element(html, id));
      const card = [...html.matchAll(/<article\b[^>]*>([\s\S]*?)<\/article>/gi)].find((m) => m[1].includes(`id="${id}"`));
      this.report.check(Boolean(card && new RegExp(`<span\\b[^>]*>\\s*${format}\\s*</span>`, 'i').test(card[1])) &&
        /\[[^\]\n]+\]/.test(content) && html.includes(`data-copy="#${id}"`), `${label}: ${format} has a format badge, fill-in slots and Copy`);
      this.report.check(!/https?:\/\/|www\./i.test(content) && SocialRules.bookingLinks({ text: content }).length === 0, `${label}: ${format} contains no links`);
      if (group) this.report.check(!/\b(?:buy|discount|price|offer|book a call)\b/i.test(SocialRules.affirmative(content)), `${label}: ${format} contains no pitch`);
      if (!group) this.report.check(!SocialRules.painLead(content), `${label}: ${format} never opens with pain`);
      if (format === 'offer') this.report.check(SocialRules.OFFER_CTA.test(content.split('\n').filter(Boolean).at(-1) || ''), `${label}: offer closes with comment/message`);
    }
    this.report.check(group ? /no pitch/i.test(text) && /no (?:pitch or )?links/i.test(text) && /tomorrow/i.test(text)
      : /never pain/i.test(text) && /no booking links/i.test(text), `${label}: explains the page's method guardrails`);
  }

  // Story: Jonathon can learn SPIN and copy a clean practice flow without extra blank lines.
  // Asked: 2027-01-01 · Source: marketing-post-templates-0-13-2/BRIEF.md, ACCEPTANCE.md T3 & T7
  // Catches: inflated clipboard blank lines, missing teaching stages/rules or a skeleton that cannot satisfy SPIN.
  spin(html, label) {
    const text = HtmlUtils.stripTags(html), guide = text.slice(text.indexOf('Learn the SPIN method'));
    this.report.check(text.includes('Learn the SPIN method') && /Situation[\s\S]*Pain\s*\/\s*Problem[\s\S]*Implication[\s\S]*Need.payoff[\s\S]*Close/i.test(guide), `${label}: teaches SPIN stages and hand-booked close in order`);
    this.report.check(/one (?:short )?question/i.test(guide) && /wait for (?:their |a )?reply/i.test(guide) && /mirror/i.test(guide) && /words/i.test(guide) && /(?:no|never)[^.]*booking link/i.test(guide), `${label}: teaches practical DM rules`);
    const rawSpinHtml = this.element(html, 'tpl-spin'), skeleton = this.text(rawSpinHtml);
    this.report.check(!/<p>\s*<br\s*\/?>\s*<\/p>/i.test(rawSpinHtml), `${label}: SPIN has no empty spacer paragraphs`);
    this.report.check(!/\n{3,}/.test(skeleton), `${label}: copied SPIN has no inflated blank lines`);
    const blocks = skeleton.split('\n\n'), stages = ['Situation', 'Pain', 'Implication', 'Need', 'Close'];
    this.report.check(blocks.length === stages.length && stages.every((stage, i) =>
      blocks[i].startsWith(stage + ':') && !/^\s|\s$/.test(blocks[i])),
      `${label}: five SPIN blocks have exact single blank-line separators`);
    this.report.check(/\[[^\]]+\]/.test(skeleton) && html.includes('data-copy="#tpl-spin"'), `${label}: copyable fill-in SPIN skeleton`);
    // Only substitute the owner's day/time slots, never repair missing stage labels/questions/alternatives.
    const filled = skeleton.replace(/\[[^\]]*(?:day|date)[^\]]*(?:time|clock)[^\]]*\]/gi, 'Thursday at 2pm')
      .replace(/\[[^\]]*(?:day|date)[^\]]*\]/gi, 'Thursday')
      .replace(/\[[^\]]*(?:time|clock)[^\]]*\]/gi, '2pm');
    const problems = SocialRules.spinProblems(filled);
    this.report.check(problems.length === 0, `${label}: copied SPIN skeleton with Thursday/2pm satisfies method: ${problems.join('; ')}`);
  }

  // Story: Jonathon sees writing/learning guides only on their intended built pages.
  // Asked: 2027-01-01 · Source: marketing-post-templates-0-13-2/BRIEF.md, ACCEPTANCE.md T4
  // Catches: templates leaking to unrelated pages or replacing an unbuilt page's fallback.
  scope(html, allowed, label) {
    const actual = [...html.matchAll(/\bid="(tpl-[^"]+)"/g)].map((m) => m[1]);
    this.report.check(actual.every((id) => allowed.includes(id)), `${label}: no cross-page tpl-* leakage`);
    if (!allowed.some((id) => id !== 'tpl-spin')) this.report.check(!/Write your own/i.test(HtmlUtils.stripTags(html)), `${label}: no post-template heading leakage`);
    if (!allowed.includes('tpl-spin')) this.report.check(!/Learn the SPIN method/i.test(HtmlUtils.stripTags(html)), `${label}: no SPIN heading leakage`);
  }

  run(siteRel) {
    const renderer = new SiteRenderer(this.repo.path(siteRel));
    const ids = ['sm-group-posts', 'sm-profile-posts', 'sm-scripts', 'sm-places', 'sm-strategy', 'sm-audit', 'sm-calendar', 'sm-tracker', 'mc-posts'];
    const formats = { 'sm-group-posts': ['booster', 'value'], 'sm-profile-posts': ['solution', 'results', 'offer'], 'sm-scripts': ['booking'] };
    try {
      const ctx = renderer.load(ids.map((id) => `EmpathyMap.page(${JSON.stringify({ id, built: '2027-01-01', source: 'derived', posts: (formats[id] || []).map((kind, i) => ({ id: `Z0${i + 1}`, kind, title: 'Synthetic post', text: 'Synthetic copy text.' })) })});`).join('\n'));
      const site = new ctx.EmpathySiteKit.EmpathySite(ctx.EmpathyMap, {});
      for (const id of ids) {
        const html = site.render(id), label = `template stories: ${id}`;
        const allowed = id === 'sm-scripts' ? ['tpl-spin'] : (formats[id] || []).map((f) => `tpl-${f}`);
        this.scope(html, allowed, label);
        if (id === 'sm-scripts') this.spin(html, label);
        else if (formats[id]) this.posts(html, formats[id], id === 'sm-group-posts', label);
        if (formats[id]) this.copyTargets(ctx, html, label);
      }
      const unbuilt = renderer.load();
      for (const { page, html } of renderer.pages(unbuilt)) this.scope(html, [], `unbuilt: ${page.id}`);
    } catch (error) { this.report.error(`template stories: harness/render failed: ${error.stack || error.message}`); }
  }
}

class SocialChecks {
  static ID = /^[A-Z]\d{2}$/;
  static DATE = /^\d{4}-\d{2}-\d{2}$/;
  static LINK = /\[Your sales page link\]|https?:\/\/\S+/;

  constructor(report, scanner) { this.report = report; this.scanner = scanner; this.voice = new PostChecks(report, null, scanner); }

  nonEmpty(v) { return typeof v === 'string' && v.trim().length > 0; }
  list(v) { return Array.isArray(v) ? v : []; }

  run(prefix, id, d, ctx) {
    const r = this.report;
    // The audit is owner evidence, not one of the social method/evidence pages below.
    // Its dedicated checks permit quoted examples of a booking link without permitting
    // booking links in any of the recommended actions or rewritten posts.
    if (id === 'sm-audit') return;
    const method = Spec.SOCIAL.methodPages.includes(id);
    r.check(d.source === (method ? 'method' : 'derived'), `${prefix}: source must be "${method ? 'method' : 'derived'}" (the strategy, calendar and tracker are the method; places and posts are derived from the research)`);
    const booking = SocialRules.bookingLinks(d);
    r.check(booking.length === 0, `${prefix}: no booking or scheduling links in the Social area (found ${booking.join(', ')}); suggest a time in the conversation and book the call yourself`);
    if (id === 'sm-strategy') this.plan(prefix, d);
    if (id === 'sm-places') this.places(prefix, d, ctx);
    else if (Spec.SOCIAL.kinds[id]) this.posts(prefix, id, d, ctx);
    else if (id === 'sm-calendar') this.calendar(prefix, d, ctx);
    else if (id === 'sm-tracker') this.tracker(prefix, d, ctx);
  }

  /** The cover timeline's ticks: S1..S7 in order, each with its how-to, done a boolean, doneOn a date only once done. */
  plan(prefix, d) {
    const r = this.report;
    const steps = d.plan && typeof d.plan === 'object' ? this.list(d.plan.steps) : null;
    if (!r.check(Boolean(steps), `${prefix}: requires "plan": { "steps": [...] } for the cover timeline`)) return;
    const ids = Spec.SOCIAL.plan.map((p) => p[0]);
    r.check(JSON.stringify(steps.map((x) => x && x.id)) === JSON.stringify(ids), `${prefix}.plan.steps: ids must be ${ids.join(', ')} in order`);
    steps.forEach((x, i) => {
      const sl = `${prefix}.plan.steps[${i}]`;
      if (!r.check(Boolean(x && typeof x === 'object'), `${sl}: must be an object`)) return;
      r.check(this.nonEmpty(x.text), `${sl}: text (the step's how-to for this audience) must be non-empty`);
      r.check(typeof x.done === 'boolean', `${sl}: done must be true or false (the user's tick, never guessed)`);
      r.check(x.done ? SocialChecks.DATE.test(String(x.doneOn || '')) : !x.doneOn, `${sl}: doneOn is the YYYY-MM-DD the user reported it done, and empty until then`);
      if (x && ids[i]) for (const msg of SocialRules.stepProblems(ids[i], x.text)) r.check(false, `${sl} (${ids[i]}, ${Spec.SOCIAL.plan[i][1]}): ${msg}`);
    });
    // The method block on the cover is the same 7 steps, in the same order.
    for (const b of this.list(d.blocks).filter((x) => x && x.type === 'steps')) {
      const items = this.list(b.items);
      if (!r.check(items.length === ids.length, `${prefix}: the "${b.heading}" steps block is the ${ids.length}-step timeline (found ${items.length} items)`)) continue;
      items.forEach((it, i) => { for (const msg of SocialRules.stepProblems(ids[i], `${it && it.label || ''} ${it && it.text || ''}`)) r.check(false, `${prefix} "${b.heading}" item ${i + 1} (${ids[i]}): ${msg}`); });
    }
  }

  /** With data/business.js saved, social text is ready to post: no [ ... ] placeholders, only the owner's own links, and their booking and sales page links where given. */
  ready(pl, p, facts) {
    const r = this.report;
    for (const k of ['title', 'text', 'image', 'where']) {
      const left = String(p[k] || '').match(/\[[^\[\]]+\]/g) || [];
      r.check(left.length === 0, `${pl}.${k}: data/business.js is saved, so no placeholders (found ${left.join(', ')}); fill the detail or write around it`);
    }
    const text = String(p.text || ''), own = facts.urls();
    const links = text.match(/https?:\/\/[^\s)]+/g) || [];
    r.check(links.every((u) => own.has(u.replace(/[.,!?]+$/, ''))), `${pl}: links must be the owner's own pages from data/business.js (found ${links.join(', ')})`);
    const want = { 'pre-call': 'landingUrl' }[p.kind];
    if (want && facts.url(want)) r.check(text.includes(facts.url(want)), `${pl}: a ${p.kind} carries the ${want} from data/business.js`);
    if (p.kind === 'results') r.check(p.flag === 'from your answers', `${pl}: with no placeholder left, a results post states only what the owner gave ("flag": "from your answers")`);
  }

  audienceRefs(label, refs, ctx) {
    for (const ref of ctx.checkRefs(label, refs)) {
      const q = ctx.quoteIndex.get(ref);
      this.report.check(Boolean(q && Spec.AUDIENCE_VOICES.has(q.voice)), `${label}: "${ref}" must be a buyer or prospect quote`);
    }
    return this.list(refs);
  }

  places(prefix, d, ctx) {
    const r = this.report;
    const places = d.places;
    if (!r.check(Array.isArray(places) && places.length >= 1, `${prefix}: requires a "places" array with at least 1 verified place`)) return;
    const seen = new Set();
    places.forEach((p, i) => {
      const pl = `${prefix}.places[${i}]`;
      if (!r.check(Boolean(p && typeof p === 'object'), `${pl}: must be an object`)) return;
      r.check(/^P\d{2}$/.test(p.id) && !seen.has(p.id), `${pl}: id must be a unique P01..`);
      seen.add(p.id);
      for (const k of ['name', 'platform', 'rules', 'move']) r.check(this.nonEmpty(p[k]), `${pl}: ${k} must be non-empty`);
      r.check(/^https?:\/\/\S+$/.test(String(p.url || '')), `${pl}: url must be the verified http(s) link`);
      r.check(Spec.SOCIAL.statuses.includes(p.status), `${pl}: status must be one of ${Spec.SOCIAL.statuses.join(', ')}`);
      r.check(SocialChecks.DATE.test(String(p.checked || '')), `${pl}: checked must be the YYYY-MM-DD the link and rules were verified`);
      const fits = this.list(p.fits);
      r.check(fits.length >= 1 && fits.every((k) => [...Spec.SOCIAL.kinds['sm-group-posts'], 'replies'].includes(k)), `${pl}: fits must list booster, value and/or replies`);
      const refs = this.audienceRefs(pl, p.quoteRefs, ctx);
      for (const k of ['name', 'size', 'activity', 'rules', 'move']) if (this.nonEmpty(p[k])) ctx.audit(`${pl}.${k}`, p[k], refs);
    });
  }

  posts(prefix, id, d, ctx) {
    const r = this.report;
    const kinds = Spec.SOCIAL.kinds[id];
    const posts = d.posts;
    if (!r.check(Array.isArray(posts) && posts.length >= kinds.length, `${prefix}: requires a "posts" array with at least one ${kinds.join(', ')}`)) return;
    const byId = new Map(posts.filter((p) => p && p.id).map((p) => [p.id, p]));
    r.check(byId.size === posts.length && posts.every((p) => SocialChecks.ID.test(String(p && p.id))), `${prefix}: every post needs a unique id like G01 (its anchor for the calendar)`);
    for (const k of kinds) r.check(posts.some((p) => p && p.kind === k), `${prefix}: needs at least one ${Spec.SOCIAL.labels[k]} post`);
    const hook = (p) => this.scanner.normalize(String(p && p.text || '').split('\n').find((l) => l.trim()) || '');
    for (const [what, key] of [['hook (first line)', hook], ['title', (p) => this.scanner.normalize(String(p && p.title || ''))]]) {
      const seen = new Map();
      for (const p of posts) { const k = key(p); if (k) r.check(!seen.has(k), `${prefix}: ${p.id} repeats the ${what} of ${seen.get(k)}; fresh posts use new angles and hooks`); if (k && !seen.has(k)) seen.set(k, p && p.id); }
    }
    posts.forEach((p, i) => {
      const pl = `${prefix}.posts[${i}]`;
      if (!r.check(Boolean(p && typeof p === 'object'), `${pl}: must be an object`)) return;
      r.check(kinds.includes(p.kind), `${pl}: kind must be one of ${kinds.join(', ')}`);
      for (const k of ['title', 'where', 'text']) r.check(this.nonEmpty(p[k]), `${pl}: ${k} must be non-empty`);
      r.check(p.added == null || SocialChecks.DATE.test(String(p.added)), `${pl}: added is the YYYY-MM-DD a refresh wrote it`);
      this.checkFlag(pl, p.flag);
      const refs = this.audienceRefs(pl, p.quoteRefs, ctx);
      const text = String(p.text || '');
      if (['booster', 'value', 'solution'].includes(p.kind)) r.check(refs.length >= 1, `${pl}: a ${p.kind} post is built from the research, so it cites buyer or prospect quotes in quoteRefs`);
      if (id !== 'sm-scripts') this.voice.checkVoice(pl, text);
      if (id === 'sm-profile-posts') {
        const pain = SocialRules.painLead(text);
        r.check(!pain, `${pl}: profile posts are solution-focused: lead with what you're working on, a result or the offer, not the pain (first line says "${pain}")`);
      }
      if (p.kind === 'offer') r.check(SocialRules.OFFER_CTA.test(text), `${pl}: an offer asks them to comment or message you (no booking link)`);
      if (p.kind === 'dm-opener') r.check(text.includes('?'), `${pl}: a DM opener asks a question to find what they are dealing with`);
      if (p.kind === 'booking') {
        for (const msg of SocialRules.spinProblems(text)) r.check(false, `${pl}: the booking script is SPIN (step 6): ${msg}`);
        r.check(!PostChecks.DASH.test(text) && !PostChecks.AI_TELLS.test(this.scanner.normalize(text).replace(/’/g, "'")), `${pl}: booking messages follow the voice checklist (no em-dashes or AI tells)`);
      }
      for (const k of ['title', 'text', 'image']) if (this.nonEmpty(p[k])) ctx.audit(`${pl}.${k}`, p[k], refs);
      if (id === 'sm-group-posts') {
        r.check(!/https?:\/\//.test(text), `${pl}: group posts carry no links (groups ban promotion and the platform buries link posts)`);
        r.check(this.nonEmpty(p.image), `${pl}: say which photo to use (you, or your results)`);
      }
      if (p.kind === 'booster') {
        r.check(/\?\s*$/.test(text.trim().split('\n').filter(Boolean).pop() || ''), `${pl}: a booster post ends on its true/false or one-word question`);
        const next = byId.get(p.next);
        r.check(Boolean(next && next.kind === 'value'), `${pl}: next must name the value post that follows this booster`);
      }
      if (ctx.business && ctx.business.ready()) { this.ready(pl, p, ctx.business); return; }
      if (p.kind === 'results') r.check(ConfirmMarker.extract(text).length > 0 || p.flag === 'from your answers', `${pl}: your results are yours to state: use a [${Spec.CONFIRM_LABEL}: ...] marker unless you gave them`);
      if (p.kind === 'pre-call') r.check(SocialChecks.LINK.test(text), `${pl}: ${p.kind} needs the real link or the [Your sales page link] placeholder`);
    });
  }

  checkFlag(label, flag) {
    this.report.check(Spec.VALID_FLAGS.has(flag == null ? '' : flag), `${label}: invalid flag "${flag}"`);
  }

  /** Resolves "sm-group-posts G01" against the site's post pages. */
  post(ref, pages) {
    const [pageId, id] = String(ref || '').trim().split(/\s+/);
    if (!['sm-group-posts', 'sm-profile-posts', 'sm-scripts'].includes(pageId)) return null;
    const d = pages[pageId];
    return d ? this.list(d.posts).find((p) => p && p.id === id) || null : null;
  }

  calendar(prefix, d, ctx) {
    const r = this.report;
    const days = d.calendar;
    if (!r.check(Array.isArray(days) && days.length >= 7, `${prefix}: requires a "calendar" array of at least 7 days`)) return;
    const cur = d.current == null ? '' : String(d.current);
    r.check(!cur || /^\d{4}-\d{2}$/.test(cur), `${prefix}: current must be the YYYY-MM month in progress`);
    r.check(days.filter((day) => day && String(day.date || '').slice(0, 7) >= cur).length >= 7, `${prefix}: plans at least 7 days in or after the current month ${cur}`);
    const placed = [];
    days.forEach((day, i) => {
      const dl = `${prefix}.calendar[${i}]`;
      if (!r.check(Boolean(day && SocialChecks.DATE.test(String(day.date || ''))), `${dl}: date must be YYYY-MM-DD`)) return;
      if (i > 0 && days[i - 1] && days[i - 1].date) r.check(day.date > days[i - 1].date, `${dl}: dates must go forward`);
      const agenda = this.list(day.agenda);
      r.check(agenda.length >= 1 && agenda.every((a) => this.nonEmpty(a)), `${dl}: needs an agenda for the day`);
      agenda.forEach((a, j) => ctx.audit(`${dl}.agenda[${j}]`, a, []));
      this.list(day.posts).forEach((p, j) => {
        const pl = `${dl}.posts[${j}]`;
        const post = this.post(p && p.ref, ctx.pages);
        r.check(Boolean(post), `${pl}: ref "${p && p.ref}" must link to a post on the group, profile or scripts page`);
        r.check(this.nonEmpty(p && p.where), `${pl}: where must be non-empty`);
        r.check(Boolean(p && Object.hasOwn(Spec.SOCIAL.postStatus, p.status)), `${pl}: status must be ${Object.keys(Spec.SOCIAL.postStatus).join(', ')} (scheduled until the user reports it)`);
        r.check(!(p && p.status === 'posted' && day.date >= String(d.built || '')), `${pl}: a post dated on or after the build date ${d.built} cannot be posted yet`);
        if (post) placed.push({ ref: p.ref.trim(), post, where: p.where, order: placed.length });
      });
    });
    const ahead = days.filter((day) => day && String(day.date || '').slice(0, 7) >= cur).slice(0, 7);
    for (const day of ahead) {
      const n = this.list(day.posts).filter((p) => String(p && p.ref || '').trim().startsWith('sm-profile-posts ')).length;
      r.check(n >= 1 && n <= 2, `${prefix} ${day.date}: plan 1 to 2 personal profile posts a day (found ${n})`);
    }
    for (const b of placed.filter((x) => x.post.kind === 'booster')) {
      const ref = `sm-group-posts ${b.post.next}`;
      const v = placed.find((x) => x.ref === ref && x.where === b.where && x.order > b.order);
      r.check(Boolean(v), `${prefix}: booster ${b.ref} must be followed by its value post ${ref} in the same place, later`);
    }
  }

  tracker(prefix, d, ctx) {
    const r = this.report;
    const t = d.tracker;
    if (!r.check(Boolean(t && typeof t === 'object'), `${prefix}: requires a "tracker" object`)) return;
    const count = (v) => v === null || (Number.isInteger(v) && v >= 0);
    const g = t.goal && typeof t.goal === 'object' ? t.goal : null;
    if (r.check(Boolean(g), `${prefix}: tracker.goal must be an object (null values until the user sets them)`)) {
      for (const k of ['appointmentsPerWeek', 'replyRate', 'bookingRate', 'showRate']) r.check(count(g[k] === undefined ? null : g[k]) && (k === 'appointmentsPerWeek' || g[k] == null || g[k] <= 100), `${prefix}: tracker.goal.${k} must be null or a whole number${k === 'appointmentsPerWeek' ? '' : ' from 0 to 100'}`);
    }
    r.check(t.blankRows == null || (Number.isInteger(t.blankRows) && t.blankRows >= 0 && t.blankRows <= 40), `${prefix}: tracker.blankRows must be 0 to 40`);
    this.list(t.rows).forEach((row, i) => {
      const rl = `${prefix}.tracker.rows[${i}]`;
      r.check(Boolean(this.post(row && row.ref, ctx.pages)), `${rl}: ref must link to a post`);
      r.check(SocialChecks.DATE.test(String(row && row.date || '')) && this.nonEmpty(row && row.where), `${rl}: date (YYYY-MM-DD) and where are required`);
      for (const [k] of Spec.SOCIAL.counts) r.check(count(row && row[k] === undefined ? null : row && row[k]), `${rl}: ${k} must be null or a whole number the user reported`);
    });
  }
}

/**
 * The owner interview (data/owner.js) and the three perspectives on every av-01 and bj-* page.
 * The owner's view is shown, never used as evidence; competitor lines are ca-* competitor quotes with a source URL and date.
 */
/** Website plan pages (wb-*): blurb, a browser-frame wireframe from sections[].frame, then a breakdown of each section. */
class WebsitePlanChecks {
  static IDS = ['wb-home', 'wb-results', 'wb-sales', 'wb-policies', 'wb-contact', 'wb-services', 'wb-about', 'wb-team'];
  static PARTS = ['headline', 'opener', 'cost', 'marketGap', 'betterWay', 'clarity', 'benefits', 'valueStack', 'features', 'plan', 'guarantee', 'urgency', 'faq', 'letter', 'cta', 'form'];
  static TEXT = ['name', 'what', 'why', 'says'];

  constructor(report, auditor) { this.report = report; this.auditor = auditor; }

  str(v) { return typeof v === 'string' && v.trim().length > 0; }

  run(prefix, id, d, ctx) {
    const r = this.report, pages = ctx.pages || {}, secs = Array.isArray(d && d.sections) ? d.sections : [];
    if (!r.check(Boolean(d && d.id === id), `${prefix}: data/${id}.js did not register id "${id}"`)) return;
    r.check(/^\d{4}-\d{2}-\d{2}$/.test(String(d.built || '')) && d.source === 'derived', `${prefix}: built must be YYYY-MM-DD and source "derived"`);
    r.check(this.str(d.blurb) && /^\/[a-z0-9/-]*$/.test(String(d.path || '')), `${prefix}: needs a blurb and a path starting with /`);
    r.check(secs.length > 0 && new Set(secs.map((s) => s && s.id)).size === secs.length, `${prefix}: sections must be a non-empty list with unique ids`);
    r.check(Array.isArray(d.laws) ? id === 'wb-policies' : true, `${prefix}: laws belong only on wb-policies`);
    const audit = (lbl, text, refs) => this.auditor.audit(lbl, text, { quoteIndex: ctx.quoteIndex, citedRefs: refs, fallbackSources: [], checkBannedAndStats: true });
    secs.forEach((s, i) => {
      const sl = `${prefix}.sections[${i}]`, f = s && typeof s.frame === 'object' && s.frame ? s.frame : {};
      if (!r.check(Boolean(s && typeof s === 'object') && /^[a-z0-9-]+$/.test(String(s.id || '')), `${sl}: needs an id in lowercase-hyphen form`)) return;
      for (const k of WebsitePlanChecks.TEXT) r.check(this.str(s[k]), `${sl}.${k} must be non-empty`);
      const refs = Array.isArray(s.from) ? s.from.map(String) : [];
      for (const ref of refs) r.check(/\s/.test(ref) ? ctx.quoteIndex.has(ref) : Boolean(Spec.pageById(ref)), `${sl}.from: "${ref}" must be a page id or a quote ref that resolves`);
      if (f.reuse != null) {
        const [pid, part] = String(f.reuse).split(' ');
        const saved = pages[pid];
        r.check(Boolean(saved && (part ? pid === 'wb-sales' && saved.landing && saved.landing[part] != null : saved.statement)), `${sl}.frame.reuse "${f.reuse}" must resolve to a saved statement or sales-page part`);
      }
      if (id === 'wb-sales') {
        r.check(Boolean(d.landing && typeof d.landing === 'object'), `${sl}: wb-sales requires the full landing copy object`);
        r.check(!f.reuse, `${sl}: wb-sales copy belongs in its own landing object, not a retired page reference`);
      }
      for (const c of Array.isArray(s.checklist) ? s.checklist : []) r.check(this.str(c && c.t) && [true, false, null].includes(c.have), `${sl}.checklist: each row needs t and have true, false or null`);
      const texts = [s.what, s.why, s.says, s.owner, s.rule, f.h, f.p, f.button, ...(Array.isArray(f.items) ? f.items : []).flatMap((x) => (x && typeof x === 'object' ? [x.t, x.p] : [x])),
        ...(Array.isArray(s.choices) ? s.choices : []).flatMap((x) => [x && x.t, x && x.p]), ...(Array.isArray(s.checklist) ? s.checklist : []).map((x) => x && x.p)];
      texts.filter((t) => this.str(t)).forEach((t, j) => audit(`${sl} text ${j + 1}`, t, refs.filter((x) => /\s/.test(x))));
    });
    for (const [i, l] of (Array.isArray(d.laws) ? d.laws : []).entries()) r.check(this.str(l && l.t) && this.str(l && l.p), `${prefix}.laws[${i}]: needs t and p`);
    const html = ctx.renderedHtml;
    if (html != null) {
      r.check(html.includes('class="px-panel wb-frame"') && !html.includes('Not built yet'), `${prefix}: rendered page must show the browser-frame wireframe`);
      r.check(secs.every((s) => s && html.includes(`id="wb-${s.id}"`)), `${prefix}: rendered frame must hold every section`);
      if (id === 'wb-policies') r.check(html.includes('This is not legal advice.'), `${prefix}: policy page must say it is not legal advice`);
    }
  }
}

class PerspectiveChecks {
  constructor(report, scanner) {
    this.report = report;
    this.scanner = scanner;
    this.auditor = new TextAuditor(report, scanner);
  }

  nonEmpty(v) { return typeof v === 'string' && v.trim().length > 0; }

  /** Checks data/owner.js and returns { keys: Map(key -> answer), texts: [normalized answers] }. */
  checkOwner(label, o) {
    const r = this.report;
    const info = { keys: new Map(), texts: [] };
    if (!r.check(Boolean(o && typeof o === 'object' && Array.isArray(o.answers)), `${label}: data/owner.js must call EmpathyMap.owner({...}) with an answers array`)) return info;
    r.check(this.nonEmpty(o.created) && /^\d{4}-\d{2}-\d{2}$/.test(o.created), `${label}: data/owner.js created must be YYYY-MM-DD`);
    const got = o.answers.map((a) => a && a.key);
    r.check(JSON.stringify(got) === JSON.stringify(Spec.OWNER_KEYS), `${label}: data/owner.js answers must be the ${Spec.OWNER_KEYS.length} interview keys in order [${Spec.OWNER_KEYS.join(', ')}] (found [${got.join(', ')}])`);
    for (const a of o.answers) {
      if (!a || typeof a !== 'object') continue;
      const where = `${label}: data/owner.js answer "${a.key}"`;
      r.check(this.nonEmpty(a.question), `${where}: question must be non-empty`);
      r.check(a.skipped === true || this.nonEmpty(a.answer), `${where}: answer must be non-empty unless skipped is true`);
      r.check(!(a.skipped === true && this.nonEmpty(a.answer)), `${where}: a skipped answer must be empty`);
      info.keys.set(a.key, a);
      if (this.nonEmpty(a.answer)) info.texts.push(this.scanner.normalize(a.answer));
    }
    return info;
  }

  /** OWNER.md mirrors every saved answer, labelled as the owner's view. */
  checkOwnerMirror(label, md, info) {
    const r = this.report;
    if (!r.check(md != null, `${label}: OWNER.md is missing (the plain-text mirror of data/owner.js)`)) return;
    const flat = QuoteFingerprint.normalizeText(md);
    r.check(/owner's view, not evidence/i.test(md), `${label}: OWNER.md must say the answers are the owner's view, not evidence`);
    for (const [key, a] of info.keys) {
      if (this.nonEmpty(a.answer)) r.check(flat.includes(QuoteFingerprint.normalizeText(a.answer)), `${label}: OWNER.md is stale: it does not contain the "${key}" answer (regenerate it from data/owner.js)`);
    }
  }

  isCompetitorQuote(ref, quoteIndex) {
    const q = quoteIndex.get(String(ref || '').trim());
    const meta = q && Spec.pageById(q.pageId);
    return Boolean(q && meta && meta.area === 'ca' && q.voice === 'competitor' && /^https?:\/\//.test(String(q.url || '')) && this.nonEmpty(q.date));
  }

  /** Checks ownerView, competitorView and confirmation on one av-01 or bj-* page. */
  checkPage(prefix, d, ctx) {
    const r = this.report;
    const { quoteIndex, owner, pagePool } = ctx;
    const ownerTexts = owner ? owner.texts : [];

    const ov = d.ownerView;
    let ownerSaid = false;
    if (r.check(Boolean(ov && typeof ov === 'object' && this.nonEmpty(ov.text)), `${prefix}: ownerView.text must be non-empty (What you said, from data/owner.js)`)) {
      const keys = Array.isArray(ov.answerKeys) ? ov.answerKeys : [];
      r.check(keys.length >= 1, `${prefix}: ownerView.answerKeys must list at least one owner interview key`);
      for (const k of keys) {
        const ok = Boolean(owner && owner.keys.has(k));
        r.check(ok, `${prefix}: ownerView answerKey "${k}" is not in data/owner.js`);
        if (ok && this.nonEmpty(owner.keys.get(k).answer)) ownerSaid = true;
      }
      r.check(ov.quoteRefs == null && !new RegExp(TextAuditor.INLINE_REF.source).test(ov.text), `${prefix}: ownerView is the owner's view, never evidence: it must not cite quotes`);
      this.auditor.audit(`${prefix}.ownerView`, ov.text, { quoteIndex, citedRefs: [], fallbackSources: ownerTexts, checkBannedAndStats: false });
    }

    const conf = d.confirmation && typeof d.confirmation === 'object' ? d.confirmation : {};
    const cv = d.competitorView;
    const compVerdict = conf.competitors && conf.competitors.verdict;
    let compRefs = [];
    if (r.check(Boolean(cv && typeof cv === 'object' && this.nonEmpty(cv.text)), `${prefix}: competitorView.text must be non-empty (What your competitors say)`)) {
      if (r.check(Array.isArray(cv.quoteRefs), `${prefix}: competitorView.quoteRefs must be an array`)) {
        for (const ref of cv.quoteRefs) {
          r.check(this.isCompetitorQuote(ref, quoteIndex), `${prefix}: competitorView quoteRef "${ref}" must be a competitor-voice quote on a ca-* page with a source URL and date`);
        }
        compRefs = cv.quoteRefs.filter((ref) => quoteIndex.has(String(ref).trim()));
        r.check(cv.quoteRefs.length >= 1 || compVerdict === 'silent', `${prefix}: competitorView needs at least one ca-* competitor quote unless confirmation.competitors.verdict is "silent"`);
        r.check(!(compVerdict === 'silent' && cv.quoteRefs.length), `${prefix}: confirmation.competitors.verdict "silent" means no competitor quote addresses this page, so competitorView.quoteRefs must be empty`);
      }
      const inline = [...String(cv.text).matchAll(TextAuditor.INLINE_REF)].map((m) => `${m[1]} ${m[2]}`);
      for (const ref of inline) r.check(this.isCompetitorQuote(ref, quoteIndex), `${prefix}: competitorView cites "(${ref})", which is not a ca-* competitor quote`);
      this.checkFlagValue(`${prefix}.competitorView`, cv.flag);
      this.auditor.audit(`${prefix}.competitorView`, cv.text, { quoteIndex, citedRefs: compRefs, fallbackSources: [], checkBannedAndStats: false });
    }

    for (const kind of ['competitors', 'owner']) {
      const v = conf[kind];
      const where = `${prefix}: confirmation.${kind}`;
      if (!r.check(Boolean(v && typeof v === 'object'), `${where} must be an object with verdict and text`)) continue;
      r.check(Object.prototype.hasOwnProperty.call(Spec.VERDICTS[kind], v.verdict), `${where}.verdict must be one of [${Object.keys(Spec.VERDICTS[kind]).join(', ')}] (found "${v.verdict}")`);
      if (r.check(this.nonEmpty(v.text), `${where}.text must be non-empty`)) {
        this.auditor.audit(`${where}`, v.text, { quoteIndex, citedRefs: [...pagePool, ...compRefs], fallbackSources: ownerTexts, checkBannedAndStats: false });
      }
    }
    const ownVerdict = conf.owner && conf.owner.verdict;
    if (ov && typeof ov === 'object') {
      r.check(ownerSaid || ownVerdict === 'not-said', `${prefix}: every owner answer behind ownerView was skipped, so confirmation.owner.verdict must be "not-said"`);
      r.check(!(ownerSaid && ownVerdict === 'not-said'), `${prefix}: the owner answered ${JSON.stringify(ov.answerKeys)}, so confirmation.owner.verdict cannot be "not-said"`);
    }
  }

  checkFlagValue(where, flag) {
    const v = flag == null ? '' : flag;
    this.report.check(Spec.VALID_FLAGS.has(v), `${where}: invalid flag "${v}"`);
  }

  /** The rendered page shows the three perspectives and the confirmation read in order, with the owner's view labelled as such. */
  checkRendered(prefix, html, d) {
    const r = this.report;
    const flat = HtmlUtils.collapse(html);
    const pos = Spec.PERSPECTIVE_HEADINGS.map((h) => flat.indexOf(h));
    r.check(pos.every((p, i) => p !== -1 && (i === 0 || p > pos[i - 1])), `${prefix}: rendered page must show ${Spec.PERSPECTIVE_HEADINGS.map((h) => `"${h}"`).join(', ')} in that order`);
    r.check(html.includes('<div class="rp-col you"><h3>What you said'), `${prefix}: rendered page must keep the owner's view in its own "What you said" column`);
    // 0.10.0 layout: the three perspectives sit side by side, then the audience quotes follow as "The evidence".
    const ev = flat.indexOf('The evidence');
    r.check(ev === -1 || ev > pos[1], `${prefix}: the audience evidence must follow Your audience says`);
    const c = d.confirmation || {};
    for (const kind of ['competitors', 'owner']) {
      const label = c[kind] && Spec.VERDICTS[kind][c[kind].verdict];
      if (label) r.check(flat.includes(label), `${prefix}: rendered confirmation read must show "${label}"`);
    }
  }
}

class PageDataChecks {
  constructor(report, scanner) {
    this.report = report;
    this.scanner = scanner;
    this.auditor = new TextAuditor(report, scanner);
  }

  nonEmpty(v) { return typeof v === 'string' && v.trim().length > 0; }
  isHttpUrl(v) { return typeof v === 'string' && /^https?:\/\/\S+$/i.test(v.trim()); }

  exactArray(got, want) {
    return Array.isArray(got) && got.length === want.length && want.every((w, i) => got[i] === w);
  }

  checkFlag(itemLabel, flag) {
    const val = flag == null ? '' : flag;
    this.report.check(typeof val === 'string' && Spec.VALID_FLAGS.has(val), `${itemLabel}: invalid flag "${val}"`);
    return val;
  }

  checkRefs(itemLabel, refs, quoteIndex) {
    const r = this.report;
    if (refs == null) return [];
    if (!r.check(Array.isArray(refs), `${itemLabel}: quoteRefs must be an array`)) return [];
    const valid = [];
    for (const ref of refs) {
      const ok = typeof ref === 'string' && quoteIndex.has(ref.trim());
      r.check(ok, `${itemLabel}: quoteRef "${ref}" does not resolve to any quote`);
      if (ok) valid.push(ref.trim());
    }
    return valid;
  }

  buildQuoteIndex(pages, label) {
    const r = this.report;
    const index = new Map();
    for (const [pageId, d] of Object.entries(pages || {})) {
      if (!d || typeof d !== 'object') continue;
      if (d.quotes == null) continue;
      if (!r.check(Array.isArray(d.quotes), `${label}: ${pageId} quotes must be an array`)) continue;
      const seenLocal = new Set();
      for (const q of d.quotes) {
        const qLabel = `${label}: ${pageId} quote ${q && q.id || '?'}`;
        if (!r.check(Boolean(q && typeof q === 'object'), `${qLabel}: must be an object`)) continue;
        r.check(typeof q.id === 'string' && /^Q\d{2,}$/.test(q.id), `${qLabel}: id must match Q01..`);
        r.check(!seenLocal.has(q.id), `${qLabel}: duplicate quote id "${q.id}" on page ${pageId}`);
        seenLocal.add(q.id);
        r.check(this.nonEmpty(q.text), `${qLabel}: text must be non-empty`);
        r.check(this.isHttpUrl(q.url), `${qLabel}: url must be http(s)`);
        r.check(this.nonEmpty(q.platform), `${qLabel}: platform must be non-empty`);
        r.check(this.nonEmpty(q.date), `${qLabel}: date must be non-empty`);
        const meta = Spec.pageById(pageId);
        const allowed = Spec.voicesForArea(meta ? meta.area : '');
        r.check(typeof q.voice === 'string' && allowed.has(q.voice),
          `${qLabel}: voice must be one of [${[...allowed].join(', ')}] on this page (found "${q.voice}"); journalist narration, editorials and vendor or consultant advice are not buyer voice, so drop the quote`);
        if (r.check(typeof q.fingerprint === 'string' && QuoteFingerprint.PATTERN.test(q.fingerprint),
          `${qLabel}: fingerprint missing or malformed (re-verify the quote live, then run: node template-src/fingerprint.mjs --stamp <site-dir> ${pageId} ${q.id})`)) {
          r.check(QuoteFingerprint.matches(q),
            `${qLabel}: fingerprint mismatch: quote text or url changed after it was verified live (re-open the source, restore the exact words, or re-verify and re-stamp)`);
        }
        index.set(`${pageId} ${q.id}`, Object.assign({ pageId }, q));
      }
    }
    return index;
  }

  checkOverview(label, data) {
    const r = this.report;
    if (!r.check(Boolean(data && typeof data === 'object'), `${label}: data/map.js did not register overviewData`)) return;
    for (const k of ['audience', 'business', 'industry', 'offer', 'created', 'intro', 'method']) {
      r.check(this.nonEmpty(data[k]), `${label}: data/map.js "${k}" must be non-empty`);
    }
    r.check(Boolean(data.areas && this.nonEmpty(data.areas.bj) && this.nonEmpty(data.areas.ca)), `${label}: data/map.js areas.bj and areas.ca must be non-empty`);
    if (data.gaps != null) {
      r.check(Array.isArray(data.gaps) && data.gaps.every((g) => this.nonEmpty(g)), `${label}: data/map.js gaps must be an array of non-empty strings`);
    }
  }

  checkMarketingOverview(label, data, quoteIndex) {
    const r = this.report;
    if (!r.check(Boolean(data && typeof data === 'object'), `${label}: data/marketing.js did not register marketingData`)) return { answerKeys: new Set(), answerTexts: [] };
    r.check(data.source === 'map' || data.source === 'answers', `${label}: data/marketing.js source must be "map" or "answers"`);
    for (const k of ['business', 'audience', 'industry', 'offer', 'contact', 'created']) {
      r.check(this.nonEmpty(data[k]), `${label}: data/marketing.js "${k}" must be non-empty`);
    }
    r.check(Boolean(data.areas && this.nonEmpty(data.areas.copy)), `${label}: data/marketing.js areas.copy must be non-empty`);

    const answerKeys = new Set();
    const answerTexts = [];
    if (data.source === 'answers') {
      r.check(Array.isArray(data.answers) && data.answers.length > 0, `${label}: data/marketing.js answers must be non-empty in interview mode`);
    }
    if (Array.isArray(data.answers)) {
      for (const a of data.answers) {
        if (!a || typeof a !== 'object') continue;
        if (this.nonEmpty(a.key)) answerKeys.add(a.key);
        if (this.nonEmpty(a.answer)) answerTexts.push(this.scanner.normalize(a.answer));
      }
    }

    const allRefs = [...quoteIndex.keys()];
    const auditOpts = { quoteIndex, citedRefs: allRefs, fallbackSources: answerTexts, checkBannedAndStats: true };
    for (const k of ['business', 'audience', 'industry', 'offer', 'contact']) {
      if (this.nonEmpty(data[k])) this.auditor.audit(`${label}: marketing.${k}`, data[k], auditOpts);
    }
    if (data.areas) {
      if (this.nonEmpty(data.areas.copy)) this.auditor.audit(`${label}: marketing.areas.copy`, data.areas.copy, auditOpts);
    }
    return { answerKeys, answerTexts };
  }

  checkPage(pageMeta, d, ctx) {
    const r = this.report;
    const { label, quoteIndex, answerKeys: validAnswerKeys, answerTexts, renderedHtml, marketing } = ctx;
    const id = pageMeta.id;
    const prefix = `${label}: ${id}`;
    const isAudit = id === 'sm-audit';
    const isMarketingArea = pageMeta.area === 'copy' || pageMeta.area === 'social' || pageMeta.area === 'email';

    if (!r.check(Boolean(d && d.id === id), `${prefix}: data/${id}.js did not register id "${id}"`)) return;
    r.check(this.nonEmpty(d.built) && /^\d{4}-\d{2}-\d{2}$/.test(d.built), `${prefix}: built must be YYYY-MM-DD (found "${d.built}")`);
    r.check(Spec.VALID_SOURCES.has(d.source), `${prefix}: source must be research | answers | derived | method | audit (found "${d.source}")`);
    r.check(d.source !== 'audit' || isAudit, `${prefix}: source "audit" is only for sm-audit`);
    r.check(d.source !== 'method' || [...Spec.SOCIAL.methodPages, 'em-overview'].includes(id), `${prefix}: source "method" is only for ${[...Spec.SOCIAL.methodPages, 'em-overview'].join(', ')}`);

    const stmt = d.statement;
    const stmtOk = isAudit ? false : r.check(Boolean(stmt && typeof stmt === 'object' && this.nonEmpty(stmt.text)), `${prefix}: statement.text must be non-empty`);
    const stmtFlag = stmt && typeof stmt === 'object' ? this.checkFlag(`${prefix}.statement`, stmt.flag) : '';

    const ownQuotes = Array.isArray(d.quotes) ? d.quotes : [];
    const ownRefs = ownQuotes.filter((q) => q && q.id).map((q) => `${id} ${q.id}`);
    const pageQuoteRefs = this.checkRefs(prefix, d.quoteRefs, quoteIndex);
    const pagePool = [...new Set([...ownRefs, ...pageQuoteRefs])];

    const answerKeys = Array.isArray(d.answerKeys) ? d.answerKeys : [];
    if (d.answerKeys != null) {
      r.check(Array.isArray(d.answerKeys), `${prefix}: answerKeys must be an array`);
      for (const k of answerKeys) {
        r.check(this.nonEmpty(k), `${prefix}: answerKeys entries must be non-empty strings`);
        if (validAnswerKeys && validAnswerKeys.size > 0) {
          r.check(validAnswerKeys.has(k), `${prefix}: answerKey "${k}" not found in data/marketing.js answers`);
        }
      }
    }

    if (d.source === 'answers') {
      r.check(answerKeys.length >= 1 || stmtFlag === 'unproven', `${prefix}: source "answers" requires >=1 answerKey or statement.flag "unproven"`);
    } else if (d.source !== 'method' && d.source !== 'audit') {
      r.check(ownQuotes.length + pageQuoteRefs.length >= 1 || stmtFlag === 'unproven', `${prefix}: requires quotes.length + quoteRefs.length >= 1 unless statement.flag is "unproven"`);
    }

    const fallbackSources = d.source === 'answers' ? answerTexts : [];
    if (stmtOk) {
      this.auditor.audit(`${prefix}.statement`, stmt.text, {
        quoteIndex, citedRefs: pagePool, fallbackSources, checkBannedAndStats: isMarketingArea
      });
    }

    // Explore: 1-3 items (audit pages have their own sections instead of generic Ideas.)
    if (!isAudit) {
      const explore = d.explore;
      if (r.check(Array.isArray(explore) && explore.length >= 1 && explore.length <= 3, `${prefix}: explore must have 1 to 3 items (found ${Array.isArray(explore) ? explore.length : 'none'})`)) {
        explore.forEach((item, i) => {
          const eLabel = `${prefix}.explore[${i}]`;
          if (!r.check(Boolean(item && typeof item === 'object' && this.nonEmpty(item.text)), `${eLabel}: text must be non-empty`)) return;
          const itemRefs = this.checkRefs(eLabel, item.quoteRefs, quoteIndex);
          this.auditor.audit(eLabel, item.text, {
            quoteIndex, citedRefs: [...pagePool, ...itemRefs], fallbackSources, checkBannedAndStats: isMarketingArea
          });
        });
      }
    }

    // Blocks
    const blocks = d.blocks == null ? [] : d.blocks;
    if (r.check(Array.isArray(blocks), `${prefix}: blocks must be an array`)) {
      blocks.forEach((b, i) => this.checkBlock(`${prefix}.blocks[${i}]`, b, {
        quoteIndex, pagePool, fallbackSources, checkBannedAndStats: isMarketingArea
      }));
    }

    // Notes
    if (d.notes != null && r.check(Array.isArray(d.notes), `${prefix}: notes must be an array`)) {
      d.notes.forEach((n, i) => {
        const nLabel = `${prefix}.notes[${i}]`;
        if (r.check(this.nonEmpty(n), `${nLabel}: must be a non-empty string`)) {
          this.auditor.audit(nLabel, n, {
            quoteIndex, citedRefs: pagePool, fallbackSources, checkBannedAndStats: isMarketingArea
          });
        }
      });
    }

    // The three perspectives on av-01 and bj-* pages, whenever the map has an owner interview (or the page carries any of them).
    if (Spec.PERSPECTIVE_AREAS.includes(pageMeta.area) && (ctx.owner || d.ownerView || d.competitorView || d.confirmation)) {
      const pc = new PerspectiveChecks(r, this.scanner);
      pc.checkPage(prefix, d, { quoteIndex, owner: ctx.owner, pagePool });
      if (renderedHtml) pc.checkRendered(prefix, renderedHtml, d);
    }

    // Section 4 per-page required structures
    this.checkRequiredStructure(id, d, {
      prefix, blocks, ownQuotes, quoteIndex, pagePool, fallbackSources, isMarketingArea,
      statedTexts: ctx.statedTexts || [], marketing, pages: ctx.pages, business: ctx.business
    });

    // Rendered page checks (A3)
    if (renderedHtml) {
      r.check(!renderedHtml.includes('Not built yet'), `${prefix}: built page still renders "Not built yet"`);
      if (!isAudit) {
        // The Social strategy page (approved Dec 31 2026 mockup) tags its idea "Idea worth testing: not proven yet".
        const ideas = id === 'sm-strategy' ? 'worth testing: not proven yet' : 'Ideas worth testing';
        r.check(renderedHtml.includes(ideas), `${prefix}: rendered page must show "${ideas}"`);
        if (id !== 'sm-strategy') r.check(renderedHtml.includes('Not proven yet.'), `${prefix}: rendered page must label the ideas section "Not proven yet."`);
        const flat = HtmlUtils.collapse(renderedHtml);
        const qPos = flat.indexOf(HtmlUtils.collapse(HtmlUtils.escape(pageMeta.question)));
        const sPos = stmtOk ? flat.indexOf(HtmlUtils.collapse(HtmlUtils.escape(stmt.text))) : -1;
        const evPos = flat.indexOf('The evidence') !== -1 ? flat.indexOf('The evidence') : flat.indexOf('From your answers');
        const exPos = flat.indexOf(ideas);
        if (qPos !== -1 && sPos !== -1 && exPos !== -1) {
          r.check(qPos < sPos && sPos < exPos, `${prefix}: render order must be question -> statement -> Ideas worth testing`);
          if (evPos !== -1) {
            r.check(sPos < evPos && evPos < exPos, `${prefix}: render order must place evidence between statement and Ideas worth testing`);
          }
        }
      }
      if (id === 'wb-sales') r.check(renderedHtml.includes('class="px-panel wb-frame"'), `${prefix}: sales page must render inside wb-frame`);
    }
  }

  checkBlock(bLabel, b, ctx) {
    const r = this.report;
    const { quoteIndex, pagePool, fallbackSources, checkBannedAndStats } = ctx;
    if (!r.check(Boolean(b && typeof b === 'object'), `${bLabel}: block must be an object`)) return;
    if (!r.check(Spec.VALID_BLOCK_TYPES.has(b.type), `${bLabel}: invalid block type "${b.type}"`)) return;
    this.checkFlag(bLabel, b.flag);

    const audit = (lbl, txt, itemRefs) => this.auditor.audit(lbl, txt, {
      quoteIndex, citedRefs: [...pagePool, ...(itemRefs || [])], fallbackSources, checkBannedAndStats
    });

    if (b.heading != null && b.heading !== '') {
      r.check(this.nonEmpty(b.heading), `${bLabel}: heading must be a string`);
    }

    if (b.type === 'text') {
      if (r.check(this.nonEmpty(b.text), `${bLabel}: text block must have non-empty text`)) {
        audit(bLabel, b.text, []);
      }
    } else if (b.type === 'fields') {
      if (!r.check(Array.isArray(b.items) && b.items.length > 0, `${bLabel}: fields block needs non-empty items`)) return;
      b.items.forEach((it, i) => {
        const iLabel = `${bLabel}.items[${i}]`;
        if (!r.check(Boolean(it && typeof it === 'object'), `${iLabel}: must be an object`)) return;
        r.check(this.nonEmpty(it.label), `${iLabel}: label must be non-empty`);
        this.checkFlag(iLabel, it.flag);
        const refs = this.checkRefs(iLabel, it.quoteRefs, quoteIndex);
        if (r.check(this.nonEmpty(it.text), `${iLabel}: text must be non-empty`)) audit(iLabel, it.text, refs);
      });
    } else if (b.type === 'list') {
      if (!r.check(Array.isArray(b.items) && b.items.length > 0, `${bLabel}: list block needs non-empty items`)) return;
      b.items.forEach((it, i) => {
        const iLabel = `${bLabel}.items[${i}]`;
        if (!r.check(Boolean(it && typeof it === 'object'), `${iLabel}: must be an object`)) return;
        this.checkFlag(iLabel, it.flag);
        const refs = this.checkRefs(iLabel, it.quoteRefs, quoteIndex);
        if (r.check(this.nonEmpty(it.text), `${iLabel}: text must be non-empty`)) audit(iLabel, it.text, refs);
      });
    } else if (b.type === 'cards') {
      if (!r.check(Array.isArray(b.items) && b.items.length > 0, `${bLabel}: cards block needs non-empty items`)) return;
      b.items.forEach((it, i) => {
        const iLabel = `${bLabel}.items[${i}]`;
        if (!r.check(Boolean(it && typeof it === 'object'), `${iLabel}: must be an object`)) return;
        r.check(this.nonEmpty(it.title), `${iLabel}: title must be non-empty`);
        this.checkFlag(iLabel, it.flag);
        const refs = this.checkRefs(iLabel, it.quoteRefs, quoteIndex);
        if (r.check(this.nonEmpty(it.body), `${iLabel}: body must be non-empty`)) audit(`${iLabel}.body`, it.body, refs);
        if (this.nonEmpty(it.title)) audit(`${iLabel}.title`, it.title, refs);
        if (this.nonEmpty(it.meta)) audit(`${iLabel}.meta`, it.meta, refs);
        if (it.links != null && r.check(Array.isArray(it.links), `${iLabel}: links must be an array`)) {
          it.links.forEach((lnk, j) => {
            const lLabel = `${iLabel}.links[${j}]`;
            r.check(Boolean(lnk && this.nonEmpty(lnk.label) && this.isHttpUrl(lnk.url)), `${lLabel}: link needs non-empty label and http(s) url`);
          });
        }
      });
    } else if (b.type === 'steps') {
      if (!r.check(Array.isArray(b.items) && b.items.length > 0, `${bLabel}: steps block needs non-empty items`)) return;
      b.items.forEach((it, i) => {
        const iLabel = `${bLabel}.items[${i}]`;
        if (!r.check(Boolean(it && typeof it === 'object'), `${iLabel}: must be an object`)) return;
        r.check(this.nonEmpty(it.label), `${iLabel}: label must be non-empty`);
        this.checkFlag(iLabel, it.flag);
        const refs = this.checkRefs(iLabel, it.quoteRefs, quoteIndex);
        if (it.url != null && it.url !== '') {
          r.check(this.isHttpUrl(it.url), `${iLabel}: step url must be http(s)`);
        }
        if (r.check(this.nonEmpty(it.text), `${iLabel}: text must be non-empty`)) audit(iLabel, it.text, refs);
      });
    } else if (b.type === 'table') {
      const colsOk = r.check(Array.isArray(b.columns) && b.columns.length > 0 && b.columns.every((c) => this.nonEmpty(c)), `${bLabel}: table needs non-empty columns`);
      if (!r.check(Array.isArray(b.rows) && b.rows.length > 0, `${bLabel}: table needs non-empty rows`)) return;
      b.rows.forEach((row, ri) => {
        const rLabel = `${bLabel}.rows[${ri}]`;
        if (!r.check(Array.isArray(row) && (!colsOk || row.length === b.columns.length), `${rLabel}: row length must match columns`)) return;
        row.forEach((cell, ci) => {
          const cLabel = `${rLabel}[${ci}]`;
          if (r.check(this.nonEmpty(cell), `${cLabel}: table cell must be non-empty`)) audit(cLabel, cell, []);
        });
      });
    }
  }

  findBlock(blocks, type, heading) {
    return blocks.find((b) => b && b.type === type && (heading === undefined || b.heading === heading)) || null;
  }

  checkRequiredStructure(id, d, ctx) {
    const r = this.report;
    const { prefix, blocks, ownQuotes, quoteIndex, pagePool, fallbackSources, statedTexts, marketing, business } = ctx;

    if (id === Spec.AVATAR_ID) {
      new AvatarChecks(r, this.scanner).run(prefix, d, blocks, quoteIndex);
    } else if (id === 'bj-01') {
      const fb = blocks.find((b) => b.type === 'fields' && this.exactArray((b.items || []).map((i) => i && i.label), ['Demographic', 'Geographic', 'Psychographic', 'Financial']));
      r.check(Boolean(fb), `${prefix}: requires fields block with exact labels [Demographic, Geographic, Psychographic, Financial]`);
    } else if (id === 'bj-06') {
      const fb = blocks.find((b) => b.type === 'fields' && this.exactArray((b.items || []).map((i) => i && i.label), ['How it feels', 'How long stuck']));
      r.check(Boolean(fb), `${prefix}: requires fields block with exact labels ["How it feels", "How long stuck"]`);
    } else if (id === 'bj-07') {
      r.check(ownQuotes.length >= 1, `${prefix}: requires >=1 own quote (urgency in their words)`);
    } else if (id === 'bj-08') {
      const fb = blocks.find((b) => b.type === 'fields' && this.exactArray((b.items || []).map((i) => i && i.label), ['In 6 months', 'In 6 years']));
      r.check(Boolean(fb), `${prefix}: requires fields block with exact labels ["In 6 months", "In 6 years"]`);
    } else if (id === 'ca-01') {
      const cb = this.findBlock(blocks, 'cards', 'Competitors');
      if (r.check(Boolean(cb && Array.isArray(cb.items) && cb.items.length >= 2), `${prefix}: requires cards block heading "Competitors" with >=2 real competitors`)) {
        cb.items.forEach((c, i) => {
          r.check(Array.isArray(c.links) && c.links.length >= 1 && c.links.every((l) => l && this.isHttpUrl(l.url)), `${prefix}.Competitors[${i}]: needs >=1 http(s) link`);
        });
      }
    } else if (id === 'ca-02') {
      const tb = blocks.find((b) => b.type === 'table' && this.exactArray(b.columns, ['Competitor', 'Stage', 'What they post', 'Source']));
      r.check(Boolean(tb), `${prefix}: requires table block with exact columns [Competitor, Stage, What they post, Source]`);
    } else if (id === 'ca-04') {
      const listBlocks = blocks.filter((b) => b.type === 'list');
      const hasNoAdsNote = Array.isArray(d.notes) && d.notes.some((n) => /No active ads found on \d{4}-\d{2}-\d{2}/i.test(n) && /https?:\/\//i.test(n));
      r.check(listBlocks.length > 0 || hasNoAdsNote, `${prefix}: requires a STAGES-tagged list block (or "No active ads found on YYYY-MM-DD" + library URL in notes)`);
      for (const lb of listBlocks) {
        (lb.items || []).forEach((it, i) => {
          r.check(Spec.STAGES.includes(it && it.tag), `${prefix}.list[${i}]: tag "${it && it.tag}" must be one of STAGES`);
        });
      }
    } else if (id === 'ca-06') {
      const stepBlocks = blocks.filter((b) => b.type === 'steps');
      r.check(stepBlocks.length >= 1, `${prefix}: requires at least one steps block per competitor`);
      stepBlocks.forEach((sb, idx) => {
        r.check(this.nonEmpty(sb.heading), `${prefix}.steps[${idx}]: heading must be competitor name`);
        const labels = (sb.items || []).map((i) => i && i.label);
        r.check(this.exactArray(labels, ['Ad', 'Page', 'Opt-in', 'Follow-up', 'Offer']), `${prefix}.steps[${idx}](${sb.heading || '?'}): labels must be exact [Ad, Page, Opt-in, Follow-up, Offer]`);
        (sb.items || []).forEach((it, j) => {
          if (it && typeof it.text === 'string' && /^Not found:/i.test(it.text.trim())) {
            r.check(/^Not found:\s*\S/i.test(it.text.trim()), `${prefix}.steps[${idx}].items[${j}]: "Not found:" step must state why`);
            r.check(it.flag === 'unproven', `${prefix}.steps[${idx}].items[${j}]: "Not found:" step must have flag "unproven"`);
          }
        });
      });
    } else if (id === 'ca-07') {
      const cb = this.findBlock(blocks, 'cards');
      if (r.check(Boolean(cb && Array.isArray(cb.items) && cb.items.length >= 1), `${prefix}: requires a cards block with >=1 media item`)) {
        cb.items.forEach((c, i) => {
          r.check(Array.isArray(c.links) && c.links.length >= 1 && c.links.every((l) => l && this.isHttpUrl(l.url)), `${prefix}.media[${i}]: needs >=1 http(s) link`);
          r.check(this.nonEmpty(c.body), `${prefix}.media[${i}]: needs a non-empty description`);
        });
      }
    } else if (id === 'of-01') {
      const fb = blocks.find((b) => b.type === 'fields' && this.exactArray((b.items || []).map((i) => i && i.label), ['Offer', 'Mechanism', 'How it works']));
      r.check(Boolean(fb), `${prefix}: requires fields block with exact labels [Offer, Mechanism, How it works]`);
      const domino = this.findBlock(blocks, 'text', 'Big Domino');
      r.check(Boolean(domino && this.nonEmpty(domino.text)), `${prefix}: requires text block heading "Big Domino"`);
    } else if (id === 'of-02') {
      const vars = this.findBlock(blocks, 'fields', 'Headline variables');
      r.check(Boolean(vars && this.exactArray((vars.items || []).map((i) => i && i.label), Spec.HEADLINE_VARS)), `${prefix}: requires fields block "Headline variables" with all 12 exact labels`);

      const hl = this.findBlock(blocks, 'list', 'Headlines');
      if (r.check(Boolean(hl && Array.isArray(hl.items) && hl.items.length >= 8 && hl.items.length <= 10), `${prefix}: requires list block "Headlines" with 8-10 items`)) {
        const tags = hl.items.map((i) => String((i && i.tag) || '').toLowerCase());
        r.check(tags.every((t) => t === 'hot' || t === 'warm' || t === 'cold'), `${prefix}: every headline tag must be hot | warm | cold`);
        r.check(tags.includes('hot') && tags.includes('warm') && tags.includes('cold'), `${prefix}: Headlines must include all three tags (hot, warm, cold)`);
      }

      const ben = this.findBlock(blocks, 'list', 'Benefits');
      r.check(Boolean(ben && Array.isArray(ben.items) && ben.items.length >= 3), `${prefix}: requires list block "Benefits" with >=3 items`);

      const ctas = this.findBlock(blocks, 'list', 'Calls to action');
      r.check(Boolean(ctas && Array.isArray(ctas.items) && ctas.items.length >= 3), `${prefix}: requires list block "Calls to action" with >=3 items`);
    } else if (id === 'of-03') {
      const cb = this.findBlock(blocks, 'cards');
      const titles = cb && Array.isArray(cb.items) ? cb.items.map((i) => i && i.title) : [];
      r.check(
        this.exactArray(titles, ['1. Offer drop', '2. Value drop', '3. Qualification question']),
        `${prefix}: requires cards block with exact 3 titles ["1. Offer drop", "2. Value drop", "3. Qualification question"]`
      );
    } else if (Spec.SLOTS[id]) {
      const slotsBlock = this.findBlock(blocks, 'fields', 'Slots');
      const want = Spec.SLOTS[id];
      const got = slotsBlock && Array.isArray(slotsBlock.items) ? slotsBlock.items.map((i) => i && i.label) : [];
      const sameSet = got.length === want.length && new Set(got).size === want.length && want.every((w) => got.includes(w));
      r.check(Boolean(slotsBlock && sameSet), `${prefix}: requires fields block "Slots" with exact labels [${want.join(', ')}]`);
      if (id === 'mc-cta') {
        const sb = this.findBlock(blocks, 'steps');
        r.check(Boolean(sb && Array.isArray(sb.items) && sb.items.length === 3), `${prefix}: requires a steps block with exact 3 steps`);
      }
    } else if (id === 'mc-journey') {
      const fieldBlocks = blocks.filter((b) => b.type === 'fields');
      const headings = fieldBlocks.map((b) => b.heading);
      r.check(this.exactArray(headings, Spec.STAGES), `${prefix}: requires 5 fields blocks with headings = STAGES in exact order (found [${headings.join(', ')}])`);
      fieldBlocks.forEach((fb, idx) => {
        const labels = (fb.items || []).map((i) => i && i.label);
        r.check(this.exactArray(labels, Spec.JOURNEY_LABELS), `${prefix}.stage[${idx}](${fb.heading || '?'}): labels must be exact [${Spec.JOURNEY_LABELS.join(', ')}]`);
      });
    } else if (id === 'mc-story-ads') {
      const slice = this.findBlock(blocks, 'fields', 'The slice');
      r.check(
        Boolean(slice && this.exactArray((slice.items || []).map((i) => i && i.label), ['Focused slice', 'Low-risk ask', 'Honest exchange'])),
        `${prefix}: requires fields block "The slice" with exact labels [Focused slice, Low-risk ask, Honest exchange]`
      );
      const cardBlocks = blocks.filter((b) => b.type === 'cards');
      const headings = cardBlocks.map((b) => b.heading);
      r.check(this.exactArray(headings, Spec.STORY_AD_STAGES), `${prefix}: requires 3 cards blocks with exact headings [${Spec.STORY_AD_STAGES.join(', ')}]`);
      cardBlocks.forEach((cb, idx) => {
        const items = Array.isArray(cb.items) ? cb.items : [];
        const scripts = items.filter((i) => i && i.tag === 'Script');
        const shorts = items.filter((i) => i && i.tag === 'Short copy');
        r.check(scripts.length >= 1 && scripts.length <= 2, `${prefix}.${cb.heading || idx}: needs 1-2 cards tagged "Script" (found ${scripts.length})`);
        r.check(shorts.length === 1, `${prefix}.${cb.heading || idx}: needs exactly 1 card tagged "Short copy" (found ${shorts.length})`);
        r.check(scripts.length + shorts.length === items.length, `${prefix}.${cb.heading || idx}: every card must be tagged "Script" or "Short copy"`);
        if (d.source !== 'answers') {
          items.forEach((it, j) => {
            r.check(Array.isArray(it && it.quoteRefs) && it.quoteRefs.length >= 1, `${prefix}.${cb.heading || idx}[${j}]: map-mode story ad card must cite quoteRefs`);
          });
        }
      });
    } else if (id === 'mc-landing') {
      this.checkLandingObject(prefix, d, quoteIndex, pagePool, fallbackSources, statedTexts, marketing, business);
    } else if (Spec.pageById(id).area === 'social') {
      const audit = (lbl, txt, refs) => this.auditor.audit(lbl, txt, { quoteIndex, citedRefs: [...pagePool, ...(refs || [])], fallbackSources, checkBannedAndStats: true });
      new SocialChecks(r, this.scanner).run(prefix, id, d, { audit, quoteIndex, pages: ctx.pages || {}, business, checkRefs: (lbl, refs) => this.checkRefs(lbl, refs, quoteIndex) });
    } else if (id === 'mc-posts') {
      const audit = (lbl, txt, refs) => this.auditor.audit(lbl, txt, { quoteIndex, citedRefs: [...pagePool, ...(refs || [])], fallbackSources, checkBannedAndStats: true });
      new PostChecks(r, this.auditor, this.scanner).run(prefix, d, audit, statedTexts || [], quoteIndex, (lbl, refs, qi) => this.checkRefs(lbl, refs, qi));
    }
  }

  checkLandingObject(prefix, d, quoteIndex, pagePool, fallbackSources, statedTexts, marketing, business) {
    const r = this.report;
    const L = d.landing;
    const lp = `${prefix}.landing`;
    if (!r.check(Boolean(L && typeof L === 'object'), `${prefix}: requires top-level "landing" object`)) return;
    const mapMode = d.source !== 'answers';
    // Ready mode (data/business.js saved): only placeholders the business details fill may stay; write everything else without one.
    const facts = business || new BusinessFacts({});
    const ready = facts.ready();
    const unfillable = (txt) => [...String(txt || '').matchAll(/\[([^\[\]]+)\]/g)].map((m) => m[0]).filter((t) => !facts.fills(t));
    const obj = (v) => (v && typeof v === 'object' && !Array.isArray(v) ? v : {});
    const stated = statedTexts || [];
    const hasShortPlaceholder = (s) => /\[[^\[\]]+\]/.test(String(s || '')) && !/confirm before publishing/i.test(String(s || ''));
    const spanChecker = new UnquotedQuoteSpanChecker(this.scanner, quoteIndex);
    const claimAuditor = new LandingClaimAuditor(r, this.scanner);
    const sourceChecker = new SourceTagChecker(quoteIndex, marketing);

    const auditLandingText = (lbl, rawTxt, itemRefs, requireLocalRefsForQuotes = false) => {
      if (!r.check(this.nonEmpty(rawTxt), `${lbl} must be non-empty`)) return;
      if (ready) {
        const left = unfillable(rawTxt);
        r.check(left.length === 0, `${lbl}: business details are saved, so write this without ${left.join(', ')} (it reads naturally without it, or add the detail on the Business page)`);
      }
      const txt = ready ? facts.strip(rawTxt) : rawTxt;
      r.check(!/confirm before publishing/i.test(txt), `${lbl}: landing copy must use short bracket placeholders, not "Confirm before publishing"`);
      r.check(!LandingFlowQualityCheck.QUOTE_ID.test(txt), `${lbl}: landing copy must not contain quote IDs (cite them in quoteRefs instead)`);
      const refs = Array.isArray(itemRefs) ? itemRefs : [];
      const scanned = this.scanner.scan(txt);
      if (requireLocalRefsForQuotes && scanned.phrases.length > 0 && mapMode) {
        r.check(refs.length > 0, `${lbl}: paragraph with quoted buyer words must list its quoteRefs on that paragraph for off-page traceability`);
      }
      const spanHit = spanChecker.findMatch(scanned.outside);
      r.check(
        !spanHit,
        `${lbl}: unquoted text "${spanHit && spanHit.span}" matches ${spanHit && spanHit.ref}; buyer words must be quoted and referenced, not presented as your own`
      );
      claimAuditor.check(lbl, scanned.outside, stated);
      const srcHit = sourceChecker.findHit(ConfirmMarker.strip(scanned.outside).replace(/\[[^\[\]]+\]/g, ' '));
      r.check(!srcHit, `${lbl}: landing copy must not show platform/source/author tag "${srcHit}"`);
      this.auditor.audit(lbl, txt, {
        quoteIndex,
        citedRefs: requireLocalRefsForQuotes && refs.length > 0 ? refs : [...pagePool, ...refs],
        fallbackSources,
        checkBannedAndStats: true
      });
    };

    const checkParagraphs = (lbl, list, { requireMapRefs = false } = {}) => {
      if (!r.check(Array.isArray(list) && list.length > 0, `${lbl} must be a non-empty array of paragraph objects`)) return [];
      const allRefs = [];
      list.forEach((entry, i) => {
        const pl = `${lbl}[${i}]`;
        if (typeof entry === 'string') {
          auditLandingText(pl, entry, [], true);
        } else if (r.check(Boolean(entry && typeof entry === 'object'), `${pl}: must be a string or { text, quoteRefs } object`)) {
          const refs = this.checkRefs(pl, entry.quoteRefs, quoteIndex);
          allRefs.push(...refs);
          auditLandingText(pl, entry.text, refs, true);
        }
      });
      if (requireMapRefs && mapMode) {
        r.check(allRefs.length > 0, `${lbl}: map-mode beat must cite buyer-voice quoteRefs on its paragraphs`);
      }
      return allRefs;
    };

    const checkOwnerField = (lbl, value, optionalWhenReady = true) => {
      if (ready && optionalWhenReady && !this.nonEmpty(value)) return;
      if (!r.check(this.nonEmpty(value), `${lbl} must be non-empty`)) return;
      auditLandingText(lbl, value, []);
      const plain = this.scanner.normalize(String(value).replace(/\[[^\[\]]+\]/g, ' ')).toLowerCase().replace(/[.\s]+$/, '');
      const fromOwner = plain.length > 0 && stated.some((t) => t.includes(plain));
      r.check(hasShortPlaceholder(value) || fromOwner || (ready && facts.fills(String(value).trim())),
        `${lbl}: owner-only fact not stated by the owner; use a short bracket placeholder like [Your price] or [Your guarantee]`);
    };

    auditLandingText(`${lp}.headline`, L.headline, []);
    auditLandingText(`${lp}.subhead`, L.subhead, []);

    // Opener (others' results + painful situation + optional pull-quotes)
    const opener = obj(L.opener);
    const openerRefs = checkParagraphs(`${lp}.opener.paragraphs`, opener.paragraphs);
    const pullRefs = [];
    if (opener.pullQuotes != null && r.check(Array.isArray(opener.pullQuotes), `${lp}.opener.pullQuotes must be an array`)) {
      opener.pullQuotes.forEach((pq, i) => {
        const pql = `${lp}.opener.pullQuotes[${i}]`;
        if (!r.check(Boolean(pq && typeof pq === 'object'), `${pql}: must be an object`)) return;
        if (pq.intro != null && String(pq.intro).trim() !== '') {
          const introRefs = this.checkRefs(`${pql}.intro`, pq.introRefs, quoteIndex);
          auditLandingText(`${pql}.intro`, pq.intro, introRefs, true);
        }
        if (r.check(this.nonEmpty(pq.who), `${pql}.who must be a non-empty generic role (e.g. "A coffee shop owner")`)) {
          const whoSrc = sourceChecker.findHit(pq.who);
          r.check(!whoSrc, `${pql}.who "${pq.who}" must be a generic role only, not a platform or map author ("${whoSrc}")`);
          r.check(!/\b(testimonials?|our customers|reviews)\b/i.test(pq.who), `${pql}.who must not imply this business's own customer testimonial`);
        }
        const ref = typeof pq.quoteRef === 'string' ? pq.quoteRef.trim() : '';
        const q = quoteIndex.get(ref);
        r.check(Boolean(q), `${pql}: quoteRef "${pq.quoteRef}" does not resolve to any quote`);
        if (r.check(this.nonEmpty(pq.text), `${pql}.text must be non-empty`) && q) {
          pullRefs.push(ref);
          const normPull = this.scanner.normalize(pq.text);
          const normSrc = this.scanner.normalize(q.text);
          r.check(normPull.length > 0 && normSrc.includes(normPull), `${pql}: pull-quote text must appear verbatim in ${ref}`);
        }
      });
    }
    const pullQuoteCount = Array.isArray(opener.pullQuotes) ? opener.pullQuotes.length : 0;
    r.check(pullQuoteCount >= 1 && pullQuoteCount <= 3,
      `${lp}.opener.pullQuotes must contain 1 to 3 role-only buyer quotes (found ${pullQuoteCount})`);
    if (mapMode) {
      r.check(openerRefs.length + pullRefs.length > 0, `${lp}.opener: map-mode opener must cite buyer-voice quoteRefs`);
    }

    // Cost of inaction
    const cost = obj(L.cost);
    if (cost.subhead) auditLandingText(`${lp}.cost.subhead`, cost.subhead, []);
    const costParagraphs = Array.isArray(cost.paragraphs) ? cost.paragraphs : [];
    const costText = costParagraphs.map((p) => typeof p === 'string' ? p : (p && p.text) || '').join(' ');
    r.check(costParagraphs.length === 2, `${lp}.cost.paragraphs must have exactly 2 separate six-month and six-year cost paragraphs`);
    r.check(/\b(?:six|6)[ -]months?\b/i.test(costText) && /\b(?:six|6)[ -]years?\b/i.test(costText),
      `${lp}.cost.paragraphs must name both the six-month and six-year cost of inaction`);
    checkParagraphs(`${lp}.cost.paragraphs`, cost.paragraphs, { requireMapRefs: true });

    // Prevailing knowledge / market gap / agitation
    const gap = obj(L.marketGap);
    if (gap.subhead) auditLandingText(`${lp}.marketGap.subhead`, gap.subhead, []);
    const gapParagraphs = Array.isArray(gap.paragraphs) ? gap.paragraphs : [];
    const firstGapText = typeof gapParagraphs[0] === 'string' ? gapParagraphs[0] : (gapParagraphs[0] && gapParagraphs[0].text) || '';
    const lastGapText = typeof gapParagraphs[gapParagraphs.length - 1] === 'string'
      ? gapParagraphs[gapParagraphs.length - 1]
      : (gapParagraphs[gapParagraphs.length - 1] && gapParagraphs[gapParagraphs.length - 1].text) || '';
    r.check(gapParagraphs.length === 3, `${lp}.marketGap.paragraphs must cover belief, failed usual advice, and the not-your-fault reframe in 3 paragraphs`);
    r.check(/^\s*At\b/i.test(firstGapText) && /\bwe believe\b/i.test(firstGapText),
      `${lp}.marketGap.paragraphs[0] must start with "At [Company], we believe..."`);
    r.check(/\bIt(?: is|['’]s) not your fault\b/i.test(lastGapText),
      `${lp}.marketGap.paragraphs[2] must include the "It is not your fault" reframe`);
    checkParagraphs(`${lp}.marketGap.paragraphs`, gap.paragraphs, { requireMapRefs: true });

    // Better way (USP + Imagine lines)
    const better = obj(L.betterWay);
    if (better.subhead) auditLandingText(`${lp}.betterWay.subhead`, better.subhead, []);
    const betterParagraphs = Array.isArray(better.paragraphs) ? better.paragraphs : [];
    const unlikeText = typeof betterParagraphs[0] === 'string' ? betterParagraphs[0] : (betterParagraphs[0] && betterParagraphs[0].text) || '';
    r.check(/^\s*Unlike\b/i.test(unlikeText), `${lp}.betterWay.paragraphs[0] must introduce a generic competitor contrast with "Unlike ..."`);
    checkParagraphs(`${lp}.betterWay.paragraphs`, better.paragraphs);
    if (r.check(Array.isArray(better.imagine) && better.imagine.length === 3, `${lp}.betterWay.imagine must contain exactly 3 lines`)) {
      better.imagine.forEach((im, i) => {
        const il = `${lp}.betterWay.imagine[${i}]`;
        const txt = typeof im === 'string' ? im : (im && im.text);
        const refs = im && typeof im === 'object' ? this.checkRefs(il, im.quoteRefs, quoteIndex) : [];
        r.check(this.nonEmpty(txt) && /^Imagine\b/.test(String(txt).trim()), `${il}: must start with "Imagine"`);
        auditLandingText(il, txt, refs, true);
      });
    }

    // Clarity announcement
    const clarity = obj(L.clarity);
    auditLandingText(`${lp}.clarity.name`, clarity.name, []);
    auditLandingText(`${lp}.clarity.tagline`, clarity.tagline, []);
    checkParagraphs(`${lp}.clarity.paragraphs`, clarity.paragraphs);
    if (r.check(Array.isArray(clarity.perfectFor) && clarity.perfectFor.length === 3 && clarity.perfectFor.every((x) => this.nonEmpty(x)), `${lp}.clarity.perfectFor must have exactly 3 non-empty buyer situations`)) {
      clarity.perfectFor.forEach((x, i) => auditLandingText(`${lp}.clarity.perfectFor[${i}]`, x, []));
    }

    // Benefits ("You'll be able to:")
    if (r.check(Array.isArray(L.benefits) && L.benefits.length >= 3 && L.benefits.length <= 5, `${lp}.benefits must contain 3 to 5 items`)) {
      L.benefits.forEach((b, i) => {
        const bl = `${lp}.benefits[${i}]`;
        if (!r.check(Boolean(b && typeof b === 'object'), `${bl}: must be an object`)) return;
        const refs = this.checkRefs(bl, b.quoteRefs, quoteIndex);
        const flag = this.checkFlag(bl, b.flag);
        r.check(refs.length > 0 || flag !== '', `${bl}: must cite quoteRefs or set a non-empty flag`);
        auditLandingText(`${bl}.text`, b.text, refs, true);
        auditLandingText(`${bl}.aside`, b.aside, refs, true);
      });
    }

    // Value stack
    const stack = obj(L.valueStack);
    auditLandingText(`${lp}.valueStack.title`, stack.title, []);
    if (stack.recapLead != null && String(stack.recapLead).trim() !== '') auditLandingText(`${lp}.valueStack.recapLead`, stack.recapLead, []);
    if (stack.recapSummary != null && String(stack.recapSummary).trim() !== '') auditLandingText(`${lp}.valueStack.recapSummary`, stack.recapSummary, []);
    if (stack.finalLead != null && String(stack.finalLead).trim() !== '') auditLandingText(`${lp}.valueStack.finalLead`, stack.finalLead, []);
    if (r.check(Array.isArray(stack.items) && stack.items.length >= 1, `${lp}.valueStack.items must be a non-empty array`)) {
      stack.items.forEach((it, i) => {
        auditLandingText(`${lp}.valueStack.items[${i}].item`, it && it.item, []);
        checkOwnerField(`${lp}.valueStack.items[${i}].elsewhere`, it && it.elsewhere);
      });
    }
    checkOwnerField(`${lp}.valueStack.elsewhereTotal`, stack.elsewhereTotal);
    checkOwnerField(`${lp}.valueStack.yourPrice`, stack.yourPrice);

    // Features
    const features = obj(L.features);
    if (features.subhead) auditLandingText(`${lp}.features.subhead`, features.subhead, []);
    if (r.check(Array.isArray(features.items) && features.items.length >= 1, `${lp}.features.items must be a non-empty array`)) {
      features.items.forEach((it, i) => {
        const fl = `${lp}.features.items[${i}]`;
        const refs = it && typeof it === 'object' ? this.checkRefs(fl, it.quoteRefs, quoteIndex) : [];
        auditLandingText(`${fl}.name`, it && it.name, refs);
        auditLandingText(`${fl}.description`, it && it.description, refs, true);
      });
    }
    auditLandingText(`${lp}.features.result`, features.result, []);

    // 3-step plan
    const plan = obj(L.plan);
    if (plan.subhead) auditLandingText(`${lp}.plan.subhead`, plan.subhead, []);
    if (r.check(Array.isArray(plan.steps) && plan.steps.length === 3, `${lp}.plan.steps must have exactly 3 steps`)) {
      plan.steps.forEach((s, i) => {
        const sl = `${lp}.plan.steps[${i}]`;
        const txt = typeof s === 'string' ? s : (s && s.text);
        const refs = s && typeof s === 'object' ? this.checkRefs(sl, s.quoteRefs, quoteIndex) : [];
        auditLandingText(sl, txt, refs, true);
      });
    }

    // CTA button
    const cta = obj(L.cta);
    auditLandingText(`${lp}.cta.button`, cta.button, []);
    r.check(/^YES!\s+I want my \S/i.test(String(cta.button || '').trim()), `${lp}.cta.button must start with "YES! I want my ..."`);

    // Guarantee
    const guarantee = obj(L.guarantee);
    if (guarantee.subhead) auditLandingText(`${lp}.guarantee.subhead`, guarantee.subhead, []);
    const gJoined = (Array.isArray(guarantee.paragraphs) ? guarantee.paragraphs : [])
      .map((p) => (typeof p === 'string' ? p : (p && p.text) || '')).join(' ');
    if (!ready || this.nonEmpty(gJoined)) {
      checkParagraphs(`${lp}.guarantee.paragraphs`, guarantee.paragraphs);
      checkOwnerField(`${lp}.guarantee`, gJoined);
    }

    // Why now (optional in ready mode: no true reason to act now means no urgency beat)
    const urgency = obj(L.urgency);
    if (!ready || L.urgency != null) {
      r.check(L.urgency && typeof L.urgency === 'object', `${lp}.urgency is required for the "Why now" beat`);
      r.check(/^Why now[.?!]?$/i.test(String(urgency.subhead || '').trim()), `${lp}.urgency.subhead must be "Why now"`);
      auditLandingText(`${lp}.urgency.subhead`, urgency.subhead, []);
      checkParagraphs(`${lp}.urgency.paragraphs`, urgency.paragraphs);
    }

    // FAQ
    if (r.check(Array.isArray(L.faq) && L.faq.length >= 3 && L.faq.length <= 5, `${lp}.faq must contain 3 to 5 objection-based questions`)) {
      L.faq.forEach((o, i) => {
        const oLabel = `${lp}.faq[${i}]`;
        if (!r.check(Boolean(o && typeof o === 'object'), `${oLabel}: must be an object`)) return;
        r.check(Spec.STAGES.includes(o.stage), `${oLabel}: stage "${o.stage}" must be one of STAGES`);
        const oFlag = this.checkFlag(oLabel, o.flag);
        const oRefs = this.checkRefs(oLabel, o.quoteRefs, quoteIndex);
        r.check(oRefs.length > 0 || oFlag !== '', `${oLabel}: must cite quoteRefs or set a non-empty flag`);
        auditLandingText(`${oLabel}.question`, o.question, oRefs, true);
        auditLandingText(`${oLabel}.answer`, o.answer, oRefs, true);
      });
    }

    // Closing letter
    const letter = obj(L.letter);
    checkOwnerField(`${lp}.letter.from`, letter.from);
    checkParagraphs(`${lp}.letter.paragraphs`, letter.paragraphs);
    checkOwnerField(`${lp}.letter.signoff`, letter.signoff);

    // Form, connectNote, and off-page beforePublish checklist
    const form = obj(L.form);
    if (r.check(Array.isArray(form.fields) && form.fields.length > 0, `${lp}.form.fields must be a non-empty array`)) {
      form.fields.forEach((f, i) => {
        const fLabel = `${lp}.form.fields[${i}]`;
        r.check(Boolean(f && this.nonEmpty(f.name) && this.nonEmpty(f.label) && this.nonEmpty(f.type)), `${fLabel}: needs non-empty name, label, type`);
        if (f && this.nonEmpty(f.label)) auditLandingText(`${fLabel}.label`, f.label, []);
      });
    }
    if (form.button) auditLandingText(`${lp}.form.button`, form.button, []);
    r.check(this.nonEmpty(L.connectNote), `${lp}.connectNote must be non-empty`);
    r.check(
      Array.isArray(L.beforePublish) && (L.beforePublish.length > 0 || ready) && L.beforePublish.every((x) => this.nonEmpty(x)),
      `${lp}.beforePublish must be a non-empty checklist of items to confirm before publishing`
    );
  }
}

/** Offer and Marketing Copy evidence (page quoteRefs, landing proof, objection quoteRefs) must be buyer or prospect voice. */
/**
 * The Customer avatar (av-01): every required section in order with its exact labels or tags, a likelihood on every list item,
 * and no observed-looking claim without a quote. Unquoted likelihoods and numbers must be flagged estimate, inference or unproven.
 */
class AvatarChecks {
  constructor(report, scanner) { this.report = report; this.scanner = scanner; }

  flagOf(item) { return typeof (item && item.flag) === 'string' ? item.flag : ''; }
  refsOf(item) { return Array.isArray(item && item.quoteRefs) ? item.quoteRefs.filter((x) => typeof x === 'string' && x.trim()) : []; }

  /** True when the text has a percentage, dollar figure, multiplier or count outside its quoted phrases. */
  unquotedStat(text) {
    const outside = this.scanner.scan(text).outside;
    const hit = TextAuditor.STATS.find((s) => s.re.test(outside));
    return hit ? hit.name : '';
  }

  checkItem(where, item, opts) {
    const r = this.report;
    const flag = this.flagOf(item);
    const refs = this.refsOf(item);
    r.check(refs.length > 0 || Spec.JUDGMENT_FLAGS.has(flag),
      `${where}: needs quoteRefs (observed) or a flag of estimate, inference or unproven; never present a guess as fact`);
    if (opts.likelihood) {
      r.check(Spec.LIKELIHOODS.includes(item.likelihood), `${where}: likelihood must be one of [${Spec.LIKELIHOODS.join(', ')}] (found "${item.likelihood}")`);
      r.check(Spec.JUDGMENT_FLAGS.has(flag), `${where}: a likelihood is a judgment, so flag it estimate, inference or unproven (found "${flag}")`);
    }
    const stat = this.unquotedStat(item.text || item.body || '');
    r.check(!stat || Spec.JUDGMENT_FLAGS.has(flag), `${where}: has an unquoted ${stat}; quote it verbatim from a cited source or flag the item estimate`);
  }

  run(prefix, d, blocks, quoteIndex) {
    const r = this.report;
    const type = d.audienceType;
    r.check(Spec.AUDIENCE_TYPES.has(type), `${prefix}: audienceType must be "business" or "household" (found "${type}")`);
    r.check(d.source === 'research', `${prefix}: source must be "research"`);
    const stmt = d.statement && typeof d.statement === 'object' ? d.statement : {};
    const stmtStat = this.unquotedStat(stmt.text || '');
    r.check(!stmtStat || Spec.JUDGMENT_FLAGS.has(stmt.flag), `${prefix}.statement: has an unquoted ${stmtStat}; quote it or flag the statement estimate`);

    let last = -1;
    for (const sec of Spec.AVATAR_SECTIONS) {
      const want = type === 'household' && sec.household ? sec.household.type : sec.type;
      const at = blocks.findIndex((b) => b && b.type === want && b.heading === sec.heading);
      const where = `${prefix}: section "${sec.heading}"`;
      if (!r.check(at !== -1, `${where}: requires a ${want} block with heading exactly "${sec.heading}"`)) continue;
      r.check(at > last, `${where}: must come after the sections before it (order: ${Spec.AVATAR_SECTIONS.map((x) => x.heading).join(', ')})`);
      last = Math.max(last, at);
      const b = blocks[at];
      if (want === 'text') {
        r.check(/\S/.test(String(b.text || '')), `${where}: for households, say in the text why the industry section is skipped`);
        continue;
      }
      if (type === 'household' && sec.household) continue;
      const items = Array.isArray(b.items) ? b.items.filter((i) => i && typeof i === 'object') : [];
      if (sec.labels) {
        const labels = items.map((i) => i.label);
        r.check(labels.length === sec.labels.length && sec.labels.every((l, i) => labels[i] === l),
          `${where}: fields labels must be exactly [${sec.labels.join(', ')}] in order`);
      }
      if (sec.tags) {
        const tags = items.map((i) => i.tag);
        const missing = sec.tags.filter((t) => !tags.includes(t));
        const extra = tags.filter((t) => !sec.tags.includes(t));
        r.check(missing.length === 0 && extra.length === 0 && tags.length === sec.tags.length,
          `${where}: needs one item per tag [${sec.tags.join(', ')}] (missing [${missing.join(', ')}], unknown [${extra.join(', ')}])`);
      }
      if (sec.minItems) r.check(items.length >= sec.minItems, `${where}: needs at least ${sec.minItems} items`);
      items.forEach((it, i) => this.checkItem(`${where} item ${i + 1} (${it.label || it.tag || it.title || '?'})`, it, { likelihood: Boolean(sec.tags) }));
    }
    if (type === 'household') {
      r.check(!blocks.some((b) => b && b.type === 'fields' && b.heading === 'Industry avatar'),
        `${prefix}: a household audience skips the industry fields; keep only the text block saying why`);
    }

    // Reuse the Buyer's Journey research instead of duplicating it.
    const cited = [...(Array.isArray(d.quoteRefs) ? d.quoteRefs : []), ...blocks.flatMap((b) => (b && Array.isArray(b.items) ? b.items : []).flatMap((i) => this.refsOf(i)))];
    if ([...quoteIndex.keys()].some((k) => k.startsWith('bj-'))) {
      r.check(cited.some((ref) => String(ref).startsWith('bj-')), `${prefix}: must cite existing Buyer's Journey quotes (bj-01, bj-05, bj-09, bj-11 ...) through quoteRefs rather than re-collecting them`);
    }
    for (const q of Array.isArray(d.quotes) ? d.quotes : []) {
      if (q && q.voice === 'data') {
        r.check(typeof q.context === 'string' && q.context.trim().length > 0, `${prefix} quote ${q.id}: a "data" quote needs context naming the publication, table or year it comes from`);
      }
    }
  }
}

class EvidenceVoiceChecks {
  constructor(report) { this.report = report; }

  checkRefs(where, refs, quoteIndex) {
    for (const ref of Array.isArray(refs) ? refs : []) {
      const q = typeof ref === 'string' ? quoteIndex.get(ref.trim()) : null;
      if (!q) continue;
      this.report.check(Spec.AUDIENCE_VOICES.has(q.voice),
        `${where}: evidence "${ref}" is ${q.voice || 'untagged'} voice; Offer and Marketing Copy evidence must be buyer or prospect words (cite competitor lines only as item-level context)`);
    }
  }

  run(label, pages, quoteIndex) {
    for (const meta of [...[], ...Spec.pagesInArea('copy'), ...Spec.pagesInArea('social')]) {
      const d = pages[meta.id];
      if (!d || typeof d !== 'object') continue;
      this.checkRefs(`${label}: ${meta.id}.quoteRefs`, d.quoteRefs, quoteIndex);
      (Array.isArray(d.posts) ? d.posts : []).forEach((p, i) => {
        if (p && typeof p === 'object') this.checkRefs(`${label}: ${meta.id}.posts[${i}]`, p.quoteRefs, quoteIndex);
      });
      const L = d.landing;
      if (!L || typeof L !== 'object') continue;
      const checkParagraphList = (where, arr) => {
        (Array.isArray(arr) ? arr : []).forEach((p, i) => {
          if (p && typeof p === 'object') this.checkRefs(`${where}[${i}]`, p.quoteRefs, quoteIndex);
        });
      };
      for (const key of ['opener', 'cost', 'marketGap', 'betterWay', 'clarity', 'guarantee', 'urgency', 'letter']) {
        const sec = L[key];
        if (sec && typeof sec === 'object') checkParagraphList(`${label}: ${meta.id}.landing.${key}.paragraphs`, sec.paragraphs);
      }
      if (L.opener && Array.isArray(L.opener.pullQuotes)) {
        L.opener.pullQuotes.forEach((pq, i) => {
          if (pq && typeof pq === 'object' && pq.quoteRef) this.checkRefs(`${label}: ${meta.id}.landing.opener.pullQuotes[${i}]`, [pq.quoteRef], quoteIndex);
        });
      }
      if (L.betterWay && Array.isArray(L.betterWay.imagine)) {
        checkParagraphList(`${label}: ${meta.id}.landing.betterWay.imagine`, L.betterWay.imagine);
      }
      checkParagraphList(`${label}: ${meta.id}.landing.benefits`, L.benefits);
      if (L.features && Array.isArray(L.features.items)) {
        checkParagraphList(`${label}: ${meta.id}.landing.features.items`, L.features.items);
      }
      if (L.plan && Array.isArray(L.plan.steps)) {
        checkParagraphList(`${label}: ${meta.id}.landing.plan.steps`, L.plan.steps);
      }
      checkParagraphList(`${label}: ${meta.id}.landing.faq`, L.faq);
    }
  }
}

/** Quote counts written in notes must match the data they describe (counts are derived after verification, never hand-written before). */
class NoteCountChecks {
  static OWN = /\b(\d+) own (?:verbatim )?quotes?\b/gi;
  static REFS = /\b(\d+) cross-page (?:quote )?references?\b/gi;
  static RECHECK = /URL re-check: (\d+) of (\d+)/i;
  static AREA_RECHECK = [
    { area: 'av', re: /\b(\d+) of (\d+) Customer avatar quotes\b/i },
    { area: 'bj', re: /\b(\d+) of (\d+) Buyer's Journey quotes\b/i },
    { area: 'ca', re: /\b(\d+) of (\d+) Competitive Analysis quotes\b/i }
  ];

  constructor(report) { this.report = report; }

  countIn(pages, area) {
    return Spec.pagesInArea(area).reduce((n, p) => n + (pages[p.id] && Array.isArray(pages[p.id].quotes) ? pages[p.id].quotes.length : 0), 0);
  }

  checkPage(label, id, d) {
    const own = Array.isArray(d.quotes) ? d.quotes.length : 0;
    const refs = Array.isArray(d.quoteRefs) ? d.quoteRefs.length : 0;
    (Array.isArray(d.notes) ? d.notes : []).forEach((n, i) => {
      for (const m of String(n).matchAll(NoteCountChecks.OWN)) {
        this.report.check(Number(m[1]) === own, `${label}: ${id}.notes[${i}] says "${m[0]}" but the page has ${own} own quotes (regenerate the note after verification)`);
      }
      for (const m of String(n).matchAll(NoteCountChecks.REFS)) {
        this.report.check(Number(m[1]) === refs, `${label}: ${id}.notes[${i}] says "${m[0]}" but the page has ${refs} quoteRefs (regenerate the note after verification)`);
      }
    });
  }

  checkOverview(label, overview, pages) {
    const gaps = overview && Array.isArray(overview.gaps) ? overview.gaps : [];
    const total = this.countIn(pages, 'av') + this.countIn(pages, 'bj') + this.countIn(pages, 'ca');
    for (const g of gaps) {
      const m = NoteCountChecks.RECHECK.exec(String(g));
      if (m) {
        this.report.check(Number(m[1]) === total && Number(m[2]) === total,
          `${label}: map.js gaps says "${m[0]}" but the site has ${total} research quotes, all verified (regenerate the line after verification)`);
      }
      for (const a of NoteCountChecks.AREA_RECHECK) {
        const am = a.re.exec(String(g));
        if (!am) continue;
        const n = this.countIn(pages, a.area);
        this.report.check(Number(am[1]) === n && Number(am[2]) === n, `${label}: map.js gaps says "${am[0]}" but the area has ${n} quotes`);
      }
    }
  }

  run(label, pages, overview) {
    for (const meta of Spec.contentPages()) {
      const d = pages[meta.id];
      if (d && typeof d === 'object') this.checkPage(label, meta.id, d);
    }
    this.checkOverview(label, overview, pages);
  }
}

/**
 * Guarantees, risk reversals, trials, contract terms, timeframes and similar commitments the user never stated
 * must sit inside a "[Confirm before publishing: ...]" marker in Offer / Marketing Copy data, and every marker
 * must stay visible on the rendered page and in landing.html.
 */
class CommitmentChecks {
  static TERMS = /\b(?:guarantee[ds]?|money[- ]back|refunds?|risk[- ]free|no[- ]risk|free (?:setup|set-up|trial|consult\w*|call|audit|onboarding|month|week|session)|setup is free|trials?|(?:days?|weeks?|months?) free|weeks? to try|no (?:contracts?|lock-?in|commitment|obligation|setup fees?)|nothing to lock in|lock-?in|(?:cancel|disconnect|leave|stop) (?:at )?any ?time|disconnect|walk away|keep everything|(?:from|on) your phone|within \d+ (?:hours?|days?|weeks?|months?)|by (?:the|your) (?:first|second|third|fourth) (?:day|week|month|monday))\b/gi;
  static LANDING_TERMS = /\b(?:no|without|month[- ]to[- ]month|cancel(?:lation)?)(?:\s+(?:a|any|the))?\s+contracts?\b|\b(?:in|inside)(?:\s+the)?\s+(?:first|second|third|fourth|fifth|\d+)\s+(?:day|week|month|hour)s?\s+(?:you(?:'ll|’ll| will)|we(?:'ll|’ll| will)|i(?:'ll|’ll| will))\b|\bno\s+(?:credit\s+)?meters?\b|\bcredit\s+meters?\b|\b(?:inside|within)\s+(?:the\s+)?(?:first|second|third|fourth|fifth)\s+(?:day|week|month)\b|\bkeep\s+what(?:'s|’s|\s+is)\s+yours\b|\bdelivered\s+within\s+(?:\d+|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|thirteen|fourteen|fifteen|sixteen|seventeen|eighteen|nineteen|twenty)\s+(?:hours?|days?|weeks?|months?)\b/gi;
  static SKIP_KEYS = new Set(['id', 'built', 'source', 'quoteRefs', 'quoteRef', 'answerKeys', 'notes', 'connectNote', 'beforePublish', 'url', 'links', 'type', 'flag', 'proof', 'name', 'stage', 'part', 'format']);

  constructor(report, scanner) { this.report = report; this.scanner = scanner; }

  static matchingTerms(text, includeLandingTerms = false) {
    const patterns = includeLandingTerms
      ? [CommitmentChecks.TERMS, CommitmentChecks.LANDING_TERMS]
      : [CommitmentChecks.TERMS];
    const matches = [];
    for (const pattern of patterns) {
      const matcher = new RegExp(pattern.source, pattern.flags);
      matches.push(...String(text || '').matchAll(matcher));
    }
    return matches;
  }

  /** Text the user actually stated: their offer line, interview answers and the business details in data/business.js. */
  statedText(marketing, business) {
    const m = marketing && typeof marketing === 'object' ? marketing : {};
    const parts = [m.business, m.offer, m.contact, ...(business ? business.values() : [])];
    for (const a of Array.isArray(m.answers) ? m.answers : []) if (a && typeof a.answer === 'string') parts.push(a.answer);
    return this.scanner.normalize(parts.filter((x) => typeof x === 'string').join(' \n ')).toLowerCase();
  }

  strings(value, path, out) {
    if (typeof value === 'string') out.push({ path, text: value });
    else if (Array.isArray(value)) value.forEach((v, i) => this.strings(v, `${path}[${i}]`, out));
    else if (value && typeof value === 'object') {
      for (const [k, v] of Object.entries(value)) if (!CommitmentChecks.SKIP_KEYS.has(k)) this.strings(v, path ? `${path}.${k}` : k, out);
    }
    return out;
  }

  markers(value, path) {
    return this.strings(value, path, []).flatMap((s) => ConfirmMarker.extract(s.text));
  }

  checkPage(label, id, d, stated) {
    for (const { path, text } of this.strings(d, '', [])) {
      // A social audit quotes the owner's old post as evidence. It is not a promise
      // made by this page; keep checking all advice and rewritten copy normally.
      if (id === 'sm-audit' && /^(?:fixes\[\d+\]\.quote|posts\[\d+\]\.(?:before|bad(?:\[\d+\])?))$/.test(path)) continue;
      const outside = this.scanner.scan(text).outside;
      const stripped = id === 'mc-landing' && path.startsWith('landing.')
        ? ConfirmMarker.strip(outside).replace(/\[[^\[\]]+\]/g, ' ')
        : ConfirmMarker.strip(outside);
      const landingOnly = id === 'mc-landing' && path.startsWith('landing.');
      for (const m of CommitmentChecks.matchingTerms(stripped, landingOnly)) {
        const term = this.scanner.normalize(m[0]).toLowerCase();
        this.report.check(stated.includes(term),
          `${label}: ${id}.${path}: "${m[0]}" is a commitment the user never stated; write it as ${landingOnly ? 'a short bracket placeholder and add it to wb-sales.landing.beforePublish for the website-sales-page.html checklist' : `[${Spec.CONFIRM_LABEL}: ...]`} or remove it`);
      }
    }
  }

  countRendered(html) {
    return String(html || '').split(`class="${Spec.CONFIRM_CLASS}"`).length - 1;
  }

  run(label, pages, marketing, renderedById, landingHtml, business) {
    const stated = this.statedText(marketing, business);
    if (marketing && marketing.areas && typeof marketing.areas === 'object') this.checkPage(label, 'marketing', { areas: marketing.areas }, stated);
    for (const meta of [...[], ...Spec.pagesInArea('copy'), ...Spec.pagesInArea('social')]) {
      const d = pages[meta.id];
      if (!d || typeof d !== 'object') continue;
      this.checkPage(label, meta.id, d, stated);
      const html = renderedById ? renderedById.get(meta.id) : null;
      const onPage = this.markers(Object.assign({}, d, { landing: null }), '').length;
      if (html != null) {
        this.report.check(this.countRendered(html) >= onPage,
          `${label}: ${meta.id} has ${onPage} "${Spec.CONFIRM_LABEL}" markers but the rendered page shows ${this.countRendered(html)} (refresh site.js from the template)`);
      }
      if (meta.id === 'wb-sales' && d.landing && landingHtml != null) {
        this.report.check(this.countRendered(landingHtml) === 0,
          `${label}: wb-sales must not render "${Spec.CONFIRM_LABEL}" markers (use short inline placeholders and put the checklist on website-sales-page.html)`);
        if (html != null) {
          this.report.check(html.includes('before-publish-checklist'),
            `${label}: website-sales-page.html must render the "Before you publish" checklist`);
        }
      }
    }
  }
}

/** Optional redesign data is checked against saved research and generated copy, never against fresh web results. */
class GeneratedPlanChecks {
  static FILES = ['implementation-plan', 'implementation-report', 'practice-customer'];
  static REDESIGN_PAGES = new Set(['implementation-report', 'implementation-plan', 'daily', 'practice-customer']);
  static INTERNAL_COPY_ID = /\b(?:av|bj|ca|of|mc|em|sm)-\d{2}\b|\b[A-Z]{1,2}\d{2}\b/;

  constructor(repo, report, scanner, auditor, commitmentChecks) {
    this.repo = repo;
    this.report = report;
    this.scanner = scanner;
    this.auditor = auditor;
    this.commitmentChecks = commitmentChecks;
    this.claimAuditor = new LandingClaimAuditor(report, scanner);
  }

  nonEmpty(value) { return typeof value === 'string' && value.trim().length > 0; }

  date(value) {
    return typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value) && !Number.isNaN(Date.parse(`${value}T00:00:00Z`));
  }

  pageIds(pages) {
    const researchRequests = Object.keys(pages || {}).filter((id) => /^rq-[a-z0-9-]+-\d{2}$/.test(id));
    return new Set([...Spec.PAGES.map((page) => page.id), ...GeneratedPlanChecks.REDESIGN_PAGES, ...researchRequests]);
  }

  pageReference(label, id, pageIds) {
    this.report.check(this.nonEmpty(id) && pageIds.has(id), `${label}: page id "${id}" is not registered in the site page registry`);
  }

  quote(label, value, quoteIndex) {
    const r = this.report;
    if (!r.check(Array.isArray(value) && value.length === 3, `${label} must be [verbatim text, author, research ref]`)) return;
    const [text, author, ref] = value;
    const source = typeof ref === 'string' ? quoteIndex.get(ref.trim()) : null;
    const refPage = typeof ref === 'string' ? ref.trim().split(/\s+/)[0] : '';
    const research = /^(?:bj|ca)-\d{2}$/.test(refPage);
    if (!r.check(Boolean(source) && research, `${label}: research quote ref "${ref}" does not resolve to a bj-* or ca-* quote`)) return;
    r.check(typeof source.voice === 'string' && ['buyer', 'prospect'].includes(source.voice), `${label}: "${ref}" must be buyer or prospect voice`);
    const fingerprintMatches = typeof text === 'string' && QuoteFingerprint.compute(text, source.url) === source.fingerprint &&
      QuoteFingerprint.matches(Object.assign({}, source, { text }));
    r.check(fingerprintMatches, `${label}: quote text does not fingerprint-match research quote "${ref}"`);
    r.check(typeof author === 'string' && QuoteFingerprint.normalizeText(author) === QuoteFingerprint.normalizeText(source.author), `${label}: author does not match research quote "${ref}"`);
  }

  textValues(value, path = '', out = []) {
    if (typeof value === 'string') out.push({ path, text: value });
    else if (Array.isArray(value)) value.forEach((item, index) => this.textValues(item, `${path}[${index}]`, out));
    else if (value && typeof value === 'object') {
      for (const [key, item] of Object.entries(value)) this.textValues(item, path ? `${path}.${key}` : key, out);
    }
    return out;
  }

  auditText(label, data, quoteIndex, statedText) {
    const allRefs = [...quoteIndex.keys()];
    for (const entry of this.textValues(data)) {
      this.auditor.audit(`${label}.${entry.path}`, entry.text, {
        quoteIndex, citedRefs: allRefs, fallbackSources: [], checkBannedAndStats: true
      });
      this.claimAuditor.check(`${label}.${entry.path}`, this.scanner.scan(entry.text).outside, [statedText]);
    }
    this.commitmentChecks.checkPage(label, 'generated', data, statedText);
  }

  plainCopy(label, value) {
    if (typeof value !== 'string') return;
    const hit = GeneratedPlanChecks.INTERNAL_COPY_ID.exec(value);
    this.report.check(!hit, `${label}: owner-facing text must not include internal id "${hit && hit[0]}"`);
    this.report.check(!/<\/?[a-z][^>]*>/i.test(value), `${label}: owner-facing text must not contain HTML tags`);
  }

  noReportMeta(label, value) {
    if (typeof value !== 'string') return;
    const count = '(?:\\d+|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|thirteen|fourteen|fifteen|sixteen|seventeen|eighteen|nineteen|twenty)';
    const pattern = new RegExp(`\\b${count}\\s+(?:(?:owner|buyer|customer|competitor|rival)\\s+)?quotes?\\b|\\b${count}\\s+(?:competitors?|rivals?)\\b|\\b${count}\\s+of\\s+${count}\\s+(?:matched|matches|match)\\b`, 'i');
    this.report.check(!pattern.test(value), `${label}: report totals/counts are derived by the page and must not be stored`);
  }

  verbatimText(value) {
    return String(value == null ? '' : value).normalize('NFC').replace(/\s+/g, ' ').trim();
  }

  checkPlan(label, data, pages, quoteIndex, statedText, pageIds) {
    const r = this.report;
    const prefix = `${label}: implementation-plan`;
    if (!r.check(Boolean(data && data.id === 'implementation-plan'), `${prefix}.js must register id "implementation-plan"`)) return;
    r.check(this.date(data.built), `${prefix}.built must be YYYY-MM-DD`);
    r.check(this.date(data.today), `${prefix}.today must be YYYY-MM-DD`);
    for (const key of ['read', 'readTime', 'readMinutes']) r.check(!Object.prototype.hasOwnProperty.call(data, key), `${prefix}.${key} is computed and must not be stored`);
    const stepIds = new Set();
    if (r.check(Array.isArray(data.phases) && data.phases.length === 3, `${prefix}.phases must contain the three plan phases`)) {
      const phaseIds = new Set();
      data.phases.forEach((phase, phaseIndex) => {
        const where = `${prefix}.phases[${phaseIndex}]`;
        r.check(Boolean(phase && typeof phase === 'object'), `${where} must be an object`);
        if (!phase || typeof phase !== 'object') return;
        r.check(this.nonEmpty(phase.id) && !phaseIds.has(phase.id), `${where}.id must be non-empty and unique`);
        phaseIds.add(phase.id);
        for (const key of ['t', 'd', 'goal']) r.check(this.nonEmpty(phase[key]), `${where}.${key} must be non-empty`);
        for (const key of ['t', 'd', 'goal']) this.plainCopy(`${where}.${key}`, phase[key]);
        r.check(Array.isArray(phase.steps) && phase.steps.length > 0, `${where}.steps must be a non-empty array`);
        for (const [stepIndex, step] of (Array.isArray(phase.steps) ? phase.steps : []).entries()) {
          const stepLabel = `${where}.steps[${stepIndex}]`;
          r.check(Boolean(step && typeof step === 'object'), `${stepLabel} must be an object`);
          if (!step || typeof step !== 'object') continue;
          r.check(this.nonEmpty(step.id) && !stepIds.has(step.id), `${stepLabel}.id must be non-empty and unique`);
          stepIds.add(step.id);
          for (const key of ['t', 'why', 'x']) r.check(this.nonEmpty(step[key]), `${stepLabel}.${key} must be non-empty`);
          r.check(typeof step.m === 'number' && Number.isFinite(step.m) && step.m > 0, `${stepLabel}.m must be a positive minutes estimate`);
          r.check(step.d === '' || this.date(step.d), `${stepLabel}.d must be a YYYY-MM-DD doneOn date or an empty string`);
          this.pageReference(`${stepLabel}.a`, step.a, pageIds);
        }
      });
    }
    if (r.check(Boolean(data.daily && Array.isArray(data.daily.counters)), `${prefix}.daily.counters must be an array`)) {
      const counterIds = new Set();
      data.daily.counters.forEach((counter, index) => {
        const where = `${prefix}.daily.counters[${index}]`;
        r.check(Boolean(counter && typeof counter === 'object'), `${where} must be an object`);
        if (!counter || typeof counter !== 'object') return;
        r.check(this.nonEmpty(counter.id) && !counterIds.has(counter.id), `${where}.id must be non-empty and unique`);
        counterIds.add(counter.id);
        r.check(this.nonEmpty(counter.t) && this.nonEmpty(counter.why), `${where}.t and why must be non-empty`);
        r.check(Number.isFinite(counter.min) && counter.min >= 0, `${where}.min must be a non-negative number`);
        r.check(Number.isFinite(counter.max) && counter.max > 0 && counter.max >= counter.min, `${where}.max must be a positive number at least min`);
        this.plainCopy(`${where}.t`, counter.t);
        this.plainCopy(`${where}.why`, counter.why);
      });
    }
    for (const phase of Array.isArray(data.phases) ? data.phases : []) {
      this.plainCopy(`${prefix}.${phase.id}.t`, phase.t);
      this.plainCopy(`${prefix}.${phase.id}.goal`, phase.goal);
      for (const [index, step] of (Array.isArray(phase.steps) ? phase.steps : []).entries()) {
        for (const key of ['t', 'why', 'x']) this.plainCopy(`${prefix}.${phase.id}.steps[${index}].${key}`, step && step[key]);
      }
    }
    this.auditText(prefix, data, quoteIndex, statedText);
  }

  checkReport(label, data, pages, quoteIndex, statedText, pageIds) {
    const r = this.report;
    const prefix = `${label}: implementation-report`;
    if (!r.check(Boolean(data && data.id === 'implementation-report'), `${prefix}.js must register id "implementation-report"`)) return;
    r.check(this.date(data.built), `${prefix}.built must be YYYY-MM-DD`);
    const thesis = data.thesis;
    r.check(Boolean(thesis && ['t', 'lede', 'insight', 'sub'].every((key) => this.nonEmpty(thesis[key]))), `${prefix}.thesis must have non-empty t, lede, insight, and sub text`);
    for (const key of ['t', 'lede', 'insight', 'sub']) {
      this.plainCopy(`${prefix}.thesis.${key}`, thesis && thesis[key]);
      this.noReportMeta(`${prefix}.thesis.${key}`, thesis && thesis[key]);
    }
    for (const problem of HeadlineRule.problems(thesis && thesis.insight)) r.check(false, `${prefix}.thesis.insight is the home headline and ${problem}; write one plain claim about the buyer in 14 words or fewer`);
    if (r.check(Array.isArray(data.priorities) && data.priorities.length === 5, `${prefix}.priorities must contain five ranked items`)) {
      data.priorities.forEach((priority, index) => {
        const where = `${prefix}.priorities[${index}]`;
        r.check(Boolean(priority && typeof priority === 'object'), `${where} must be an object`);
        if (!priority || typeof priority !== 'object') return;
        for (const key of ['t', 's', 'why', 'usp']) r.check(this.nonEmpty(priority[key]), `${where}.${key} must be non-empty`);
        r.check(!/^why(?: it['’]s| this is)\s+(?:first|second|third|fourth|fifth)\s*:/i.test(String(priority.why || '')), `${where}.why must not include a "Why it's first:" label`);
        r.check(Number.isInteger(priority.str) && priority.str >= 1 && priority.str <= 5, `${where}.str must be an evidence score from 1 to 5`);
        this.quote(`${where}.q`, priority.q, quoteIndex);
        r.check(Array.isArray(priority.you) && priority.you.length === 3 && ['ok', 'partial', 'bad'].includes(priority.you[0]) && this.nonEmpty(priority.you[1]) && this.nonEmpty(priority.you[2]), `${where}.you must be [ok|partial|bad, label, plain text]`);
        r.check(Array.isArray(priority.comp) && priority.comp.length === 2 && this.nonEmpty(priority.comp[0]) && this.nonEmpty(priority.comp[1]), `${where}.comp must be [label, competitor gap]`);
        this.pageReference(`${where}.page`, priority.page, pageIds);
        const researchPage = typeof priority.page === 'string' && /^(?:bj|ca)-\d{2}$/.test(priority.page) && Boolean(pages && pages[priority.page]);
        r.check(researchPage, `${where}.page must be an existing bj-* or ca-* research page`);
        const ownerVerdict = researchPage && pages[priority.page].confirmation && pages[priority.page].confirmation.owner && pages[priority.page].confirmation.owner.verdict;
        const verdicts = { match: 'ok', partial: 'partial', miss: 'bad', 'not-said': 'partial' };
        r.check(Boolean(ownerVerdict && verdicts[ownerVerdict] === (Array.isArray(priority.you) ? priority.you[0] : null)), `${where}.you[0] must match the saved confirmation.owner verdict`);
        r.check(Array.isArray(priority.do) && priority.do.length > 0, `${where}.do must contain at least one [label, pageId] link`);
        for (const [linkIndex, link] of (Array.isArray(priority.do) ? priority.do : []).entries()) {
          const linkLabel = `${where}.do[${linkIndex}]`;
          r.check(Array.isArray(link) && link.length === 2 && this.nonEmpty(link[0]), `${linkLabel} must be [owner-facing label, pageId]`);
          if (Array.isArray(link) && link.length === 2) this.pageReference(`${linkLabel}[1]`, link[1], pageIds);
        }
        for (const key of ['t', 's', 'why', 'usp']) {
          this.plainCopy(`${where}.${key}`, priority[key]);
          this.noReportMeta(`${where}.${key}`, priority[key]);
        }
        if (Array.isArray(priority.you)) for (const key of [1, 2]) {
          this.plainCopy(`${where}.you[${key}]`, priority.you[key]);
          this.noReportMeta(`${where}.you[${key}]`, priority.you[key]);
        }
        if (Array.isArray(priority.comp)) for (const key of [0, 1]) {
          this.plainCopy(`${where}.comp[${key}]`, priority.comp[key]);
          this.noReportMeta(`${where}.comp[${key}]`, priority.comp[key]);
        }
        for (const [j, link] of (Array.isArray(priority.do) ? priority.do : []).entries()) {
          this.plainCopy(`${where}.do[${j}][0]`, Array.isArray(link) ? link[0] : null);
          this.noReportMeta(`${where}.do[${j}][0]`, Array.isArray(link) ? link[0] : null);
        }
      });
    }
    for (const key of ['right', 'stop']) {
      r.check(Array.isArray(data[key]) && data[key].length > 0, `${prefix}.${key} must be a non-empty array`);
      for (const [index, item] of (Array.isArray(data[key]) ? data[key] : []).entries()) {
        const where = `${prefix}.${key}[${index}]`;
        r.check(Array.isArray(item) && item.length === 2 && this.nonEmpty(item[0]) && this.nonEmpty(item[1]), `${where} must be [title, text]`);
        if (Array.isArray(item)) for (const [i, value] of item.entries()) {
          this.plainCopy(`${where}[${i}]`, value);
          this.noReportMeta(`${where}[${i}]`, value);
        }
      }
    }
    r.check(this.nonEmpty(data.proof), `${prefix}.proof must be a non-empty plain string`);
    this.plainCopy(`${prefix}.proof`, data.proof);
    this.noReportMeta(`${prefix}.proof`, data.proof);
    this.auditText(prefix, data, quoteIndex, statedText);
    this.commitmentChecks.checkPage(prefix, 'generated', { proofText: data.proof }, statedText);
  }

  checkPractice(label, data, pages, quoteIndex, statedText, pageIds) {
    const r = this.report;
    const prefix = `${label}: practice-customer`;
    if (!r.check(Boolean(data && data.id === 'practice-customer'), `${prefix}.js must register id "practice-customer"`)) return;
    r.check(this.date(data.built), `${prefix}.built must be YYYY-MM-DD`);
    const persona = data.persona;
    r.check(Boolean(persona && this.nonEmpty(persona.name) && this.nonEmpty(persona.role) && this.nonEmpty(persona.situation)), `${prefix}.persona needs name, role and situation`);
    r.check(Boolean(persona && /^[A-Z][a-z]+(?:['-][A-Z]?[a-z]+)?$/.test(persona.name)), `${prefix}.persona.name must be one invented first name`);
    if (persona && persona.quote) this.quote(`${prefix}.persona.quote`, persona.quote, quoteIndex);
    else r.check(false, `${prefix}.persona.quote must be [verbatim text, author, research ref]`);
    if (r.check(Array.isArray(data.lines) && data.lines.length === 3, `${prefix}.lines must contain exactly three copy lines`)) {
      data.lines.forEach((line, index) => {
        const where = `${prefix}.lines[${index}]`;
        r.check(Array.isArray(line) && line.length === 3 && this.nonEmpty(line[0]) && this.nonEmpty(line[1]), `${where} must be [verbatim copy, owner-facing label, pageId]`);
        if (!Array.isArray(line) || line.length !== 3) return;
        this.pageReference(`${where}[2]`, line[2], pageIds);
        const source = pages && pages[line[2]];
        const sourceText = this.textValues(source).map((item) => this.verbatimText(item.text)).join('\n');
        r.check(Boolean(source && sourceText.includes(this.verbatimText(line[0]))), `${where}[0] must appear verbatim in the cited page data (${line[2]})`);
        this.plainCopy(`${where}[0]`, line[0]);
        this.plainCopy(`${where}[1]`, line[1]);
      });
    }
    this.plainCopy(`${prefix}.persona.role`, persona && persona.role);
    this.plainCopy(`${prefix}.persona.situation`, persona && persona.situation);
    this.auditText(prefix, data, quoteIndex, statedText);
  }

  run(label, siteRel, pages, quoteIndex, statedText) {
    const pageIds = this.pageIds(pages);
    const pathFor = (id) => join(siteRel, 'data', `${id}.js`);
    const data = {
      'implementation-plan': pages['implementation-plan'],
      'implementation-report': pages['implementation-report'],
      'practice-customer': pages['practice-customer']
    };
    for (const id of GeneratedPlanChecks.FILES) {
      if (!this.repo.exists(pathFor(id))) continue;
      if (!this.report.check(Boolean(data[id]), `${label}: data/${id}.js did not register EmpathyMap.page({...})`)) continue;
      if (id === 'implementation-plan') this.checkPlan(label, data[id], pages, quoteIndex, statedText, pageIds);
      if (id === 'implementation-report') this.checkReport(label, data[id], pages, quoteIndex, statedText, pageIds);
      if (id === 'practice-customer') this.checkPractice(label, data[id], pages, quoteIndex, statedText, pageIds);
    }
  }
}

/** Cross-checks the plain-text Markdown mirrors against the site data they mirror. */
class MirrorChecks {
  static RESEARCH_MIRRORS = [
    { area: 'av', file: 'BUYERS-JOURNEY.md' },
    { area: 'bj', file: 'BUYERS-JOURNEY.md' },
    { area: 'ca', file: 'COMPETITIVE-ANALYSIS.md' }
  ];
  static MARKETING_MIRRORS = [{ area: 'copy', file: 'MARKETING-COPY.md' }];
  static PAGE_HEADING = /^## ([a-z]{2}-\d{2}) · /;
  static RESEARCH_QUOTE = /^- \*\*(Q\d+)\*\* · .*? — "(.*)" \(\[Source\]\((.*)\)\)\s*$/;
  static CITED_QUOTE = /^- \*\*([a-z]{2}-\d{2}) (Q\d+)\*\* · .* · (\S+)\s*$/;

  constructor(repo, report) { this.repo = repo; this.report = report; }

  read(mapDir, file) {
    const rel = join(mapDir, file);
    return this.repo.exists(rel) ? readFileSync(this.repo.path(rel), 'utf8') : null;
  }

  /** Returns [{ref, text, url, line}] from a BUYERS-JOURNEY.md / COMPETITIVE-ANALYSIS.md style mirror. */
  parseResearch(md) {
    const out = [];
    let pageId = '';
    md.split('\n').forEach((line, i) => {
      const h = line.match(MirrorChecks.PAGE_HEADING);
      if (h) { pageId = h[1]; return; }
      if (/^## /.test(line)) { pageId = ''; return; }
      const q = line.match(MirrorChecks.RESEARCH_QUOTE);
      if (q && pageId) out.push({ ref: `${pageId} ${q[1]}`, text: q[2], url: q[3], line: i + 1 });
    });
    return out;
  }

  /** Returns [{ref, text, url, line}] from an OFFER.md / MARKETING-COPY.md style mirror (quote in a "  > " block). */
  parseCited(md) {
    const lines = md.split('\n');
    const out = [];
    for (let i = 0; i < lines.length; i += 1) {
      const m = lines[i].match(MirrorChecks.CITED_QUOTE);
      if (!m) continue;
      let j = i + 1;
      while (j < lines.length && lines[j].trim() === '') j += 1;
      const body = [];
      while (j < lines.length && /^\s*>/.test(lines[j])) { body.push(lines[j].replace(/^\s*>\s?/, '')); j += 1; }
      out.push({ ref: `${m[1]} ${m[2]}`, text: body.join(' '), url: m[3], line: i + 1 });
    }
    return out;
  }

  compare(label, file, entries, quoteIndex) {
    const r = this.report;
    for (const e of entries) {
      const where = `${label}: ${file}:${e.line} ${e.ref}`;
      const q = quoteIndex.get(e.ref);
      if (!r.check(Boolean(q), `${where}: quote is not in site/data (mirror and data out of sync)`)) continue;
      r.check(QuoteFingerprint.normalizeText(e.text) === QuoteFingerprint.normalizeText(q.text),
        `${where}: quote text does not match site/data/${q.pageId}.js (mirror and data out of sync)`);
      r.check(String(e.url).trim() === String(q.url).trim(),
        `${where}: source url does not match site/data/${q.pageId}.js (mirror and data out of sync)`);
    }
  }

  /** Every present page in the area has its current main statement in the mirror (catches stale mirrors). */
  checkStatements(label, file, md, area, pages) {
    const flat = QuoteFingerprint.normalizeText(md);
    for (const p of Spec.pagesInArea(area)) {
      const d = pages[p.id];
      if (!d || !d.statement || typeof d.statement.text !== 'string' || !d.statement.text.trim()) continue;
      this.report.check(flat.includes(QuoteFingerprint.normalizeText(d.statement.text)),
        `${label}: ${file} is stale: it does not contain the current ${p.id} main statement (regenerate ${file} from site/data)`);
    }
  }

  /** BUYERS-JOURNEY.md carries each page's three perspectives too: the owner's view, the competitor read and both confirmation lines. */
  checkPerspectives(label, file, md, area, pages) {
    if (!Spec.PERSPECTIVE_AREAS.includes(area)) return;
    const flat = QuoteFingerprint.normalizeText(md);
    for (const p of Spec.pagesInArea(area)) {
      const d = pages[p.id];
      if (!d) continue;
      const c = d.confirmation || {};
      const parts = { ownerView: d.ownerView && d.ownerView.text, competitorView: d.competitorView && d.competitorView.text,
        'confirmation.competitors': c.competitors && c.competitors.text, 'confirmation.owner': c.owner && c.owner.text };
      for (const [name, text] of Object.entries(parts)) {
        if (typeof text !== 'string' || !text.trim()) continue;
        this.report.check(flat.includes(QuoteFingerprint.normalizeText(text)), `${label}: ${file} is stale: it does not contain the current ${p.id} ${name} (regenerate ${file} from site/data)`);
      }
    }
  }

  /** Every "[Confirm before publishing: ...]" suggestion in the area's data shows up the same way in the mirror. */
  checkConfirmMarkers(label, file, md, area, pages) {
    const flat = HtmlUtils.collapse(QuoteFingerprint.normalizeText(md));
    const markers = new CommitmentChecks(this.report, new QuotePhraseScanner());
    for (const p of Spec.pagesInArea(area)) {
      if (!pages[p.id]) continue;
      for (const body of markers.markers(pages[p.id], '')) {
        const want = HtmlUtils.collapse(QuoteFingerprint.normalizeText(`[${Spec.CONFIRM_LABEL}: ${body}]`));
        this.report.check(flat.includes(want), `${label}: ${file} is missing the ${p.id} suggestion "${want}" (regenerate ${file} from site/data)`);
      }
    }
  }

  run(mapDir, label, pages, quoteIndex) {
    const r = this.report;
    for (const m of MirrorChecks.RESEARCH_MIRRORS) {
      const present = Spec.pagesInArea(m.area).filter((p) => pages[p.id]);
      if (!present.length) continue;
      const md = this.read(mapDir, m.file);
      if (md == null) continue;
      const entries = this.parseResearch(md);
      this.compare(label, m.file, entries, quoteIndex);
      const listed = new Set(entries.map((e) => e.ref));
      for (const p of present) {
        for (const q of (Array.isArray(pages[p.id].quotes) ? pages[p.id].quotes : [])) {
          if (q && q.id) r.check(listed.has(`${p.id} ${q.id}`), `${label}: ${m.file} is missing quote ${p.id} ${q.id} from site/data/${p.id}.js`);
        }
      }
      this.checkStatements(label, m.file, md, m.area, pages);
      this.checkPerspectives(label, m.file, md, m.area, pages);
    }
    for (const m of MirrorChecks.MARKETING_MIRRORS) {
      if (!Spec.pagesInArea(m.area).some((p) => pages[p.id])) continue;
      const md = this.read(mapDir, m.file);
      if (md == null) continue;
      this.compare(label, m.file, this.parseCited(md), quoteIndex);
      this.checkStatements(label, m.file, md, m.area, pages);
      this.checkConfirmMarkers(label, m.file, md, m.area, pages);

    }
  }
}

// Story: Owners can review complete sales copy and answered FAQs in the Website build-out.
// Asked: 2027-01-01 · Source: remove-general-copy/ACCEPTANCE.md A3–A4
// Catches: missing or reordered sales beats, empty answers, and missing below-frame review guidance.
class SalesPageChecks {
  constructor(report) { this.report = report; }
  run(label, html) {
    const r = this.report, raw = String(html || '');
    const start = raw.indexOf('<div class="px-panel wb-frame"');
    const end = raw.indexOf('What each section does', start);
    r.check(start !== -1 && end > start, `${label}: complete sales copy must render inside wb-frame`);
    const frame = start !== -1 && end > start ? raw.slice(start, end) : '';
    const beats = [...frame.matchAll(/\bdata-beat="([^"]+)"/g)].map((m) => m[1]);
    const required = Spec.LANDING_BEATS.filter((id) => !Spec.LANDING_OPTIONAL_BEATS.has(id));
    r.check(required.every((id) => beats.includes(id)), `${label}: missing required beats [${required.filter((id) => !beats.includes(id)).join(', ')}]`);
    r.check(beats.every((id, i) => Spec.LANDING_BEATS.includes(id) && (!i || Spec.LANDING_BEATS.indexOf(beats[i - 1]) < Spec.LANDING_BEATS.indexOf(id))), `${label}: sales beats are out of canonical order`);
    const faq = frame.match(/<div class="wb-sf-faq-item">[\s\S]*?<\/div>/g) || [];
    r.check(faq.every((item) => {
      const paragraphs = [...item.matchAll(/<p\b[^>]*>([\s\S]*?)<\/p>/g)].map((m) => HtmlUtils.stripTags(m[1]).trim());
      return paragraphs.length === 2 && paragraphs.every((text) => text && !/^\s*\[[^\]]+\]\s*$/.test(text));
    }), `${label}: FAQ rows must have visible questions and answers`);
    r.check(end > start && raw.indexOf('Before you publish', end) > end, `${label}: traceability and Before you publish must render below wb-frame`);
  }
}

// Story: Owners can use Website pages and the social sales-page link without retired copy files.
// Asked: 2027-01-01 · Source: remove-general-copy/ACCEPTANCE.md A5
// Catches: rendering depends on of-*/mc-landing data, S7 points to a retired page, or Business requests a retired rebuild.
class RetiredCopyIndependenceChecks {
  constructor(repo, report) { this.repo = repo; this.report = report; }
  run(t) {
    const dir = mkdtempSync(join(tmpdir(), 'marketing-no-retired-copy-'));
    try {
      cpSync(this.repo.path(t), dir, { recursive: true });
      const data = join(dir, 'data');
      mkdirSync(data, { recursive: true });
      for (const file of readdirSync(data)) if (/^(?:of-.*|mc-landing)\.js$/.test(file)) rmSync(join(data, file));
      const fixtures = ['wb-home', 'wb-services', 'wb-about', 'sm-strategy'].map((id) => ({
        id, built: '2027-01-01', source: 'derived', path: '/', blurb: 'Synthetic page', sections: [], blocks: [],
        plan: { steps: [{ id: 'S7', done: false, text: 'Prepare for the call.' }] }
      }));
      const ctx = new SiteRenderer(dir).load(fixtures.map((page) => `EmpathyMap.page(${JSON.stringify(page)});`).join('\n') + `\nEmpathyMap.business(${JSON.stringify({ name: 'Corner Books', phone: '(555) 010-0199', website: 'https://example.com' })});`);
      const site = new ctx.EmpathySiteKit.EmpathySite(ctx.EmpathyMap, {});
      for (const id of ['wb-home', 'wb-services', 'wb-about', 'business', 'sm-strategy']) {
        const html = site.render(id);
        this.report.check(Boolean(HtmlUtils.stripTags(html).trim()), `no retired copy: ${id} must render without retired data`);
        if (id === 'sm-strategy') {
          const step = html.slice(html.indexOf('id="step-s7"')).split('</li>')[0];
          this.report.check(/<a\b[^>]*href="website-sales-page\.html"[^>]*>[\s\S]*?Your sales page<\/a>/.test(step), 'no retired copy: S7 must link Your sales page to website-sales-page.html');
        }
        if (id === 'business') this.report.check(!/\blanding\.html\b/.test(HtmlUtils.stripTags(html)), 'no retired copy: business must not request rebuilding landing.html');
      }
    } catch (e) { this.report.error(`no retired copy: rendering failed: ${e.message}`); }
    finally { rmSync(dir, { recursive: true, force: true }); }
  }
}

class ExampleSiteChecks {
  constructor(repo, report) {
    this.repo = repo;
    this.report = report;
    this.scanner = new QuotePhraseScanner();
    this.pageChecks = new SitePageChecks(repo, report);
    this.dataChecks = new PageDataChecks(report, this.scanner);

    this.mirrorChecks = new MirrorChecks(repo, report);
    this.voiceChecks = new EvidenceVoiceChecks(report);
    this.noteCountChecks = new NoteCountChecks(report);
    this.commitmentChecks = new CommitmentChecks(report, this.scanner);
    this.generatedPlanChecks = new GeneratedPlanChecks(repo, report, this.scanner, this.dataChecks.auditor, this.commitmentChecks);
  }


  run() {
    const samples = this.repo.files('examples')
      .filter((f) => f.endsWith('/site/assets/site.js'))
      .map((f) => dirname(dirname(f)));
    for (const siteRel of samples) this.checkSample(siteRel);
  }

  checkSocialAuditPlan(label, pages) {
    const audit = pages['sm-audit'], strategy = pages['sm-strategy'];
    if (!audit) return;
    const r = this.report, plan = strategy && strategy.plan && strategy.plan.steps;
    if (!r.check(Array.isArray(plan), `${label}: sm-audit requires sm-strategy plan.steps`)) return;
    const doing = (Array.isArray(audit.steps) ? audit.steps : []).filter((step) => step && step.state === 'doing').map((step) => step.id);
    for (const id of doing) {
      const matches = plan.filter((step) => step && step.id === id);
      r.check(matches.length === 1 && matches[0].done === true,
        `${label}: audit Doing step ${id} must be ticked exactly once in sm-strategy`);
      if (matches.length === 1) r.check(matches[0].doneOn === (audit.basis && audit.basis.on),
        `${label}: audit Doing step ${id} must use the audit date as sm-strategy doneOn`);
    }
    const ticked = plan.filter((step) => step && step.done === true).map((step) => step.id);
    r.check(new Set(ticked).size === ticked.length, `${label}: sm-strategy cannot tick a step more than once`);
  }

  isV2Site(siteRel, ctx) {
    const hasV2Kit = Boolean(ctx && ctx.EmpathySiteKit && Array.isArray(ctx.EmpathySiteKit.AREAS));
    const hasV2MapAreas = Boolean(ctx && ctx.EmpathyMap && ctx.EmpathyMap.overviewData && ctx.EmpathyMap.overviewData.areas);
    const hasV2MktAreas = Boolean(ctx && ctx.EmpathyMap && ctx.EmpathyMap.marketingData && ctx.EmpathyMap.marketingData.areas);
    const hasV2Data = this.repo.exists(join(siteRel, 'data/bj-01.js')) ||
      this.repo.exists(join(siteRel, 'data/ca-01.js')) ||
      this.repo.exists(join(siteRel, 'data/mc-mission.js'));
    return hasV2MapAreas || (hasV2Kit && (hasV2Data || hasV2MktAreas));
  }

  checkSample(siteRel) {
    const r = this.report;
    const mapDir = dirname(siteRel);
    const label = `sample ${basename(mapDir)}`;

    let ctx;
    try { ctx = new SiteRenderer(this.repo.path(siteRel)).load(); }
    catch (e) { r.error(`${label}: site data or script failed to load: ${e.message}`); return; }

    if (!this.isV2Site(siteRel, ctx)) {
      r.warn(`${label}: legacy v1 example site (pending v2 refresh)`);
      return;
    }

    // No old v0.2 files in example sites
    for (const f of this.repo.listDir(siteRel)) {
      r.check(!Spec.OLD_V02_HTML.test(f), `${label}: contains old v0.2 HTML file ${f}`);
    }
    for (const f of this.repo.listDir(join(siteRel, 'data'))) {
      r.check(!Spec.OLD_V02_DATA.test(f), `${label}: contains old v0.2 data file data/${f}`);
    }
    for (const f of this.repo.listDir(mapDir)) {
      r.check(!Spec.OLD_V02_MD.test(f), `${label}: contains old v0.2 Markdown file ${f}`);
    }

    // Retired general-copy artifacts stay absent from freshly unpacked sample sites.
    for (const retired of ['offer-01-statement.html', 'offer-02-building-blocks.html', 'offer-03-offer-drop.html', 'copy-landing.html', 'landing.html', 'data/of-01.js', 'data/of-02.js', 'data/of-03.js', 'data/mc-landing.js']) {
      r.check(!this.repo.exists(join(siteRel, retired)), `${label}: retired artifact ${retired} must be absent`);
    }

    r.check(!this.repo.exists(join(mapDir, 'OFFER.md')), `${label}: retired OFFER.md must be absent`);
    r.check(!this.repo.exists(join(siteRel, '.tools/build-landing.mjs')), `${label}: retired .tools/build-landing.mjs must be absent`);

    // Shells & rendered site pages
    for (const page of Spec.PAGES) {
      this.pageChecks.checkShell(siteRel, page, label, true);
    }
    const renderedById = this.pageChecks.checkRendered(siteRel, label, ctx);

    // Example strictness
    const hasBj = this.repo.exists(join(siteRel, 'data/bj-01.js'));
    const hasMkt = this.repo.exists(join(siteRel, 'data/marketing.js'));

    if (hasBj) {
      r.check(this.repo.exists(join(siteRel, 'data/map.js')), `${label}: has data/bj-01.js so data/map.js is required`);
      for (const p of [...Spec.pagesInArea('bj'), ...Spec.pagesInArea('ca')]) {
        r.check(this.repo.exists(join(siteRel, p.dataFile)), `${label}: has data/bj-01.js so ${p.dataFile} is required`);
      }
      for (const md of ['README.md', 'BUYERS-JOURNEY.md', 'COMPETITIVE-ANALYSIS.md', 'OWNER.md']) {
        r.check(this.repo.exists(join(mapDir, md)), `${label}: ${md} is missing`);
      }
      r.check(this.repo.exists(join(siteRel, 'data/owner.js')), `${label}: has data/bj-01.js so data/owner.js (the owner interview) is required`);
    }

    if (hasMkt) {
      for (const p of [...[], ...Spec.pagesInArea('copy'), ...Spec.pagesInArea('email')]) {
        r.check(this.repo.exists(join(siteRel, p.dataFile)), `${label}: has data/marketing.js so ${p.dataFile} is required`);
      }
      for (const md of ['MARKETING-COPY.md']) {
        r.check(this.repo.exists(join(mapDir, md)), `${label}: ${md} is missing`);
      }
    }

    // Data validation across every present data/<id>.js
    const pages = (ctx.EmpathyMap && ctx.EmpathyMap.pages) || {};
    const quoteIndex = this.dataChecks.buildQuoteIndex(pages, label);
    if (pages['sm-audit']) {
      const socialAudit = new SocialAuditChecks(this.repo, this.report);
      socialAudit.checkFile(join(siteRel, 'data/sm-audit.js'), quoteIndex);
      socialAudit.checkRendered(`${label}: sm-audit`, pages['sm-audit'], renderedById && renderedById.get('sm-audit'));
      this.checkSocialAuditPlan(label, pages);
    }

    this.mirrorChecks.run(mapDir, label, pages, quoteIndex);

    if (this.repo.exists(join(siteRel, 'data/map.js'))) {
      this.dataChecks.checkOverview(label, ctx.EmpathyMap.overviewData);
    }
    let owner = null;
    if (this.repo.exists(join(siteRel, 'data/owner.js'))) {
      const pc = new PerspectiveChecks(r, this.scanner);
      owner = pc.checkOwner(label, ctx.EmpathyMap.ownerData);
      pc.checkOwnerMirror(label, this.mirrorChecks.read(mapDir, 'OWNER.md'), owner);
    }
    let mktInfo = { answerKeys: new Set(), answerTexts: [] };
    if (hasMkt) {
      mktInfo = this.dataChecks.checkMarketingOverview(label, ctx.EmpathyMap.marketingData, quoteIndex);
    }

    // The Business page: required once a map has both the owner interview and marketing copy.
    let business = new BusinessFacts({});
    if (this.repo.exists(join(siteRel, 'data/owner.js')) && hasMkt) {
      r.check(this.repo.exists(join(siteRel, 'data/business.js')), `${label}: has the owner interview and marketing copy, so data/business.js (the Business page) is required`);
    }
    if (this.repo.exists(join(siteRel, 'data/business.js'))) {
      const bc = new BusinessChecks(r, this.scanner);
      business = bc.checkData(label, ctx.EmpathyMap.businessData);
      bc.checkMirror(label, this.mirrorChecks.read(mapDir, 'BUSINESS.md'), business);
      bc.checkRendered(label, renderedById, business);
      bc.checkCopyData(label, pages, business);
    }
    this.dataChecks.auditor.business = business.ready() ? business : null;

    const statedText = this.commitmentChecks.statedText(ctx.EmpathyMap.marketingData, business);
    const statedTexts = statedText ? [statedText] : [];

    for (const pageMeta of Spec.contentPages()) {
      if (!this.repo.exists(join(siteRel, pageMeta.dataFile))) continue;
      if (/^(wb-audit|wb-implement|pr-cold|pr-sales|pr-customer)$/.test(pageMeta.id)) continue; // ReviewDataChecks covers these.
      if (WebsitePlanChecks.IDS.includes(pageMeta.id)) {
        new WebsitePlanChecks(r, this.dataChecks.auditor).run(`${label}: ${pageMeta.id}`, pageMeta.id, pages[pageMeta.id], { quoteIndex, pages, renderedHtml: renderedById ? renderedById.get(pageMeta.id) : null });
        continue;
      }
      this.dataChecks.checkPage(pageMeta, pages[pageMeta.id], {
        label,
        quoteIndex,
        answerKeys: mktInfo.answerKeys,
        answerTexts: mktInfo.answerTexts,
        statedTexts,
        marketing: ctx.EmpathyMap.marketingData,
        owner,
        pages,
        business,
        renderedHtml: renderedById ? renderedById.get(pageMeta.id) : null
      });
    }

    if (renderedById && renderedById.has('wb-sales')) new SalesPageChecks(this.report).run(`${label}: wb-sales`, renderedById.get('wb-sales'));

    this.checkSocialMirror(siteRel, mapDir, label, pages);
    new SocialHistoryChecks(this.report).run(label, this.repo.path(siteRel), pages);
    SocialHistoryChecks.selfTest(this.report, pages);
    SocialRules.selfTest(this.report);
    HeadlineRule.selfTest(this.report);
    this.voiceChecks.run(label, pages, quoteIndex);
    this.noteCountChecks.run(label, pages, ctx.EmpathyMap.overviewData);
    this.commitmentChecks.run(label, pages, ctx.EmpathyMap.marketingData, renderedById, null, business);
    this.generatedPlanChecks.run(label, siteRel, pages, quoteIndex, statedText);
  }
}

/**
 * Refresh mode keeps history: a refresh backs up data/<id>.js to data/<id>.js.bak, then only appends.
 * Against that backup: every post keeps its id, place and exact content, and new ids come after; every calendar day
 * keeps its date, agenda and entries (new entries only after them, status may move from scheduled to posted or skipped);
 * every tracker row stays in order with any count already reported.
 */
class SocialHistoryChecks {
  static PAGES = ['sm-group-posts', 'sm-profile-posts', 'sm-scripts', 'sm-calendar', 'sm-tracker'];

  constructor(report) { this.report = report; }

  /** Reads a backup data file with a stub EmpathyMap; returns its page object or null. */
  static loadBak(path) {
    let out = null;
    const ctx = { EmpathyMap: { page: (o) => { out = o; } } };
    vm.createContext(ctx);
    try { vm.runInContext(readFileSync(path, 'utf8'), ctx, { filename: path }); } catch { return null; }
    return out;
  }

  run(label, siteDir, pages) {
    for (const id of SocialHistoryChecks.PAGES) {
      const bak = join(siteDir, 'data', `${id}.js.bak`);
      if (!existsSync(bak)) continue;
      const before = SocialHistoryChecks.loadBak(bak);
      if (this.report.check(Boolean(before && before.id === id), `${label}: data/${id}.js.bak must be a readable ${id} backup`)) this.compare(`${label}: ${id}`, id, before, pages[id] || {});
    }
  }

  list(v) { return Array.isArray(v) ? v.filter((x) => x && typeof x === 'object') : []; }

  compare(prefix, id, before, after) {
    const r = this.report;
    if (id === 'sm-calendar') return this.calendar(prefix, before, after);
    if (id === 'sm-tracker') return this.tracker(prefix, before, after);
    const old = this.list(before.posts), now = this.list(after.posts);
    r.check(JSON.stringify(now.slice(0, old.length).map((p) => p.id)) === JSON.stringify(old.map((p) => p.id)), `${prefix}: posts are append-only: the earlier ${old.map((p) => p.id).join(', ')} stay first and in order, new ids come after`);
    for (const p of old) {
      const q = now.find((x) => x.id === p.id);
      r.check(Boolean(q) && JSON.stringify(q) === JSON.stringify(p), `${prefix}: ${p.id} was already written, so it is never deleted, reused or rewritten`);
    }
  }

  calendar(prefix, before, after) {
    const r = this.report;
    const now = new Map(this.list(after.calendar).map((d) => [d.date, d]));
    r.check(!before.current || String(after.current || '') >= String(before.current), `${prefix}: current month never moves back (${before.current} to ${after.current})`);
    const key = (p) => JSON.stringify([p.time, p.where, p.ref]);
    const reported = (p) => p.status === 'posted' || p.status === 'skipped';
    for (const day of this.list(before.calendar)) {
      const dl = `${prefix} ${day.date}`, n = now.get(day.date);
      if (!r.check(Boolean(n), `${dl}: a calendar day is never deleted`)) continue;
      r.check(JSON.stringify(n.agenda) === JSON.stringify(day.agenda), `${dl}: an earlier day's agenda is never rewritten`);
      const was = this.list(day.posts), is = this.list(n.posts);
      r.check(JSON.stringify(is.slice(0, was.length).map(key)) === JSON.stringify(was.map(key)), `${dl}: earlier entries stay in place; add new ones after them`);
      was.forEach((p, i) => r.check(!reported(p) || reported(is[i] || {}), `${dl} ${p.ref}: a reported ${p.status} entry never goes back to scheduled`));
    }
  }

  tracker(prefix, before, after) {
    const r = this.report;
    const was = this.list(before.tracker && before.tracker.rows), is = this.list(after.tracker && after.tracker.rows);
    const key = (x) => JSON.stringify([x.date, x.where, x.ref]);
    r.check(JSON.stringify(is.slice(0, was.length).map(key)) === JSON.stringify(was.map(key)), `${prefix}: tracker rows are append-only: every earlier row stays, in order`);
    was.forEach((x, i) => {
      for (const [k] of Spec.SOCIAL.counts) if (x[k] != null) r.check(is[i] && is[i][k] != null, `${prefix}.rows[${i}].${k}: a count the user reported is never cleared`);
    });
  }

  /** Proves the history check fails on deletion, rewrite, reuse and lost counts, using the example's own data. */
  static selfTest(report, pages) {
    const cal = pages['sm-calendar'], posts = pages['sm-group-posts'], tr = pages['sm-tracker'];
    if (!cal || !posts || !tr) return;
    const copy = (o) => JSON.parse(JSON.stringify(o));
    const fails = (id, before, mutate) => { const sub = new Report(), after = copy(before); mutate(after); new SocialHistoryChecks(sub).compare('t', id, before, after); return sub.errors.length > 0; };
    report.check(!fails('sm-calendar', cal, () => {}) && !fails('sm-group-posts', posts, () => {}) && !fails('sm-tracker', tr, () => {}), 'history self-test: an unchanged copy passes');
    report.check(fails('sm-calendar', cal, (a) => a.calendar.shift()), 'history self-test: deleting a calendar day fails');
    report.check(fails('sm-calendar', cal, (a) => { a.calendar[0].posts[0].ref = 'sm-group-posts G99'; }), 'history self-test: rewriting a calendar entry fails');
    report.check(fails('sm-group-posts', posts, (a) => { a.posts[0].text += '\nEdited.'; }), 'history self-test: rewriting a post fails');
    report.check(fails('sm-group-posts', posts, (a) => { a.posts.splice(0, 1); }), 'history self-test: deleting a post fails');
    report.check(fails('sm-tracker', tr, (a) => a.tracker.rows.pop()), 'history self-test: dropping a tracker row fails');
    const counted = copy(tr); counted.tracker.rows[0].comments = 3;
    report.check(fails('sm-tracker', counted, (a) => { a.tracker.rows[0].comments = null; }), 'history self-test: clearing a reported count fails');
    const done = copy(cal); done.calendar[0].posts[0].status = 'posted';
    report.check(fails('sm-calendar', done, (a) => { a.calendar[0].posts[0].status = 'scheduled'; }), 'history self-test: un-reporting a posted entry fails');
  }
}

/** Audit data is owner-supplied evidence only; a missing platform or step cannot carry guessed metrics. */
class SocialAuditChecks {
  static SKILL = 'plugin/skills/social-audit/SKILL.md';
  static STEPS = ['S1', 'S2', 'S3', 'S4', 'S5', 'S6', 'S7'];
  static STATES = ['doing', 'partly', 'not-yet', 'not-checked'];
  static DATE = /^\d{4}-\d{2}-\d{2}$/;

  constructor(repo, report) {
    this.repo = repo;
    this.report = report;
    this.postChecks = new PostChecks(report, null, new QuotePhraseScanner());
  }

  validDate(value) {
    const date = String(value || '');
    if (!SocialAuditChecks.DATE.test(date)) return false;
    const parsed = new Date(`${date}T00:00:00.000Z`);
    return Number.isFinite(parsed.getTime()) && parsed.toISOString().slice(0, 10) === date;
  }

  run() {
    this.checkSkill();
    this.checkAnswerOnlyFixture();
  }

  checkSkill() {
    const r = this.report, file = SocialAuditChecks.SKILL;
    r.check(SkillChecks.EXPECTED.includes('social-audit'), 'SkillChecks.EXPECTED must register /social-audit');
    if (!r.check(this.repo.exists(file), `${file} must exist`)) return;
    const text = this.repo.read(file), plain = text.replace(/[‘’]/g, "'").replace(/[“”]/g, '"').replace(/`/g, ''), front = /^---\n([\s\S]*?)\n---\n/.exec(text);
    r.check(Buffer.byteLength(text, 'utf8') <= 5500, `${file} must be at most 5,500 bytes`);
    r.check(Boolean(front) && /^name:\s*social-audit\s*$/m.test(front ? front[1] : ''), `${file} must have valid social-audit frontmatter`);
    r.check(Boolean(front && /description:\s*"[^"]*audit my social media[^"]*check my social accounts[^"]*"/i.test(front[1])), `${file} description must trigger on auditing social media and checking social accounts`);
    text.split('\n').forEach((line, i) => r.check(!SkillChecks.URL.test(line), `${file}:${i + 1} contains a URL or domain`));

    // Story: Jonathon can get a truthful answers-only audit while keeping social access limited to the owner's evidence.
    // Asked: 2027-01-01 · Source: Memory/sulla/marketing-first-run-0-13-1/BRIEF.md & ACCEPTANCE.md B4
    // Catches: the audit invents evidence, writes an empty stub, or accesses another person's social account.
    r.check(/answers without screenshots[\s\S]{0,300}basis\.screenshots: 0[\s\S]{0,100}basis\.answers: true[\s\S]{0,100}posts: \[\][\s\S]{0,120}blind/i.test(plain), `${file} must support the defined answers-only sm-audit.js fields`);
    r.check(/Mark answer-supported steps checked with src: "Your answer"/i.test(plain), `${file} must cite owner answers for answer-supported checked steps`);
    r.check(/mark unchecked steps[\s\S]{0,150}not-checked[\s\S]{0,100}counts, units, aim, fix, saw, and src blank/i.test(plain) && /Update sm-strategy\.js ticks for doing steps/i.test(plain), `${file} must leave unchecked answers-only fields blank and update doing ticks`);
    r.check(/If the owner has no social accounts and skips all answers, write nothing: no empty\/stub sm-audit\.js[\s\S]{0,160}If there are accounts but neither screenshots nor answers[\s\S]{0,120}write nothing/i.test(plain), `${file} must write no audit only for no-account/all-answers-skipped, and no stub otherwise`);
    r.check(/Never fetch, scrape, (?:crawl, )?log into, or otherwise access a social profile/i.test(plain) && /A screenshot of someone else's account is not permission to audit it/i.test(plain), `${file} must forbid fetching, scraping, crawling, logging into, or auditing another person's account`);
  }

  loadPage(file) {
    const box = { window: {}, value: null };
    const ctx = { window: box.window, EmpathyMap: { page: (data) => { box.value = data; } } };
    vm.createContext(ctx);
    try { vm.runInContext(this.repo.read(file), ctx, { filename: file }); }
    catch (e) { this.report.error(`${file}: data did not load: ${e.message}`); return null; }
    return box.value || box.window.SA || null;
  }

  nonEmpty(value) { return typeof value === 'string' && value.trim().length > 0; }

  hasNumberOrScore(value, key = '') {
    if (/score|count|metric|number/i.test(key)) return true;
    if (typeof value === 'number') return true;
    if (typeof value === 'string') return /\d/.test(value);
    if (Array.isArray(value)) return value.some((item) => this.hasNumberOrScore(item));
    if (value && typeof value === 'object') return Object.entries(value).some(([k, v]) => k !== 'id' && k !== 'state' && this.hasNumberOrScore(v, k));
    return false;
  }

  checkFile(file, quoteIndex) {
    const r = this.report, label = `${file}`, data = this.loadPage(file);
    if (!r.check(Boolean(data && typeof data === 'object'), `${label}: data/sm-audit.js must register a page object`)) return;
    r.check(data.id === 'sm-audit', `${label}: id must be "sm-audit"`);
    r.check(data.source === 'audit', `${label}: source must be "audit"`);
    const basis = data.basis || {};
    r.check(Number.isInteger(basis.screenshots) && basis.screenshots >= 0, `${label}: basis.screenshots must be a non-negative count`);
    r.check(typeof basis.answers === 'boolean', `${label}: basis.answers must say whether answers were provided`);
    r.check(this.validDate(basis.on) && this.validDate(basis.next), `${label}: basis.on and basis.next must be valid YYYY-MM-DD dates`);
    if (this.validDate(basis.on) && this.validDate(basis.next)) r.check(basis.next > basis.on, `${label}: basis.next must follow basis.on`);
    const steps = data.steps;
    if (r.check(Array.isArray(steps) && steps.length === 7, `${label}: steps must contain exactly seven method steps`)) {
      const ids = steps.map((step) => step && step.id);
      r.check(JSON.stringify(ids) === JSON.stringify(SocialAuditChecks.STEPS), `${label}: steps must be S1 through S7 in method order`);
      steps.forEach((step, i) => {
        const at = `${label}: steps[${i}]`;
        if (!r.check(Boolean(step && typeof step === 'object'), `${at} must be an object`)) return;
        r.check(SocialAuditChecks.STATES.includes(step.state), `${at}.state must be one of ${SocialAuditChecks.STATES.join(', ')}`);
        if (step.state === 'not-checked') {
          r.check(!this.nonEmpty(step.saw) && !this.nonEmpty(step.src), `${at}: not-checked steps cannot claim evidence or a source`);
          r.check(['you', 'unit', 'aim', 'fix'].every((key) => step[key] == null || step[key] === ''), `${at}: not-checked steps must leave counts, units, aim, and fix blank`);
          r.check(!this.hasNumberOrScore(step), `${at}: not-checked steps cannot carry numbers or scores`);
        } else if (SocialAuditChecks.STATES.includes(step.state)) {
          r.check(this.nonEmpty(step.saw) && this.nonEmpty(step.src), `${at}: checked steps need evidence and its source`);
        }
      });
    }

    const order = data.order;
    if (r.check(Array.isArray(order) && order.length === SocialAuditChecks.STEPS.length,
      `${label}: order must contain all seven step IDs once`)) {
      const unique = new Set(order);
      r.check(unique.size === SocialAuditChecks.STEPS.length && order.every((id) => SocialAuditChecks.STEPS.includes(id)),
        `${label}: order must contain each of S1 through S7 exactly once`);
      const doing = new Set((Array.isArray(steps) ? steps : []).filter((step) => step && step.state === 'doing').map((step) => step.id));
      const firstGap = order.findIndex((id) => !doing.has(id));
      r.check(firstGap < 0 || (order.slice(0, firstGap).every((id) => doing.has(id)) && order.slice(firstGap).every((id) => !doing.has(id))),
        `${label}: order must list Doing steps first, then gaps in fix-priority order`);
    }

    const fixes = data.fixes;
    if (r.check(Array.isArray(fixes) && fixes.length <= 3, `${label}: fixes must be an array of at most three ranked items`)) {
      const pageIds = new Set(Spec.PAGES.map((page) => page.id));
      fixes.forEach((fix, i) => {
        const at = `${label}: fixes[${i}]`;
        if (!r.check(Boolean(fix && typeof fix === 'object'), `${at} must be an object`)) return;
        r.check(this.nonEmpty(fix.quote) || this.nonEmpty(fix.seen), `${at} needs evidence in quote or seen`);
        r.check(this.nonEmpty(fix.why), `${at}.why must explain the impact`);
        r.check(this.nonEmpty(fix.do), `${at}.do must give the exact fix`);
        r.check(Array.isArray(fix.pages) && fix.pages.length > 0 && fix.pages.every((id) => pageIds.has(id)), `${at}.pages must link to existing page IDs`);
      });
    }

    const posts = data.posts;
    const blindExplainsMissingEvidence = this.nonEmpty(data.blind) && /\bprofile[- ]only\b|\bblurry screenshots?\b/i.test(data.blind);
    const answersOnly = basis.screenshots === 0 && basis.answers === true && this.nonEmpty(data.blind) && /\bno screenshots?\b|\bwithout screenshots?\b/i.test(data.blind);
    const noPostEvidence = Array.isArray(posts) && posts.length === 0 && (blindExplainsMissingEvidence || answersOnly);
    if (r.check(Array.isArray(posts) && (noPostEvidence || (posts.length >= 2 && posts.length <= 3)), `${label}: posts must contain two or three owner posts, or zero only when blind explains profile-only, blurry screenshots, or answers-only with no screenshots`)) {
      posts.forEach((post, i) => {
        const at = `${label}: posts[${i}]`;
        if (!r.check(Boolean(post && typeof post === 'object'), `${at} must be an object`)) return;
        r.check(this.nonEmpty(post.verdict), `${at}.verdict is required`);
        r.check(this.nonEmpty(post.after), `${at}.after must contain the rewrite`);
        const words = post.words;
        r.check(Array.isArray(words), `${at}.words must be an array`);
        const ref = this.nonEmpty(post.ref) && quoteIndex ? quoteIndex.get(post.ref.trim()) : null;
        if (Array.isArray(words) && words.length) r.check(this.nonEmpty(post.ref), `${at}.ref is required when words is non-empty`);
        if (this.nonEmpty(post.ref)) r.check(Boolean(ref && Spec.AUDIENCE_VOICES.has(ref.voice)), `${at}.ref must resolve to a buyer or prospect quote`);
        if (Array.isArray(words)) words.forEach((phrase, j) => {
          const phraseLabel = `${at}.words[${j}]`;
          if (!r.check(this.nonEmpty(phrase), `${phraseLabel} must be a non-empty verbatim phrase`)) return;
          if (ref && Spec.AUDIENCE_VOICES.has(ref.voice)) r.check(ref.text.includes(phrase), `${phraseLabel} must appear verbatim in ${post.ref}`);
        });
        if (this.nonEmpty(post.after)) this.postChecks.checkAuditVoice(at, post.after);
      });
    }

    const platforms = data.platforms;
    if (r.check(Array.isArray(platforms), `${label}: platforms must be an array`)) {
      platforms.forEach((platform, i) => {
        const at = `${label}: platforms[${i}]`;
        if (!r.check(Boolean(platform && typeof platform === 'object' && this.nonEmpty(platform.name)), `${at} needs a platform name`)) return;
        const checked = this.nonEmpty(platform.saw);
        if (!checked) {
          r.check(JSON.stringify(Object.keys(platform).sort()) === JSON.stringify(['name']), `${at}: a platform with no evidence must be name-only (Not checked), without counts or scores`);
          r.check(!this.hasNumberOrScore(platform), `${at}: a platform with no evidence cannot carry numbers or scores`);
        }
      });
    }

    this.checkEvidenceBookingLinks(label, data);
    this.checkHistory(label, data);
  }

  // Story: Jonathon can complete a truthful answers-only social assessment and see only the evidence the owner supplied.
  // Asked: 2027-01-01 · Source: Memory/sulla/marketing-first-run-0-13-1/BRIEF.md & ACCEPTANCE.md B4, B5
  // Catches: empty posts are rejected or the rendered audit claims screenshots/posts that were not provided.
  checkAnswerOnlyFixture() {
    const sample = 'examples/sample-map/independent-coffee-shop-owners/site/data/sm-audit.js';
    if (!this.repo.exists(sample)) return;
    const base = this.loadPage(sample);
    if (!base) return;
    const fixture = JSON.parse(JSON.stringify(base));
    fixture.basis = { screenshots: 0, answers: true, on: '2027-01-01', next: '2027-01-15' };
    fixture.posts = [];
    fixture.blind = 'No screenshots were provided; this is an answers-only assessment.';
    fixture.steps = SocialAuditChecks.STEPS.map((id) => id === 'S1'
      ? { id, state: 'doing', you: '4', unit: 'groups', aim: '3–5', saw: 'You are in four groups.', src: 'Your answer', fix: '' }
      : { id, state: 'not-checked', you: '', unit: '', aim: '', saw: '', src: '', fix: '' });
    fixture.order = [...SocialAuditChecks.STEPS];
    fixture.fixes = [];
    fixture.platforms = [];
    const temp = mkdtempSync(join(tmpdir(), 'marketing-social-audit-'));
    try {
      const site = join(temp, 'site');
      cpSync(this.repo.path('template-src/site-template'), site, { recursive: true });
      mkdirSync(join(site, 'data'), { recursive: true });
      const fixtureFile = join(site, 'data/sm-audit.js');
      writeFileSync(fixtureFile, `EmpathyMap.page(${JSON.stringify(fixture)});`);
      const fixtureRepo = { exists: (f) => f === fixtureFile, read: () => readFileSync(fixtureFile, 'utf8') };
      const checks = new Report();
      new SocialAuditChecks(fixtureRepo, checks).checkFile(fixtureFile, new Map());
      this.report.check(checks.errors.length === 0, `answers-only audit fixture must pass SocialAuditChecks.checkFile (${checks.errors.join(' | ')})`);
      const ctx = new SiteRenderer(site).load();
      const html = new SiteRenderer(site).pages(ctx).find((x) => x.page.id === 'sm-audit')?.html || '';
      this.report.check(html.includes('Based on your answers,') && !html.includes('0 screenshots') && !html.includes('your screenshots'), 'answers-only audit must render a truthful answers subtitle without screenshot wording');
      this.report.check(!html.includes('Your posts, rewritten'), 'answers-only audit with no owner posts must omit the rewritten-posts section');
      const negative = JSON.parse(JSON.stringify(fixture));
      negative.blind = 'No profile details were available.';
      const negativeFile = join(temp, 'negative.js');
      writeFileSync(negativeFile, `EmpathyMap.page(${JSON.stringify(negative)});`);
      const negativeRepo = { exists: (f) => f === negativeFile, read: () => readFileSync(negativeFile, 'utf8') };
      const negativeChecks = new Report();
      new SocialAuditChecks(negativeRepo, negativeChecks).checkFile(negativeFile, new Map());
      this.report.check(negativeChecks.errors.some((e) => e.includes('posts must contain')), 'empty posts without an allowed evidence explanation must fail');
    } finally { rmSync(temp, { recursive: true, force: true }); }
  }

  checkEvidenceBookingLinks(label, data) {
    const fixes = Array.isArray(data.fixes) ? data.fixes.map((fix) => {
      if (!fix || typeof fix !== 'object') return fix;
      const { quote, seen, ...action } = fix;
      return action;
    }) : data.fixes;
    const posts = Array.isArray(data.posts) ? data.posts.map((post) => {
      if (!post || typeof post !== 'object') return post;
      const { before, bad, ...rewrite } = post;
      return rewrite;
    }) : data.posts;
    const nonEvidence = Object.assign({}, data, { fixes, posts });
    const links = SocialRules.bookingLinks(nonEvidence);
    this.report.check(links.length === 0,
      `${label}: no booking or scheduling links outside owner-evidence fields (found ${links.join(', ')})`);
  }

  checkHistory(label, data) {
    const r = this.report, history = data.history == null ? [] : data.history;
    if (!r.check(Array.isArray(history), `${label}: history must be an array`)) return;
    history.forEach((run, i) => {
      const at = `${label}: history[${i}]`;
      if (!r.check(Boolean(run && typeof run === 'object'), `${at} must be an object`)) return;
      const dateOk = this.validDate(run.on);
      r.check(dateOk, `${at}.on must be a valid YYYY-MM-DD date`);
      const past = run.steps;
      if (r.check(Boolean(past && typeof past === 'object' && !Array.isArray(past)), `${at}.steps must map S1 through S7 to states`)) {
        const ids = Object.keys(past);
        const unknown = ids.filter((id) => !SocialAuditChecks.STEPS.includes(id));
        const missing = SocialAuditChecks.STEPS.filter((id) => !Object.hasOwn(past, id));
        unknown.forEach((id) => r.check(false, `${at}.steps has unknown step id "${id}"`));
        r.check(unknown.length === 0 && missing.length === 0,
          `${at}.steps must have exactly S1 through S7 (missing [${missing.join(', ')}], unknown [${unknown.join(', ')}])`);
        for (const id of SocialAuditChecks.STEPS) {
          if (Object.hasOwn(past, id)) r.check(SocialAuditChecks.STATES.includes(past[id]),
            `${at}.steps.${id} must be one of ${SocialAuditChecks.STATES.join(', ')}`);
        }
      }
      const before = history[i - 1] || {};
      if (i > 0 && dateOk && this.validDate(before.on)) r.check(run.on >= before.on, `${at}: history must be oldest-first`);
    });

    const prior = history[history.length - 1];
    if (prior && this.validDate(prior.on) && this.validDate(data.basis && data.basis.on)) {
      r.check(prior.on <= data.basis.on, `${label}: history must be oldest-first and must not follow the current audit date`);
    }
  }

  checkRendered(label, data, html) {
    if (html && data && data.basis) {
      const count = Number(data.basis.screenshots);
      if (count === 0 && data.basis.answers === true) {
        this.report.check(html.includes('Based on your answers,') && !html.includes('0 screenshots') && !html.includes('your screenshots'), `${label}: answers-only subtitle must reflect answers without screenshot wording`);
        if (Array.isArray(data.posts) && data.posts.length === 0) this.report.check(!html.includes('Your posts, rewritten'), `${label}: no rewritten-posts section when owner posts were not supplied`);
      } else if (Number.isInteger(count) && count > 0 && data.basis.answers === true) {
        this.report.check(html.includes(`Based on ${count} screenshot${count === 1 ? '' : 's'} and your answers,`), `${label}: screenshot-plus-answers subtitle must state both evidence sources`);
        if (Array.isArray(data.posts) && data.posts.length) this.report.check(html.includes('Your posts, rewritten'), `${label}: owner rewrites must render when posts are supplied`);
      }
    }
    const history = Array.isArray(data && data.history) ? data.history : [];
    const last = history[history.length - 1];
    if (!last || !html) return;
    const previous = Object.values(last.steps || {}).filter((state) => state === 'doing').length;
    const current = (data.steps || []).filter((step) => step && step.state === 'doing').length;
    this.report.check(html.includes('Since your last audit') && html.includes(`${previous} of 7 → ${current} of 7`),
      `${label}: rendered change since last audit must use the latest history entry and current doing-step count`);
    const at = html.indexOf('Since your last audit');
    const start = html.lastIndexOf('<section', at), end = html.indexOf('</section>', at);
    const section = start >= 0 && end > at ? html.slice(start, end) : '';
    const currentById = new Map((data.steps || []).map((step) => [step.id, step.state]));
    for (const [id, before] of Object.entries(last.steps || {})) {
      const after = currentById.get(id);
      if (before === 'not-checked' || after === before || !SocialAuditChecks.STATES.includes(after)) continue;
      const index = SocialAuditChecks.STEPS.indexOf(id), title = Spec.SOCIAL.plan[index] && Spec.SOCIAL.plan[index][1];
      this.report.check(Boolean(title) && section.includes(title), `${label}: since-last-audit section must identify changed step ${id}`);
    }
  }
}

/** SOCIAL-MEDIA.md mirrors the social method/evidence pages: every place link and every post (heading and exact text). */
ExampleSiteChecks.prototype.checkSocialMirror = function (siteRel, mapDir, label, pages) {
  const r = this.report;
  const social = Spec.pagesInArea('social').filter((page) => page.id !== 'sm-audit');
  if (!social.some((p) => this.repo.exists(join(siteRel, p.dataFile)))) return;
  for (const p of social) r.check(this.repo.exists(join(siteRel, p.dataFile)), `${label}: has Social Media pages so ${p.dataFile} is required`);
  const md = this.mirrorChecks.read(mapDir, 'SOCIAL-MEDIA.md');
  if (!r.check(md != null, `${label}: SOCIAL-MEDIA.md is missing`)) return;
  for (const p of social) {
    const d = pages[p.id] || {};
    r.check(md.includes(`## ${p.title}`) && md.includes(String(d.statement && d.statement.text || '\u0000')), `${label}: SOCIAL-MEDIA.md must carry ${p.id} with its current main statement`);
    for (const pl of Array.isArray(d.places) ? d.places : []) r.check(md.includes(String(pl.url)), `${label}: SOCIAL-MEDIA.md is missing place ${pl.id} (${pl.url})`);
    for (const po of Array.isArray(d.posts) ? d.posts : []) {
      r.check(md.includes(`### ${po.id} · ${po.title}`) && md.includes(String(po.text)), `${label}: SOCIAL-MEDIA.md must carry ${p.id} ${po.id} with its exact text`);
    }
  }
};

/** Website audit, website implementation and practice history data (data/wb-audit.js, data/wb-implement.js, data/pr-*.js):
    shape and state values only, in every example site that has them. */
class ReviewDataChecks {
  static CHECKS = 'hero start phone how testimonials steps guarantee plain feedback faq results sales policies contact services about team human pages brand badges'.split(' ');
  static STATES = ['doing', 'partly', 'not-yet', 'not-checked'];
  static DATE = /^\d{4}-\d{2}-\d{2}$/;
  static ROWS = {
    'pr-cold': ['Opener', 'Problem found', 'Relevance of the meeting', 'Trust', 'The ask', 'Show-up proofing', 'Objection isolation', 'Personality handling', 'Covertness', 'They said it'],
    'pr-sales': ['P1 surface problem', 'P2 emotional pain', 'P3 duration', 'D1 surface desire', 'D2 emotional desire', 'D3 duration of wanting', 'Take-away (they said it)', 'Buying gap', 'Offer relevance', 'Trust while presenting', 'Clarity (x of 4)', 'Decision authority locked before the ask', 'Objections handled before the ask', 'Q1 soft commitment', 'Q2 big commitment', 'Objection isolation', 'Getting paid', 'Personality handling', 'Covertness', 'They said it']
  };

  constructor(repo, report) { this.repo = repo; this.report = report; }

  // The object a data file passes to EmpathyMap.page(), or null when it does not parse.
  load(rel) {
    let got = null;
    try { vm.runInNewContext(this.repo.read(rel), { EmpathyMap: { page: (d) => { got = d; } } }); } catch (e) { /* reported below */ }
    return got;
  }

  str(v) { return typeof v === 'string' && v.trim() !== ''; }

  run() {
    const pages = new Set(Spec.PAGES.map((p) => p.id).concat('website-overview', 'wb-home', 'wb-results', 'wb-sales', 'wb-policies', 'wb-contact', 'wb-services', 'wb-about', 'wb-team'));
    for (const dir of this.repo.listDir('examples/sample-map')) {
      const at = `examples/sample-map/${dir}/site/data`;
      let audit = null;
      for (const id of ['wb-audit', 'wb-implement', 'pr-cold', 'pr-sales', 'pr-customer']) {
        const rel = `${at}/${id}.js`;
        if (!this.repo.exists(rel)) continue;
        const d = this.load(rel), r = this.report, L = rel;
        if (!r.check(d && d.id === id && ReviewDataChecks.DATE.test(d.built), `${L}: must call EmpathyMap.page with id "${id}" and a YYYY-MM-DD built date`)) continue;
        if (id === 'wb-audit') { audit = d; this.audit(L, d, pages); } else if (id === 'wb-implement') this.implement(L, d, audit); else this.practice(L, id, d);
      }
    }
  }

  audit(L, d, pages) {
    const r = this.report, S = ReviewDataChecks.STATES, C = Array.isArray(d.checks) ? d.checks : [], fixes = Array.isArray(d.fixes) ? d.fixes : [];
    r.check(d.basis && ReviewDataChecks.DATE.test(d.basis.on) && this.str(d.basis.sources), `${L}: basis needs on (YYYY-MM-DD) and sources`);
    r.check(JSON.stringify(C.map((c) => c && c.id)) === JSON.stringify(ReviewDataChecks.CHECKS), `${L}: checks must list all ${ReviewDataChecks.CHECKS.length} check ids in page order`);
    C.forEach((c, i) => {
      r.check(c && this.str(c.t) && pages.has(c.a) && S.includes(c.state), `${L}: checks[${i}] needs t, a registered plan page, and state ${S.join('|')}`);
      if (c && c.state !== 'not-checked') r.check(this.str(c.saw) && this.str(c.src), `${L}: checks[${i}] needs saw and src unless not-checked`);
      if (c && 'fix' in c) r.check(Number.isInteger(c.fix) && c.fix >= 1 && c.fix <= fixes.length, `${L}: checks[${i}].fix must number one of the fixes`);
    });
    r.check(fixes.length >= 1 && fixes.length <= 3 && fixes.every((f) => f && this.str(f.title) && this.str(f.why) && this.str(f.do) && Array.isArray(f.checks) && f.checks.every((x) => ReviewDataChecks.CHECKS.includes(x))), `${L}: fixes must be 1-3 items with title, why, do and known check ids`);
    const h = Array.isArray(d.history) ? d.history : [];
    r.check(h.every((x) => x && ReviewDataChecks.DATE.test(x.on) && x.on < d.basis.on && x.checks && Object.entries(x.checks).every(([k, v]) => ReviewDataChecks.CHECKS.includes(k) && S.includes(v))), `${L}: history entries need an earlier on date and known check states`);
    r.check(h.every((x, i) => !i || h[i - 1].on <= x.on), `${L}: history must be oldest first`);
  }

  implement(L, d, audit) {
    const r = this.report, open = new Set((audit && Array.isArray(audit.checks) ? audit.checks : []).filter((c) => c && c.state !== 'doing').map((c) => c.id)), st = Array.isArray(d.steps) ? d.steps : [];
    r.check(audit && st.length > 0, `${L}: needs data/wb-audit.js and at least one step`);
    r.check(new Set(st.map((s) => s && s.id)).size === st.length, `${L}: step ids must be unique`);
    st.forEach((s, i) => r.check(s && open.has(s.id) && this.str(s.t) && this.str(s.do), `${L}: steps[${i}] needs t, do and the id of an audit check that is not doing`));
    r.check([...open].every((id) => st.some((s) => s && s.id === id)), `${L}: every audit check that is not doing needs a step`);
  }

  practice(L, id, d) {
    const r = this.report, ss = Array.isArray(d.sessions) ? d.sessions : [];
    r.check(ss.length > 0, `${L}: sessions must be a non-empty array`);
    ss.forEach((s, i) => {
      const at = `${L}: sessions[${i}]`;
      r.check(s && ReviewDataChecks.DATE.test(s.on), `${at}.on must be YYYY-MM-DD`);
      if (id === 'pr-customer') { r.check(/^\d{4}-\d{2}-\d{2}-\d{4}-interview(-\d+)?\.md$/.test(s.file) && [s.tested, s.learned].every((a) => Array.isArray(a) && a.length && a.every((x) => this.str(x))), `${at} needs file (…-interview.md), tested and learned`); return; }
      const rows = ReviewDataChecks.ROWS[id], sc = Array.isArray(s.scores) ? s.scores : [];
      r.check(new RegExp(`^\\d{4}-\\d{2}-\\d{2}-\\d{4}-${id === 'pr-cold' ? 'cold' : 'sales'}-call(-\\d+)?$`).test(s.folder) && this.str(s.outcome), `${at} needs outcome and a practice folder name`);
      r.check(JSON.stringify(sc.map((x) => Array.isArray(x) && x[0])) === JSON.stringify(rows), `${at}.scores must be the report-format scorecard rows in order`);
      sc.forEach((x, k) => r.check(Array.isArray(x) && (Number.isInteger(x[1]) && x[1] >= 0 && x[1] <= 10 || x[1] === 'n/a' && x[0] === 'Objection isolation') && this.str(x[2]), `${at}.scores[${k}] needs a 0-10 score (n/a only for Objection isolation) and evidence`));
      r.check(['keep', 'next'].every((k) => Array.isArray(s[k]) && s[k].length && s[k].every((x) => this.str(x))), `${at} needs keep and next lines`);
    });
  }
}

// Story: A customer with an older site folder can open the updated template without runtime errors or a retired nav tab.
// Asked: 2027-01-01 · Source: remove-general-copy/ACCEPTANCE.md A9
// Catches: legacy data files crash site loading or resurrect General copy in the rendered navigation.
class LegacyFolderSafetyChecks {
  constructor(repo, report) { this.repo = repo; this.report = report; }
  run() {
    const tmp = mkdtempSync(join(tmpdir(), 'marketing-legacy-safety-'));
    try {
      const site = join(tmp, 'site');
      cpSync(this.repo.path(TemplateChecks.TEMPLATE), site, { recursive: true });
      const data = join(site, 'data'); mkdirSync(data, { recursive: true });
      writeFileSync(join(data, 'of-01.js'), `EmpathyMap.page({id:'of-01',built:'2026-12-01',source:'derived',statement:{text:'Legacy offer',flag:''},quotes:[],quoteRefs:[],answerKeys:[],explore:[],blocks:[],notes:[]});`);
      writeFileSync(join(data, 'mc-landing.js'), `EmpathyMap.page({id:'mc-landing',built:'2026-12-01',source:'derived',statement:{text:'Legacy sales page',flag:''},quotes:[],quoteRefs:[],answerKeys:[],explore:[],blocks:[],notes:[]});`);
      writeFileSync(join(site, 'landing.html'), '<!doctype html><title>Legacy page</title>');
      let ctx, rendered;
      try { ctx = new SiteRenderer(site).load(); rendered = new SiteRenderer(site).pages(ctx); this.report.check(true, ''); }
      catch (e) { this.report.error(`legacy folder: updated template failed to load with legacy files: ${e.message}`); return; }
      const nav = rendered.map((x) => /<aside class="px-sb[^>]*>[\s\S]*?<\/aside>/.exec(x.html)?.[0] || '').join(' ');
      this.report.check(!/General copy|GENERAL COPY|gcopy/.test(nav), 'legacy folder: retired General copy tab must not appear');
      this.report.check(!ctx.EmpathySiteKit.PAGES.some((page) => ['of-01', 'of-02', 'of-03', 'mc-landing'].includes(page.id)), 'legacy folder: retired pages must not be registered');
    } finally { rmSync(tmp, { recursive: true, force: true }); }
  }
}

class Validator {
  constructor(root) { this.repo = new Repo(root); this.report = new Report(); }
  run() {
    new ManifestChecks(this.repo, this.report).run();
    new SkillChecks(this.repo, this.report).run();
    new SocialAuditChecks(this.repo, this.report).run();
    new ReviewDataChecks(this.repo, this.report).run();
    new LegacyCommandChecks(this.repo, this.report).run();
    new PluginFileChecks(this.repo, this.report).run();
    new PackRoundTripChecks(this.repo, this.report).run();
    new TemplateChecks(this.repo, this.report).run();
    new ExampleSiteChecks(this.repo, this.report).run();
    new LegacyFolderSafetyChecks(this.repo, this.report).run();
    new ExampleLeakageCheck(this.repo, this.report).run();
    new FictionalWordCheck(this.repo, this.report).run();
    return this.report.print();
  }
}

const root = process.argv[2] ? resolve(process.argv[2]) : join(dirname(fileURLToPath(import.meta.url)), '..');
process.exit(new Validator(root).run() ? 0 : 1);
