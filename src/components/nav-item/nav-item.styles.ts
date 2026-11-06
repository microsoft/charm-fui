// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { css } from 'lit';
import { SystemColors } from '@charm-ux/core';

export default css`
  :host {
    --nav-item-width: inherit;
    --nav-item-height: inherit;
    --nav-item-indicator-color: inherit;
    --nav-item-border-radius: inherit;
    --nav-item-indicator-transition: inherit;
    --nav-item-transition: inherit;
    --nav-item-bg-color: inherit;
    --nav-item-fg-color: inherit;
    --nav-item-hover-bg-color: inherit;
    --nav-item-hover-fg-color: inherit;
    --nav-item-active-bg-color: inherit;
    --nav-item-active-fg-color: inherit;
    --nav-item-icon-size: inherit;

    font-family: var(--font-family-base);
  }

  .base {
    position: relative;
    width: var(--nav-item-width);
  }

  .control-container {
    display: flex;
    align-items: stretch;
    text-decoration: none;
    box-sizing: border-box;
  }

  .control {
    display: flex;
    align-items: center;
    min-height: var(--nav-item-height, var(--spacing-xl));
    cursor: pointer;
    text-decoration: none;
    color: inherit;
    width: 100%;
    padding: var(--spacing-m-nudge) var(--spacing-sm) var(--spacing-m-nudge) var(--spacing-m-nudge);
    box-sizing: border-box;
    margin-inline-start: var(--spacing-xxs);
  }

  .control,
  :host([split]) .toggle-button {
    background-color: var(--nav-item-bg-color, var(--neutral-background4));
    border: none;
    border-radius: var(--nav-item-border-radius, var(--border-radius-md));
    color: var(--nav-item-fg-color, var(--neutral-foreground2));
    transition: var(--nav-item-transition, background-color 150ms cubic-bezier(1, 0, 1, 1));
  }

  .control:hover,
  :host([selected]) .control:hover,
  :host([split]) .toggle-button:hover {
    background-color: var(--nav-hover-bg-color, var(--neutral-background4hover));
    color: var(--nav-item-hover-fg-color, var(--neutral-foreground2hover));
  }

  .control:active,
  :host([selected]) .control:active,
  :host([split]) .toggle-button:active {
    background-color: var(--nav-active-bg-color, var(--neutral-background1pressed));
    color: var(--nav-item-active-fg-color, var(--neutral-foreground2pressed));
    font-weight: var(--font-weight-semi-bold);
  }

  .control:focus-visible,
  :host([split]) .toggle-button:focus-visible {
    outline: var(--spacing-xxs) solid var(--nav-focus-border-color, var(--neutral-stroke-accessible));
    outline-offset: calc(var(--spacing-xxs) * -1);
  }

  .icon::before {
    content: ' ';
    position: absolute;
    inset-inline-start: 0;
    inset-block-start: 50%;
    transform: translateY(-50%);
    width: var(--spacing-xs);
    height: var(--spacing-xl);
    border-radius: var(--spacing-xxs);
    background-color: var(--nav-active-indicator-color, var(--brand-foreground1));
    opacity: 0;
    margin-inline-start: calc(var(--spacing-xs) * -1);
    transition: var(--nav-item-indicator-transition, opacity 300ms ease 0s);
  }

  :host([selected]) .icon::before {
    opacity: 1;
  }

  .icon,
  .toggle-icon {
    display: flex;
    align-items: center;
    justify-content: center;
    min-width: var(--spacing-xl);
    min-height: var(--spacing-xl);
  }

  .icon {
    margin-inline-end: var(--spacing-lg);
  }

  .toggle-icon {
    margin-inline-start: auto;
  }

  .toggle-button {
    margin-left: auto;
    border: none;
    min-width: calc(var(--spacing-xxxl) + var(--spacing-xs));
    min-height: var(--spacing-xl);
  }

  :host([split]) .toggle-button {
    display: flex;
    justify-content: center;
    align-content: center;
    flex-wrap: wrap;
    cursor: pointer;
  }

  :host([split]) .toggle-icon {
    margin-inline-start: unset;
  }

  ::slotted([slot='icon']) {
    color: var(--nav-item-fg-color, var(--neutral-foreground2));
    width: var(--nav-item-icon-size, var(--spacing-xl));
    height: var(--nav-item-icon-size, var(--spacing-xl));
  }

  .label {
    text-align: start;
    width: 100%;
    margin: 0;
    font-size: var(--font-size-base300);
    line-height: var(--line-height-sm);
    font-weight: var(--font-weight-regular);
    white-space: normal;
  }

  :host([selected]) .label {
    font-weight: var(--font-weight-semi-bold);
  }

  :host([selected]) ::slotted([slot='icon']) {
    color: var(--nav-item-indicator-color, var(--brand-foreground1));
  }

  .chevron-right {
    width: var(--spacing-xl);
    height: var(--spacing-xl);
  }

  :host([expanded]) .chevron-right {
    transform: rotate(90deg);
  }

  :host([size='small']) .control {
    padding: var(--spacing-xs) var(--spacing-sm) var(--spacing-xs) var(--spacing-m-nudge);
  }

  :host([size='medium']) .control {
    padding: var(--spacing-m-nudge) var(--spacing-sm) var(--spacing-m-nudge) var(--spacing-m-nudge);
  }

  :host([size='small']) .toggle-button {
    padding: 0 var(--spacing-xs);
  }

  /* High contrast */
  @media screen and (forced-colors: active) {
    button.control:hover,
    :host([selected]) button.control:hover,
    :host([split]) .toggle-button:hover {
      forced-color-adjust: none;
      background-color: ${SystemColors.Highlight};
      color: ${SystemColors.HighlightText};
      fill: ${SystemColors.HighlightText};
    }
    a.control {
      border-color: ${SystemColors.ButtonFace};
    }
    a.control:hover,
    :host([selected]) a.control:hover {
      border-color: ${SystemColors.ButtonFace};
      text-decoration: underline;
    }
    .icon::before {
      background-color: ${SystemColors.Highlight};
    }
    :host([selected]) ::slotted([slot='icon']) {
      fill: ${SystemColors.Highlight};
    }
  }
`;
