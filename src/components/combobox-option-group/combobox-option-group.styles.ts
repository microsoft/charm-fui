// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { css } from 'lit';

export default css`
  :host {
    display: contents;
  }

  .option-group {
    display: contents;
  }

  .option-group-label {
    padding: var(--spacing-xs) var(--spacing-sm);
    font-weight: 600;
    font-size: 0.75rem;
    color: var(--neutral-foreground3);
    text-transform: uppercase;
    letter-spacing: 0.5px;
  }
`;
