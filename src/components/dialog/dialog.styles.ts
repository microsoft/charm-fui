// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { css } from 'lit';

export default css`
  :host {
    --dialog-backdrop-color: rgba(0, 0, 0, 0.4);
    --dialog-bg-color: var(--neutral-background1);
    --dialog-border-color: var(--transparent-stroke);
    --dialog-border-radius: var(--border-radius-xl);
    --dialog-close-button-active-bg-color: var(--neutral-background1pressed);
    --dialog-close-button-active-fg-color: var(--neutral-foreground1pressed);
    --dialog-close-button-bg-color: var(--neutral-background1);
    --dialog-close-button-border-color: var(--neutral-stroke1);
    --dialog-close-button-border-radius: var(--border-radius-md);
    --dialog-close-button-fg-color: var(--neutral-foreground1);
    --dialog-close-button-focus-bg-color: var(--neutral-background1);
    --dialog-close-button-focus-fg-color: var(--neutral-foreground1);
    --dialog-close-button-hover-bg-color: var(--neutral-background1hover);
    --dialog-close-button-hover-fg-color: var(--neutral-foreground1hover);
    --dialog-fg-color: var(--neutral-foreground1);
    --dialog-max-width: 600px;
    --dialog-padding-x: 24px;
    --dialog-padding-y: 24px;
    --dialog-shadow: var(--shadow-8);
    --dialog-size-small: 320px;
    --dialog-size-medium: 592px;
    --dialog-size-large: 940px;
    --dialog-size-full: 100vw;
    --dialog-size: var(--dialog-size-medium); /* default size for dialog is medium */
    --dialog-transition: opacity 1s;
    font-size: var(--font-size-base300);
  }

  .base {
    container-type: inline-size;
    container-name: base;
    width: var(--dialog-size);
  }

  .dialog-wrapper {
    width: 100%;
  }

  :host([position='bottom']),
  :host([position='top']) {
    --dialog-max-width: 100%;
    --dialog-max-height: 100%;
  }

  :host([position='start']),
  :host([position='end']) {
    --dialog-max-width: 100%;
  }

  :host([position='start']),
  :host([position='end']),
  :host([position='top']),
  :host([position='bottom']) {
    --dialog-border-radius: none;
    --dialog-button-gap: var(--spacing-sm);
    --dialog-close-button-padding: 5px;
    --dialog-size: var(--dialog-size-small); /* default size for drawer is small */
  }

  :host([position='start']) .base,
  :host([position='end']) .base,
  :host([position='top']) .base,
  :host([position='bottom']) .base {
    padding: 0;
  }

  .dialog-title {
    font-size: var(--font-size-base500);
    font-weight: var(--font-weight-semi-bold);
  }

  :host([position='start']) .close-btn [icon],
  :host([position='end']) .close-btn [icon],
  :host([position='top']) .close-btn [icon],
  :host([position='bottom']) .close-btn [icon] {
    height: 20px;
    width: 20px;
  }

  :host([position='start']) .dialog-body,
  :host([position='end']) .dialog-body,
  :host([position='top']) .dialog-body,
  :host([position='bottom']) .dialog-body {
    font-size: var(--font-size-base300);
  }

  :host([size='small']) {
    --dialog-size: var(--dialog-size-small);
  }

  :host([size='medium']) {
    --dialog-size: var(--dialog-size-medium);
  }

  :host([size='large']) {
    --dialog-size: var(--dialog-size-large);
  }

  :host([size='full']) {
    --dialog-size: var(--dialog-size-full);
  }

  /* Styles for container sizes smaller than 550px */
  @container base (max-width: 550px) {
    .dialog-footer {
      flex-direction: column;
      width: 100%;
    }
  }
`;
