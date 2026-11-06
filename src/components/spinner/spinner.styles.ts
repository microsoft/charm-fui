// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { css } from 'lit';

export default css`
  :host {
    --spinner-indicator-color: var(--brand-stroke1);
    --spinner-label-color: var(--neutral-foreground1);
    --spinner-label-font-size: var(--font-size-base400);
    --spinner-label-font-weight: var(--font-weight-semi-bold);
    --spinner-ring-size: 32px;
    --spinner-gap: var(--spacing-sm);
    --spinner-track-color: var(--brand-stroke2, #b4d6fa);
    --spinner-track-width: var(--border-width-thicker);
    --spinner-image-animation: spin-image 1.5s linear infinite;
    --spinner-indicator-animation: spin-indicator 1.5s linear infinite;
    --spinner-stroke-dasharray: calc(var(--spinner-ring-size) / 3.2), 140;
    --spinner-stroke-dashoffset: calc(var(--spinner-ring-size) / 0.355);
    font-family: var(--font-family-base);
  }

  :host([indeterminate]) .spinner-indicator {
    transform: rotate(-45deg);
  }

  :host([appearance='inverted']) {
    --spinner-indicator-color: white;
    --spinner-label-color: white;
  }

  :host([size='extra-tiny']),
  :host([size='tiny']),
  :host([size='extra-small']),
  :host([size='small']) {
    --spinner-label-font-size: var(--font-size-base300);
    --spinner-label-font-weight: var(--font-weight-regular);
  }

  :host([size='extra-tiny']) {
    --spinner-ring-size: 16px;
  }

  :host([size='tiny']) {
    --spinner-ring-size: 20px;
  }

  :host([size='extra-small']) {
    --spinner-ring-size: 24px;
  }

  :host([size='small']) {
    --spinner-ring-size: 28px;
  }

  :host([size='large']) {
    --spinner-ring-size: 36px;
  }

  :host([size='extra-large']) {
    --spinner-ring-size: 40px;
  }

  :host([size='huge']) {
    --spinner-ring-size: 44px;
    --spinner-label-font-size: var(--font-size-base500);
  }

  .spinner {
    display: flex;
  }

  @keyframes spin-indicator {
    0% {
      stroke-dasharray: var(--spinner-stroke-dasharray);
      stroke-dashoffset: 0;
    }
    25% {
      stroke-dasharray: calc(var(--spinner-ring-size) * 0.9375), 140;
      stroke-dashoffset: calc(var(--spinner-ring-size) * -0.9375);
    }
    50% {
      stroke-dasharray: calc(var(--spinner-ring-size) * 2.875), 140;
      stroke-dashoffset: calc(var(--spinner-ring-size) * -1.875);
    }
    75% {
      stroke-dasharray: calc(var(--spinner-ring-size) * 0.9), 140;
      stroke-dashoffset: calc(var(--spinner-ring-size) * -2.4);
    }
    100% {
      stroke-dasharray: var(--spinner-stroke-dasharray);
      stroke-dashoffset: calc(var(--spinner-ring-size) * -2.8);
    }
  }
`;
