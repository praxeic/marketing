# Listing placeholders

All five manifest placeholders were filled in 0.3.3 (2026-12-27). `node scripts/validate.mjs` reports 0 TODO. Screenshots are still uploaded in each portal at submission time.

| Item | Where | Status | Notes |
|---|---|---|---|
| Plugin icon (square PNG, 512 to 2048 px, under 2 MB) | `plugin/.claude-plugin/icon.png` (512×512), set as `icon` = `./.claude-plugin/icon.png` in `plugin/.claude-plugin/plugin.json` | Set 2026-12-27 (0.3.3), moved 2026-12-28 (0.3.6) | The directory expects the icon at `.claude-plugin/icon.png`. The first icon saved in the developer portal becomes permanent. |
| Codex composer icon and logo | `plugin/.codex-plugin/plugin.json` `interface.composerIcon` = `./assets/icon.png` (512×512), `interface.logo` = `./assets/logo.png` (1024×1024), both under `plugin/assets/` | Set 2026-12-27 (0.3.3) | Drawn from the Praxeic dotless-i mark (source `brand/icon.svg`, outside the plugin: ink #0c1015 background, white rounded stem, lime #ccf541 rounded square dot), matching the praxeic org avatar. |
| Support URL | `.codex-plugin/plugin.json` `interface.supportURL` and `.claude-plugin/plugin.json` `supportUrl` = `https://praxeic.com/support/` | Set 2026-12-27 (0.3.3) | Live (HTTP 200, 2026-12-27). |
| Privacy policy URL | `.codex-plugin/plugin.json` `interface.privacyPolicyURL` and `.claude-plugin/plugin.json` `privacyPolicyUrl` = `https://praxeic.com/privacy/` | Set 2026-12-27 (0.3.3) | The plugin collects no data; the policy can say exactly that. |
| Terms of service URL | `.codex-plugin/plugin.json` `interface.termsOfServiceURL` and `.claude-plugin/plugin.json` `termsOfServiceUrl` = `https://praxeic.com/terms/` | Set 2026-12-27 (0.3.3) | |
| Public name | plugin name `praxeic-marketing` (installs as `praxeic-marketing@praxeic`); `displayName` "Read Your Customers' Minds", developer "Praxeic" | Updated 2026-12-28 (0.3.8) | Renamed from `empathy-map` in 0.3.1; display title "Read Your Customers' Minds" picked by Jonathon in 0.3.2; plugin slug renamed from `marketing` to `praxeic-marketing` in 0.3.8 to avoid conflicting with Anthropic's Marketing plugin in the Claude directory. |
| License | `plugin/LICENSE` and a root copy (Praxeic Free Use License; manifests say `SEE LICENSE IN LICENSE`) | Set 2026-12-27 | Approved by Jonathon. Trademarks in `TRADEMARK.md`. |
| Repository visibility | GitHub `praxeic/marketing` (install source: `/plugin marketplace add praxeic/marketing`, then `/plugin install praxeic-marketing@praxeic`) | Public (2026-12-27) | Both directories need a public install source. |
| Screenshots for the listing | portal upload | TODO | Use the sample site in `examples/sample-map/` (screenshots can include the four-area website and standalone `landing.html`). |

## Policy notes to re-check before submission

- **URLs.** Anthropic's auto-validation allows URLs only in `plugin.json` homepage/url/author fields and the top-level README, CHANGELOG and LICENSE. The skill instructions (`plugin/skills/**/*.md`) contain none; `validate.mjs` enforces that for every file except the packed template. The one URL outside those files is the footer credit link in the website script, edited in `template-src/site-template/assets/site.js` and shipped packed in `plugin/skills/empathy-map/template/site-assets.md`, which is rendered only on the user's own local website pages (never on standalone `landing.html`). If the reviewer objects, remove the `CREDIT` link there and keep the plain-text credit.
- **Promotion.** The only promotion is the maker credit (homepage, author, README) and that single footer line. No pitch or offer appears in any skill or in the conversation.
- **OpenAI.** Descriptions contain no pricing or promotional words (`validate.mjs` checks for them). The footer line says "sets one up free"; if OpenAI reads that as promotion inside the plugin, change the footer text in `template-src/site-template/assets/site.js` and re-run `node scripts/pack-templates.mjs`.
- **File types (0.3.6).** Unverified organizations may ship only Markdown, text, JSON, YAML and PNG/JPEG/GIF/WebP/ICO images, with non-image files at most 500 KiB together. Submit the `plugin/` folder. `node scripts/audit-plugin-files.mjs` lists every file in it with its verdict; `validate.mjs` runs the same audit.
