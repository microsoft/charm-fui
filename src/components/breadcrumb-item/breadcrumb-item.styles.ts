// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { css } from 'lit';

export default css`
  :host {
    font-family: var(--font-family-base);
    font-size: var(--breadcrumb-item-font-size, 14px);
    font-weight: var(--breadcrumb-item-font-weight, var(--font-weight-regular));
    --breadcrumb-item-fg-color: var(--neutral-foreground2);
    --breadcrumb-item-hover-bg-color: var(--subtle-background-hover);
    --breadcrumb-item-hover-fg-color: var(--neutral-foreground2hover);
    --breadcrumb-item-active-bg-color: var(--subtle-background-pressed);
    --breadcrumb-item-active-fg-color: var(--neutral-foreground2pressed);
    --breadcrumb-item-disabled-fg-color: var(--neutral-foreground-disabled);
  }

  :host([size='small']) {
    --breadcrumb-item-font-size: 12px;
  }

  :host([size='medium']) {
    --breadcrumb-item-font-size: 14px;
  }

  :host([size='large']) {
    --breadcrumb-item-font-size: 20px;
  }

  :host([active]) {
    --breadcrumb-item-font-weight: var(--font-weight-semi-bold);
    background-color: transparent;
    cursor: text;
  }

  .control {
    border-radius: var(--form-control-border-radius);
  }

  .control:hover ::slotted([slot='start']),
  .control:hover ::slotted([slot='end']) {
    color: var(--brand-foreground1);
    fill: var(--brand-foreground1);
  }
`;
