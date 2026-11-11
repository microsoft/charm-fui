# @charm-ux/fui

> **CHARM-FUI** — Coherence + HARMony core components extended for Fluent UI.

A library of Fluent-aligned web components, utilities, and theming primitives,
built on top of [`@charm-ux/core`](https://www.npmjs.com/package/@charm-ux/core).

## Install

```bash
npm install @charm-ux/fui
# or
pnpm add @charm-ux/fui
# or
yarn add @charm-ux/fui
```

## Getting started

### Prerequisites

- **Node.js** `>= 18.14.1` (see [`.nvmrc`](./.nvmrc); `nvm use` will pick this up)
- **pnpm** `9.x` (`npm install -g pnpm@latest-9` or `brew install pnpm@9`)

### Local development

```bash
pnpm install
pnpm dev          # runs Storybook for the web components
pnpm dev:react    # runs Storybook for the React wrappers
```

## Storybook

Each surface has its own Storybook configuration:

```bash
pnpm storybook:dev        # web components (port 6006)
pnpm storybook:react      # React wrappers (port 6007)
pnpm storybook:build      # builds both static sites
```

## Testing

```bash
pnpm test                       # run all tests
pnpm test:components-single     # run a single component's tests
pnpm test:performance           # run performance tests
pnpm test:watch                 # watch mode
```

## Contributing

We welcome contributions! Please read [`CONTRIBUTING.md`](./CONTRIBUTING.md)
before opening a pull request.

### Changelog & versioning

This project uses [changesets](https://github.com/changesets/changesets) for
versioning and changelog management.

Before opening a PR, add a changeset:

```bash
pnpm changeset
```

The CLI will prompt you for the change type and a short description. Commit
the resulting `.changeset/*.md` file with your PR.

### Code of Conduct

This project has adopted the
[Microsoft Open Source Code of Conduct](https://opensource.microsoft.com/codeofconduct/).
For more information see the [Code of Conduct FAQ](https://opensource.microsoft.com/codeofconduct/faq/)
or contact [opencode@microsoft.com](mailto:opencode@microsoft.com) with any
additional questions or comments.

## Security

If you believe you have found a security vulnerability, please follow the
disclosure guidance in [`SECURITY.md`](./SECURITY.md).

## License

[MIT](./LICENSE) © Microsoft Corporation

### Example assets

The theme does not bundle or download fonts; it uses locally installed fonts and platform fallbacks. Applications are responsible for licensing any web fonts they add.

The self-contained document, spreadsheet, application, and URL-icon example graphics are original SVG illustrations licensed with this project. They do not represent product logos.

Examples also reference [Fluent UI System Icons](https://github.com/microsoft/fluentui-system-icons), copyright (c) 2020 Microsoft Corporation, under the [MIT license](https://github.com/microsoft/fluentui-system-icons/blob/main/LICENSE), and [Material Symbols](https://github.com/google/material-design-icons) under [Apache-2.0](https://github.com/google/material-design-icons/blob/master/LICENSE). Product names and branding are not licensed by the project's MIT license; review the applicable brand terms before using product artwork.
