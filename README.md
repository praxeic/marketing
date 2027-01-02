# Read Your Customers' Minds (`praxeic-marketing@praxeic`)

**Know what your customers say, then build the work around it.**

Version 0.13.0 makes `/marketing` the single first-run path: it completes customer research when no saved map exists, then continues into Marketing messaging, Website build-out with the full `wb-sales` sales-page wireframe, Social media plan, Plan/Report, and owner-evidence Website and Social audits. The local site's top menu is Plan → Empathy Map → Marketing messaging → Website build-out → Social media plan, followed by greyed-out Funnel and Ads. Audits use only what the owner provides and never visit, fetch, scrape, crawl, or log into a site or profile. Existing user legacy files are left untouched. See the [plugin README](plugin/README.md) and [full guide](docs/GUIDE.md).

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
| `plugin/` | The Claude/Codex plugin, skills, manifests, documentation, and listing assets. |
| `.claude-plugin/marketplace.json`, `.agents/plugins/marketplace.json` | Marketplace manifests for Claude Code and Codex, pointing at `./plugin`. |
| `template-src/` | Editable sources of the local website template and its single map tool. The packer turns the template and `fingerprint.mjs` into Markdown inside `plugin/skills/marketing-research/`. |
| `examples/sample-map/` | A complete sample map and Website build-out example. |
| `scripts/` | Repository tooling, including template packing and the plugin file audit. |
| `brand/` | Icon source. |
| `docs/` | The full guide, listing notes, and changelog. |

## License

Free to use, including for your business. Not open source. See [LICENSE](LICENSE) and [`plugin/TRADEMARK.md`](plugin/TRADEMARK.md).
