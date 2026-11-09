// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { css } from 'lit';

export default css`
  :host {
    --carousel-item-border-radius: var(--border-radius-xl);
    --carousel-item-shadow: var(--shadow-2);
    border-radius: var(--carousel-item-border-radius);
    box-shadow: var(--carousel-item-shadow);
    display: block;
    height: var(--carousel-height, 450px);
    overflow: hidden;
  }

  [part='content'] {
    display: contents;
  }
`;
