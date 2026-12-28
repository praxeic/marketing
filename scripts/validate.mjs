#!/usr/bin/env node
// Local checks for the Empathy Map plugin. No dependencies.
// Run from the repo root: node scripts/validate.mjs
// Exit code 1 on any failure. Placeholders are reported as TODO.
import { readFileSync, readdirSync, existsSync, statSync } from 'node:fs';
import { join, relative, dirname, basename } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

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

class ManifestChecks {
  static PLACEHOLDER = 'placeholder.invalid';
  static LEAD_HOST = 'https://free-ai-employee.praxeic.com/';
  constructor(repo, report) { this.repo = repo; this.report = report; }

  run() {
    const files = ['plugin.json', '.claude-plugin/plugin.json', '.codex-plugin/plugin.json',
      '.claude-plugin/marketplace.json', '.agents/plugins/marketplace.json'];
    const m = {};
    for (const f of files) {
      if (!this.report.check(this.repo.exists(f), `${f} is missing`)) continue;
      try { m[f] = this.repo.json(f); this.report.check(true, ''); }
      catch (e) { this.report.error(`${f} is not valid JSON: ${e.message}`); }
    }
    const portable = m['plugin.json'], claude = m['.claude-plugin/plugin.json'], codex = m['.codex-plugin/plugin.json'];
    if (portable && claude && codex) this.identity(portable, claude, codex);
    if (portable) this.report.check(!('extensions' in portable), 'plugin.json must not have "extensions"');
    if (claude) this.leads(claude, 'claude_plugin', '.claude-plugin/plugin.json');
    if (codex) { this.leads(codex, 'chatgpt_plugin', '.codex-plugin/plugin.json'); this.codex(codex); }
    if (m['.claude-plugin/marketplace.json'] && portable) this.claudeMarketplace(m['.claude-plugin/marketplace.json'], portable);
    if (m['.agents/plugins/marketplace.json'] && portable) this.codexMarketplace(m['.agents/plugins/marketplace.json'], portable);
    for (const [f, data] of Object.entries(m)) { this.placeholders(f, data); this.noExtensions(f, data); }
  }

  identity(...manifests) {
    for (const key of ['name', 'version', 'description']) {
      const values = new Set(manifests.map((x) => JSON.stringify(x[key])));
      this.report.check(values.size === 1, `"${key}" differs between the three plugin manifests`);
    }
    const name = manifests[0].name;
    this.report.check(/^[a-z0-9]+(-[a-z0-9]+)*$/.test(name || ''), `name "${name}" must be kebab-case`);
    this.report.check(/^\d+\.\d+\.\d+/.test(manifests[0].version || ''), 'version must be semver');
    this.report.check(!/\b(free|pricing|price|trial|discount|upgrade)\b/i.test(manifests[0].description || ''), 'description must not mention pricing or promotions');
  }

  leads(manifest, source, file) {
    const want = `${ManifestChecks.LEAD_HOST}?utm_source=${source}`;
    this.report.check(manifest.homepage === want, `${file} homepage must be ${want}`);
    this.report.check(manifest.author && manifest.author.url === want, `${file} author.url must be ${want}`);
  }

  codex(c) {
    const r = this.report;
    r.check(!('$schema' in c), '.codex-plugin/plugin.json must omit $schema');
    r.check(c.skills === './skills/', 'codex "skills" must be "./skills/"');
    const oa = (c.extensions && c.extensions['com.openai']) || {};
    if (oa.onboardingSkill) r.check(this.repo.exists(oa.onboardingSkill), `onboardingSkill ${oa.onboardingSkill} not found`);
    const i = c.interface || {};
    const limits = { displayName: 30, shortDescription: 30, longDescription: 4000, developerName: 80 };
    for (const [k, max] of Object.entries(limits)) r.check(typeof i[k] === 'string' && i[k].length > 0 && i[k].length <= max, `interface.${k} required, <=${max} chars`);
    r.check(!/\b(free|pricing|price|trial|discount|upgrade|sign up)\b/i.test([i.shortDescription, i.longDescription, ...(i.capabilities || []), ...(i.defaultPrompt || [])].join(' ')), 'codex interface text must not mention pricing or promotions');
    r.check(Array.isArray(i.capabilities) && i.capabilities.length <= 20, 'interface.capabilities: array, <=20 items');
    const prompts = Array.isArray(i.defaultPrompt) ? i.defaultPrompt : [];
    r.check(prompts.length <= 3 && prompts.every((s) => s.length <= 128), 'interface.defaultPrompt: <=3, <=128 chars');
    for (const k of ['websiteURL', 'supportURL', 'privacyPolicyURL', 'termsOfServiceURL']) r.check(typeof i[k] === 'string' && i[k].startsWith('https://'), `interface.${k} must be HTTPS`);
    for (const k of ['composerIcon', 'logo']) {
      if (!i[k]) this.report.warn(`.codex-plugin/plugin.json interface.${k} not set (icon pending, see docs/LISTING-PLACEHOLDERS.md)`);
      else r.check(this.repo.exists(i[k]), `interface.${k} file not found`);
    }
  }

  claudeMarketplace(mk, portable) {
    const entry = (mk.plugins || []).find((p) => p.name === portable.name);
    if (!this.report.check(Boolean(entry), '.claude-plugin/marketplace.json does not list the plugin')) return;
    this.report.check(entry.source === './', 'Claude marketplace source must be "./"');
    this.report.check(entry.version === portable.version, 'Claude marketplace version must match plugin version');
    this.report.check(Boolean(mk.metadata && mk.metadata.version === portable.version), 'Claude marketplace metadata.version must match plugin version');
  }

  codexMarketplace(mk, portable) {
    const entry = (mk.plugins || []).find((p) => p.name === portable.name);
    if (!this.report.check(Boolean(entry), '.agents/plugins/marketplace.json does not list the plugin')) return;
    this.report.check(entry.source && entry.source.path === './', 'Codex marketplace source.path must be "./"');
    this.report.check(Boolean(entry.policy && entry.policy.installation && entry.category), 'Codex marketplace entry needs policy and category');
    this.report.check(entry.version === portable.version, 'Codex marketplace version must match plugin version');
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
  static EXPECTED = ['empathy-map', 'empathy-map-ask', 'marketing'];
  static URL = /(https?:\/\/|\bwww\.|\b[a-z0-9-]+\.(com|io|net|org|ai|app|dev)\b)/i;
  static PROMO = /(praxeic|free-ai-employee|utm_|ai employee|sign up|subscribe|discount|pricing plan|upgrade)/i;
  constructor(repo, report) { this.repo = repo; this.report = report; }

  run() {
    const r = this.report;
    r.check(!this.repo.exists('hooks') && !this.repo.exists('hooks.json') && !this.repo.exists('.claude-plugin/hooks.json'), 'no hooks allowed');
    r.check(!this.repo.exists('.mcp.json') && !this.repo.exists('.app.json'), 'no MCP servers or apps allowed');
    const skills = readdirSync(this.repo.path('skills')).filter((d) => this.repo.exists(`skills/${d}/SKILL.md`)).sort();
    const expected = [...SkillChecks.EXPECTED].sort();
    r.check(
      skills.length === expected.length && expected.every((s, i) => skills[i] === s),
      `skills must be exactly [${expected.join(', ')}] (found [${skills.join(', ')}])`
    );
    for (const s of skills) this.frontmatter(s);
    for (const f of this.repo.files('skills').filter((x) => x.endsWith('.md'))) this.instructions(f);
  }

  frontmatter(skill) {
    const text = this.repo.read(`skills/${skill}/SKILL.md`);
    const m = /^---\n([\s\S]*?)\n---\n/.exec(text);
    if (!this.report.check(Boolean(m), `skills/${skill}/SKILL.md needs YAML frontmatter`)) return;
    const name = (/^name:\s*(.+)$/m.exec(m[1]) || [])[1];
    const desc = (/^description:\s*(.+)$/m.exec(m[1]) || [])[1] || '';
    this.report.check(name === skill, `skills/${skill}: frontmatter name must be "${skill}"`);
    this.report.check(desc.length > 0 && desc.length <= 1024, `skills/${skill}: description required, <=1024 chars`);
    this.report.check(!/^(hooks|allowed-tools|mcp):/m.test(m[1]), `skills/${skill}: frontmatter must not declare hooks, tools or MCP`);
  }

  instructions(file) {
    const lines = this.repo.read(file).split('\n');
    lines.forEach((line, i) => {
      this.report.check(!SkillChecks.URL.test(line), `${file}:${i + 1} contains a URL or domain (not allowed in skill instructions)`);
      this.report.check(!SkillChecks.PROMO.test(line), `${file}:${i + 1} contains promotional text`);
    });
  }
}

class SiteRenderer {
  constructor(siteDir) { this.siteDir = siteDir; }

  load(extraData) {
    const ctx = { console };
    ctx.globalThis = ctx;
    vm.createContext(ctx);
    vm.runInContext(readFileSync(join(this.siteDir, 'assets/site.js'), 'utf8'), ctx, { filename: 'site.js' });
    const dataDir = join(this.siteDir, 'data');
    if (existsSync(dataDir)) {
      for (const f of readdirSync(dataDir).filter((x) => x.endsWith('.js')).sort())
        vm.runInContext(readFileSync(join(dataDir, f), 'utf8'), ctx, { filename: `data/${f}` });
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

class MarketingTemplateChecks {
  static IDS = ['mission', 'pitch', 'story', 'cta', 'icp', 'journey', 'ad', 'landing', 'social', 'emails'];
  static STAGES = ['Totally Unaware', 'Problem Aware', 'Solution Aware', 'Niche Aware', 'Offer Aware'];
  constructor(repo, report) { this.repo = repo; this.report = report; }

  run(templateRel, ctx) {
    const r = this.report, kit = ctx.EmpathySiteKit;
    const mk = kit.MARKETING;
    r.check(
      Array.isArray(mk) && mk.length === MarketingTemplateChecks.IDS.length &&
      MarketingTemplateChecks.IDS.every((id, i) => mk[i] && mk[i].id === id && mk[i].pageId === `mk-${id}` && mk[i].file === `marketing-${id}.html` && mk[i].dataFile === `data/mk-${id}.js`),
      'EmpathySiteKit.MARKETING must list the 10 marketing pages in nav order'
    );
    const stages = kit.STAGES;
    r.check(
      Array.isArray(stages) && stages.length === MarketingTemplateChecks.STAGES.length &&
      MarketingTemplateChecks.STAGES.every((s, i) => stages[i] === s),
      'EmpathySiteKit.STAGES must list the 5 awareness stages in order'
    );
    r.check(typeof kit.LandingPage === 'function', 'EmpathySiteKit.LandingPage must be exported');
    const mkPages = (kit.PAGES || []).filter((p) => p.group === 'marketing');
    r.check(mkPages.length === MarketingTemplateChecks.IDS.length, `EmpathySiteKit.PAGES must include 10 entries with group "marketing" (found ${mkPages.length})`);

    for (const id of MarketingTemplateChecks.IDS) {
      r.check(this.repo.exists(`${templateRel}/marketing-${id}.html`), `template missing marketing-${id}.html`);
      r.check(!this.repo.exists(`${templateRel}/data/mk-${id}.js`), `template must NOT ship data/mk-${id}.js`);
    }
    r.check(!this.repo.exists(`${templateRel}/data/marketing.js`), 'template must NOT ship data/marketing.js');
    r.check(!this.repo.exists(`${templateRel}/landing.html`), 'template must NOT ship landing.html');

    const site = new kit.EmpathySite(ctx.EmpathyMap, {});
    for (const id of MarketingTemplateChecks.IDS) {
      const html = site.render(`mk-${id}`);
      r.check(html.includes('Not built yet'), `template: unbuilt mk-${id} must render "Not built yet"`);
    }
  }
}

class LandingPageChecks {
  constructor(repo, report) { this.repo = repo; this.report = report; }

  escapeHtml(value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  collapse(value) {
    return String(value == null ? '' : value).replace(/\s+/g, ' ').trim();
  }

  run(siteRel, label, ctx, landingData) {
    const r = this.report;
    const landingRel = join(siteRel, 'landing.html');
    if (!r.check(this.repo.exists(landingRel), `${label}: landing.html is missing`)) return;

    const html = this.repo.read(landingRel);
    const srcs = [...html.matchAll(/\bsrc\s*=\s*(?:"([^"]*)"|'([^']*)')/gi)].map((m) => m[1] ?? m[2]);
    const hrefs = [...html.matchAll(/\bhref\s*=\s*(?:"([^"]*)"|'([^']*)')/gi)].map((m) => m[1] ?? m[2]);
    const extSrcs = srcs.filter((u) => /^(https?:)?\/\//i.test(u));
    const extHrefs = hrefs.filter((u) => /^(https?:)?\/\//i.test(u));

    r.check(extSrcs.length === 0, `${label}: landing.html must have no http(s) src (found ${extSrcs.join(', ')})`);
    r.check(
      extHrefs.every((u) => u === SiteChecks.CTA_URL),
      `${label}: landing.html may only link the footer credit URL externally (found ${extHrefs.filter((u) => u !== SiteChecks.CTA_URL).join(', ')})`
    );
    r.check(!/@import|@font-face|<iframe|<object|<embed|url\(\s*['"]?(?:https?:)?\/\//i.test(html), `${label}: landing.html must not load external fonts, styles or embeds`);
    r.check(/<form\b/i.test(html), `${label}: landing.html must contain a <form>`);
    r.check(!/<script\b/i.test(html), `${label}: landing.html must not contain <script>`);
    r.check(/<meta\b[^>]*name=["']viewport["']/i.test(html), `${label}: landing.html needs a viewport meta tag`);
    r.check(html.split(SiteChecks.CTA).length - 1 === 1, `${label}: landing.html must show the footer credit text exactly once`);
    r.check(html.split(SiteChecks.CTA_URL).length - 1 === 1, `${label}: landing.html must link the footer credit URL exactly once`);
    r.check(!/\b(testimonials?|our customers)\b/i.test(html), `${label}: landing.html must not use "testimonial" or "our customers" wording`);

    if (landingData && typeof landingData.connectNote === 'string' && landingData.connectNote.trim()) {
      const flatHtml = this.collapse(html);
      const rawNote = this.collapse(landingData.connectNote);
      const escNote = this.collapse(this.escapeHtml(landingData.connectNote));
      r.check(flatHtml.includes(rawNote) || flatHtml.includes(escNote), `${label}: landing.html must include the connectNote`);
    }

    if (ctx.EmpathySiteKit && typeof ctx.EmpathySiteKit.LandingPage === 'function') {
      try {
        const rendered = new ctx.EmpathySiteKit.LandingPage(ctx.EmpathyMap).render();
        r.check(
          typeof rendered === 'string' && /^\s*<!doctype html>/i.test(rendered) && /<\/html>\s*$/i.test(rendered),
          `${label}: LandingPage.render() must return a full HTML document`
        );
      } catch (e) {
        r.error(`${label}: LandingPage.render() threw: ${e.message}`);
      }
    }
  }
}

class MarketingChecks {
  static IDS = MarketingTemplateChecks.IDS;
  static STAGES = MarketingTemplateChecks.STAGES;
  static VALID_FLAGS = new Set(['', 'inference', 'from your answers', 'estimate', 'unproven']);
  static SLOTS = {
    mission: ['PROBLEM', 'AUDIENCE', 'DESIRE', 'EMPATHY'],
    pitch: ['AUDIENCE', 'DESIRE', 'PROBLEM', 'SOLUTION'],
    story: ['COMPANY', 'DESIRE', 'SOLUTION_NEED', 'PROBLEM', 'PAIN', 'FEAR', 'BELIEF', 'AUTHORITY_SOLUTION'],
    cta: ['RESULT', 'CONTACT', 'ACTION', 'DESIRE', 'PAIN'],
    icp: ['NAME', 'GEO', 'AGE', 'INCOME', 'JOB', 'EXPERIENCE', 'SITUATION', 'PROBLEM', 'CONVERSION_INFO'],
    ad: ['PROBLEM', 'LOSS', 'PAIN', 'BELIEF', 'SOLUTION']
  };
  static JOURNEY_FIELDS = ['mindset', 'info', 'create', 'test', 'terms', 'where'];
  static BANNED = /(praxeic|\bsulla\b|ai\s+employee|utm_|free-ai-employee)/i;
  static STATS = [
    { name: 'percentage (%)', re: /%/ },
    { name: 'multiplier (Nx/N×)', re: /\b\d+(?:\.\d+)?[x×]\b/i },
    { name: 'dollar amount ($N)', re: /\$\s*\d/ },
    { name: 'customer/user count', re: /\b\d[\d,.]*\+?\s+(?:customers?|clients?|people|users?)\b/i }
  ];

  constructor(repo, report) {
    this.repo = repo;
    this.report = report;
    this.scanner = new QuotePhraseScanner();
  }

  run(siteRel, label, ctx, quoteMap) {
    const r = this.report, store = ctx.EmpathyMap;
    if (!r.check(Boolean(ctx.EmpathySiteKit && ctx.EmpathySiteKit.MARKETING), `${label}: has data/marketing.js but site.js lacks EmpathySiteKit.MARKETING`)) return;

    const overview = store.marketingData || {};
    const pages = store.marketingPages || {};
    const source = overview.source;
    const isInterview = source === 'answers';

    r.check(source === 'map' || source === 'answers', `${label}: data/marketing.js source must be "map" or "answers"`);
    for (const k of ['business', 'audience', 'offer', 'contact', 'created']) {
      r.check(this.nonEmpty(overview[k]), `${label}: data/marketing.js ${k} must be non-empty`);
    }
    const answerTexts = isInterview && Array.isArray(overview.answers)
      ? overview.answers.map((a) => this.scanner.normalize(a && a.answer)).filter(Boolean)
      : [];

    const allMapNormQuotes = [...quoteMap.values()].map((t) => this.scanner.normalize(t));
    for (const k of ['business', 'audience', 'offer', 'contact']) {
      if (typeof overview[k] === 'string') this.auditText(`${label}: marketing.${k}`, overview[k], null, quoteMap, isInterview ? answerTexts : allMapNormQuotes);
    }

    const site = new ctx.EmpathySiteKit.EmpathySite(store, {});
    for (const id of MarketingChecks.IDS) {
      r.check(this.repo.exists(join(siteRel, `data/mk-${id}.js`)), `${label}: data/mk-${id}.js is missing`);
      const d = pages[id];
      if (!r.check(Boolean(d && d.id === id), `${label}: data/mk-${id}.js did not register id "${id}"`)) continue;
      r.check(this.nonEmpty(d.built), `${label}: mk-${id} needs non-empty "built" date`);
      const html = site.render(`mk-${id}`);
      r.check(!html.includes('Not built yet'), `${label}: mk-${id} still renders "Not built yet"`);
      if (id === 'mission') {
        r.check(html.includes('This is for you, the owner, not for customers.'), `${label}: mk-mission must show the owner-facing note`);
      }
      if (id === 'landing') {
        r.check(html.includes('href="landing.html"'), `${label}: mk-landing must link to landing.html`);
        r.check(!/\b(testimonials?|our customers)\b/i.test(html), `${label}: mk-landing must not use "testimonial" or "our customers" wording`);
      }
      this.checkPage(id, d, label, quoteMap, isInterview, answerTexts);
    }

    new LandingPageChecks(this.repo, this.report).run(siteRel, label, ctx, pages.landing);
  }

  nonEmpty(v) { return typeof v === 'string' && v.trim().length > 0; }

  checkPage(id, d, label, quoteMap, isInterview, answerTexts) {
    const r = this.report;
    const itemPrefix = `${label}: mk-${id}`;
    const pageQuotes = new Set();

    if (MarketingChecks.SLOTS[id]) {
      this.checkSlots(itemPrefix, d.slots, MarketingChecks.SLOTS[id], quoteMap, isInterview, answerTexts, pageQuotes);
      r.check(this.nonEmpty(d.statement), `${itemPrefix}: statement must be non-empty`);
      if (this.nonEmpty(d.statement)) this.auditText(`${itemPrefix}.statement`, d.statement, [...pageQuotes], quoteMap, isInterview ? answerTexts : null);
      if (id === 'cta') {
        const okSteps = Array.isArray(d.steps) && d.steps.length === 3 && d.steps.every((s) => this.nonEmpty(s));
        r.check(okSteps, `${itemPrefix}: steps must be 3 non-empty strings`);
        if (Array.isArray(d.steps)) d.steps.forEach((s, i) => this.auditText(`${itemPrefix}.steps[${i}]`, s, [...pageQuotes], quoteMap, isInterview ? answerTexts : null));
      }
      if (id === 'ad') {
        r.check(this.nonEmpty(d.script), `${itemPrefix}: script must be non-empty`);
        if (this.nonEmpty(d.script)) this.auditText(`${itemPrefix}.script`, d.script, [...pageQuotes], quoteMap, isInterview ? answerTexts : null);
      }
    } else if (id === 'journey') {
      this.checkJourney(itemPrefix, d, quoteMap, isInterview, answerTexts, pageQuotes);
    } else if (id === 'landing') {
      this.checkLandingData(itemPrefix, d, quoteMap, isInterview, answerTexts, pageQuotes);
    } else if (id === 'social') {
      this.checkSocial(itemPrefix, d, quoteMap, isInterview, answerTexts, pageQuotes);
    } else if (id === 'emails') {
      this.checkEmails(itemPrefix, d, quoteMap, isInterview, answerTexts, pageQuotes);
    }

    if (typeof d.intro === 'string' && d.intro.trim()) {
      this.auditText(`${itemPrefix}.intro`, d.intro, [...pageQuotes], quoteMap, isInterview ? answerTexts : null);
    }
    if (Array.isArray(d.notes)) {
      d.notes.forEach((n, i) => {
        if (typeof n === 'string' && n.trim()) this.auditText(`${itemPrefix}.notes[${i}]`, n, [...pageQuotes], quoteMap, isInterview ? answerTexts : null);
      });
    }
  }

  checkEvidence(itemLabel, item, quoteMap, requireQuotes, pageQuotes) {
    const r = this.report;
    const flag = item.flag == null ? '' : item.flag;
    r.check(typeof flag === 'string' && MarketingChecks.VALID_FLAGS.has(flag), `${itemLabel}: invalid flag "${flag}"`);
    const quotes = Array.isArray(item.quotes) ? item.quotes : null;
    if (!r.check(Boolean(quotes), `${itemLabel}: quotes must be an array`)) return [];
    for (const qid of quotes) {
      r.check(typeof qid === 'string' && quoteMap.has(qid), `${itemLabel}: cited quote "${qid}" does not exist in the map`);
      if (pageQuotes && quoteMap.has(qid)) pageQuotes.add(qid);
    }
    if (requireQuotes) {
      r.check(quotes.length > 0, `${itemLabel}: must cite at least one quote`);
    } else {
      r.check(quotes.length > 0 || flag !== '', `${itemLabel}: must cite quotes or set a non-empty flag`);
    }
    return quotes;
  }

  checkSlots(itemPrefix, slots, expectedNames, quoteMap, isInterview, answerTexts, pageQuotes) {
    const r = this.report;
    if (!r.check(Array.isArray(slots), `${itemPrefix}: slots must be an array`)) return;
    const gotNames = slots.map((s) => s && s.slot);
    const sameSet = gotNames.length === expectedNames.length &&
      new Set(gotNames).size === expectedNames.length &&
      expectedNames.every((n) => gotNames.includes(n));
    r.check(sameSet, `${itemPrefix}: slots must be exactly [${expectedNames.join(', ')}] (found [${gotNames.join(', ')}])`);
    for (const s of slots) {
      if (!s || typeof s !== 'object') continue;
      const slotLabel = `${itemPrefix}.slots.${s.slot || '?'}`;
      r.check(this.nonEmpty(s.text), `${slotLabel}: text must be non-empty`);
      const quotes = this.checkEvidence(slotLabel, s, quoteMap, false, pageQuotes);
      if (this.nonEmpty(s.text)) this.auditText(slotLabel, s.text, quotes, quoteMap, isInterview ? answerTexts : null);
    }
  }

  checkJourney(itemPrefix, d, quoteMap, isInterview, answerTexts, pageQuotes) {
    const r = this.report;
    const stages = d.stages;
    if (!r.check(Array.isArray(stages) && stages.length === 5, `${itemPrefix}: stages must have exactly 5 entries`)) return;
    stages.forEach((st, idx) => {
      const want = MarketingChecks.STAGES[idx];
      r.check(Boolean(st && st.stage === want), `${itemPrefix}.stages[${idx}]: expected stage "${want}" (found "${st && st.stage}")`);
      if (!st || typeof st !== 'object') return;
      for (const field of MarketingChecks.JOURNEY_FIELDS) {
        const fLabel = `${itemPrefix}.stages[${idx}](${want}).${field}`;
        const entry = st[field];
        if (!r.check(Boolean(entry && typeof entry === 'object'), `${fLabel}: field object missing`)) continue;
        r.check(this.nonEmpty(entry.text), `${fLabel}: text must be non-empty`);
        const quotes = this.checkEvidence(fLabel, entry, quoteMap, false, pageQuotes);
        if (this.nonEmpty(entry.text)) this.auditText(fLabel, entry.text, quotes, quoteMap, isInterview ? answerTexts : null);
      }
    });
  }

  checkLandingData(itemPrefix, d, quoteMap, isInterview, answerTexts, pageQuotes) {
    const r = this.report;
    r.check(this.nonEmpty(d.headline), `${itemPrefix}: headline must be non-empty`);
    r.check(this.nonEmpty(d.subhead), `${itemPrefix}: subhead must be non-empty`);
    const storyParas = Array.isArray(d.story) ? d.story : (typeof d.story === 'string' ? [d.story] : []);
    r.check(storyParas.length > 0 && storyParas.every((p) => this.nonEmpty(p)), `${itemPrefix}: story must have non-empty paragraph(s)`);

    const proof = Array.isArray(d.proof) ? d.proof : null;
    if (r.check(Boolean(proof), `${itemPrefix}: proof must be an array of quote IDs`)) {
      if (!isInterview) r.check(proof.length > 0, `${itemPrefix}: proof must cite at least one quote ID`);
      for (const qid of proof) {
        r.check(typeof qid === 'string' && quoteMap.has(qid), `${itemPrefix}.proof: cited quote "${qid}" does not exist in the map`);
        if (quoteMap.has(qid)) pageQuotes.add(qid);
      }
    }

    const objs = d.objections;
    if (r.check(Array.isArray(objs) && objs.length > 0, `${itemPrefix}: objections must be a non-empty array`)) {
      objs.forEach((o, i) => {
        const oLabel = `${itemPrefix}.objections[${i}]`;
        if (!r.check(Boolean(o && typeof o === 'object'), `${oLabel}: must be an object`)) return;
        r.check(MarketingChecks.STAGES.includes(o.stage), `${oLabel}: stage "${o.stage}" must be one of the 5 stages`);
        r.check(this.nonEmpty(o.objection), `${oLabel}: objection must be non-empty`);
        r.check(this.nonEmpty(o.answer), `${oLabel}: answer must be non-empty`);
        const quotes = this.checkEvidence(oLabel, o, quoteMap, false, pageQuotes);
        if (this.nonEmpty(o.objection)) this.auditText(`${oLabel}.objection`, o.objection, quotes, quoteMap, isInterview ? answerTexts : null);
        if (this.nonEmpty(o.answer)) this.auditText(`${oLabel}.answer`, o.answer, quotes, quoteMap, isInterview ? answerTexts : null);
      });
    }

    const cta = d.cta || {};
    r.check(this.nonEmpty(cta.heading), `${itemPrefix}.cta: heading must be non-empty`);
    r.check(Array.isArray(cta.steps) && cta.steps.length === 3 && cta.steps.every((s) => this.nonEmpty(s)), `${itemPrefix}.cta: steps must be 3 non-empty strings`);
    r.check(this.nonEmpty(cta.button), `${itemPrefix}.cta: button must be non-empty`);

    const form = d.form || {};
    const fields = form.fields;
    r.check(Array.isArray(fields) && fields.length > 0, `${itemPrefix}.form: fields must be a non-empty array`);
    if (Array.isArray(fields)) {
      fields.forEach((f, i) => {
        const fLabel = `${itemPrefix}.form.fields[${i}]`;
        r.check(Boolean(f && this.nonEmpty(f.name) && this.nonEmpty(f.label) && this.nonEmpty(f.type)), `${fLabel}: needs non-empty name, label and type`);
        if (f && this.nonEmpty(f.label)) this.auditText(`${fLabel}.label`, f.label, [...pageQuotes], quoteMap, isInterview ? answerTexts : null);
      });
    }
    r.check(this.nonEmpty(form.button), `${itemPrefix}.form: button must be non-empty`);
    r.check(this.nonEmpty(d.connectNote), `${itemPrefix}: connectNote must be non-empty`);

    const pool = [...pageQuotes];
    const fallback = isInterview ? answerTexts : null;
    if (this.nonEmpty(d.headline)) this.auditText(`${itemPrefix}.headline`, d.headline, pool, quoteMap, fallback);
    if (this.nonEmpty(d.subhead)) this.auditText(`${itemPrefix}.subhead`, d.subhead, pool, quoteMap, fallback);
    storyParas.forEach((p, i) => { if (this.nonEmpty(p)) this.auditText(`${itemPrefix}.story[${i}]`, p, pool, quoteMap, fallback); });
    if (this.nonEmpty(cta.heading)) this.auditText(`${itemPrefix}.cta.heading`, cta.heading, pool, quoteMap, fallback);
    if (Array.isArray(cta.steps)) cta.steps.forEach((s, i) => { if (this.nonEmpty(s)) this.auditText(`${itemPrefix}.cta.steps[${i}]`, s, pool, quoteMap, fallback); });
    if (this.nonEmpty(cta.button)) this.auditText(`${itemPrefix}.cta.button`, cta.button, pool, quoteMap, fallback);
    if (this.nonEmpty(form.button)) this.auditText(`${itemPrefix}.form.button`, form.button, pool, quoteMap, fallback);
    if (this.nonEmpty(d.connectNote)) this.auditText(`${itemPrefix}.connectNote`, d.connectNote, pool, quoteMap, fallback);
  }

  checkSocial(itemPrefix, d, quoteMap, isInterview, answerTexts, pageQuotes) {
    const r = this.report;
    const posts = d.posts;
    if (!r.check(Array.isArray(posts) && posts.length === 7, `${itemPrefix}: posts must have exactly 7 entries`)) return;
    posts.forEach((p, i) => {
      const pLabel = `${itemPrefix}.posts[${i}]`;
      if (!r.check(Boolean(p && typeof p === 'object'), `${pLabel}: must be an object`)) return;
      r.check(p.day === i + 1, `${pLabel}: expected day ${i + 1} (found ${p.day})`);
      r.check(MarketingChecks.STAGES.includes(p.stage), `${pLabel}: stage "${p.stage}" must be one of the 5 stages`);
      r.check(this.nonEmpty(p.text), `${pLabel}: text must be non-empty`);
      const quotes = this.checkEvidence(pLabel, p, quoteMap, !isInterview, pageQuotes);
      if (this.nonEmpty(p.text)) this.auditText(pLabel, p.text, quotes, quoteMap, isInterview ? answerTexts : null);
    });
  }

  checkEmails(itemPrefix, d, quoteMap, isInterview, answerTexts, pageQuotes) {
    const r = this.report;
    const emails = d.emails;
    if (!r.check(Array.isArray(emails) && emails.length >= 3 && emails.length <= 5, `${itemPrefix}: emails must have 3 to 5 entries`)) return;
    let prevStageIdx = -1;
    emails.forEach((e, i) => {
      const eLabel = `${itemPrefix}.emails[${i}]`;
      if (!r.check(Boolean(e && typeof e === 'object'), `${eLabel}: must be an object`)) return;
      r.check(e.n === i + 1, `${eLabel}: expected n=${i + 1} (found ${e.n})`);
      const stageIdx = MarketingChecks.STAGES.indexOf(e.stage);
      r.check(stageIdx !== -1, `${eLabel}: stage "${e.stage}" must be one of the 5 stages`);
      if (i === 0) r.check(e.stage === 'Problem Aware', `${eLabel}: first email must be "Problem Aware" (found "${e.stage}")`);
      if (i === emails.length - 1) r.check(e.stage === 'Offer Aware', `${eLabel}: last email must be "Offer Aware" (found "${e.stage}")`);
      if (stageIdx !== -1 && prevStageIdx !== -1) {
        r.check(stageIdx >= prevStageIdx, `${eLabel}: stage "${e.stage}" goes backwards after "${emails[i - 1].stage}"`);
      }
      if (stageIdx !== -1) prevStageIdx = stageIdx;
      r.check(this.nonEmpty(e.subject), `${eLabel}: subject must be non-empty`);
      r.check(this.nonEmpty(e.body), `${eLabel}: body must be non-empty`);
      r.check(this.nonEmpty(e.cta) && !e.cta.trim().includes('\n'), `${eLabel}: cta must be a single non-empty line`);
      const quotes = this.checkEvidence(eLabel, e, quoteMap, false, pageQuotes);
      if (this.nonEmpty(e.subject)) this.auditText(`${eLabel}.subject`, e.subject, quotes, quoteMap, isInterview ? answerTexts : null);
      if (this.nonEmpty(e.body)) this.auditText(`${eLabel}.body`, e.body, quotes, quoteMap, isInterview ? answerTexts : null);
      if (this.nonEmpty(e.cta)) this.auditText(`${eLabel}.cta`, e.cta, quotes, quoteMap, isInterview ? answerTexts : null);
    });
  }

  auditText(itemLabel, text, citedIds, quoteMap, fallbackSources) {
    const r = this.report;
    const bannedMatch = MarketingChecks.BANNED.exec(text);
    r.check(!bannedMatch, `${itemLabel}: contains banned term "${bannedMatch && bannedMatch[0]}"`);

    const scanned = this.scanner.scan(text);
    r.check(!scanned.oddStraightQuotes, `${itemLabel}: odd count of straight double quotes`);

    for (const stat of MarketingChecks.STATS) {
      const m = stat.re.exec(scanned.outside);
      r.check(!m, `${itemLabel}: contains unquoted ${stat.name} "${m && m[0]}"`);
    }

    if (scanned.phrases.length > 0) {
      const citedTexts = citedIds
        ? citedIds.filter((id) => quoteMap.has(id)).map((id) => this.scanner.normalize(quoteMap.get(id)))
        : [];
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

class SiteChecks {
  static TEMPLATE = 'skills/empathy-map/site-template';
  static CTA = 'Want an AI employee to act on this map? Praxeic sets one up free.';
  static CTA_URL = 'https://free-ai-employee.praxeic.com/?utm_source=empathy_map_site';
  constructor(repo, report) { this.repo = repo; this.report = report; }

  run() {
    const t = SiteChecks.TEMPLATE, r = this.report;
    if (!r.check(this.repo.exists(`${t}/assets/site.js`), 'site template assets/site.js missing')) return;
    this.offline(t);
    const templateCtx = this.renderAll(this.repo.path(t), 'template', false);
    const hasMarketing = Boolean(templateCtx && templateCtx.EmpathySiteKit && Array.isArray(templateCtx.EmpathySiteKit.MARKETING));
    if (hasMarketing) {
      new MarketingTemplateChecks(this.repo, this.report).run(t, templateCtx);
    } else {
      r.warn('marketing site support not present yet');
    }
    this.escaping(hasMarketing);
    const samples = this.repo.files('examples').filter((f) => f.endsWith('/site/assets/site.js')).map((f) => dirname(dirname(f)));
    for (const site of samples) this.sample(site);
  }

  isUnshippedMarketingData(ref) {
    return ref === 'data/marketing.js' || MarketingTemplateChecks.IDS.some((id) => ref === `data/mk-${id}.js`);
  }

  offline(t) {
    const r = this.report;
    for (const f of this.repo.files(t).filter((x) => x.endsWith('.html'))) {
      const html = this.repo.read(f);
      const refs = [...html.matchAll(/\b(?:src|href)="([^"]*)"/g)].map((x) => x[1]);
      r.check(refs.every((u) => !/^(https?:)?\/\//i.test(u)), `${f} loads something from the network`);
      r.check(
        refs.filter((u) => !u.startsWith('data:') && !this.isUnshippedMarketingData(u)).every((u) => this.repo.exists(join(dirname(f), u))),
        `${f} references a file that is not in the template`
      );
      r.check(!/@import|<iframe|<object|<embed/i.test(html), `${f} has embedded external content`);
    }
    const js = this.repo.read(`${t}/assets/site.js`), css = this.repo.read(`${t}/assets/site.css`);
    r.check(!/\b(fetch|XMLHttpRequest|WebSocket|EventSource|sendBeacon|importScripts)\b|import\(/.test(js), 'site.js must make no network requests');
    r.check(!/url\(|@import|@font-face/i.test(css), 'site.css must load no fonts or images');
    const urls = [...js.matchAll(/https?:\/\/[^\s'"`)]+/g)].map((x) => x[0]);
    r.check(urls.length === 1 && urls[0] === SiteChecks.CTA_URL, `site.js must contain exactly one URL, the footer credit (found ${urls.length})`);
  }

  renderAll(siteDir, label, strict) {
    const r = this.report;
    let ctx;
    try { ctx = new SiteRenderer(siteDir).load(); r.check(true, ''); }
    catch (e) { r.error(`${label}: site data or script failed to load: ${e.message}`); return null; }
    let rendered;
    try { rendered = new SiteRenderer(siteDir).pages(ctx); }
    catch (e) { r.error(`${label}: render threw: ${e.message}`); return null; }
    const files = rendered.map((x) => x.page.file);
    for (const { page, html } of rendered) {
      r.check(this.repo.exists(relative(this.repo.root, join(siteDir, page.file))), `${label}: ${page.file} is missing`);
      r.check(html.split(SiteChecks.CTA).length - 1 === 1, `${label}: ${page.file} must show the footer CTA exactly once`);
      r.check(html.split(SiteChecks.CTA_URL).length - 1 === 1, `${label}: ${page.file} must link the credit URL exactly once`);
      r.check(files.every((f) => html.includes(`href="${f}"`)), `${label}: ${page.file} does not link every page`);
      const links = [...html.matchAll(/href="([^"#]+)(#[^"]*)?"/g)].map((x) => x[1]).filter((u) => !/^https?:/.test(u));
      r.check(links.every((u) => files.includes(u) || u === 'landing.html'), `${label}: ${page.file} has a broken local link`);
      if (strict) r.check(!html.includes("hasn't been written yet"), `${label}: ${page.file} is still empty`);
    }
    return ctx;
  }

  escaping(hasMarketing) {
    const parts = [
      'EmpathyMap.step({"id":"03","themes":[{"title":"<b>x</b>","quotes":[{"id":"H99","text":"<img src=x onerror=alert(1)>","url":"javascript:alert(1)","platform":"<script>"}]}]});'
    ];
    if (hasMarketing) {
      const payload = '<img src=x onerror=alert(1)><script>alert(1)</script><b>x</b>';
      parts.push(
        `EmpathyMap.marketing(${JSON.stringify({ business: payload, audience: payload, offer: payload, contact: payload, source: 'map', created: '2026-12-27' })});`,
        `EmpathyMap.marketingPage(${JSON.stringify({ id: 'mission', built: '2026-12-27', intro: payload, notes: [payload], statement: payload, slots: [{ slot: 'PROBLEM', text: payload, quotes: ['H99'], flag: '' }] })});`,
        `EmpathyMap.marketingPage(${JSON.stringify({ id: 'journey', built: '2026-12-27', stages: [{ stage: 'Problem Aware', mindset: { text: payload, quotes: ['H99'], flag: '' }, info: { text: payload, quotes: ['H99'], flag: '' }, create: { text: payload, quotes: ['H99'], flag: '' }, test: { text: payload, quotes: ['H99'], flag: '' }, terms: { text: payload, quotes: ['H99'], flag: '' }, where: { text: payload, quotes: ['H99'], flag: '' } }] })});`,
        `EmpathyMap.marketingPage(${JSON.stringify({ id: 'landing', built: '2026-12-27', headline: payload, subhead: payload, story: [payload], proof: ['H99'], objections: [{ stage: 'Problem Aware', objection: payload, answer: payload, quotes: ['H99'], flag: '' }], cta: { heading: payload, steps: [payload, payload, payload], button: payload }, form: { fields: [{ name: 'email', label: payload, type: 'email' }], button: payload }, connectNote: payload })});`,
        `EmpathyMap.marketingPage(${JSON.stringify({ id: 'social', built: '2026-12-27', posts: [{ day: 1, stage: 'Problem Aware', text: payload, quotes: ['H99'], flag: '' }] })});`,
        `EmpathyMap.marketingPage(${JSON.stringify({ id: 'emails', built: '2026-12-27', emails: [{ n: 1, stage: 'Problem Aware', subject: payload, body: payload, cta: payload, quotes: ['H99'], flag: '' }] })});`
      );
    }
    const ctx = new SiteRenderer(this.repo.path(SiteChecks.TEMPLATE)).load(parts.join('\n'));
    let html = new SiteRenderer('').pages(ctx).map((x) => x.html).join('');
    if (hasMarketing && typeof ctx.EmpathySiteKit.LandingPage === 'function') {
      html += new ctx.EmpathySiteKit.LandingPage(ctx.EmpathyMap).render().replace(/<!--[\s\S]*?-->/g, '');
    }
    this.report.check(!/<img|<script|<b>x|href="javascript:/i.test(html), 'quote text, marketing text and URLs must be escaped and javascript: links dropped');
  }

  emotional(ctx, label, ids) { new EmotionalLayer(this.report).check(ctx.EmpathyMap, label, ids); }

  sample(siteRel) {
    const r = this.report, mapDir = dirname(siteRel), label = `sample ${basename(mapDir)}`;
    const ctx = this.renderAll(this.repo.path(siteRel), label, true);
    if (!ctx) return;
    const quotes = ctx.EmpathyMap.allQuotes();
    r.check(quotes.length >= 40, `${label}: needs >=40 quotes (has ${quotes.length})`);
    r.check(new Set(quotes.map((q) => q.id)).size === quotes.length, `${label}: quote IDs must be unique`);
    r.check(quotes.every((q) => /^https?:\/\//.test(q.url || '') && q.platform && q.date && q.text), `${label}: every quote needs text, https URL, platform and date`);
    const md = this.repo.files(mapDir).filter((f) => /\/0\db?-[^/]+\.md$/.test(f)).map((f) => this.repo.read(f)).join('\n');
    const mdIds = new Set([...md.matchAll(/^\*\*([SLHWOT]\d{1,3})\*\*/gm)].map((x) => x[1]));
    r.check(mdIds.size === quotes.length && quotes.every((q) => mdIds.has(q.id)), `${label}: Markdown quote IDs (${mdIds.size}) must match website data (${quotes.length})`);
    const missingText = quotes.filter((q) => !md.includes(q.text.slice(0, 60)));
    r.check(missingText.length === 0, `${label}: ${missingText.length} website quotes differ from the Markdown text (${missingText.slice(0, 3).map((q) => q.id).join(', ')})`);
    const quoteMap = new Map(quotes.map((q) => [q.id, q.text]));
    this.emotional(ctx, label, new Set(quoteMap.keys()));
    for (const f of ['README.md', '00-ICP.md', '01-category-spend.md', '02-loves.md', '03-hates.md', '04-wants.md', '05-obstacle.md', '05b-transformation.md', '07-market-gap.md', '08-USP.md', '09-content-topics.md'])
      r.check(this.repo.exists(join(mapDir, f)), `${label}: ${f} missing`);
    if (this.repo.exists(join(siteRel, 'data/marketing.js'))) {
      new MarketingChecks(this.repo, this.report).run(siteRel, label, ctx, quoteMap);
    }
  }
}

class EmotionalLayer {
  /** E8: emotional pain for every obstacle, meaning for every desire, one FROM -> TO transformation, all quote-backed. */
  constructor(report) { this.report = report; }

  check(store, label, ids) {
    const r = this.report;
    const backed = (e) => Array.isArray(e.quotes) && e.quotes.length > 0 && e.quotes.every((id) => ids.has(id));
    const cover = (stepId, field, key, what) => {
      const step = store.get(stepId);
      const themes = (step.themes || []).filter((t) => (t.quotes || []).length).map((t) => t.title);
      const entries = step[field] || [];
      r.check(themes.length > 0, `${label}: step ${stepId} has no themes`);
      for (const title of themes) {
        const e = entries.find((x) => x[key] === title);
        if (r.check(Boolean(e), `${label}: step ${stepId} ${what} missing for "${title}"`)) r.check(backed(e), `${label}: step ${stepId} ${what} for "${title}" must cite quotes that exist in the map`);
      }
    };
    cover('05', 'pains', 'obstacle', 'emotional pain');
    cover('04', 'meanings', 'desire', 'meaning');
    const t = store.get('05b').transformation;
    if (r.check(Boolean(t && t.from && t.to), `${label}: 05b needs a FROM -> TO transformation`)) {
      for (const side of ['from', 'to']) {
        r.check(Boolean(t[side].situation && t[side].feeling), `${label}: transformation ${side} needs situation and feeling`);
        r.check(backed(t[side]), `${label}: transformation ${side} must cite quotes that exist in the map`);
      }
    }
  }
}

class Validator {
  constructor(root) { this.repo = new Repo(root); this.report = new Report(); }
  run() {
    new ManifestChecks(this.repo, this.report).run();
    new SkillChecks(this.repo, this.report).run();
    new SiteChecks(this.repo, this.report).run();
    return this.report.print();
  }
}

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
process.exit(new Validator(root).run() ? 0 : 1);
