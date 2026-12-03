# FlowLoop — Prompt Automator for ChatGPT

**Stop babysitting ChatGPT. Let FlowLoop keep it going.**

[Download FlowLoop](docs/downloads/flowloop-v1.9.zip) |
[Official Website](https://ruizxzx.github.io/FlowLoop-ChatGPT-Prompt-Automator/) |
[Documentation](docs/guide.html)

# FlowLoop — Prompt Automator for ChatGPT

Free, independent, local-first AI workflow automation extension for Chromium browsers. This repository packages the v1.9 timed-batch build of Local Auto Continue. The website is a separate static site in `docs/`. No affiliation with OpenAI or Significant Gravitas' AutoGPT project is claimed.

## Install

Download `docs/downloads/flowloop-v1.9.zip`, extract, and load the `auto-continue-local` folder through Developer mode in `chrome://extensions` or `edge://extensions`. Existing users should back up workflows and update their existing installation in place. The download includes the full extension source.

## Features
- Custom automatic follow-up prompts, independent saved workflows, stop markers and approval gates.
- Project conversation migration with reference files, configurable startup prompts and checkpoints.
- Timed batch uploads: wait, then send without verifying each attachment. This is deliberately not upload-success certification.
- Retry, conservative timeout recovery, session restoration, activity logs, notifications and file-inclusive backups.

## Development

`extension/` contains the v1.9 runtime implementation with display branding updated and project-specific test fixture names generalized. No Tablely project files, credentials, user checkpoints or workflow exports are included. See `extension/README.md` for detailed technical instructions. Node tests: from `extension/`, run `node tests/core.test.js`, `node tests/selection.test.js`, and `node tests/worker.test.js`. Python browser simulations require Playwright and a compatible Chromium executable (set `CHROMIUM_PATH` where necessary). The actual installed-extension integration test requires supported browser extension execution.

## Website

Open `docs/index.html` locally, or serve `docs/` with any static host. GitHub Pages can publish `main` / `/docs`. See `PUBLISH.md`. The site links to the actual local release archive and checksum. No browser store listing exists yet.

## Release status

v1.9 is a development preview, reported working for the original user's workflow. It is not certified for all accounts, browser profiles or platform UI variants. Respect service limits and review actual uploads and high-impact actions. MAX features are described as planned in `docs/roadmap.html`.

## License

MIT. See `LICENSE`. Contributions welcome; report bugs using a minimal, sanitized reproduction.
