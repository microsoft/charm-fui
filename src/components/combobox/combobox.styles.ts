// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { css } from 'lit';

export default css`
  :host {
    position: relative;
    display: inline-block;
    --combobox-listbox-max-height: 300px;
    --combobox-listbox-bg-color: var(--neutral-background1);
    --combobox-listbox-border-color: var(--neutral-stroke1);
    --combobox-option-padding: var(--spacing-s-nudge) var(--spacing-m);
    --combobox-option-height: 32px;
    --combobox-option-hover-bg: var(--neutral-background1hover);
    --combobox-option-selected-bg: var(--neutral-background1pressed);
    --combobox-option-highlighted-bg: var(--neutral-background1hover);
    --combobox-option-fg-color: var(--neutral-foreground2);
    --combobox-option-selected-fg-color: var(--neutral-foreground2pressed);
  }

  .form-control {
    position: relative;
  }

  ::slotted([icon]),
  .combobox-chevron,
  .clear-control .dismiss-icon {
    font-size: var(--font-size-base500);
    color: var(--neutral-foreground1);
  }

  .form-control-input:hover {
    background-color: var(--form-control-bg-color);
  }

  .end-container {
    display: flex;
    align-items: center;
    column-gap: var(--spacing-xs);
  }

  .end {
    display: flex;
  }

  .clear-control {
    background: none;
    border: none;
    cursor: pointer;
    padding: 0;
  }

  .combobox-chevron {
    cursor: pointer;
  }

  :host([disabled]) .combobox-chevron {
    cursor: not-allowed;
  }

  .combobox-listbox {
    position: absolute;
    top: 100%;
    inset-inline: 0;
    z-index: 1000;
    background-color: var(--combobox-listbox-bg-color);
    border: 1px solid var(--combobox-listbox-border-color);
    border-radius: var(--border-radius-md);
    max-height: var(--combobox-listbox-max-height);
    overflow-y: auto;
    box-shadow: var(--shadow-16);
    display: flex;
    flex-direction: column;
    margin-block-start: var(--spacing-xxs);
    padding: var(--spacing-xs);
  }

  .combobox-listbox[hidden] {
    display: none;
  }

  ::slotted([combobox-option]) {
    padding: var(--combobox-option-padding);
    display: flex;
    align-items: center;
    cursor: pointer;
    user-select: none;
    color: var(--combobox-option-fg-color);
    font-size: var(--font-size-base300);
    transition: background-color 0.1s ease-in-out;
  }

  ::slotted([combobox-option]:hover) {
    background-color: var(--combobox-option-hover-bg);
  }

  ::slotted([combobox-option][disabled]) {
    opacity: 0.5;
    cursor: not-allowed;
    pointer-events: none;
  }

  .combobox-no-options {
    padding: var(--combobox-option-padding);
    height: var(--combobox-option-height);
    display: flex;
    align-items: center;
    color: var(--neutral-foreground3);
    font-size: var(--font-size-base300);
  }

  :host([size='small']) ::slotted([icon]),
  :host([size='small']) .combobox-chevron,
  :host([size='small']) .clear-control .dismiss-icon,
  :host([size='small']) .form-control-base-input {
    font-size: var(--font-size-base400);
  }

  :host([size='small']) .form-control-base-input {
    font-size: var(--font-size-base200);
  }

  :host([size='large']) ::slotted([icon]),
  :host([size='large']) .combobox-chevron,
  :host([size='large']) .clear-control .dismiss-icon {
    font-size: var(--font-size-base600);
  }

  :host([size='large']) .form-control-base-input {
    font-size: var(--font-size-base400);
  }

  :host([size='large']) .form-control-label {
    --form-control-label-font-size: var(--font-size-base300);
    --form-control-label-font-weight: var(--font-weight-regular);
  }

  :host([disabled]) .end-container {
    opacity: 0.5;
    cursor: not-allowed;
  }

  :host([readonly]) .clear-control,
  :host([readonly]) .combobox-chevron {
    cursor: not-allowed;
    opacity: 0.5;
  }

  :host [checkbox] {
    background: red;
    pointer-events: none;
  }
`;
