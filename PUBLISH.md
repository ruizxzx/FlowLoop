# Publishing FlowLoop

The public repository is [ruizxzx/FlowLoop](https://github.com/ruizxzx/FlowLoop). GitHub Pages publishes the `main` branch from `/docs` at https://ruizxzx.github.io/FlowLoop/ . The extension is independent and not affiliated with OpenAI.

## Release v2.1.0

The manual-install archive is `docs/downloads/flowloop-v2.1.zip`. The root-manifest store package is `docs/downloads/flowloop-v2.1-edge-store.zip`. Checksums are in `docs/downloads/SHA256SUMS.txt`.

To create a GitHub Release after reviewing the current main branch, use the GitHub Releases UI or run:

```powershell
gh release create v2.1.0 docs/downloads/flowloop-v2.1.zip docs/downloads/flowloop-v2.1-edge-store.zip docs/downloads/SHA256SUMS.txt --repo ruizxzx/FlowLoop --target main --title "FlowLoop v2.1 — UI and developer support" --notes "Redesigned UI, optional developer support links, and unchanged timed-batch automation engine. Local simulation tests passed; live compatibility and store certification remain unverified."
```

## Browser stores

Use the store package and review branding, permissions, privacy disclosures and policies. Do not claim store availability before certification and a verified listing URL. Existing unpacked users should back up their workflows and update in place.
