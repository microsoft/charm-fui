// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { css } from 'lit';

export default css`
  :host {
    --fui-divider-border: inherit;
    color: var(--neutral-foreground2);
    --divider-border: var(--fui-divider-border, 1px solid var(--neutral-foreground2));
    --divider-text-gap: 12px;
    --divider-text-offset: 2%;
    --divider-padding: inherit;
    padding: var(--divider-padding);
  }

  :host([appearance='subtle']) {
    --divider-border: 1px solid var(--neutral-stroke3);
  }

  :host([appearance='brand']) {
    color: var(--brand-foreground1);
    --divider-border: 1px solid var(--brand-foreground1);
  }

  :host([appearance='strong']) {
    --divider-border: 1px solid var(--neutral-stroke1);
  }
`;
