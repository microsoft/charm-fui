# Change Log - @charm-ux/fui

## 0.0.5

### Patch Changes

- 029849f: Preserve spaces when typing in editable comboboxes and dismiss the popup when focus leaves, even immediately after opening. Keep focus transitions to owned options and controls inside the popup interaction, including shadow DOM.

  Restore input and dismissal listeners when the same combobox is disconnected and reattached.

  Exclude scrollable popup listboxes from sequential Tab navigation so focus leaves the input for the next control instead of stopping in the popup.

  Defer the opening active-option reference until after the popup renders in all browsers. Keep visual highlighting immediate, use the latest option after rapid navigation, and cancel pending publication on close or disconnect.

  Open with Alt+Down without activating an option; the first unmodified Down activates the first option. Preserve the current highlight if Alt+Down is repeated while open.

- 18ad128: Fix React entrypoints and the existing plural JSX declaration entry to resolve to their packaged files, preserving the public import paths. Include the changelog so its declared export is available.

## 0.0.4

### Patch Changes

- d896c3d: Exclude inert controls and controls within inert composed-tree ancestors from dialog focus trapping so Tab and Shift+Tab wrap at the eligible endpoints.
- 6e85190: Added copyright headers
- 2cbf2d9: Make combobox options programmatically focusable by default for Voice Access targeting while preserving author-provided tabindex attributes. Preserve input focus during pointer selection, allow assistive technology activation after owned-option focus, and restore input focus after single selection.

  Give grouped option hosts layout boxes so they can receive focus and expose usable bounds, without changing option row or group-label layout.

  Attach the focus-preserving mouse handler directly to owned option hosts so accessibility activation can reach options across shadow boundaries.

- 95891eb: Link the combobox input to highlighted options across the shadow boundary using ARIA element references where supported, avoiding duplicate live-region option announcements. Preserve the ID-reference and live-region fallback on older browsers and clear stale active-option references.

  Restore live-region announcements in Safari/WebKit in response to VoiceOver missing highlighted names, retaining valid cross-shadow element references where supported. Other supporting browsers retain element-reference-only announcements. Safari/VoiceOver speech requires manual verification.

  On supporting Safari/WebKit, publish the opening active-option reference and announcement after the popup renders, keeping visual highlighting immediate and discarding stale opening announcements. This render-order experiment requires actual Safari/VoiceOver retesting.

## 0.0.3

### Patch Changes

- fa77f10: Add opt-in focus trapping to dialogs with the `trap-focus` attribute.
- 0d9a69d: Upgrade `@charm-ux/core` to v0.5.2.

## 0.0.2

### Patch Changes

- b56d28d: Adding changeset for combobox a11y changes to trigger release

## 0.0.1

- Initial public release of @charm-ux/fui.
