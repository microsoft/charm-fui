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

- **Node.js 24 LTS**, selected in [`.nvmrc`](./.nvmrc) for development and CI.
- **pnpm**: use **9.15.9**, pinned in [`package.json`](./package.json)'s `packageManager` field (`npm install -g pnpm@9.15.9`).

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
pnpm build && pnpm test:package  # verify exports in the packed package
pnpm test:components-single     # run a single component's tests
pnpm test:performance           # run performance tests
pnpm test:watch                 # watch mode
```

### React and JSX entrypoints

Import React wrappers from `@charm-ux/fui/react`; `@charm-ux/fui/dist/react`
remains an alias. Individual wrappers are available through either path, such
as `@charm-ux/fui/react/FluentButton.js`.

For custom-element JSX types, include this reference in a `.d.ts` file in
your project:

```typescript
/// <reference types="@charm-ux/fui/custom-elements-jsx.d.ts" />
```

Use TypeScript's `moduleResolution: "node16"`, `"nodenext"`, or `"bundler"` to
resolve these package exports. The plural JSX entry maps to the generated
`custom-element-jsx.d.ts` file; React entries map to the packaged `react/`
directory. The package regression checks a real tarball, consumer entrypoint
resolution, and relative imports in the generated React and JSX files.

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

## Trademarks

This project may contain trademarks or logos for projects, products, or services.
Authorized use of Microsoft trademarks or logos is subject to and must follow
[Microsoft's Trademark & Brand Guidelines](https://www.microsoft.com/en-us/legal/intellectualproperty/trademarks/usage/general).
Use of Microsoft trademarks or logos in modified versions of this project must
not cause confusion or imply Microsoft sponsorship. Any use of third-party
trademarks or logos are subject to those third-party's policies.

## License

[MIT](./LICENSE) © Microsoft Corporation
