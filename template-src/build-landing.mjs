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
