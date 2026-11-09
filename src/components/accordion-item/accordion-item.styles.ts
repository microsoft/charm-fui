// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { css } from 'lit';

export default css`
  :host {
    font-family: var(--font-family-base);
    font-size: var(--font-size-base300);
    font-weight: var(--font-weight-regular);
    --accordion-item-disabled-fg-color: var(--neutral-foreground-disabled);
    --accordion-item-fg-color: var(--neutral-foreground1);
    --accordion-item-focus-border-color: var(--neutral-foreground1);
    --accordion-item-icon-down-start-transform: rotate(-90deg);
  }

  :host .base {
    min-height: 44px;
    width: 100%;
    border: 1px solid transparent;
    padding-inline-end: var(--spacing-m);
    color: var(--neutral-foreground1);
  }

  :host([disabled]) .base {
    color: var(--accordion-item-disabled-fg-color);
  }

  :host .button {
    padding: 0;
  }

  :host .icon {
    font-size: var(--font-size-base500);
    padding-inline-end: var(--spacing-sm);
    min-width: 0;
  }

  :host([expand-icon-position='end']) .icon {
    order: 1;
    padding-inline-start: var(--spacing-sm);
  }

  :host ::slotted([slot='start']) {
    margin-inline-end: var(--spacing-sm);
  }

  :host ::slotted([slot='end']) {
    margin-inline-start: var(--spacing-sm);
  }
`;
