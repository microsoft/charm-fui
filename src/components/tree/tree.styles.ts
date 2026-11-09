// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { css } from 'lit';

export default css`
  :host {
    --tree-vertical-spacing: var(--spacing-xxs);
    --tree-indentation: var(--spacing-xxl);
    --tree-background-color: transparent;

    display: block;
    background-color: var(--tree-background-color);
  }

  @media (max-width: 25em) {
    :host {
      --tree-indentation: var(--spacing-sm);
    }
  }

  .tree > ::slotted(fui-tree-item:not(:last-child)),
  .tree > ::slotted(cui-tree-item:not(:last-child)) {
    margin-block-end: var(--tree-vertical-spacing);
  }

  :host([size='small']) {
    --tree-indentation: var(--spacing-md);
  }

  :host([disabled]) {
    pointer-events: none;
  }
`;
