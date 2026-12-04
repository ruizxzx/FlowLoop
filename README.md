# FlowLoop — Prompt Automator for ChatGPT

**Stop babysitting ChatGPT. Let FlowLoop keep it going.**

**[Get on Microsoft Edge](https://microsoftedge.microsoft.com/addons/detail/flowloop/ilkiknkcfogchchcmobceifdbpododcb)** · [Manual ZIP](docs/downloads/flowloop-v2.1.zip) |
[Official Website](https://ruizxzx.github.io/FlowLoop/) |
[Documentation](docs/guide.html) | [♡ Support developer](https://razorpay.me/@krishficient)

Free, independent, local-first AI workflow automation extension for Chromium browsers. This repository packages the v2.1 UI and optional support update, preserving the v1.9 timed-batch engine. The website is a separate static site in `docs/`. No affiliation with OpenAI or Significant Gravitas' AutoGPT project is claimed.

## Install

**Microsoft Edge — recommended:** [Install from Microsoft Edge Add-ons](https://microsoftedge.microsoft.com/addons/detail/flowloop/ilkiknkcfogchchcmobceifdbpododcb). Open the listing in Edge, click Get, confirm the permissions and refresh ChatGPT.

**Chrome or manual Edge installation:** Download `docs/downloads/flowloop-v2.1.zip`, extract, and load the `auto-continue-local` folder through Developer mode in `chrome://extensions` or `edge://extensions`. Existing unpacked users should back up workflows and update in place, or import and verify a file-inclusive backup before removing their old installation when switching to the store version. Avoid running two copies at once. The download includes the full extension source.

## Features
- Modern toolbar popup, floating panel and workflow manager with optional developer and community links.
- Custom automatic follow-up prompts, independent saved workflows, stop markers and approval gates.
- Project conversation migration with reference files, configurable startup prompts and checkpoints.
- Timed batch uploads: wait, then send without verifying each attachment. This is deliberately not upload-success certification.
- Retry, conservative timeout recovery, session restoration, activity logs, notifications and file-inclusive backups.

## Development

`extension/` contains the v2.1 runtime implementation with redesigned interface and project-specific test fixture names generalized. No Tablely project files, credentials, user checkpoints or workflow exports are included. See `extension/README.md` for detailed technical instructions. Node tests: from `extension/`, run `node tests/core.test.js`, `node tests/selection.test.js`, and `node tests/worker.test.js`. Python browser simulations require Playwright and a compatible Chromium executable (set `CHROMIUM_PATH` where necessary). The actual installed-extension integration test requires supported browser extension execution.

## Website

Open `docs/index.html` locally, or serve `docs/` with any static host. GitHub Pages can publish `main` / `/docs`. See `PUBLISH.md`. The site links to the actual local release archive and checksum. The official Microsoft Edge Add-ons listing is live; Chrome Web Store availability is not announced.

## Release status

v2.1 is a development preview based on the v1.9 engine reported working for the original user's workflow. The v2.1 interface has passed local simulation tests; broader live compatibility remains unverified. Version 2.1.0 is available on Microsoft Edge Add-ons. It is not certified for all accounts, browser profiles or platform UI variants. Respect service limits and review actual uploads and high-impact actions. MAX features are described as planned in `docs/roadmap.html`.

## License

MIT. See [LICENSE](LICENSE). Original copyright notices are retained. The official project is maintained by [@ruizxzx](https://github.com/ruizxzx). See [branding guidelines](TRADEMARK.md), [contribution rules](CONTRIBUTING.md) and [security reporting](SECURITY.md). Contributions welcome; report ordinary bugs using a minimal, sanitized reproduction.
