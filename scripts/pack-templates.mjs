// Packs the editable template sources (template-src/) into Markdown reference files inside the plugin.
// The plugin directory only accepts Markdown, text, JSON, YAML and images from unverified
// organizations, so shared assets and user-time tools ship as File blocks; the page shells ship
// as one template plus manifest that the marketing-research skill expands.
// Zero dependencies, zero network calls.
//
// Usage (from the repo root):
//   node scripts/pack-templates.mjs           write the packed Markdown files
//   node scripts/pack-templates.mjs --check   exit 1 if a packed file is missing or out of date
import { readFileSync, writeFileSync, readdirSync, existsSync, mkdirSync, statSync } from 'node:fs';
import { join, dirname, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

/** One packed Markdown file: where it goes, its intro prose, and the source files it holds. */
export class TemplatePack {
  constructor({ output, title, intro, sourceDir, files }) {
    this.output = output;
    this.title = title;
    this.intro = intro;
    this.sourceDir = sourceDir;
    this.files = files;
  }
}

/** Shrinks shipped .js and .css on the way into the pack (sources stay readable in template-src/).
    JS keeps every line and its order: only leading indentation, blank lines and whole-line // comments
    outside template literals go. CSS loses comments and the spaces around { } ; , outside strings. */
export class SourceCompactor {
  compact(path, content) {
    if (path.endsWith('.js') || path.endsWith('.mjs')) return path.startsWith('assets/') ? this.js(content) : content;
    if (path.endsWith('.css')) return this.css(content);
    return content;
  }

  js(src) {
    const out = [];
    let ticks = 0;
    for (const raw of src.split('\n')) {
      const line = ticks % 2 ? raw : raw.trim();
      const inTemplate = ticks % 2 === 1;
      ticks += (raw.replace(/\\./g, '').match(/`/g) || []).length;
      if (!inTemplate && (line === '' || line.startsWith('//'))) continue;
      out.push(inTemplate ? raw.trimStart() : line);
    }
    return out.join('\n') + '\n';
  }

  css(src) {
    const parts = src.replace(/\/\*[\s\S]*?\*\//g, '').split(/("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*')/);
    const body = parts.map((p, i) => (i % 2 ? p : p.replace(/\s+/g, ' ').replace(/\s*([{};,])\s*/g, '$1').replace(/;}/g, '}'))).join('');
    return body.trim().replace(/}/g, '}\n').replace(/\n+$/, '') + '\n';
  }
}

/** Renders one pack as Markdown: prose first, then a "File:" line and an exact fenced block per file. */
export class MarkdownPacker {
  static MIN_FENCE = 4;

  fenceFor(content) {
    const runs = content.match(/`+/g) || [];
    const longest = runs.reduce((n, r) => Math.max(n, r.length), 0);
    return '`'.repeat(Math.max(MarkdownPacker.MIN_FENCE, longest + 1));
  }

  checkPackable(path, content) {
    if (!content.endsWith('\n')) throw new Error(`${path} must end with a newline to pack byte for byte`);
    if (content.endsWith('\n\n')) throw new Error(`${path} must end with exactly one newline to pack byte for byte`);
    if (content.includes('\r')) throw new Error(`${path} must use LF line endings, no carriage returns`);
    if (content.includes('\u0000')) throw new Error(`${path} must not contain NUL bytes`);
    if (!/^[A-Za-z0-9._/-]+$/.test(path)) throw new Error(`${path}: target paths may use only letters, digits, ".", "_", "-" and "/"`);
  }

  constructor(compactor = new SourceCompactor()) { this.compactor = compactor; }

  render(pack, readFile) {
    const parts = [`# ${pack.title}`, '', pack.intro.trim(), ''];
    for (const rel of pack.files) {
      const content = this.compactor.compact(rel, readFile(rel));
      this.checkPackable(rel, content);
      const fence = this.fenceFor(content);
      parts.push(`File: ${rel}`, '', fence, content.slice(0, -1), fence, '');
    }
    return parts.join('\n');
  }
}

/** Packs the repeated HTML pages as one shell and a row of metadata per page. */
export class PageShellPack {
  static SHELL = '<!doctype html>{{LINE}}<html {{LANG_ATTR}}>{{LINE}}<head>{{LINE}}{{INDENT}}<meta {{CHARSET_ATTR}}>{{LINE}}{{INDENT}}<meta {{VIEWPORT_ATTR}}>{{LINE}}{{INDENT}}<title>{{TITLE}}</title>{{LINE}}{{INDENT}}<link {{ICON_ATTR}}>{{LINE}}{{INDENT}}{{STYLESHEETS}}{{LINE}}</head>{{LINE}}<body data-page="{{PAGE_ID}}">{{LINE}}{{INDENT}}<div {{APP_ID}}><noscript>Turn on JavaScript, or read the Markdown files.</noscript></div>{{LINE}}{{INDENT}}<script src="assets/site.js"></script>{{EXTRA_SCRIPTS}}{{LINE}}</body>{{LINE}}</html>';

  constructor({ output, sourceDir, files }) {
    this.output = output;
    this.sourceDir = sourceDir;
    this.files = files;
  }

  value(pattern, html, file, field) {
    const match = pattern.exec(html);
    if (!match) throw new Error(`${file}: cannot read page ${field}`);
    return match[1];
  }

  attribute(tag, name, file) {
    const match = new RegExp(`\\b${name}=(?:"([^"]+)"|'([^']+)'|([^\\s>]+))`).exec(tag);
    if (!match) throw new Error(`${file}: page tag has no ${name} attribute`);
    return match[1] || match[2] || match[3];
  }

  assets(html, tagName, attribute, file) {
    return [...html.matchAll(new RegExp(`<${tagName}\\b[^>]*>`, 'g'))]
      .map(([tag]) => ({ tag, value: this.attribute(tag, attribute, file) }))
      .filter(({ tag }) => tagName !== 'link' || this.attribute(tag, 'rel', file) === 'stylesheet')
      .map(({ value }) => value);
  }

  assetName(path, file, field) {
    if (!path.startsWith('assets/') || path.slice('assets/'.length).includes('|')) {
      throw new Error(`${file}: page ${field} must be a safe path under assets/`);
    }
    return path.slice('assets/'.length);
  }

  page(file, html) {
    if (!html.endsWith('\n') || html.endsWith('\n\n') || html.includes('\r')) throw new Error(`${file} must end with one LF newline`);
    const page = {
      file,
      id: this.value(/<body\b[^>]*\bdata-page="([^"]+)"[^>]*>/, html, file, 'id'),
      title: this.value(/<title>([^<]*)<\/title>/, html, file, 'title'),
      stylesheets: this.assets(html, 'link', 'href', file),
      scripts: this.assets(html, 'script', 'src', file).filter((path) => path !== 'assets/site.js'),
      layout: html.slice(0, -1).includes('\n') ? 'pretty' : 'compact'
    };
    if (/[|\r\n]/.test(page.title) || /[|\r\n]/.test(page.id)) throw new Error(`${file}: page title and id may not contain manifest separators`);
    if (this.assets(html, 'script', 'src', file).filter((path) => path === 'assets/site.js').length !== 1) {
      throw new Error(`${file}: page must load assets/site.js exactly once`);
    }
    for (const path of [...page.stylesheets, ...page.scripts]) this.assetName(path, file, 'asset');
    if (this.expand(page) !== html) throw new Error(`${file}: page does not match the shared shell`);
    return page;
  }

  expand(page) {
    const pretty = page.layout === 'pretty';
    const line = pretty ? '\n' : '';
    const indent = pretty ? '  ' : '';
    const replacements = {
      LINE: line,
      INDENT: indent,
      LANG_ATTR: pretty ? 'lang="en"' : 'lang=en',
      CHARSET_ATTR: pretty ? 'charset="utf-8"' : 'charset=utf-8',
      VIEWPORT_ATTR: pretty ? 'name="viewport" content="width=device-width, initial-scale=1"' : 'name=viewport content="width=device-width,initial-scale=1"',
      ICON_ATTR: pretty ? 'rel="icon" href="data:,"' : 'rel=icon href="data:,"',
      TITLE: page.title,
      PAGE_ID: page.id,
      APP_ID: pretty ? 'id="app"' : 'id=app',
      STYLESHEETS: page.stylesheets.map((path) => `<link ${pretty ? 'rel="stylesheet"' : 'rel=stylesheet'} href="${path}">`).join(`${line}${indent}`),
      EXTRA_SCRIPTS: page.scripts.map((path) => `${line}${indent}<script src="${path}"></script>`).join('')
    };
    return PageShellPack.SHELL.replace(/\{\{([A-Z_]+)\}\}/g, (_token, key) => replacements[key]) + '\n';
  }

  manifestLine(page) {
    const stylesheets = page.stylesheets.map((path) => this.assetName(path, page.file, 'stylesheet')).join('+') || '-';
    const scripts = page.scripts.map((path) => this.assetName(path, page.file, 'script')).join('+') || '-';
    return `${page.file} | ${page.id} | ${page.title} | ${stylesheets} | ${scripts} | ${page.layout}`;
  }

  render(readFile) {
    const pages = this.files.map((file) => this.page(file, readFile(file)));
    const lines = [
      '# Site template: page shells',
      '',
      'Expand one page for each manifest row. Fields are `file | page id | title | stylesheets | extra scripts | layout`; asset names are relative to `assets/`, and `-` means none.',
      'Replace `TITLE` and `PAGE_ID` from the row. Build `STYLESHEETS` as one `<link rel=stylesheet href="assets/<name>">` per listed stylesheet, joined by `LINE` + `INDENT` (`rel="stylesheet"` in pretty layout). Build `EXTRA_SCRIPTS` as one `<script src="assets/<name>"></script>` per listed script, prefixed by `LINE` + `INDENT` in pretty layout. For compact, `LINE` and `INDENT` are empty; use `lang=en`, `charset=utf-8`, `name=viewport content="width=device-width,initial-scale=1"`, `rel=icon href="data:,"`, and `id=app`. For pretty, use LF for `LINE`, two spaces for `INDENT`, double quotes on the `lang`, `charset`, `name=viewport`, `rel=icon`, and `id=app` attributes, and a space after the viewport comma. Keep asset order and end each page with one newline.',
      '',
      'Shell:',
      '',
      '```html',
      PageShellPack.SHELL,
      '```',
      '',
      'Manifest:',
      '',
      '```text',
      ...pages.map((page) => this.manifestLine(page)),
      '```',
      ''
    ];
    return lines.join('\n');
  }
}

/** The repo's packs and the read/write/check operations on them. */
export class TemplatePackSet {
  static TEMPLATE_DIR = 'template-src/site-template';
  static TOOLS_DIR = 'template-src';
  static SKILL_DIR = 'plugin/skills/marketing-research';
  static TOOL_FILES = ['build-landing.mjs', 'fingerprint.mjs'];

  static UNPACK_NOTE = 'Each `File:` line names a path relative to the unpack folder; the fenced block under it is that file\'s exact content. Write every block verbatim with the unpacker in `../SKILL.md` ("Unpack the template and tools"); never edit, reformat, summarize or retype it. Without Node or Python, write each file with your file-write tool using the block content exactly, ending with one newline. Generated from the repo\'s template sources; do not edit by hand.';

  constructor(root) {
    this.root = resolve(root);
    this.packer = new MarkdownPacker();
  }

  listFiles(dir) {
    const out = [];
    const walk = (abs) => {
      for (const name of readdirSync(abs).sort()) {
        const p = join(abs, name);
        if (statSync(p).isDirectory()) walk(p); else out.push(relative(join(this.root, dir), p).split(sep).join('/'));
      }
    };
    walk(join(this.root, dir));
    return out.sort();
  }

  packs() {
    const t = TemplatePackSet.TEMPLATE_DIR;
    const templateFiles = this.listFiles(t);
    return [
      new PageShellPack({
        output: `${TemplatePackSet.SKILL_DIR}/template/pages.md`,
        sourceDir: t,
        files: templateFiles.filter((f) => !f.includes('/'))
      }),
      new TemplatePack({
        output: `${TemplatePackSet.SKILL_DIR}/template/site-assets.md`,
        title: 'Site template: shared assets',
        intro: `This file holds the website's shared script and stylesheet, packed as text. The unpacker writes them into the user's \`site/assets/\` folder. They make no network requests and load no fonts or images.\n\n${TemplatePackSet.UNPACK_NOTE}`,
        sourceDir: t,
        files: templateFiles.filter((f) => f.includes('/'))
      }),
      new TemplatePack({
        output: `${TemplatePackSet.SKILL_DIR}/tools/tools.md`,
        title: 'Map tools',
        intro: `This file holds the two small zero-dependency Node tools the skills run on the user's machine, packed as text: the quote fingerprint stamper and the standalone landing page builder. The unpacker writes them into the map's \`.tools/\` folder (next to \`site/\`, never inside it). Neither makes a network request.\n\nNever install software or packages on the user's computer (pip, npm, brew, apt, cargo, gem, curl|sh or similar) without asking first and getting a yes; if a tool is missing, say what it is and why, then continue without it if they decline.\n\n${TemplatePackSet.UNPACK_NOTE}`,
        sourceDir: TemplatePackSet.TOOLS_DIR,
        files: TemplatePackSet.TOOL_FILES
      })
    ];
  }

  /** The exact bytes the unpacker writes for one source file. */
  packedContent(dir, rel) { return this.packer.compactor.compact(rel, readFileSync(join(this.root, dir, rel), 'utf8')); }

  render(pack) {
    if (pack instanceof PageShellPack) return pack.render((rel) => readFileSync(join(this.root, pack.sourceDir, rel), 'utf8'));
    return this.packer.render(pack, (rel) => readFileSync(join(this.root, pack.sourceDir, rel), 'utf8'));
  }

  write() {
    for (const pack of this.packs()) {
      const abs = join(this.root, pack.output);
      mkdirSync(dirname(abs), { recursive: true });
      writeFileSync(abs, this.render(pack));
      console.log(`packed ${pack.files.length} files into ${pack.output}`);
    }
  }

  /** Returns the outputs that are missing or differ from a fresh pack. */
  stale() {
    return this.packs().filter((pack) => {
      const abs = join(this.root, pack.output);
      return !existsSync(abs) || readFileSync(abs, 'utf8') !== this.render(pack);
    }).map((pack) => pack.output);
  }
}

class PackCli {
  run(args) {
    const set = new TemplatePackSet(join(dirname(fileURLToPath(import.meta.url)), '..'));
    if (args[0] === '--check') {
      const stale = set.stale();
      for (const s of stale) console.error(`stale: ${s} (run node scripts/pack-templates.mjs)`);
      if (!stale.length) console.log('packed template files are up to date');
      return stale.length ? 1 : 0;
    }
    set.write();
    return 0;
  }
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try { process.exit(new PackCli().run(process.argv.slice(2))); }
  catch (e) { console.error(`pack-templates: ${e.message}`); process.exit(1); }
}
