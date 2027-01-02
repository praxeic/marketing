# Read Your Customers' Minds

by Praxeic · installs as `praxeic-marketing@praxeic`

Version 0.13.0 makes `/marketing` the single first-run entry point. With no saved map, it runs the complete owner interview and research flow, then continues through Marketing messaging, Website build-out (including the full Sales page wireframe in `wb-sales`), Social media plan, Plan/Report, and both owner-evidence audits. Website audits use only pasted page text, screenshots, or owner answers; social audits use only the owner's screenshots or answers. No site or profile is visited or scraped. The Website's top menu is Plan → Empathy Map → Marketing messaging → Website build-out → Social media plan, followed by greyed-out Funnel and Ads. Existing user legacy files are left untouched.

## Install

Claude Code:

```text
/plugin marketplace add praxeic/marketing
/plugin install praxeic-marketing@praxeic
```

Codex CLI:

```text
codex plugin marketplace add praxeic/marketing
codex plugin add praxeic-marketing@praxeic
```

## Commands

Commands: `/marketing`, `/marketing-research`, `/marketing-copy`, `/website-audit`, `/social-audit`, `/practice`, `/practice-customer`, `/practice-cold-call`, and `/practice-sales-call`. Standalone skills remain available for focused reruns. The research map ships one helper tool, `fingerprint.mjs`.

## License

Free to use, including for your business. Not open source: do not redistribute, resell, or rebrand. See [LICENSE](LICENSE) and [TRADEMARK.md](TRADEMARK.md).
