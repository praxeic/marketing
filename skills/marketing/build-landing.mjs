#!/usr/bin/env node
// Builds the standalone landing.html from a site's data/mk-landing.js and map quotes.
// Zero dependencies, zero network calls.
// Usage: node build-landing.mjs <site-dir> [--force]
import { readFileSync, writeFileSync, readdirSync, existsSync } from 'node:fs';
import { join, resolve } from 'node:path';
import vm from 'node:vm';

class LandingBuilder {
  constructor(siteDir, options = {}) {
    this.siteDir = resolve(siteDir);
    this.force = Boolean(options.force);
  }

  loadContext() {
    const siteJs = join(this.siteDir, 'assets', 'site.js');
    const dataDir = join(this.siteDir, 'data');
    if (!existsSync(siteJs)) throw new Error(`Missing ${siteJs}`);
    if (!existsSync(dataDir)) throw new Error(`Missing ${dataDir}`);
    const mkLanding = join(dataDir, 'mk-landing.js');
    if (!existsSync(mkLanding)) throw new Error(`Missing ${mkLanding}`);

    const ctx = { console };
    ctx.globalThis = ctx;
    vm.createContext(ctx);
    vm.runInContext(readFileSync(siteJs, 'utf8'), ctx, { filename: 'assets/site.js' });
    const files = readdirSync(dataDir).filter((f) => f.endsWith('.js')).sort();
    for (const f of files) {
      vm.runInContext(readFileSync(join(dataDir, f), 'utf8'), ctx, { filename: `data/${f}` });
    }
    return ctx;
  }

  build() {
    const outPath = join(this.siteDir, 'landing.html');
    if (existsSync(outPath) && !this.force) {
      return { written: false, path: outPath, message: `Skipped: ${outPath} already exists (pass --force to overwrite).` };
    }
    const ctx = this.loadContext();
    if (!ctx.EmpathySiteKit || !ctx.EmpathySiteKit.LandingPage) {
      throw new Error('assets/site.js does not export EmpathySiteKit.LandingPage (refresh assets/site.js from site-template).');
    }
    const html = new ctx.EmpathySiteKit.LandingPage(ctx.EmpathyMap).render();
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
    const force = args.includes('--force');
    const positional = args.filter((a) => !a.startsWith('--'));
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
