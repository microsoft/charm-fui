// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { css } from 'lit';

export default css`
  :host {
    --form-control-label-font-size: var(--font-size-base200);
    --form-control-label-font-weight: var(--font-weight-regular);
    --progress-bar-animation: indeterminate 3s infinite linear;
    --progress-bar-height: 2px;
    --progress-bar-icon-color: var(--neutral-foreground3);
    --progress-bar-indicator-color: var(--compound-brand-background);
    --form-control-label-color: var(--neutral-foreground3);
    --progress-bar-track-color: var(--neutral-background6);
  }

  :host([thickness='large']) {
    --progress-bar-height: 4px;
  }

  :host([shape='square']) {
    --progress-bar-border-radius: var(--border-radius-none);
  }

  :host([color='error']) {
    --progress-bar-indicator-color: var(--color-danger-primary);
    --form-control-label-color: var(--color-danger-tint-10);
    --progress-bar-icon-color: var(--color-danger-primary);
  }

  :host([color='warning']) {
    --progress-bar-indicator-color: var(--color-danger-tint-10);
    --progress-bar-icon-color: var(--color-danger-tint-20);
  }

  :host([color='success']) {
    --progress-bar-indicator-color: var(--color-success-shade-10);
    --progress-bar-icon-color: var(--color-success-shade-20);
  }

  :host([indeterminate]) {
    --progress-bar-indicator-color: linear-gradient(
      to right,
      transparent 0%,
      var(--compound-brand-background) 50%,
      transparent 100%
    );
  }

  @keyframes indeterminate {
    0% {
      inset-inline-start: -50%;
      width: 33%;
    }
    100% {
      inset-inline-start: 100%;
      width: 33%;
    }
  }
`;
