// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { css } from 'lit';

export default css`
  :host {
    --skeleton-bg-color: var(--neutral-stencil1);
    --skeleton-sheen-color: var(--neutral-stencil2);
  }

  :host([appearance='translucent']) {
    --skeleton-bg-color: var(--neutral-stencil1Alpha);
    --skeleton-sheen-color: var(--neutral-stencil2alpha);
  }
`;
