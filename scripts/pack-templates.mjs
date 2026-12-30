// Packs the editable template sources (template-src/) into Markdown reference files inside the plugin.
// The plugin directory only accepts Markdown, text, JSON, YAML and images from unverified
// organizations, so the site template and the user-time tools ship as fenced blocks that the
// unpacker in plugin/skills/marketing-research/SKILL.md writes out byte for byte.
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

/** The repo's packs and the read/write/check operations on them. */
export class TemplatePackSet {
  static TEMPLATE_DIR = 'template-src/site-template';
  static TOOLS_DIR = 'template-src';
  static SKILL_DIR = 'plugin/skills/marketing-research';
  static TOOL_FILES = ['build-landing.mjs', 'fingerprint.mjs'];

  static UNPACK_NOTE = 'Each `File:` line names a path relative to the folder the unpacker writes into, and the fenced block under it is that file\'s exact content. Write every block out verbatim with the unpacker described in `../SKILL.md` (section "Unpack the template and tools"); never edit, reformat, summarize or retype the content. If you have neither Node nor Python, create each file with your file-write tool using the block content exactly, ending with one newline. This file is generated from the plugin repository\'s template sources; do not edit it by hand.';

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
      new TemplatePack({
        output: `${TemplatePackSet.SKILL_DIR}/template/pages.md`,
        title: 'Site template: page shells',
        intro: `This file holds the page shells of the local seven-area website, packed as text. The unpacker writes them into the user's \`site/\` folder. Every shell loads the shared assets and the data files; a page whose data file is not written yet shows "Not built yet".\n\n${TemplatePackSet.UNPACK_NOTE}`,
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
