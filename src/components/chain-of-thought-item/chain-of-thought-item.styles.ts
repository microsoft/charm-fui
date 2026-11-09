// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { css } from 'lit';

export default css`
  :host {
    display: block;
    font-family: var(--font-family-base);
  }

  .item-header {
    align-items: center;
    display: flex;
  }

  .item-header-icon {
    align-items: center;
    display: flex;
    flex-shrink: 0;
    height: 24px;
    justify-content: center;
    margin-inline-end: calc(var(--spacing-xxxl) - 24px);
    width: 24px;
  }

  .item-header-icon [icon] {
    color: var(--neutral-foreground3);
    height: 24px;
    width: 24px;
  }

  .item-header-text {
    color: var(--neutral-foreground1);
    font-size: var(--font-size-base300);
    font-weight: var(--font-weight-semi-bold);
  }

  .item-content {
    color: var(--neutral-foreground2);
    font-size: var(--font-size-base300);
    line-height: var(--line-height-base300);
    margin-block-end: var(--spacing-sm);
    margin-inline-start: var(--spacing-xxxl);
  }

  .item-interstitial-container {
    align-items: flex-start;
    background-color: var(--neutral-background3);
    border-radius: var(--border-radius-lg);
    display: flex;
    gap: var(--spacing-sm);
    margin-block-start: var(--spacing-sm);
    margin-inline-start: var(--spacing-xxxl);
    max-width: fit-content;
    padding-block: var(--spacing-xs);
    padding-inline-end: var(--spacing-sm);
    padding-inline-start: var(--spacing-xs);
  }

  .item-interstitial-icon {
    align-items: center;
    display: flex;
    flex-shrink: 0;
    justify-content: center;
    margin-block-start: 1px;
  }

  .item-interstitial-icon [icon] {
    color: var(--neutral-foreground3);
    height: 16px;
    width: 16px;
  }

  .item-interstitial-text {
    color: var(--neutral-foreground3);
    flex: 1;
    font-size: var(--font-size-base200);
    line-height: var(--line-height-base300);
  }
`;
