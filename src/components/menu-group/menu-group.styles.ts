// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { css } from 'lit';

export default css`
  :host {
    --menu-group-heading-padding-x: 0.5rem;
    --menu-group-heading-padding-y: var(--spacing-sm);
    --menu-group-heading-size: var(--font-size-base200);
    --menu-group-heading-weight: var(--font-weight-semi-bold);
    --menu-group-heading-line-height: var(--line-height-xs);
    --menu-group-heading-margin: 0 4px;
  }

  .base {
    padding-inline: var(--menu-group-base-padding-x, 0);
    padding-block: var(--menu-group-base-padding-y, 0);
  }

  :host(:not(:last-of-type)) .base {
    margin-block-end: var(--spacing-sm);
  }

  .heading {
    color: var(--neutral-foreground2);
  }
`;
