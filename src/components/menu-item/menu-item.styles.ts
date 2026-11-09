// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { css } from 'lit';

export default css`
  :host {
    --menu-item-active-bg-color: var(--neutral-background1pressed);
    --menu-item-active-fg-color: var(--neutral-foreground2pressed);
    --menu-item-bg-color: var(--neutral-background1);
    --menu-item-border-radius: var(--border-radius-md);
    --menu-item-disabled-bg-color: var(--neutral-background1);
    --menu-item-disabled-fg-color: var(--neutral-foreground-disabled);
    --menu-item-fg-color: var(--neutral-foreground2);
    --menu-item-focus-outline-color: var(--focus-outline-color);
    --menu-item-focus-outline-offset: -2px;
    --menu-item-hover-bg-color: var(--neutral-background1hover);
    --menu-item-hover-fg-color: var(--neutral-foreground2hover);
    --menu-item-padding-x: var(--spacing-sm);
    --menu-item-padding-y: var(--spacing-s-nudge);
  }

  :host(:focus-visible) {
    outline: none !important;
  }

  .end {
    margin-inline-start: auto;
  }
`;
