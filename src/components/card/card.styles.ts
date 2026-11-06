// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { css } from 'lit';

export default css`
  :host {
    --card-bg-color: var(--neutral-background1);
    --card-border-radius: var(--border-radius-md);
    --card-box-shadow: var(--shadow-4);
    --card-content-gap: var(--spacing-md);
    --card-heading-size: var(--font-size-base300);
    --card-heading-weight: var(--font-weight-semi-bold);
    --card-padding: var(--spacing-md);
    --card-subheading-size: var(--font-size-base200);
    font-family: var(--body-font-family);
    font-size: var(--font-size-base300);
    font-weight: var(--font-weight-regular);
  }

  .base {
    color: var(--neutral-foreground1);
    position: relative;
    overflow: hidden;
  }

  ::slotted([slot='media-start']) {
    width: 100%;
  }

  :host([size='small']) {
    --card-padding: var(--spacing-sm);
    --card-border-radius: var(--border-radius-sm);
  }

  :host([size='medium']) {
    --card-padding: var(--spacing-md);
    --card-border-radius: var(--border-radius-md);
  }

  :host([size='large']) {
    --card-padding: var(--spacing-lg);
    --card-border-radius: var(--border-radius-lg);
  }

  :host([size='small']) .card-body {
    gap: var(--spacing-sm);
  }

  :host([size='medium']) .card-body {
    gap: var(--spacing-md);
  }

  :host([size='large']) .card-body {
    gap: var(--spacing-lg);
  }

  :host([appearance='filled']) {
    --card-bg-color: var(--neutral-background1);
  }

  :host([appearance='filled-alternative']) {
    --card-bg-color: var(--neutral-background2);
  }

  :host([appearance='outline']) {
    --card-bg-color: transparent;
  }
  :host([appearance='outline']) .base {
    box-shadow: none;
  }

  :host([appearance='subtle']) {
    --card-bg-color: var(--subtle-background);
  }

  :host([appearance='subtle']) .base {
    box-shadow: none;
    border-color: transparent;
  }

  ::slotted([slot='subheading']) {
    color: var(--neutral-foreground3);
  }
`;
