// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { css } from 'lit';

export default css`
  :host {
    --push-pane-body-margin-inline: 0;
    --push-pane-body-padding-x: var(--spacing-xxl);
    --push-pane-body-padding-y: var(--spacing-xxl);
    --push-pane-close-button-active-bg-color: var(--neutral-background1pressed);
    --push-pane-close-button-active-fg-color: var(--neutral-foreground1pressed);
    --push-pane-close-button-bg-color: var(--neutral-background1);
    --push-pane-close-button-fg-color: var(--neutral-foreground1);
    --push-pane-close-button-border-color: var(--neutral-stroke1);
    --push-pane-close-button-focus-bg-color: var(--neutral-background1);
    --push-pane-close-button-focus-fg-color: var(--neutral-foreground1);
    --push-pane-close-button-hover-bg-color: var(--neutral-background1hover);
    --push-pane-close-button-hover-fg-color: var(--neutral-foreground1hover);
    --push-pane-content-margin-top: var(--spacing-sm);
    --push-pane-footer-button-gap: var(--spacing-sm);
    --push-pane-size-small: 320px;
    --push-pane-size-medium: 592px;
    --push-pane-size-large: 940px;
    --push-pane-size-full: 100vw;
    --push-pane-size: var(--push-pane-size-small);
    --push-pane-toolbar-button-gap: var(--spacing-sm);
    --push-pane-transition: width 250ms, opacity 250ms, padding 10ms;
    --push-pane-body-margin-bottom: var(--spacing-lg);
    --push-pane-body-margin-top: var(--spacing-sm);
    --push-pane-fg-color: var(--neutral-foreground1);
  }

  .heading {
    font-size: var(--font-size-base500);
    font-weight: var(--font-weight-semi-bold);
  }

  .close-button [icon] {
    height: 20px;
    width: 20px;
  }

  .base {
    container-type: inline-size;
    container-name: base;
    max-width: 100%;
    display: flex;
    flex-direction: column;
  }

  :host([size='small']) {
    --push-pane-size: var(--push-pane-size-small);
  }

  :host([size='medium']) {
    --push-pane-size: var(--push-pane-size-medium);
  }

  :host([size='large']) {
    --push-pane-size: var(--push-pane-size-large);
  }

  :host([size='full']) {
    --push-pane-size: var(--push-pane-size-full);
  }

  :host([position='bottom']) .base {
    height: 0;
    width: 100%;
    --push-pane-transition: height 250ms, opacity 250ms;
    padding-inline: var(--push-pane-padding-x);
    padding-block: var(--push-pane-padding-y);
  }

  /* Styles for container sizes smaller than 220px */
  @container base (max-width: 220px) {
    .footer {
      flex-direction: column;
      width: 100%;
    }

    .body {
      overflow: unset;
    }

    .base {
      overflow: auto;
    }
  }
`;
