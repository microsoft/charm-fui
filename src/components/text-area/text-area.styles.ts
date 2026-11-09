// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { css } from 'lit';

export default css`
  :host {
    --default-border: 1px solid var(--neutral-stroke-accessible);
    --form-control-border-radius: var(--border-radius-md);
    --form-control-color: var(--neutral-foreground1);
    --form-control-disabled-fg-color: var(--neutral-foreground-disabled);
    --form-control-focus-border-color: var(--neutral-stroke-accessible);
    --form-control-font-size: var(--font-size-base300);
    --form-control-padding-y: var(--spacing-s-nudge);
    --form-control-padding-x: calc(var(--spacing-m-nudge) + var(--spacing-xxs));
    --form-control-border-color-disabled: var(--neutral-stroke-disabled);
    --form-control-opacity-disable: var(--neutral-stroke-disabled);
    --form-control-placeholder-color: var(--neutral-foreground4);
    --form-control-label-gap: 4px;
    --text-area-min-height: 52px;
    --text-area-max-height: 260px;
    font-family: var(--font-family-base);
    position: relative;
  }

  textarea {
    color: var(--form-control-fg-color);
  }

  :host([disabled]) .form-control-input textarea {
    color: var(--form-control-disabled-fg-color);
    --form-control-placeholder-color: var(--neutral-foreground-disabled);
  }

  .form-control-input {
    position: relative;
    padding: 0 0 2px 0;
    margin: 0;
    overflow: unset;
    height: auto;
    width: 100%;
  }

  .form-control-base-input {
    flex-grow: 1;
    min-height: var(--text-area-min-height);
    max-height: var(--text-area-max-height);
  }

  :host([size='small']) {
    --text-area-min-height: 40px;
    --text-area-max-height: 200px;
    --form-control-label-font-size: var(--font-size-base200);
  }

  :host([size='large']) {
    --text-area-min-height: 64px;
    --text-area-max-height: 320px;
    --form-control-label-font-size: var(--font-size-base400);
    --form-control-label-font-weight: var(--font-weight-semi-bold);
  }

  .form-control-input::after {
    box-sizing: border-box;
    position: absolute;
    content: '';
    bottom: -1px;
    left: -1px;
    right: -1px;
    height: max(var(--border-width-thick), var(--border-radius-md));
    clip-path: inset(calc(100% - var(--border-width-thick)) 0 0 0);
    border-bottom-width: var(--border-width-thick);
    border-bottom-color: var(--compound-brand-stroke);
    border-bottom-style: solid;
    border-bottom-left-radius: var(--border-radius-md);
    border-bottom-right-radius: var(--border-radius-md);
    transform: scaleX(0);
    transition-property: transform;
    transition-duration: var(--duration-ultra-fast);
    transition-timing-function: var(--timing-function-accelerate-mid);
  }

  .form-control-input:focus-within::after {
    transform: scaleX(1);
    transition-property: transform;
    transition-duration: var(--duration-normal);
    transition-timing-function: var(--timing-function-decelerate-mid);
  }

  .form-control-input:active::after {
    border-color: var(--neutral-stroke1-pressed);
    border-block-end-color: var(--compound-brand-stroke-pressed);
  }

  :host([appearance='outline']) {
    --form-control-bg-color: var(--neutral-background1);
  }

  :host([appearance='outline']:not([readonly]):not([disabled])) .form-control-input {
    border-bottom-color: var(--neutral-stroke-accessible);
    border-top-color: var(--neutral-stroke1);
    border-inline-start-color: var(--neutral-stroke1);
    border-inline-end-color: var(--neutral-stroke1);
  }

  :host([appearance='filled-darker']) .form-control-label,
  :host([appearance='filled-lighter']) .form-control-label {
    --form-control-label-fg-color: var(--neutral-foreground-inverted2);
  }

  :host([appearance='filled-darker']:not([readonly]):not([disabled])) .form-control-input {
    --form-control-bg-color: var(--neutral-background3);
    border-color: var(--transparent-stroke);
  }

  :host([appearance='filled-lighter']:not([readonly]):not([disabled])) .form-control-input {
    --form-control-bg-color: var(--neutral-background1);
    border-color: var(--transparent-stroke-interactive);
  }
`;
