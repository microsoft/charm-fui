# Contributing

Thanks for your interest in contributing to **@charm-ux/fui**! This document
covers the basics for getting your change reviewed and merged.

## Contributor License Agreement (CLA)

This project welcomes contributions and suggestions. Most contributions require
you to agree to a Contributor License Agreement (CLA) declaring that you have
the right to, and actually do, grant us the rights to use your contribution.
For details, visit <https://cla.opensource.microsoft.com>.

When you submit a pull request, a CLA bot will automatically determine whether
you need to provide a CLA and decorate the PR appropriately (e.g., status
check, comment). Simply follow the instructions provided by the bot. You will
only need to do this once across all repos using our CLA.

## Code of Conduct

This project has adopted the [Microsoft Open Source Code of Conduct](https://opensource.microsoft.com/codeofconduct/).
For more information see the [Code of Conduct FAQ](https://opensource.microsoft.com/codeofconduct/faq/)
or contact [opencode@microsoft.com](mailto:opencode@microsoft.com) with any additional questions or comments.

## Development workflow

Use **Node.js 24 LTS** (the version in [`.nvmrc`](./.nvmrc)) and
**pnpm 9.15.9** (pinned in [`package.json`](./package.json)).
If needed, install pnpm with `npm install -g pnpm@9.15.9`.
Run the following commands from the repository root.

1. **Fork & clone** the repo, then create a feature branch off `main`.
2. Install dependencies using the committed lockfile:
   ```bash
   pnpm install --frozen-lockfile
   ```
3. **Set up test browsers if needed.** Tests use Playwright's Chromium, Firefox
   and WebKit. On a clean machine, or after a Playwright upgrade, install the
   matching browsers:
   ```bash
   pnpm exec playwright install
   ```
   Skip this step if the matching browsers are already installed. On Linux,
   missing browser system dependencies can be installed separately:
   ```bash
   pnpm exec playwright install-deps
   ```
   The Linux system-dependency step modifies system packages and may require
   administrator access. Run it only when needed and authorized. CI uses
   `playwright install --with-deps` on its Ubuntu runner; neither browser nor
   system-dependency installation runs automatically during `pnpm install`.
4. Make your changes, then build before running checks and tests, as CI does:
   ```bash
   pnpm build
   ```
   Rebuild after source changes so tests use the updated compiled components.
5. Run the checks locally:
   ```bash
   pnpm verify        # lint + prettier check
   pnpm test          # full test suite
   ```
6. **Add a changelog entry** using changesets:
   ```bash
   pnpm changeset
   ```
   The CLI will prompt you for the change type (`patch` / `minor` / `major`)
   and a short description. Commit the resulting `.changeset/*.md` file with
   your PR.
7. Push your branch and open a pull request against `main`.

### Workflow permissions

CI and changeset checks use a read-only `GITHUB_TOKEN` (`contents: read`).
Keep these pull-request workflows read-only. Workflows that need additional
permissions must declare only the scopes required by their jobs:

- CodeQL retains its analysis/upload permissions, including access needed for
  this private repository.
- Release needs `contents: write` to push the release branch and `id-token: write`
  for npm trusted publishing; release pull requests are opened manually.
- Storybook builds use `contents: read` and `pages: read` to retrieve Pages
  metadata; only the Pages deployment job receives `pages: write` and
  `id-token: write`.
- The manually dispatched core-upgrade workflow needs `contents: write` to push
  an upgrade branch.

Action-pinning compliance is tracked in [#37](https://github.com/microsoft/charm-fui/issues/37).

## Reporting issues

- **Bugs / feature requests**: open a [GitHub issue](https://github.com/microsoft/charm-fui/issues).
- **Security vulnerabilities**: do **not** open a public issue. Follow the
  process in [`SECURITY.md`](./SECURITY.md).

## License

By contributing, you agree that your contributions will be licensed under the
[MIT License](./LICENSE).

## Copyright headers

- Contributors can add their own copyright header to their original contributions, as well as to files they modify and contribute back to the Microsoft OSS project.

## GitHub Actions maintenance

Pin actions to full commit SHAs with readable version comments. When updating a
pin, verify the commit in the action's upstream repository and check any nested
action references. The Pages uploader must also pin its nested artifact action;
review archive behavior changes when upgrading it.
