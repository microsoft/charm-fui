// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { css } from 'lit';

export default css`
  :host {
    --checkbox-active-bg-color-checked: var(--compound-brand-background-pressed);
    --checkbox-active-border-color-checked: var(--compound-brand-background-pressed);
    --checkbox-active-border-color-unchecked: var(--neutral-stroke-accessible-pressed);
    --checkbox-active-fg-color: var(--neutral-foreground1);
    --checkbox-bg-color-checked: var(--compound-brand-background);
    --checkbox-bg-color: var(--compound-brand-background);
    --checkbox-border-color-checked: var(--checkbox-bg-color-checked);
    --checkbox-disabled-border-color: var(--neutral-foreground-disabled);
    --checkbox-disabled-fg-color: var(--neutral-foreground-disabled);
    --checkbox-fg-color-checked: var(--neutral-foreground1);
    --checkbox-fg-color: var(--neutral-foreground3);
    --checkbox-hover-bg-color-checked: var(--compound-brand-background-hover);
    --checkbox-hover-border-color-checked: var(--compound-brand-background-hover);
    --checkbox-hover-border-color-unchecked: var(--neutral-stroke-accessible-hover);
    --checkbox-hover-fg-color: var(--neutral-foreground2);
    --checkbox-icon-size: 14px;
    --form-control-border: var(--border-width-thin) solid var(--neutral-stroke-accessible);
    --form-control-input-height: auto;
    --form-control-label-gap: var(--spacing-md);

    font-family: var(--font-family-base);
  }

  :host([shape='circular']) {
    --checkbox-border-radius: 50%;
  }

  :host([size='large']) {
    --checkbox-size: 20px;
  }

  .control,
  .label {
    margin: 0;
  }

  :host([label-position='before']) .control-label-wrapper {
    flex-direction: row-reverse;
  }

  .form-control-label {
    margin-block-end: 0;
  }
`;
