// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { css } from 'lit';

export default css`
  :host {
    --menu-bg-color: var(--neutral-background1);
    --menu-border-radius: var(--border-radius-md);
    --menu-border-style: none;
    --menu-min-width: fit-content;
    --menu-max-width: 300px;
    --menu-popup-padding: var(--spacing-xs);
    --menu-shadow: var(--shadow-16);
    --popup-padding: 0 var(--spacing-xs);
    --popup-z-index: 1;
  }

  :host(.submenu) .popup::part(popup-base) {
    margin-inline-start: var(--spacing-xs);
  }
`;
