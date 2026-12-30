# Map tools

This file holds the two small zero-dependency Node tools the skills run on the user's machine, packed as text: the quote fingerprint stamper and the standalone landing page builder. The unpacker writes them into the map's `.tools/` folder (next to `site/`, never inside it). Neither makes a network request.

Never install software or packages on the user's computer (pip, npm, brew, apt, cargo, gem, curl|sh or similar) without asking first and getting a yes; if a tool is missing, say what it is and why, then continue without it if they decline.

Each `File:` line names a path relative to the folder the unpacker writes into, and the fenced block under it is that file's exact content. Write every block out verbatim with the unpacker described in `../SKILL.md` (section "Unpack the template and tools"); never edit, reformat, summarize or retype the content. If you have neither Node nor Python, create each file with your file-write tool using the block content exactly, ending with one newline. This file is generated from the plugin repository's template sources; do not edit it by hand.

File: build-landing.mjs

````
#!/usr/bin/env node
// Builds the standalone landing.html from a site's data/mc-landing.js (+ map/marketing data).
// Zero dependencies, zero network calls.
// Usage: node build-landing.mjs <site-dir> [--force]
import { readFileSync, writeFileSync, readdirSync, existsSync } from 'node:fs';
import { join, resolve } from 'node:path';
import vm from 'node:vm';

class LandingBuilder {
  static PRIORITY_FILES = ['map.js', 'marketing.js'];
  static REQUIRED_FILES = new Set(['map.js', 'marketing.js', 'mc-landing.js']);

  constructor(siteDir, options = {}) {
    this.siteDir = resolve(siteDir);
    this.force = Boolean(options.force);
    this.warnings = [];
  }

  dataFiles(dataDir) {
    const all = readdirSync(dataDir).filter((f) => f.endsWith('.js')).sort();
    const ordered = [];
    for (const name of LandingBuilder.PRIORITY_FILES) {
      if (all.includes(name)) ordered.push(name);
    }
    for (const name of all) {
      if (!LandingBuilder.PRIORITY_FILES.includes(name)) ordered.push(name);
    }
    return ordered;
  }

  loadDataFile(ctx, dataDir, fileName) {
    const fullPath = join(dataDir, fileName);
    const label = `data/${fileName}`;
    if (LandingBuilder.REQUIRED_FILES.has(fileName)) {
      vm.runInContext(readFileSync(fullPath, 'utf8'), ctx, { filename: label });
      return;
    }
    try {
      vm.runInContext(readFileSync(fullPath, 'utf8'), ctx, { filename: label });
    } catch (err) {
      const warning = `Warning: skipped corrupt ${label} (${err.message})`;
      this.warnings.push(warning);
      console.warn(warning);
    }
  }

  loadContext() {
    const siteJs = join(this.siteDir, 'assets', 'site.js');
    const dataDir = join(this.siteDir, 'data');
    if (!existsSync(siteJs)) throw new Error(`Missing ${siteJs}`);
    if (!existsSync(dataDir)) throw new Error(`Missing ${dataDir}`);
    const landingData = join(dataDir, 'mc-landing.js');
    if (!existsSync(landingData)) throw new Error(`Missing ${landingData}`);

    const ctx = { console };
    ctx.globalThis = ctx;
    vm.createContext(ctx);
    vm.runInContext(readFileSync(siteJs, 'utf8'), ctx, { filename: 'assets/site.js' });
    for (const f of this.dataFiles(dataDir)) {
      this.loadDataFile(ctx, dataDir, f);
    }
    return ctx;
  }

  build() {
    const outPath = join(this.siteDir, 'landing.html');
    if (existsSync(outPath) && !this.force) {
      return { written: false, path: outPath, message: `Skipped: ${outPath} already exists (pass --force to overwrite).` };
    }
    const ctx = this.loadContext();
    if (!ctx.EmpathySiteKit || typeof ctx.EmpathySiteKit.LandingPage !== 'function') {
      throw new Error('assets/site.js does not export EmpathySiteKit.LandingPage (refresh assets/site.js from site-template).');
    }
    const pages = ctx.EmpathyMap && ctx.EmpathyMap.pages;
    if (!pages || !pages['mc-landing']) {
      throw new Error('data/mc-landing.js did not register page "mc-landing" via EmpathyMap.page(...).');
    }
    const html = new ctx.EmpathySiteKit.LandingPage(ctx.EmpathyMap).render();
    if (typeof html !== 'string' || !html.trim()) {
      throw new Error('EmpathySiteKit.LandingPage.render() returned empty output.');
    }
    writeFileSync(outPath, html, 'utf8');
    return { written: true, path: outPath, message: `Wrote ${outPath}` };
  }
}

class Cli {
  constructor(argv) {
    this.argv = argv;
  }

  parse() {
    const args = this.argv.slice(2);
    let force = false;
    const positional = [];
    for (const arg of args) {
      if (arg === '--force') {
        force = true;
      } else if (arg.startsWith('--')) {
        throw new Error(`Unknown option: ${arg}. Usage: node build-landing.mjs <site-dir> [--force]`);
      } else {
        positional.push(arg);
      }
    }
    if (positional.length !== 1) {
      throw new Error('Usage: node build-landing.mjs <site-dir> [--force]');
    }
    return { siteDir: positional[0], force };
  }

  run() {
    try {
      const opts = this.parse();
      const result = new LandingBuilder(opts.siteDir, { force: opts.force }).build();
      console.log(result.message);
      return 0;
    } catch (err) {
      console.error(`Error: ${err.message}`);
      return 1;
    }
  }
}

process.exit(new Cli(process.argv).run());
````

File: fingerprint.mjs

````
#!/usr/bin/env node
// Quote verification fingerprints for Empathy Map data files.
// Zero dependencies, zero network calls.
//
// A fingerprint is "sha256:" + hex sha256 of the normalized quote text, a newline, and the trimmed URL.
// Write it only right after you re-opened the quote's URL and saw the exact text on the live page.
// The validator recomputes it, so any later change to the quote text or URL is detected.
//
// Usage:
//   node fingerprint.mjs "<quote text>" "<url>"              print the fingerprint
//   node fingerprint.mjs --stamp <site-dir> <page-id> <Qnn>  write it into site/data/<page-id>.js
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

export class QuoteFingerprint {
  static PREFIX = 'sha256:';
  static PATTERN = /^sha256:[0-9a-f]{64}$/;

  /** Normalizes curly quotes, Unicode form and whitespace, and drops wrapping quote marks. */
  static normalizeText(value) {
    return String(value == null ? '' : value)
      .normalize('NFC')
      .replace(/[“”„‟″«»]/g, '"')
      .replace(/[‘’‚‛′]/g, "'")
      .replace(/\s+/g, ' ')
      .trim()
      .replace(/^["\s]+|["\s]+$/g, '');
  }

  static compute(text, url) {
    const payload = `${QuoteFingerprint.normalizeText(text)}\n${String(url == null ? '' : url).trim()}`;
    return QuoteFingerprint.PREFIX + createHash('sha256').update(payload, 'utf8').digest('hex');
  }

  static matches(quote) {
    return Boolean(quote) && typeof quote.fingerprint === 'string' &&
      quote.fingerprint === QuoteFingerprint.compute(quote.text, quote.url);
  }
}

export class DataFileStamper {
  static ENVELOPE = /^EmpathyMap\.page\(([\s\S]*)\);\n?$/;

  constructor(siteDir) { this.siteDir = resolve(siteDir); }

  stamp(pageId, quoteId) {
    if (!/^[a-z]{2}-\d{2}$/.test(pageId)) throw new Error(`page id "${pageId}" must look like bj-05 or ca-03`);
    const file = join(this.siteDir, 'data', `${pageId}.js`);
    const source = readFileSync(file, 'utf8');
    const m = source.match(DataFileStamper.ENVELOPE);
    if (!m) throw new Error(`${file} is not an EmpathyMap.page({...}); data file`);
    const data = JSON.parse(m[1]);
    const quote = (Array.isArray(data.quotes) ? data.quotes : []).find((q) => q && q.id === quoteId);
    if (!quote) throw new Error(`${pageId} has no quote ${quoteId}`);
    quote.fingerprint = QuoteFingerprint.compute(quote.text, quote.url);
    writeFileSync(file, `EmpathyMap.page(${JSON.stringify(data, null, 2)});\n`);
    return quote.fingerprint;
  }
}

class FingerprintCli {
  run(args) {
    if (args[0] === '--stamp' && args.length === 4) {
      console.log(new DataFileStamper(args[1]).stamp(args[2], args[3]));
      return 0;
    }
    if (args.length === 2 && args[0] !== '--stamp') {
      console.log(QuoteFingerprint.compute(args[0], args[1]));
      return 0;
    }
    console.error('Usage: node fingerprint.mjs "<quote text>" "<url>"\n       node fingerprint.mjs --stamp <site-dir> <page-id> <Qnn>');
    return 2;
  }
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try { process.exit(new FingerprintCli().run(process.argv.slice(2))); }
  catch (e) { console.error(`fingerprint: ${e.message}`); process.exit(1); }
}
````
