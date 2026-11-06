// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { css } from 'lit';

export default css`
  :host {
    --side-nav-bg-color: inherit;
    --side-nav-fg-color: inherit;
    --side-nav-padding: inherit;

    display: block;
    font-family: var(--font-family-base);
    font-size: var(--font-size-base300);
  }

  .base {
    background-color: var(--side-nav-bg-color, var(--neutral-background4));
    color: var(--side-nav-fg-color, var(--neutral-foreground2));
  }

  .content {
    display: flex;
    flex-direction: column;
  }

  .list-items {
    display: inline-grid;
    row-gap: var(--spacing-xxs);
    padding: var(--side-nav-padding, var(--spacing-s-nudge));
    list-style-type: none;
  }

  ::slotted([slot='heading']) {
    display: flex;
    align-items: center;
    gap: var(--spacing-xs);
    margin: var(--spacing-xs) 0 var(--spacing-xs) var(--spacing-md);
  }
`;
