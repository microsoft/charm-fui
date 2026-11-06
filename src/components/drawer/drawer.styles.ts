// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { css } from 'lit';

export default css`
  :host {
    --drawer-bg-color: inherit;
    --drawer-fg-color: inherit;
    --drawer-body-font-size: inherit;
    --drawer-body-font-weight: inherit;
    --drawer-body-height: inherit;
    --drawer-body-line-height: inherit;
    --drawer-body-spacing-top: inherit;
    --drawer-header-font-size: inherit;
    --drawer-header-font-weight: inherit;
    --drawer-header-line-height: inherit;
    --drawer-padding-x: inherit;
    --drawer-padding-y: inherit;
    --drawer-dialog-header-flex-direction: inherit;
    --drawer-dialog-toolbar-height: inherit;
    --drawer-push-pane-body-margin-inline: inherit;
    --drawer-push-pane-closed-button: inherit;
    --drawer-dialog-backdrop-color: inherit;
  }

  :host(:not([open])) {
    visibility: hidden;
    --drawer-push-pane-body-padding-x: 0;
  }

  ::slotted([slot='heading']) {
    font-size: var(--drawer-header-font-size, var(--font-size-base500));
    font-weight: var(--drawer-header-font-weight, var(--font-weight-semi-bold));
    line-height: var(--drawer-header-line-height, var(--line-height-md));
  }

  .overlay-drawer {
    --dialog-header-flex-direction: var(--drawer-dialog-header-flex-direction);
    --dialog-padding-x: var(--drawer-padding-x, 24px);
    --dialog-padding-y: var(--drawer-padding-y, 24px);
    --dialog-bg-color: var(--drawer-bg-color, var(--neutral-background1));
    --dialog-fg-color: var(--drawer-fg-color, var(--neutral-foreground1));
    --dialog-toolbar-height: var(--drawer-dialog-toolbar-height);
    --dialog-margin-top: var(--drawer-body-spacing-top, 8px);
    --dialog-backdrop-color: var(--drawer-dialog-backdrop-color, rgba(0, 0, 0, 0.4));
    font-size: var(--drawer-body-font-size, var(--font-size-base300));
    font-weight: var(--drawer-body-font-weight, var(--font-weight-regular));
    line-height: var(--drawer-body-line-height, var(--line-height-md));
  }

  .inline-drawer {
    --push-pane-bg-color: var(--drawer-bg-color, var(--neutral-background1));
    --push-pane-fg-color: var(--drawer-fg-color, var(--neutral-foreground1));
    --push-pane-body-padding-x: var(--drawer-padding-x, 24px);
    --push-pane-body-padding-y: var(--drawer-padding-y, 24px);
    --push-pane-body-margin-inline: var(--drawer-push-pane-body-margin-inline, 0);
    --push-pane-header-padding-y: 0 var(--drawer-body-spacing-top, 8px);
    height: var(--drawer-body-height, auto);
    font-size: var(--drawer-body-font-size, var(--font-size-base300));
    font-weight: var(--drawer-body-font-weight, var(--font-weight-regular));
    line-height: var(--drawer-body-line-height, var(--line-height-md));
  }

  .inline-drawer::part(push-pane-close-button) {
    display: var(--drawer-push-pane-closed-button);
    --push-pane-close-button-bg-color: var(--subtle-background);
  }
`;
