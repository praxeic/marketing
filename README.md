# Read Your Customers' Minds (`praxeic-marketing@praxeic`)

**Know exactly what to say to get your customers to want to buy your stuff.**

This repository holds the Read Your Customers' Minds plugin for Claude and for ChatGPT / Codex. Its local site includes an Email area with an overview, a five-email drip sequence, and broadcasts, plus focused research areas when a user asks about a named channel, topic, or purpose. The installable plugin is the [`plugin/`](plugin/) folder; its README is [`plugin/README.md`](plugin/README.md) and the full guide is [`docs/GUIDE.md`](docs/GUIDE.md).

## Install

In Claude Code:

```
/plugin marketplace add praxeic/marketing
/plugin install praxeic-marketing@praxeic
```

With the Codex CLI:

```
codex plugin marketplace add praxeic/marketing
codex plugin add praxeic-marketing@praxeic
```

## What's in this repository

| Path | What it is |
|---|---|
| `plugin/` | The plugin itself: seven skills, manifests, listing icons, README, CHANGELOG, LICENSE, TRADEMARK. Only Markdown, JSON and images. |
| `.claude-plugin/marketplace.json`, `.agents/plugins/marketplace.json` | The `praxeic` marketplace for Claude Code and Codex, pointing at `./plugin`. |
| `template-src/` | Editable sources of the local website template and the two map tools. `node scripts/pack-templates.mjs` packs them into Markdown inside `plugin/skills/marketing-research/`. |
| `examples/sample-map/` | A complete sample map and website example for independent coffee shop owners. |
| `scripts/` | Zero-dependency repo tooling: `validate.mjs` (all content and layout checks), `pack-templates.mjs`, and `audit-plugin-files.mjs` (the directory's allowed file types). |
| `brand/` | Icon source. |
| `docs/` | The full guide (`GUIDE.md`), listing notes and the older changelog. |

Run `node scripts/validate.mjs` from the repository root before releasing.

## License

Free to use, including for your business. Not open source. See [LICENSE](LICENSE) and [`plugin/TRADEMARK.md`](plugin/TRADEMARK.md).
