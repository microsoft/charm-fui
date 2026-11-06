// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { css } from 'lit';

export default css`
  :host {
    --nav-heading-color: inherit;
    --nav-heading-font-size: inherit;
    --nav-heading-font-weight: inherit;
    --nav-heading-line-height: inherit;
    font-family: var(--font-family-base);
  }

  .label {
    color: var(--nav-heading-color, var(--neutral-foreground2));
    font-size: var(--nav-heading-font-size, var(--font-size-base200));
    font-weight: var(--nav-heading-font-weight, var(--font-weight-semi-bold));
    line-height: var(--nav-heading-line-height, var(--line-height-sm));
    margin: var(--spacing-sm) var(--spacing-m-nudge);
  }
`;
