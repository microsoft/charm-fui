// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { css } from 'lit';

export default css`
  :host {
    --form-control-disabled-opacity: 40%;
    --form-control-label-gap: var(--spacing-sm);
    --switch-control-active-border-color: var(--neutral-stroke-accessible-pressed);
    --switch-control-bg-color: var(--neutral-fill-stealth-large);
    --switch-control-border-color: var(--neutral-stroke-accessible);
    --switch-control-checked-active-bg-color: var(--compound-brand-background-pressed);
    --switch-control-checked-bg-color: var(--compound-brand-background);
    --switch-control-checked-border-color: var(--compound-brand-background);
    --switch-control-checked-hover-bg-color: var(--compound-brand-background-hover);
    --switch-control-checked-hover-border-color: var(--compound-brand-background-hover);
    --switch-control-hover-border-color: var(--neutral-stroke-accessible-hover);
    --switch-height: 20px;
    --switch-thumb-active-bg-color: var(--neutral-stroke-accessible-pressed);
    --switch-thumb-bg-color: var(--neutral-stroke-accessible);
    --switch-thumb-checked-active-bg-color: var(--neutral-foreground-inverted);
    --switch-thumb-checked-bg-color: var(--neutral-foreground-inverted);
    --switch-thumb-checked-hover-bg-color: var(--neutral-foreground-inverted);
    --switch-thumb-hover-bg-color: var(--neutral-stroke-accessible-hover);
    --switch-thumb-size: 14px;
    --switch-transition-duration: 200ms;
    --switch-transition-function: cubic-bezier(0.33, 0, 0.67, 1);
    --switch-control-transition:
      background var(--switch-transition-duration) var(--switch-transition-function),
      border var(--switch-transition-duration) var(--switch-transition-function),
      color var(--switch-transition-duration) var(--switch-transition-function);
    --switch-thumb-transition: transform var(--switch-transition-duration) var(--switch-transition-function) 0s;
  }

  :host(:not([label-position='start']):not([label-position='end'])) .form-control-label {
    margin-block-end: 0px;
  }
`;
