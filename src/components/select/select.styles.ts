// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { css } from 'lit';

export default css`
  :host {
    --default-border: 1px solid var(--neutral-stroke1);
    --form-control-bg-color: var(--neutral-background1);
    --form-control-border-radius: var(--border-radius-md);
    --form-control-label-gap: 0;
    --form-control-padding-x: var(--spacing-md);
    --form-control-invalid-message-font-size: var(--font-size-base200);
    --form-control-help-text-font-size: var(--font-size-base200);
    --form-control-help-text-fg-color: var(--neutral-foreground3);
    --select-option-bg-color: var(--neutral-background1);
    --select-option-fg-color: var(--neutral-foreground1);
    --select-placeholder-fg-color: inherit;

    color: var(--neutral-foreground1);
    font-weight: var(--font-weight-regular);
    font-family: var(--font-family-base);
  }

  :host([select-size='small']) {
    --form-control-input-height: 24px;
    --form-control-padding-x: var(--spacing-sm);
    --select-icon-size: 16px;
    font-size: var(--font-size-base200);
  }

  :host([select-size='medium']) {
    --form-control-input-height: 32px;
    --select-icon-size: 20px;
    font-size: var(--font-size-base300);
  }

  :host([select-size='large']) {
    --form-control-input-height: 40px;
    --form-control-padding-x: calc(var(--spacing-s-nudge) + var(--spacing-md));
    --select-icon-size: 24px;
    font-size: var(--font-size-base400);
  }

  .form-control-input {
    border-bottom-color: var(--neutral-stroke-accessible);
    padding: 0px;
  }

  .form-control-input::after {
    box-sizing: border-box;
    content: '';
    position: absolute;
    left: -1px;
    bottom: -1px;
    right: -1px;
    height: max(2px, var(--form-control-border-radius));
    border-bottom-left-radius: var(--form-control-border-radius);
    border-bottom-right-radius: var(--form-control-border-radius);
    border-bottom: 2px solid var(--compound-brand-stroke);
    clip-path: inset(calc(100% - 2px) 0px 0px);
    transform: scaleX(0);
    transition-property: transform;
    transition-duration: 0.2s;
    transition-delay: 0.1s;
  }

  .form-control-input:focus-within::after {
    transform: scale(1);
  }

  .form-control-base-input {
    height: 100%;
    padding: var(--form-control-padding-y) var(--form-control-padding-x);
  }

  :host([appearance='underline']) .form-control-input {
    --default-border: none;
    --form-control-border-radius: none;
    border-bottom: 1px solid var(--neutral-stroke-accessible);
  }

  :host([appearance='filled-darker']) {
    --default-border: none;
    --form-control-bg-color: var(--neutral-background3);
  }

  :host([appearance='filled-lighter']) {
    --default-border: none;
  }

  .form-control-input {
    position: relative;
  }

  :host .showing-placeholder .form-control-base-input {
    color: var(--select-placeholder-fg-color, var(--neutral-foreground4));
  }
`;
