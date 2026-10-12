Description of PR...

## Behavior

- [ ] Attributes and Props work when set, unset, and badly set.
- [ ] Interactive elements have styles for the following states:
      • Rest (default)
      • Focus (keyboard and non)
      • Active
      • Hover
      • Loading
      • Disabled
      • Empty
      • Validation
- [ ] Slots have the following scenarios testes
      • Populated
      • Empty
      • Populated with multiple elements
      • Populated with new line
      • `slotchange` event logic is also called in `connectedCallback`
- [ ] Components are responsive
- [ ] Component has been tested in Chrome, Edge, Safari, and Firefox
- [ ] Tested scroll/overflow content scenarios
- [ ] Styles use the design tokens
- [ ] Light and Dark mode have been tested

## Testing

- [ ] For bugs, included a link to a sandbox with reproduction
- [ ] Updated appropriate tests to ensure features/bugs (accessibility, events, properties/attributes, slots, and interactions) are working/resolved
- [ ] Updated appropriate Storybook stories
- [ ] Tested in HTML and React sandboxes

## Accessibility (a11y)

- [ ] Tested with Accessibility Insights for Web
- [ ] Tested with VoiceOver, NVDA, and Narrator
- [ ] Tested interactions with mouse and keyboard
- [ ] All icons and images have labels
- [ ] All changes to state have an automated test for accessibility

## Localization (l10n, i18n)

- [ ] All styles use CSS logical properties
- [ ] All labels and static text are surfaced as attributes
- [ ] Tested using long and short text lengths
- [ ] Tested RTL behavior

## Documentation

- [ ] Added jsDocs to all class members and features (including CSS variables, CSS parts, events, and slots)
- [ ] Updated documentation and examples (MDX files)
- [ ] Ran `pnpm changeset` to update the changelog and added a descriptive change message
- [ ] When upgrading a package, all relevant changes are documented in the changelog. This may also need to include changes made in @charm-ux/core that affect component behavior or API.

> Add the `no-changeset` label instead of running `pnpm changeset` when the PR has no consumer-facing changes (e.g. workflow/CI YAML updates, repo tooling, or other changes not shipped in the published package).
