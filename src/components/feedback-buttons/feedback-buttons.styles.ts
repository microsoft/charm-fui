// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { css } from 'lit';

export default css`
  :host {
    --feedback-buttons-icon-size: 16px;
    --feedback-buttons-gap: var(--spacing-xs);
    display: flex;
  }

  .base {
    display: inline-flex;
    align-items: center;
    gap: var(--feedback-buttons-gap);
  }

  svg,
  ::slotted(svg) {
    width: var(--feedback-buttons-icon-size);
    height: var(--feedback-buttons-icon-size);
  }

  [icon],
  ::slotted([icon]) {
    font-size: var(--feedback-buttons-icon-size);
  }

  [icon],
  ::slotted([icon]),
  ::slotted(svg) {
    pointer-events: none;
  }

  [button] {
    display: flex;
    --button-active-bg-color: transparent;
    --button-active-fg-color: var(--neutral-foreground2brand-pressed);
    --button-border-style: none;
    --button-fg-color: var(--neutral-foreground2);
    --button-focus-bg-color: transparent;
    --button-focus-fg-color: var(--neutral-foreground2selected);
    --button-hover-bg-color: transparent;
    --button-hover-fg-color: var(--neutral-foreground2brand-hover);
    --button-icon-padding-x: var(--spacing-xs);
    --button-icon-padding-y: var(--spacing-xs);
    --button-pressed-bg-color: transparent;
    --button-pressed-border: 0px solid transparent;
    --button-pressed-fg-color: var(--neutral-foreground2brand-hover);
  }
`;
