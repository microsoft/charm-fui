// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { css } from 'lit';

export default css`
  :host {
    --tooltip-arrow-size: 5px;
    --tooltip-bg-color: var(--neutral-background1);
    --tooltip-border-color: var(--transparent-stroke);
    --tooltip-border-radius: var(--border-radius-md);
    --tooltip-drop-shadow: var(--drop-shadow-2);
    --tooltip-fg-color: var(--neutral-foreground1);
    --tooltip-hide-delay: 0;
    --tooltip-max-width: 20rem;
    --tooltip-padding-x: var(--spacing-xs);
    --tooltip-padding-y: var(--spacing-xs);
    --tooltip-padding: var(--spacing-xs) var(--spacing-md) var(--spacing-xs) var(--spacing-md);
    --tooltip-show-delay: var(--duration-slow);
    --tooltip-transition-in: opacity var(--duration-fast) var(--timing-function-easy-ease);
    --tooltip-transition-out: opacity var(--duration-fast) var(--timing-function-easy-ease);
    --tooltip-arrow-border-color: var(--neutral-foreground-static-inverted);

    color: var(--neutral-foreground1);
    font-size: var(--font-size-base200);
    -webkit-backface-visibility: hidden;
  }

  :host([appearance='inverted']) {
    --tooltip-fg-color: var(--neutral-foreground-inverted);
    --tooltip-bg-color: var(--neutral-background-inverted);
    color: var(--neutral-foreground-inverted);
  }

  .body {
    padding: var(--tooltip-padding);
  }

  .tooltip::part(popup-base) {
    border: var(--default-border-size) var(--default-border-style) transparent;
    filter: var(--tooltip-drop-shadow);
  }

  .tooltip--visible .body {
    padding: var(--tooltip-padding);
    transition: var(--tooltip-transition-out, opacity 150ms ease-in-out);
  }
`;
