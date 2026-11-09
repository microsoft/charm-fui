// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { SystemColors } from '@charm-ux/core';
import { css } from 'lit';

export default css`
  :host {
    /* Inherit all pop-over CSS variables and add teaching-specific ones */
    --teaching-popover-width: 320px;
    --teaching-popover-padding: var(--spacing-lg);
    --teaching-popover-border-radius: var(--spacing-xs);
    --teaching-popover-imagery-max-width: 288px;
    --teaching-popover-shadow: var(--shadow-16);

    /* Spacing variables */
    --teaching-popover-header-bottom-spacing: var(--spacing-sm);
    --teaching-popover-imagery-bottom-spacing: var(--spacing-md);
    --teaching-popover-heading-bottom-spacing: var(--spacing-sm);
    --teaching-popover-footer-top-spacing: var(--spacing-xxl);

    /* Override pop-over defaults */
    --pop-over-width: var(--teaching-popover-width);
    --pop-over-padding: var(--teaching-popover-padding);
    --pop-over-border-radius: var(--teaching-popover-border-radius);
    --pop-over-box-shadow: var(--teaching-popover-shadow);

    /* Teaching popover specific overrides */
    --teaching-popover-arrow-size: var(--pop-over-arrow-size);
    --teaching-popover-bg-color: var(--pop-over-bg-color);
    --teaching-popover-fg-color: var(--pop-over-fg-color);
    --teaching-popover-max-height: var(--pop-over-max-height);
    --teaching-popover-hide-transition: var(--pop-over-hide-transition);
    --teaching-popover-show-transition: var(--pop-over-show-transition);
  }

  /* Brand appearance - inherits brand background from pop-over and sets appropriate text colors */
  :host([appearance='brand']) {
    /* Text colors for brand appearance */
    --teaching-popover-text-color: var(--neutral-foreground-on-brand);
    --teaching-popover-header-text-color: var(--neutral-foreground-on-brand);
    --teaching-popover-link-color: var(--neutral-foreground-on-brand);
    --teaching-popover-dismiss-button-color: var(--neutral-foreground-on-brand);
  }

  /* Inverted appearance - inherits inverted background from pop-over and sets appropriate text colors */
  :host([appearance='inverted']) {
    /* Text colors for inverted appearance */
    --teaching-popover-text-color: var(--neutral-foreground-inverted);
    --teaching-popover-header-text-color: var(--neutral-foreground-inverted);
    --teaching-popover-link-color: var(--neutral-foreground-inverted);
    --teaching-popover-dismiss-button-color: var(--neutral-foreground-inverted);
  }

  .teaching-popover {
    background-color: transparent;
  }

  .teaching-popover-body-wrapper {
    display: flex;
    flex-direction: column;
    width: var(--teaching-popover-width);
    max-height: calc(100vh - 32px);
    position: relative;
    border: var(--default-border);
    border-color: transparent;
    border-radius: var(--teaching-popover-border-radius);
    box-shadow: var(--teaching-popover-shadow);
    background-color: var(--teaching-popover-bg-color);
    color: var(--teaching-popover-fg-color);
    padding: var(--teaching-popover-padding);
    overflow-y: auto;
  }

  /* Header Section */
  .header {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    margin-bottom: var(--teaching-popover-header-bottom-spacing);
    padding: 0;
  }

  .header-content {
    display: flex;
    align-items: center;
    gap: 8px;
    flex: 1;
  }

  .header-icon {
    font-size: 12px;
    line-height: 1;
  }

  .header-text {
    font-family: var(--font-family-base);
    font-size: var(--font-size-base200);
    font-weight: var(--font-weight-semibold);
    line-height: var(--line-height-base200);
    color: var(--teaching-popover-header-text-color, var(--neutral-foreground2));
  }

  .dismiss-button {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 20px;
    height: 20px;
    padding: 0;
    border: none;
    background: transparent;
    color: var(--teaching-popover-dismiss-button-color, var(--neutral-foreground2));
    cursor: pointer;
    font-size: 16px;
    line-height: 1;
    font-weight: normal;
  }

  .dismiss-button:hover {
    background-color: var(--neutral-background1-hover);
  }

  .dismiss-button:active {
    background-color: var(--neutral-background1-pressed);
  }

  .dismiss-button:focus-visible {
    outline: 2px solid var(--stroke-focus2);
    outline-offset: 1px;
  }

  /* Imagery Section */
  .imagery {
    display: flex;
    justify-content: center;
    margin-bottom: var(--teaching-popover-imagery-bottom-spacing);
    max-width: 100%;
    align-self: center;
  }

  .imagery ::slotted(*) {
    max-width: var(--teaching-popover-imagery-max-width, 288px);
    width: 100%;
    height: auto;
    object-fit: contain;
  }

  /* Heading Section */
  .heading {
    margin: 0;
    margin-bottom: var(--teaching-popover-heading-bottom-spacing);
    font-family: var(--font-family-base);
    font-size: var(--font-size-base400);
    font-weight: var(--font-weight-semibold);
    line-height: var(--line-height-base400);
    color: var(--teaching-popover-text-color, var(--neutral-foreground1));
  }

  /* Body Text Section */
  .body-text {
    flex: 1;
    margin: 0;
    font-family: var(--font-family-base);
    font-size: var(--font-size-base300);
    font-weight: var(--font-weight-regular);
    line-height: var(--line-height-base300);
    color: var(--teaching-popover-text-color, var(--neutral-foreground1));
  }

  .body-text ::slotted(a) {
    color: var(--teaching-popover-link-color, var(--brand-foreground-link));
    text-decoration: underline;
  }

  .body-text ::slotted(a:hover) {
    color: var(--teaching-popover-link-color, var(--brand-foreground-link-hover));
  }

  .body-text ::slotted(a:active) {
    color: var(--teaching-popover-link-color, var(--brand-foreground-link-pressed));
  }

  /* Footer Section */
  .footer {
    display: flex;
    gap: 8px;
    margin-top: var(--teaching-popover-footer-top-spacing);
    align-items: center;
    justify-content: flex-end;
  }

  /* LTR: Primary button left, Secondary button right */
  .footer ::slotted(fui-button[appearance='primary']) {
    order: 1;
  }

  .footer ::slotted(fui-button:not([appearance='primary'])) {
    order: 2;
  }

  /* RTL Support: Reverse button order */
  :host([dir='rtl']) .footer ::slotted(fui-button[appearance='primary']) {
    order: 2;
  }

  :host([dir='rtl']) .footer ::slotted(fui-button:not([appearance='primary'])) {
    order: 1;
  }

  /* Responsive adjustments */
  @media (max-width: 480px) {
    .teaching-popover-body-wrapper {
      width: calc(100vw - 32px);
      max-width: var(--teaching-popover-width);
    }
  }

  /* High contrast mode support */
  @media (prefers-contrast: high) {
    .teaching-popover-body-wrapper {
      border: 1px solid ${SystemColors.ButtonText};
    }

    .dismiss-button {
      border: 1px solid ${SystemColors.ButtonText};
    }
  }
`;
