// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { css } from 'lit';

export default css`
  :host {
    --form-control-border-radius: var(--border-radius-circular);
    --form-control-label-fg-color: var(--neutral-foreground3);
    --form-control-label-gap: var(--spacing-md);
    --form-control-padding-x: var(--spacing-s-nudge);
    --form-control-padding-y: var(--spacing-s-nudge);
    --form-control-help-text-fg-color: var(--neutral-foreground3);
    --form-control-help-text-font-size: var(--font-size-base200);

    --radio-bg-color: var(--compound-brand-stroke);
    --radio-border-color: var(--neutral-stroke-accessible);
    --radio-checked-border-color: var(--compound-brand-stroke);

    --radio-disabled-bg-color: var(--neutral-foreground-disabled);
    --radio-disabled-border-color: var(--neutral-stroke-disabled);
    --radio-label-disabled-color: var(--neutral-foreground-disabled);

    --radio-hover-bg-color: var(--compound-brand-foreground1hover);
    --radio-hover-border-color-checked: var(--compound-brand-stroke-hover);
    --radio-hover-border-color-unchecked: var(--neutral-stroke-accessible-hover);

    --radio-active-border-color-checked: var(--compound-brand-stroke-pressed);
    --radio-active-border-color-unchecked: var(--neutral-stroke-accessible-pressed);

    --radio-label-checked-fg-color: var(--neutral-foreground1);
    --radio-label-checked-hover-fg-color: var(--neutral-foreground1);
    --radio-label-unchecked-hover-fg-color: var(--compound-brand-foreground2);
    --radio-label-active-fg-color: var(--neutral-foreground3);

    --radio-indicator-size: 10px;
    --radio-control-size: 16px;
  }
`;
