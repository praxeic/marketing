# Map tools

This file holds the single zero-dependency Node tool the skills run on the user's machine, packed as text: the quote fingerprint stamper. The unpacker writes it into the map's `.tools/` folder (next to `site/`, never inside it). It makes no network request.

Never install software or packages on the user's computer (pip, npm, brew, apt, cargo, gem, curl|sh or similar) without asking first and getting a yes; if a tool is missing, say what it is and why, then continue without it if they decline.

Each `File:` line names a path relative to the unpack folder; the fenced block under it is that file's exact content. Write every block verbatim with the unpacker in `../SKILL.md` ("Unpack the template and tools"); never edit, reformat, summarize or retype it. Without Node or Python, write each file with your file-write tool using the block content exactly, ending with one newline. Generated from the repo's template sources; do not edit by hand.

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
