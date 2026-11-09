// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { css } from 'lit';

export default css`
  input[type='search']::-webkit-search-cancel-button {
    -webkit-appearance: none;
    appearance: none;
  }

  ::slotted([icon]),
  .search-icon,
  .clear-control .dismiss-icon {
    font-size: var(--font-size-base500);
    color: var(--neutral-foreground1);
  }

  .form-control-input:hover {
    background-color: var(--form-control-bg-color);
  }

  .end-container {
    display: none;
  }

  .form-control-input:focus-within .end-container {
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

  :host([size='small']) ::slotted([icon]),
  :host([size='small']) .search-icon,
  :host([size='small']) .clear-control .dismiss-icon,
  :host([size='small']) .form-control-base-input {
    font-size: var(--font-size-base400);
  }

  :host([size='small']) .form-control-base-input {
    font-size: var(--font-size-base200);
  }

  :host([size='large']) ::slotted([icon]),
  :host([size='large']) .search-icon,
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
`;
