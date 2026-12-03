# Contributing to FlowLoop

Thank you for contributing. The official project is maintained by [@ruizxzx](https://github.com/ruizxzx).

## Submit changes

1. Fork the repository or work on a separate feature branch.
2. Reproduce the issue using sanitized fixtures and add regression tests.
3. Open a pull request against `main` and explain the change, testing and risks.
4. Obtain maintainer review before merging into the official project.

Preserve the working timed batch mode, existing user storage, safe approval boundaries and platform limits. Explain whether testing used a mock page, installed extension or live site. Never commit real workflow exports, vault files, tokens, cookies or credentials. Keep changes narrowly scoped and document breaking changes.

## Official branding and distribution

Changes to official branding, donation links, developer links, distribution URLs, permissions, release assets or published packages require explicit maintainer review. Do not silently redirect payment links or replace distributed packages.

The [branding guidelines](TRADEMARK.md) distinguish official releases from independent forks. These contribution rules govern the official repository, not the separate rights granted under the MIT license.

## Release integrity

Use versioned releases and publish checksums for the exact distributed packages. Verify the manifest version, package contents, permissions and official links before publishing. Do not replace an existing release archive with different contents under the same version; publish a new version instead.
