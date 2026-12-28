# Listing placeholders (fill before directory submission)

Everything below is deliberately left as a placeholder in V1. `node scripts/validate.mjs` reports each one as a TODO.

| Item | Where | Status | Notes |
|---|---|---|---|
| Plugin icon (square PNG, 512 to 2048 px, under 2 MB) | `.claude-plugin/icon.png` or `icon` in `.claude-plugin/plugin.json` | TODO | `claude plugin validate` warns ICON_MISSING. The first icon saved in the developer portal becomes permanent. |
| Codex composer icon and logo | `.codex-plugin/plugin.json` `interface.composerIcon`, `interface.logo` | TODO | Add `./assets/icon.png` and `./assets/logo.png`, then set both paths. |
| Support URL | `.codex-plugin/plugin.json` `interface.supportURL` | TODO (placeholder.invalid) | Needs a real Praxeic support page. |
| Privacy policy URL | `.codex-plugin/plugin.json` `interface.privacyPolicyURL` | TODO (placeholder.invalid) | The plugin collects no data; the policy can say exactly that. |
| Terms of service URL | `.codex-plugin/plugin.json` `interface.termsOfServiceURL` | TODO (placeholder.invalid) | |
| Public name | plugin name `marketing` (installs as `marketing@praxeic`); `displayName` "Read Your Customers' Minds", developer "Praxeic" | Set 2026-12-27 | Renamed from `empathy-map` in 0.3.1; display title "Read Your Customers' Minds" picked by Jonathon in 0.3.2. |
| License | `LICENSE` (Praxeic Free Use License; manifests say `SEE LICENSE IN LICENSE`) | Set 2026-12-27 | Approved by Jonathon. Trademarks in `TRADEMARK.md`. |
| Repository visibility | GitHub `praxeic/marketing` (install source: `/plugin marketplace add praxeic/marketing`, then `/plugin install marketing@praxeic`) | Private | Both directories need a public install source. |
| Screenshots for the listing | portal upload | TODO | Use the sample site in `examples/sample-map/` (screenshots can include the four-area website and standalone `landing.html`). |

## Policy notes to re-check before submission

- **URLs.** Anthropic's auto-validation allows URLs only in `plugin.json` homepage/url/author fields and the top-level README, CHANGELOG and LICENSE. The skill instructions (`skills/**/*.md`) contain none; `validate.mjs` enforces that. The one URL outside those files is the footer credit link in `skills/empathy-map/site-template/assets/site.js`, which is rendered only on the user's own local website pages (never on standalone `landing.html`). If the reviewer objects, remove the `CREDIT` link there and keep the plain-text credit.
- **Promotion.** The only promotion is the maker credit (homepage, author, README) and that single footer line. No pitch or offer appears in any skill or in the conversation.
- **OpenAI.** Descriptions contain no pricing or promotional words (`validate.mjs` checks for them). The footer line says "sets one up free"; if OpenAI reads that as promotion inside the plugin, change the footer text in `site.js`.
