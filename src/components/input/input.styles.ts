// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { css } from 'lit';

export default css`
  :host {
    --input-focus-border-bottom-width: inherit;
    --input-border-bottom-radius: calc(var(--form-control-border-radius));
    --form-control-disabled-border-color: var(--neutral-stroke-disabled);
  }

  :host([disabled]) {
    --form-control-placeholder-color: var(--neutral-foreground-disabled);
  }

  :host([disabled]) .form-control-base-input {
    color: var(--neutral-foreground-disabled);
  }

  :host([size='small']) {
    --form-control-input-height: 22px;
  }
  :host([size='medium']) {
    --form-control-input-height: 30px;
  }
  :host([size='large']) {
    --form-control-input-height: 38px;
  }

  :host([size='small']) .form-control-label {
    --form-control-label-font-size: var(--font-size-base200);
    --form-control-label-font-weight: var(--font-weight-regular);
  }

  :host([size='medium']) .form-control-label {
    --form-control-label-font-size: var(--font-size-base300);
    --form-control-label-font-weight: var(--font-weight-regular);
  }

  :host([size='large']) .form-control-label {
    --form-control-label-font-size: var(--font-size-base400);
    --form-control-label-font-weight: var(--font-weight-semi-bold);
  }

  :host([size='small']) .form-control-base-input {
    font-size: var(--font-size-base200);
  }

  :host([appearance='filled-lighter']) {
    --form-control-bg-color: var(--neutral-background1);
  }

  :host([appearance='filled-darker']) {
    --form-control-bg-color: var(--neutral-background3);
  }

  :host([appearance='outline']) {
    --form-control-border: 1px solid var(--neutral-stroke-accessible);
    border-bottom-color: var(--compound-brand-stroke);
  }

  :host([appearance='underline']) {
    --input-border-bottom-radius: 0px;
    --form-control-border-radius: 0px;
  }

  :host([appearance='underline']) .form-control-input {
    background-color: transparent;
    border-inline: none;
    border-block: none;
    border-block-end: 1px solid var(--neutral-stroke-accessible);
  }

  :host([appearance='underline'][disabled]) .form-control-input {
    border-bottom: 1px solid var(--neutral-stroke-disabled);
  }

  .form-control-base-input {
    height: 100%;
  }

  .form-control-input {
    border-bottom-color: var(--neutral-stroke-accessible);
  }

  .form-control-input:hover,
  .form-control-input:focus-within {
    background-color: var(--form-control-bg-color);
    border-color: var(--default-border-color);
    border-block-end-color: var(--neutral-stroke-accessible);
  }

  .form-control-input::after {
    box-sizing: border-box;
    content: '';
    position: absolute;
    left: -1px;
    bottom: -1px;
    right: -1px;
    height: max(2px, var(--input-border-bottom-radius));
    border-bottom-left-radius: var(--input-border-bottom-radius);
    border-bottom-right-radius: var(--input-border-bottom-radius);
    border-bottom-width: var(--input-focus-border-bottom-width, 2px);
    border-bottom-style: solid;
    border-bottom-color: var(--compound-brand-stroke);
    clip-path: inset(calc(100% - 2px) 0px 0px);
    transform: scaleX(0);
    transition-property: transform;
    transition-duration: 0.2s;
    transition-delay: 0.1s;
  }

  .form-control-input:focus-within::after {
    transform: scale(1);
  }

  .form-input-base {
    padding: 10px;
  }

  :host([appearance='filled-lighter']) .form-control-label,
  :host([appearance='filled-darker']) .form-control-label {
    color: var(--neutral-foreground-inverted2);
  }

  .start {
    display: flex;
    margin-inline-end: var(--spacing-xs);
  }
`;
