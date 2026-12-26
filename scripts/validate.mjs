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
    r.check(!/\b(free|pricing|price|trial|discount|upgrade|sign up)\b/i.test([i.shortDescription, i.longDescription, ...(i.capabilities || [])].join(' ')), 'codex interface text must not mention pricing or promotions');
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
  }

  codexMarketplace(mk, portable) {
    const entry = (mk.plugins || []).find((p) => p.name === portable.name);
    if (!this.report.check(Boolean(entry), '.agents/plugins/marketplace.json does not list the plugin')) return;
    this.report.check(entry.source && entry.source.path === './', 'Codex marketplace source.path must be "./"');
    this.report.check(Boolean(entry.policy && entry.policy.installation && entry.category), 'Codex marketplace entry needs policy and category');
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
  static URL = /(https?:\/\/|\bwww\.|\b[a-z0-9-]+\.(com|io|net|org|ai|app|dev)\b)/i;
  static PROMO = /(praxeic|free-ai-employee|utm_|ai employee|sign up|subscribe|discount|pricing plan|upgrade)/i;
  constructor(repo, report) { this.repo = repo; this.report = report; }

  run() {
    const r = this.report;
    r.check(!this.repo.exists('hooks') && !this.repo.exists('hooks.json') && !this.repo.exists('.claude-plugin/hooks.json'), 'no hooks allowed');
    r.check(!this.repo.exists('.mcp.json') && !this.repo.exists('.app.json'), 'no MCP servers or apps allowed');
    const skills = readdirSync(this.repo.path('skills')).filter((d) => this.repo.exists(`skills/${d}/SKILL.md`));
    r.check(skills.includes('empathy-map') && skills.includes('empathy-map-ask'), 'skills empathy-map and empathy-map-ask must exist');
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
    for (const f of readdirSync(dataDir).filter((x) => x.endsWith('.js')).sort())
      vm.runInContext(readFileSync(join(dataDir, f), 'utf8'), ctx, { filename: `data/${f}` });
    if (extraData) vm.runInContext(extraData, ctx, { filename: 'fixture.js' });
    return ctx;
  }

  pages(ctx) {
    const site = new ctx.EmpathySiteKit.EmpathySite(ctx.EmpathyMap, {});
    return ctx.EmpathySiteKit.PAGES.map((p) => ({ page: p, html: site.render(p.id) }));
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
    this.renderAll(this.repo.path(t), 'template', false);
    this.escaping();
    const samples = this.repo.files('examples').filter((f) => f.endsWith('/site/assets/site.js')).map((f) => dirname(dirname(f)));
    for (const site of samples) this.sample(site);
  }

  offline(t) {
    const r = this.report;
    for (const f of this.repo.files(t).filter((x) => x.endsWith('.html'))) {
      const html = this.repo.read(f);
      const refs = [...html.matchAll(/\b(?:src|href)="([^"]*)"/g)].map((x) => x[1]);
      r.check(refs.every((u) => !/^(https?:)?\/\//i.test(u)), `${f} loads something from the network`);
      r.check(refs.filter((u) => !u.startsWith('data:')).every((u) => this.repo.exists(join(dirname(f), u))), `${f} references a file that is not in the template`);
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
      r.check(links.every((u) => files.includes(u)), `${label}: ${page.file} has a broken local link`);
      if (strict) r.check(!html.includes("hasn't been written yet"), `${label}: ${page.file} is still empty`);
    }
    return ctx;
  }

  escaping() {
    const evil = 'EmpathyMap.step({"id":"03","themes":[{"title":"<b>x</b>","quotes":[{"id":"H99","text":"<img src=x onerror=alert(1)>","url":"javascript:alert(1)","platform":"<script>"}]}]});';
    const ctx = new SiteRenderer(this.repo.path(SiteChecks.TEMPLATE)).load(evil);
    const html = new SiteRenderer('').pages(ctx).map((x) => x.html).join('');
    this.report.check(!/<img|<script|<b>x|href="javascript:/i.test(html), 'quote text and URLs must be escaped and javascript: links dropped');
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
    this.emotional(ctx, label, new Set(quotes.map((q) => q.id)));
    for (const f of ['README.md', '00-ICP.md', '01-category-spend.md', '02-loves.md', '03-hates.md', '04-wants.md', '05-obstacle.md', '05b-transformation.md', '07-market-gap.md', '08-USP.md', '09-content-topics.md'])
      r.check(this.repo.exists(join(mapDir, f)), `${label}: ${f} missing`);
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
