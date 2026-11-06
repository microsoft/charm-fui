// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { css } from 'lit';

export default css`
  :host {
    --nav-background-color: inherit;
    --nav-item-gap: var(--spacing-s-nudge);
    --nav-border-radius: var(--border-radius-xl);
    --nav-padding: var(--spacing-xs);
    --pip-color: var(--neutral-foreground-disabled);
    --pip-active-color: var(--neutral-foreground1);
    --thumbnail-size: 40px;
    --thumbnail-active-size: 48px;
    --thumbnail-border-radius: var(--border-radius-sm);
    --token-active-background: var(--color-brand-70);
  }
  .nav-container {
    background-color: var(--nav-background-color, transparent);
    border-radius: var(--nav-border-radius);
    display: flex;
    gap: var(--nav-item-gap);
    align-items: center;
    justify-content: center;
    padding: var(--nav-padding);
    width: 100%;
  }

  .pip {
    background-color: var(--pip-color);
    border-radius: var(--border-radius-lg);
    width: var(--spacing-s-nudge);
    height: var(--spacing-s-nudge);
  }

  .pip-active {
    background-color: var(--pip-active-color);
    width: var(--spacing-md);
  }

  .token {
    display: flex;
    align-items: center;
    justify-content: center;
    line-height: 1;
    width: var(--spacing-xl);
    height: var(--spacing-xl);
    box-sizing: border-box; /* keep the circle the same size */
    padding-inline-start: 0.075em;
  }

  .token.active {
    background-color: var(--token-active-background);
    color: var(--neutral-foreground-inverted);
    border-radius: var(--border-radius-circular);
  }

  :host([nav-type='select']) [input]::part(input-base) {
    display: block;
  }

  :host([nav-type='select']) [input]::part(input-control) {
    padding: var(--spacing-none) var(--spacing-s-nudge);
    width: var(--spacing-xxxl);
  }

  :host([nav-type='pips-large']) .pip {
    width: var(--spacing-xxxl);
  }

  :host([nav-type='pips-large']) .pip-active {
    background-color: var(--token-active-background);
  }

  :host([nav-type='pips-compact']),
  :host([nav-type='number']),
  :host([nav-type='letter']) {
    --nav-item-gap: var(--spacing-xs);
  }

  :host([nav-type='pips-large']) {
    --nav-item-gap: var(--spacing-sm);
  }

  :host([nav-type='pips-compact']) .pip {
    height: var(--spacing-xs);
    width: var(--spacing-xs);
    border-radius: var(--border-radius-md);
  }

  :host([nav-type='pips-compact']) .pip-adjacent {
    height: var(--spacing-s-nudge);
    width: var(--spacing-s-nudge);
    border-radius: var(--border-radius-lg);
  }

  :host([nav-type='pips-compact']) .pip-active {
    height: var(--spacing-s-nudge);
    width: var(--spacing-md);
  }

  .thumbnail {
    overflow: hidden;
    border-radius: var(--thumbnail-border-radius);
    width: var(--thumbnail-size);
    height: var(--thumbnail-size);
  }

  .thumbnail-active {
    width: var(--thumbnail-active-size);
    height: var(--thumbnail-active-size);
  }

  .thumbnail img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  }

  .nav-item {
    cursor: pointer;
  }

  .nav-item:focus-visible {
    outline: var(--focus-outline, var(--spacing-xxs) solid var(--stroke-focus2));
    outline-offset: var(--spacing-xxs);
    border-radius: var(--border-radius-md);
  }

  @media (forced-colors: active) {
    :host {
      forced-color-adjust: none;
      --pip-color: color-mix(in srgb, var(--warning-background1) 30%, transparent);
      --pip-active-color: var(--warning-background1);
    }
  }
`;
