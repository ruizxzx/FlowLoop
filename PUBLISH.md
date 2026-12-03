# Publish the repository and free website

This package is ready for publication, but no remote repository or website has been created. FlowLoop is the independent product name; “Prompt Automator for ChatGPT” describes compatibility. The product uses independent branding and is not affiliated with OpenAI. Check name availability and trademark requirements before public distribution.

## GitHub CLI (Windows PowerShell)

Install Git and GitHub CLI if needed, authenticate (`gh auth login`), and open PowerShell in the extracted `flowloop` folder. Confirm `gh api user --jq .login` returns your intended account before publishing. Inspect all files before making them public. Then:

```powershell
git init -b main
git add .
git commit -m "Initial open-source release v1.9"
gh repo create ruizxzx/flowloop --public --source=. --remote=origin --push --description "Free local-first AI workflow automation extension"
```

If the proposed repository name is unavailable, choose another and replace it in the commands. If a repository already exists, do not overwrite it; inspect it first. If Git asks for author information, configure your preferred Git identity.

## GitHub Pages

Open your new repository > Settings > Pages. Under Build and deployment, select Deploy from a branch, choose `main`, choose `/docs`, and Save. The expected URL for the proposed repository is `https://ruizxzx.github.io/flowloop/`. This address is not live until GitHub confirms deployment. Pages is free for public repositories, subject to GitHub service limits. Alternatively, upload the `docs/` directory to a static host.

## GitHub release (optional)

Once the repository exists, run:

```powershell
gh release create v1.9.0 docs/downloads/flowloop-v1.9.zip docs/downloads/SHA256SUMS.txt --title "v1.9.0 — Timed batch preview" --notes "Local-first development preview. Timed uploads skip individual file verification."
```

## Browser stores

The website uses honest manual-install download buttons. Do not claim Chrome Web Store or Edge Add-ons availability until the appropriate developer account, listing, review, and actual store URL exist. Before submitting, review branding, extension permissions, privacy disclosures, and store policies.
