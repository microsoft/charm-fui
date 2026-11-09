// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { css } from 'lit';

export default css`
  :host {
    display: block;
    font-family: var(--font-family-base);
    max-width: 800px;
  }

  .chain-header {
    align-items: center;
    border-radius: var(--border-radius-md);
    cursor: pointer;
    display: flex;
    transition: background-color 0.2s ease;
    user-select: none;
  }

  .chain-header:focus-visible {
    outline-offset: 2px;
  }

  .header-icon {
    align-items: center;
    display: flex;
    flex-shrink: 0;
    height: 20px;
    justify-content: center;
    margin-inline-end: calc(var(--spacing-xxxl) - 20px);
    width: 20px;
  }

  .header-text {
    color: var(--neutral-foreground2);
    font-size: var(--font-size-base300);
    font-weight: var(--font-weight-semi-bold);
  }

  .caret {
    align-items: center;
    display: flex;
    flex-shrink: 0;
    justify-content: center;
    margin-inline-start: var(--spacing-xs);
  }

  .caret-icon {
    color: var(--neutral-foreground3);
    font-size: var(--font-size-base400);
    transform: rotate(0deg);
    transition: transform 0.2s ease;
  }

  :host([expanded]) .caret-icon {
    transform: rotate(-90deg);
  }

  .current-step {
    color: var(--neutral-foreground3);
    font-size: var(--font-size-base300);
    line-height: var(--line-height-base300);
    max-height: 0;
    opacity: 1;
    overflow: hidden;
    padding-block-start: var(--spacing-sm);
    padding-inline-end: var(--spacing-md);
    padding-inline-start: var(--spacing-xxxl);
    transition:
      opacity 0.2s ease 0.3s,
      max-height 0.3s ease 0.3s;
  }

  .expanded-panel {
    background-color: var(--neutral-background1);
    border-radius: 24px;
    border: 1px solid var(--neutral-stroke2);
    display: flex;
    flex-direction: column;
    gap: var(--spacing-sm);
    margin-top: var(--spacing-s);
    max-height: 0;
    opacity: 0;
    overflow: hidden;
    padding: var(--spacing-md);
    transition:
      opacity 0.2s ease,
      max-height 0.3s ease;
  }

  :host([expanded]) .caret {
    transform: rotate(0deg);
  }

  :host([expanded]) .expanded-panel {
    max-height: 450px;
    opacity: 1;
    overflow: auto;
    transition:
      opacity 0.2s ease 0.2s,
      max-height 0.3s ease 0.2s;
  }

  :host(:not([expanded])) .current-step {
    max-height: 200px;
  }

  :host([expanded]) .current-step {
    max-height: 0;
    opacity: 0;
    overflow: hidden;
    pointer-events: none;
    transition:
      opacity 0.2s ease,
      max-height 0.3s ease;
  }
`;
