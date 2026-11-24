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

1. **Fork & clone** the repo, then create a feature branch off `main`.
2. Install deps: `pnpm install`.
3. Make your changes.
4. Run the checks locally:
   ```bash
   pnpm verify        # lint + prettier check
   pnpm test          # full test suite
   ```
5. **Add a changelog entry** using changesets:
   ```bash
   pnpm changeset
   ```
   The CLI will prompt you for the change type (`patch` / `minor` / `major`)
   and a short description. Commit the resulting `.changeset/*.md` file with
   your PR.
6. Push your branch and open a pull request against `main`.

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

### Dependency updates

Dependabot checks npm dependencies weekly, with up to six open version-update
pull requests. To reduce competing changes to `pnpm-lock.yaml`, its configuration
in [`.github/dependabot.yml`](./.github/dependabot.yml) follows
[Fluent UI's grouping approach](https://github.com/microsoft/fluentui/blob/master/.github/dependabot.yml):

- Storybook packages stay in their existing coordinated group, including major
  upgrades. Keep this rule before the broader development-dependency group:
  Dependabot uses the first matching group.
- Other development dependencies share one group for minor and patch updates;
  major upgrades remain individual pull requests.
- Minor and patch security updates share a separate group across development and
  production dependencies. Major security updates remain individual.
- Routine production-dependency updates remain enabled as individual pull
  requests, unlike Fluent UI's production-update policy.

Grouping reduces lockfile conflicts but cannot eliminate them. If a dependency
pull request conflicts after another update merges, comment `@dependabot rebase`
on the affected pull request and merge updates sequentially. Avoid hand-merging
the generated lockfile or resolving conflicts by taking an entire side.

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
