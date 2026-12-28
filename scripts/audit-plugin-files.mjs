// Audits every file in the plugin folder against the plugin directory's rules for organizations
// that are not Verified: only Markdown, text, JSON, YAML and PNG/JPEG/GIF/WebP/ICO images, no
// scripts or code outside fenced blocks, no package or build files, no image names outside the
// manifest listing fields, and at most 500 KiB of non-image files together.
// Zero dependencies, zero network calls.
//
// Usage (from the repo root): node scripts/audit-plugin-files.mjs [plugin-dir]
// Exits 1 when any file is denied.
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative, resolve, sep, dirname, extname, basename } from 'node:path';
import { fileURLToPath } from 'node:url';

/** One file's verdict. */
export class FileVerdict {
  constructor(path, size) {
    this.path = path;
    this.size = size;
    this.ext = extname(path).slice(1).toLowerCase() || '(none)';
    this.denials = [];
    this.reviews = [];
  }
  deny(reason) { this.denials.push(reason); }
  review(reason) { this.reviews.push(reason); }
  get allowed() { return this.denials.length === 0; }
}

/** Tracks fenced code blocks while walking Markdown lines. */
export class FenceTracker {
  constructor() { this.fence = null; }
  /** Returns true when the line is inside a fence or is a fence line itself. */
  step(line) {
    const m = /^ {0,3}(`{3,}|~{3,})(.*)$/.exec(line);
    if (this.fence) {
      if (m && m[1][0] === this.fence[0] && m[1].length >= this.fence.length && !m[2].trim()) this.fence = null;
      return true;
    }
    if (m && !(m[1][0] === '`' && m[2].includes('`'))) { this.fence = m[1]; return true; }
    return false;
  }
}

export class PluginFileAudit {
  static TEXT_EXTS = new Set(['md', 'txt', 'json', 'yaml', 'yml']);
  static IMAGE_EXTS = new Set(['png', 'jpg', 'jpeg', 'gif', 'webp', 'ico']);
  static LICENSE_NAMES = /^(licen[cs]e|copying|notice)(\.(md|txt))?$/i;
  static RESERVED_DOCS = /^(claude\.md|claude\.local\.md|agents\.md)$/i;
  static PACKAGE_FILES = /^(package\.json|package-lock\.json|npm-shrinkwrap\.json|pnpm-lock\.yaml|pnpm-workspace\.yaml|yarn\.lock|\.yarnrc(\.yml)?|\.npmrc|bun\.lockb?|deno\.jsonc?|deno\.lock|requirements[^/]*\.txt|constraints\.txt|pipfile(\.lock)?|pyproject\.toml|poetry\.lock|uv\.lock|setup\.py|setup\.cfg|cargo\.(toml|lock)|go\.(mod|sum)|gemfile(\.lock)?|composer\.(json|lock)|cmakelists\.txt|makefile|gnumakefile|taskfile\.ya?ml|justfile|compose\.ya?ml|docker-compose\.ya?ml|dockerfile|\.claude-directory-proof\.json|\.claude\.json|settings(\.local)?\.json|hooks\.json|\.mcp\.json|\.lsp\.json|monitors\.json)$/i;
  static SAFE_PATH = /^[A-Za-z0-9._/-]+$/;
  static MAX_NON_IMAGE = 500 * 1024;
  static CODE_LINE = /^\s*(?:import\s|export\s|const\s|let\s|var\s|function[\s(]|class\s+\w+\s*(?:extends\s+\w+\s*)?\{|def\s+\w+\(|#!|<html|<!doctype|<script|<style|<\?php|require\()/i;
  static IMAGE_NAME = /[\w./-]+\.(?:png|jpe?g|gif|webp|ico|svg)\b/gi;
  static LISTING_IMAGE_FIELDS = new Set(['.claude-plugin/plugin.json:icon', '.codex-plugin/plugin.json:interface.composerIcon', '.codex-plugin/plugin.json:interface.logo']);
  static COMMAND = /^\s*(?:node|python3?|py|bash|sh|zsh|curl|wget|cp|mv|cat|less|head|tail|source|deno|bun|npx|ruby|perl|chmod|exec|open|start)\s+\S/;
  static CREDENTIAL = [
    [/\$[A-Z_]{3,}/, '$UPPER_VAR environment variable'],
    [/process\.env|os\.environ|getenv\(/, 'environment read'],
    [/api[_-]?key/i, 'API key'],
    [/\btokens?\b/i, 'token'],
    [/credential/i, 'credential'],
    [/cookie/i, 'cookie'],
    [/password/i, 'password'],
    [/saved logins?|signed-in session|own browser|--chrome/i, 'user session or browser profile']
  ];

  constructor(pluginDir) {
    this.dir = resolve(pluginDir);
    this.counts = { commandLines: 0, commandsNamingShippedFiles: 0, imageNamesOutsideListingFields: 0, credentialPatternHits: 0 };
  }

  files() {
    const out = [];
    const walk = (abs) => {
      for (const name of readdirSync(abs).sort()) {
        const p = join(abs, name);
        if (statSync(p).isDirectory()) walk(p); else out.push(relative(this.dir, p).split(sep).join('/'));
      }
    };
    walk(this.dir);
    return out;
  }

  isImage(rel) { return PluginFileAudit.IMAGE_EXTS.has(extname(rel).slice(1).toLowerCase()); }

  checkType(v, buf) {
    const name = basename(v.path);
    const ext = extname(name).slice(1).toLowerCase();
    if (!PluginFileAudit.SAFE_PATH.test(v.path)) v.deny('path has a character not every computer keeps');
    if (PluginFileAudit.RESERVED_DOCS.test(name)) v.deny('CLAUDE.md / AGENTS.md style name');
    if (PluginFileAudit.PACKAGE_FILES.test(name)) v.deny('package manager, build or settings file name');
    if (v.path.split('/').some((d) => d === 'node_modules' || d === '.claude' || d === 'egress')) v.deny('restricted folder');
    if (v.path.startsWith('.claude-plugin/') && name !== 'plugin.json' && !this.isImage(name)) v.deny('.claude-plugin may hold only plugin.json and images');
    if (/(^|\/)\.claude-plugin\//.test(v.path) && !v.path.startsWith('.claude-plugin/')) v.deny('a second .claude-plugin folder');
    if (/^requirements\//i.test(dirname(v.path)) && ext === 'txt') v.deny('.txt in a requirements folder');
    if (buf.subarray(0, 2).toString('latin1') === '#!') v.deny('starts with #!');
    if (this.isImage(name)) {
      if (buf.includes(Buffer.from([0x50, 0x4b, 0x03, 0x04]))) v.deny('image looks like it holds a zip archive');
      return;
    }
    if (!PluginFileAudit.TEXT_EXTS.has(ext) && !(ext === '' && PluginFileAudit.LICENSE_NAMES.test(name)) && !PluginFileAudit.LICENSE_NAMES.test(name)) {
      v.deny(`extension .${ext || '(none)'} is not Markdown, text, JSON, YAML or an allowed image`);
    }
    if (buf.includes(0)) v.deny('contains NUL bytes');
    try { new TextDecoder('utf-8', { fatal: true }).decode(buf); } catch { v.deny('not valid UTF-8'); }
    if (ext === 'json') {
      try {
        const data = JSON.parse(buf.toString('utf8'));
        if (buf.length > 1024 * 1024) v.deny('JSON object over 1 MiB');
        for (const key of ['hooks', 'mcpServers', 'lspServers', 'env', 'permissions', 'command']) {
          if (data && typeof data === 'object' && key in data) v.deny(`JSON holds settings key "${key}"`);
        }
      } catch { v.deny('invalid JSON'); }
    }
  }

  checkCodeOutsideFences(v, text) {
    if (extname(v.path).toLowerCase() !== '.md') return;
    const fences = new FenceTracker();
    text.split('\n').forEach((line, i) => {
      if (fences.step(line)) return;
      if (PluginFileAudit.CODE_LINE.test(line)) v.deny(`line ${i + 1}: code outside a fenced block: ${line.trim().slice(0, 60)}`);
    });
    if (fences.fence) v.deny('a fenced block never closes');
  }

  /** Image names may appear only in the manifests' listing fields. */
  checkImageNames(v, text) {
    if (extname(v.path).toLowerCase() === '.json') {
      const walk = (val, path) => {
        if (typeof val === 'string') {
          const hits = val.match(PluginFileAudit.IMAGE_NAME);
          if (hits && !PluginFileAudit.LISTING_IMAGE_FIELDS.has(`${v.path}:${path}`) && ++this.counts.imageNamesOutsideListingFields) v.deny(`${path} names image ${hits[0]}`);
        } else if (val && typeof val === 'object') {
          for (const [k, x] of Object.entries(val)) walk(x, path ? `${path}.${k}` : k);
        }
      };
      try { walk(JSON.parse(text), ''); } catch { /* reported by checkType */ }
      return;
    }
    text.split('\n').forEach((line, i) => {
      const hits = line.match(PluginFileAudit.IMAGE_NAME);
      if (hits && ++this.counts.imageNamesOutsideListingFields) v.deny(`line ${i + 1}: names image file ${hits[0]}`);
    });
  }

  /** The shell or interpreter commands on one line: inline code spans and whole lines that start with a command. */
  commandsIn(line) {
    const out = [];
    const starts = (t) => PluginFileAudit.COMMAND.test(t.replace(/^\s*\$\s+/, ''));
    for (const m of line.matchAll(/`([^`]+)`/g)) if (starts(m[1])) out.push(m[1]);
    if (starts(line.replace(/`/g, ''))) out.push(line);
    return out;
  }

  /** A shipped file named in a shell or interpreter command could be run, so it is denied. */
  checkCommandNames(verdicts, texts) {
    for (const [rel, text] of texts) {
      text.split('\n').forEach((line, i) => {
        for (const cmd of this.commandsIn(line)) {
          this.counts.commandLines += 1;
          for (const v of verdicts) {
            const name = basename(v.path).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
            if (new RegExp(`(^|[^\\w.-])${name}($|[^\\w.-])`).test(cmd) && ++this.counts.commandsNamingShippedFiles) v.deny(`named in a command at ${rel}:${i + 1}: ${cmd.trim().slice(0, 60)}`);
          }
        }
      });
    }
  }

  checkCredentials(v, text) {
    text.split('\n').forEach((line, i) => {
      for (const [re, label] of PluginFileAudit.CREDENTIAL) if (re.test(line) && ++this.counts.credentialPatternHits) v.review(`line ${i + 1}: ${label}: ${line.trim().slice(0, 80)}`);
    });
  }

  run() {
    const verdicts = [];
    const texts = new Map();
    for (const rel of this.files()) {
      const buf = readFileSync(join(this.dir, rel));
      const v = new FileVerdict(rel, buf.length);
      this.checkType(v, buf);
      if (!this.isImage(rel)) {
        const text = buf.toString('utf8');
        texts.set(rel, text);
        this.checkCodeOutsideFences(v, text);
        this.checkImageNames(v, text);
        this.checkCredentials(v, text);
      }
      verdicts.push(v);
    }
    this.checkCommandNames(verdicts, texts);
    const nonImageBytes = verdicts.filter((v) => !this.isImage(v.path)).reduce((n, v) => n + v.size, 0);
    return { verdicts, nonImageBytes, overLimit: nonImageBytes > PluginFileAudit.MAX_NON_IMAGE, counts: { ...this.counts } };
  }
}

class AuditReport {
  constructor(result) { this.result = result; }

  print() {
    const { verdicts, nonImageBytes, overLimit } = this.result;
    const width = Math.max(4, ...verdicts.map((v) => v.path.length));
    console.log(`${'file'.padEnd(width)}  ext    bytes  verdict  reason`);
    for (const v of verdicts) {
      const reason = v.allowed ? (this.isImageExt(v.ext) ? 'allowed image' : 'allowed text') : v.denials.join('; ');
      console.log(`${v.path.padEnd(width)}  ${v.ext.padEnd(5)} ${String(v.size).padStart(7)}  ${v.allowed ? 'allowed' : 'DENIED '}  ${reason}`);
    }
    const reviews = verdicts.flatMap((v) => v.reviews.map((r) => `${v.path} ${r}`));
    console.log(`\nnon-image files: ${nonImageBytes} bytes (${(nonImageBytes / 1024).toFixed(1)} KiB of 500 KiB)${overLimit ? '  DENIED: over the limit' : ''}`);
    const c = this.result.counts;
    console.log(`command lines scanned: ${c.commandLines}; commands naming a shipped file: ${c.commandsNamingShippedFiles}; image names outside manifest listing fields: ${c.imageNamesOutsideListingFields}`);
    console.log(`credential-pattern hits for human review ($VAR, env reads, API key, token, credential, cookie, password, user session or browser profile): ${reviews.length}`);
    for (const r of reviews) console.log(`  review  ${r}`);
    const denied = verdicts.filter((v) => !v.allowed).length;
    console.log(`\n${verdicts.length} files, ${verdicts.length - denied} allowed, ${denied} denied.`);
    return denied === 0 && !overLimit;
  }

  isImageExt(ext) { return PluginFileAudit.IMAGE_EXTS.has(ext); }
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const dir = process.argv[2] ? resolve(process.argv[2]) : join(dirname(fileURLToPath(import.meta.url)), '..', 'plugin');
  process.exit(new AuditReport(new PluginFileAudit(dir).run()).print() ? 0 : 1);
}
