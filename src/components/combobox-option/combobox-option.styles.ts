// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { css } from 'lit';

export default css`
  :host {
    display: contents;
  }

  .option {
    width: 100%;
    padding-inline: var(--spacing-md);
    cursor: pointer;
    user-select: none;
    transition: background-color 0.1s ease-in-out;
    min-height: var(--combobox-option-height);
    display: flex;
    align-items: center;
    gap: var(--spacing-sm);
  }

  .option:hover {
    background-color: var(--combobox-option-hover-bg, var(--neutral-background1hover));
  }

  :host(.highlighted) .option {
    outline: 2px solid var(--stroke-focus2);
    outline-offset: -2px;
  }

  .option:has(:focus-visible) {
    outline: 2px solid var(--stroke-focus2);
    outline-offset: -2px;
  }

  .combobox-option-check-icon {
    width: 1.25rem;
    height: 1.25rem;
    flex-shrink: 0;
    visibility: hidden;
    opacity: 0;
    transition: opacity 0.15s ease-in-out;
  }

  :host([aria-selected='true']) .combobox-option-check-icon {
    visibility: visible;
    opacity: 1;
  }

  .option-content {
    flex: 1;
    min-width: 0;
  }

  ::slotted(.combobox-option-checkbox-wrapper) {
    display: grid;
    grid-template-columns: auto 1fr;
  }
`;
