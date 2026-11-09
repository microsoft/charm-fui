// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { css } from 'lit';

export default css`
  :host {
    --message-bar-actions-gap: var(--spacing-md);
    --message-bar-bg-color: inherit;
    --message-bar-border: var(--default-border-size) var(--default-border-style) var(--neutral-stroke1);
    --message-bar-button-bg-color: inherit;
    --message-bar-button-hover-bg-color: inherit;
    --message-bar-button-active-bg-color: inherit;
    --message-bar-button-border: inherit;
    --message-bar-button-font-size: var(--font-size-base500);
    --message-bar-button-padding: inherit;
    --message-bar-fg-color: inherit;
    --message-bar-font-size: var(--font-size-base300);
    --message-bar-font-weight: var(--font-weight-normal);
    --message-bar-heading-font-size: var(--font-size-base300);
    --message-bar-heading-font-weight: var(--font-weight-semi-bold);
    --message-bar-icon-fg-color: inherit;
    --message-bar-icon-margin: 0 var(--spacing-sm) 0 0;
    --message-bar-icon-size: var(--spacing-xl);
    --message-bar-message-margin: inherit;
    --message-bar-padding: 0 var(--spacing-md);
    --message-bar-transition: inherit;
    --message-bar-min-height: calc(var(--spacing-xxxl) + var(--spacing-xs));
    --message-bar-border-radius: var(--border-radius-md);
    --message-bar-translate-y-start: inherit;
    --message-bar-translate-y-end: inherit;

    --alert-actions-gap: var(--message-bar-actions-gap);
    --alert-button-bg-color: var(--message-bar-button-bg-color);
    --alert-border: var(--message-bar-border);
    --alert-button-hover-bg-color: var(--message-bar-button-hover-bg-color);
    --alert-button-active-bg-color: var(--message-bar-button-active-bg-color);
    --alert-button-border: var(--message-bar-button-border);
    --alert-button-font-size: var(--message-bar-button-font-size);
    --alert-button-padding: var(--message-bar-button-padding);
    --alert-font-size: var(--message-bar-font-size);
    --alert-font-weight: var(--message-bar-font-weight);
    --alert-heading-font-size: var(--message-bar-heading-font-size);
    --alert-heading-font-weight: var(--message-bar-heading-font-weight);
    --alert-icon-margin: var(--message-bar-icon-margin);
    --alert-icon-size: var(--message-bar-icon-size);
    --alert-message-margin: var(--message-bar-message-margin);
    --alert-padding: var(--message-bar-padding);
    --alert-transition: var(--message-bar-transition);
    overflow: hidden;
  }

  .alert-wrapper {
    opacity: 1;
    transform: var(--message-bar-translate-y-end);
    transition: var(--alert-transition);
  }

  :host(:not([open])) .alert-wrapper {
    opacity: 0;
    transform: var(--message-bar-translate-y-start);
  }

  .alert {
    --alert-bg-color: var(--message-bar-bg-color, var(--neutral-background3));
    --alert-fg-color: var(--message-bar-fg-color, var(--neutral-foreground1));
    border-radius: var(--message-bar-border-radius);
  }

  .alert-content {
    min-height: var(--message-bar-min-height);
    align-items: center;
  }

  .alert-icon {
    grid-area: alert-icon;
  }

  .alert-message-container {
    grid-area: alert-message-container;
  }

  .alert-actions {
    grid-area: alert-actions;
  }

  .dismiss-button {
    grid-area: dismiss-button;
    display: flex;
    align-self: center;
    margin-inline-start: var(--spacing-md);
    color: var(--neutral-foreground1);
  }

  .dismiss-button:hover {
    color: var(--neutral-foreground3brand-hover);
  }

  .dismiss-button:active {
    color: var(--neutral-foreground3brand-pressed);
  }

  ::slotted([slot='icon'][icon]) {
    --alert-icon-fg-color: var(--message-bar-icon-fg-color, var(--neutral-foreground3));
  }

  :host([shape='square']) .alert {
    --message-bar-border-radius: 0;
  }

  :host([intent='warning']) .alert {
    --message-bar-bg-color: var(--warning-background3);
    border-color: var(--warning-border1);
  }

  :host([intent='warning']) ::slotted([slot='icon'][icon]) {
    --message-bar-icon-fg-color: var(--warning-foreground3);
  }

  :host([intent='error']) .alert {
    --message-bar-bg-color: var(--danger-background3);
    border-color: var(--danger-border1);
  }

  :host([intent='error']) ::slotted([slot='icon'][icon]) {
    --message-bar-icon-fg-color: var(--danger-foreground3);
  }

  :host([intent='success']) .alert {
    --message-bar-bg-color: var(--success-background3);
    border-color: var(--success-border1);
  }

  :host([intent='success']) ::slotted([slot='icon'][icon]) {
    --message-bar-icon-fg-color: var(--success-foreground3);
  }

  :host([layout='single']) .alert-content.compact {
    display: flex;
    min-height: var(--message-bar-min-height);
    align-items: center;
    padding-top: 0;
  }

  :host([layout='single']) .alert-message-inner-container {
    white-space: nowrap;
    word-break: unset;
  }

  :host([layout='single']) .alert-content.compact .alert-icon,
  :host([layout='single']) .alert-content.compact .dismiss-button {
    align-self: center;
    margin-top: 0;
  }

  :host([layout='single']) .alert-content.compact .alert-actions {
    margin: var(--spacing-m-nudge) 0 var(--spacing-sm);
  }

  :host([layout='multi']) .alert-content,
  .alert-content.compact {
    display: grid;
    grid-template-columns: auto 1fr auto;
    grid-template-rows: auto auto;
    grid-template-areas:
      'alert-icon alert-message-container dismiss-button'
      'alert-actions alert-actions alert-actions';
    padding-top: var(--spacing-sm);
  }

  :host([layout='multi']) .alert-content .alert-icon,
  :host([layout='multi']) .alert-content .dismiss-button,
  .alert-content.compact .alert-icon,
  .alert-content.compact .dismiss-button {
    align-self: start;
    margin-top: var(--spacing-xxs);
  }

  :host([layout='multi']) .alert-content .alert-actions,
  .alert-content.compact .alert-actions {
    margin: var(--spacing-m-nudge) 0 var(--spacing-sm);
  }
`;
