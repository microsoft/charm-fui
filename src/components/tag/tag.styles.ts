// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { SystemColors } from '@charm-ux/core';
import { css } from 'lit';

export default css`
  :host {
    --tag-avatar-size: 28px;
    --tag-avatar-font-size: var(--font-size-base200);

    /** Rest */
    --tag-bg-color: var(--neutral-background3);
    --tag-border-color: var(--transparent-stroke);
    --tag-fg-color: var(--neutral-foreground2);

    /** Disabled */
    --tag-disabled-bg-color: var(--neutral-background-disabled);
    --tag-disabled-border-color: var(--transparent-stroke-disabled);
    --tag-disabled-fg-color: var(--neutral-foreground-disabled);

    /** Hover */
    --tag-hover-bg-color: var(--neutral-background3hover);
    --tag-hover-border-color: var(--transparent-stroke);
    --tag-hover-fg-color: var(--neutral-foreground2hover);

    /** Focus */
    --tag-focus-bg-color: var(--neutral-background3);
    --tag-focus-border-color: var(--transparent-stroke);
    --tag-focus-fg-color: var(--neutral-foreground2);

    /** Active */
    --tag-active-bg-color: var(--neutral-background3pressed);
    --tag-active-border-color: var(--transparent-stroke);
    --tag-active-fg-color: var(--neutral-foreground2pressed);

    --tag-border-radius: var(--border-radius-md);
    --tag-border-style: solid;
    --tag-border-width: var(--border-width-thin);

    --tag-dismiss-fg-hover-color: var(--compound-brand-foreground1hover);
    --tag-dismiss-fg-active-color: var(--compound-brand-foreground1pressed);
  }

  .tag-base {
    align-items: center;
    border: var(--tag-border-width) var(--tag-border-style) var(--tag-border-color);

    background-color: var(--tag-bg-color);
    border-radius: var(--tag-border-radius);
    color: var(--tag-fg-color);
    display: inline-grid;
    grid-template-areas:
      'start primary dismiss-icon'
      'start secondary dismiss-icon';
    height: 32px;
    text-align: unset;
  }

  :host([disabled]) .tag-base {
    border-color: var(--tag-disabled-border-color);
    background-color: var(--tag-disabled-bg-color);
    color: var(--tag-disabled-fg-color);
    cursor: not-allowed;
  }

  .tag-base:focus {
    border-color: var(--tag-focus-border-color);
    background-color: var(--tag-focus-bg-color);
    color: var(--tag-focus-fg-color);
  }

  .tag-base:hover {
    border-color: var(--tag-hover-border-color);
    background-color: var(--tag-hover-bg-color);
    color: var(--tag-hover-fg-color);
    cursor: pointer;
  }

  .tag-base:active {
    border-color: var(--tag-active-border-color);
    background-color: var(--tag-active-bg-color);
    color: var(--tag-active-fg-color);
  }

  .start ::slotted([avatar]) {
    padding-inline-start: 1px;
    --avatar-size: var(--tag-avatar-size);
    --avatar-font-size: var(--tag-avatar-font-size);
  }

  .start ::slotted([icon]) {
    margin-inline-start: 7px;
  }

  .start {
    display: flex;
    grid-area: start;
  }

  .primary {
    grid-column-start: primary;
    grid-row-end: secondary;
    grid-row-start: primary;
    padding-block-end: var(--spacing-xxs);
    padding-inline: 7px;
    white-space: nowrap;
    font-weight: var(--font-weight-regular);
    font-size: var(--font-size-base300);
    font-family: var(--font-family-base);
  }

  .secondary {
    font-family: var(--font-family-base);
    font-size: var(--font-size-base100);
    font-weight: var(--font-weight-regular);
    white-space: nowrap;
    grid-area: secondary;
    padding-inline: 7px;
    display: none;
  }

  .dismiss-icon {
    grid-area: dismiss-icon;
    padding-inline-end: 7px;
    display: flex;
    font-size: 20px;
    color: inherit;
  }

  :host([size='small']) .tag-base {
    height: 24px;
    --tag-avatar-size: 20px;
    --tag-avatar-font-size: var(--font-size-base100);
  }

  :host([size='extra-small']) .tag-base {
    height: 20px;
    --tag-avatar-size: 16px;
    --tag-avatar-font-size: var(--font-size-base100);
  }

  :host([size='small']) .start,
  :host([size='small']) .dismiss-icon {
    font-size: 16px;
  }

  :host([size='extra-small']) .start,
  :host([size='extra-small']) .dismiss-icon {
    font-size: 12px;
  }

  :host([size='small']) .primary,
  :host([size='extra-small']) .primary {
    font-size: var(--font-size-base200);
  }

  :host(:not([disabled])) .dismiss-icon:hover {
    color: var(--tag-dismiss-fg-hover-color);
    cursor: pointer;
  }

  :host(:not([disabled])) .dismiss-icon:active {
    color: var(--tag-dismiss-fg-active-color);
  }

  :host([secondary-text]) .primary {
    font-size: var(--font-size-base200);
    grid-area: primary;
    margin-block-start: -2px;
  }

  :host([secondary-text]) .secondary {
    display: unset;
  }

  :host([shape='rounded']) {
    --tag-border-radius: var(--border-radius-md);
  }

  :host([shape='circular']) {
    --tag-border-radius: var(--border-radius-circular);
  }

  :host([appearance='outline']) {
    --tag-bg-color: var(--subtle-background);
    --tag-border-color: var(--neutral-stroke1);
    --tag-fg-color: var(--neutral-foreground2);

    --tag-hover-bg-color: var(--subtle-background-hover);
    --tag-hover-border-color: var(--neutral-stroke1);
    --tag-hover-fg-color: var(--neutral-foreground2hover);

    --tag-active-bg-color: var(--subtle-background-pressed);
    --tag-active-border-color: var(--neutral-stroke1);
    --tag-active-fg-color: var(--neutral-foreground2pressed);

    --tag-focus-bg-color: var(--subtle-background);
    --tag-focus-border-color: var(--neutral-stroke1);
    --tag-focus-fg-color: var(--neutral-foreground2);

    --tag-disabled-bg-color: var(--subtle-background);
    --tag-disabled-border-color: var(--neutral-stroke-disabled);
    --tag-disabled-fg-color: var(--neutral-foreground-disabled);
  }

  :host([appearance='brand']) {
    --tag-bg-color: var(--brand-background2);
    --tag-border-color: var(--transparent-stroke);
    --tag-fg-color: var(--brand-foreground1);

    --tag-hover-bg-color: var(--brand-background2hover);
    --tag-hover-border-color: var(--transparent-stroke);
    --tag-hover-fg-color: var(--compound-brand-foreground1hover);

    --tag-focus-bg-color: var(--brand-background2);
    --tag-focus-border-color: var(--transparent-stroke);
    --tag-focus-fg-color: var(--brand-foreground1);

    --tag-active-bg-color: var(--brand-background2pressed);
    --tag-active-border-color: var(--transparent-stroke);
    --tag-active-fg-color: var(--compound-brand-foreground1pressed);

    --tag-disabled-bg-color: var(--neutral-background-disabled);
    --tag-disabled-border-color: var(--transparent-stroke-disabled);
    --tag-disabled-fg-color: var(--neutral-foreground-disabled);
  }

  :host([appearance='filled']) {
    --tag-bg-color: var(--neutral-background3);
    --tag-border-color: var(--transparent-stroke);
    --tag-fg-color: var(--neutral-foreground2);

    --tag-hover-bg-color: var(--neutral-background3hover);
    --tag-hover-border-color: var(--transparent-stroke);
    --tag-hover-fg-color: var(--neutral-foreground2hover);

    --tag-focus-bg-color: var(--neutral-background3);
    --tag-focus-border-color: var(--transparent-stroke);
    --tag-focus-fg-color: var(--neutral-foreground2);

    --tag-active-bg-color: var(--neutral-background3pressed);
    --tag-active-border-color: var(--transparent-stroke);
    --tag-active-fg-color: var(--neutral-foreground2pressed);

    --tag-disabled-bg-color: var(--neutral-background-disabled);
    --tag-disabled-border-color: var(--transparent-stroke-disabled);
    --tag-disabled-fg-color: var(--neutral-foreground-disabled);
  }

  @media screen and (forced-colors: active) {
    :host([disabled]) .tag-base {
      background-color: ${SystemColors.ButtonFace};
      color: ${SystemColors.GrayText};
      border-color: ${SystemColors.GrayText};
    }
  }
`;
