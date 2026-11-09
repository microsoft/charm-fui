// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { SystemColors } from '@charm-ux/core';
import { css } from 'lit';

export default css`
  :host {
    --tree-item-padding-inline: unset;
    --tree-item-padding-block: unset;
    --tree-item-border-radius: var(--border-radius-md);
    --tree-item-chevron-color: var(--neutral-foreground3);
    --tree-item-secondary-color: var(--neutral-foreground2);
    --tree-item-tertiary-color: var(--neutral-foreground3);

    display: block;
    outline: none;
  }

  /* Persona baseline: no subtext => 40px */
  :host([layout='persona']) {
    --tree-item-height: 40px;
  }

  .tree-item-container {
    display: flex;
    align-items: center;
    min-height: var(--tree-item-height);
    padding: var(--tree-item-padding-block) var(--tree-item-padding-inline);
    border-radius: var(--tree-item-border-radius);
    background-color: var(--tree-item-background-color);
    color: var(--tree-item-text-color);
    gap: var(--tree-item-content-gap);
    cursor: pointer;
    outline: none;
    position: relative;
  }

  .tree-item-container:hover {
    background-color: var(--tree-item-background-color-hover);
    color: var(--tree-item-text-color-hover);
  }

  .tree-item-container:active {
    background-color: var(--tree-item-background-color-active);
    color: var(--tree-item-text-color-active);
  }

  .tree-item-container:focus-visible {
    outline: var(--focus-outline);
    outline-offset: var(--focus-outline-offset);
  }

  .tree-item-container--disabled {
    background-color: var(--subtle-background);
    color: var(--neutral-foreground-disabled);
    /* Ensure inner elements use disabled colors */
    --tree-item-text-color: var(--neutral-foreground-disabled);
    --tree-item-chevron-color: var(--neutral-foreground-disabled);
    cursor: default;
    pointer-events: none;
  }

  /* Indentation styling */
  .tree-item-container {
    padding-inline-start: calc(var(--tree-indentation) * var(--tree-item-level, 0));
  }

  /* Chevron */
  .tree-item-chevron,
  .tree-item-chevron-spacer {
    display: flex;
    align-items: center;
    justify-content: center;
    width: var(--spacing-xxl);
    height: var(--spacing-xxl);
    flex-shrink: 0;
    color: var(--tree-item-chevron-color);
  }

  /* Spinner placeholder uses the same sizing to prevent layout shift */
  .tree-item-spinner {
    display: flex;
    align-items: center;
    justify-content: center;
    width: var(--spacing-xxl);
    height: var(--spacing-xxl);
    flex-shrink: 0;
  }

  :host([layout='persona']) .tree-item-chevron,
  :host([layout='persona']) .tree-item-chevron-spacer {
    width: 18px;
    height: 18px;
  }

  :host([layout='persona']) .tree-item-spinner {
    width: 18px;
    height: 18px;
  }

  .tree-item-spinner fui-spinner::part(spinner-base),
  .tree-item-spinner cui-spinner::part(spinner-base) {
    gap: 0;
  }

  .tree-item-spinner fui-spinner::part(spinner-container),
  .tree-item-spinner cui-spinner::part(spinner-container) {
    width: 18px;
    height: 18px;
  }

  .tree-item-chevron {
    background: none;
    border: none;
    padding: 0;
    cursor: pointer;
    border-radius: var(--border-radius-sm);
  }

  .tree-item-container:hover .tree-item-chevron {
    background-color: transparent;
  }

  .tree-item-chevron:active {
    background-color: var(--neutral-background1pressed);
  }

  .tree-item-chevron:focus-visible {
    outline: var(--focus-outline);
    outline-offset: var(--focus-outline-offset);
  }

  .tree-item-container--disabled .tree-item-chevron {
    pointer-events: none;
  }

  /* Selection control */
  .tree-item-select {
    flex-shrink: 0;
    width: auto !important; /* Override form-control width: 100% */
  }

  .tree-item-select::part(checkbox-base),
  .tree-item-select::part(radio-base) {
    width: auto;
    min-width: auto;
  }

  /* Adjust form-control input specifically for tree items */
  .tree-item-select .form-control-input {
    width: var(--spacing-xxl) !important; /* Same size as chevron */
    min-width: var(--spacing-xxl);
    height: var(--spacing-xxl);
  }

  :host([layout='persona']) .tree-item-select .form-control-input {
    width: 18px !important;
    min-width: 18px;
    height: 18px;
  }

  /* Unread indicator */
  .tree-item-unread-indicator {
    display: flex;
    align-items: center;
    justify-content: center;
    width: var(--spacing-xxl);
    height: var(--spacing-xxl);
    flex-shrink: 0;
  }

  :host([layout='persona']) .tree-item-unread-indicator {
    width: 18px;
    height: 18px;
  }

  /* Content */
  .tree-item-content {
    display: flex;
    align-items: center;
    flex: 1;
    gap: var(--tree-item-content-gap);
    min-height: var(--spacing-xxl);
    min-width: 0; /* Prevent flex item from growing beyond container */
  }

  .tree-item-before,
  .tree-item-after {
    display: flex;
    align-items: center;
    gap: var(--tree-item-content-gap);
  }

  .tree-item-main {
    display: inline-flex;
    align-items: center;
    gap: var(--tree-item-content-gap);
    max-width: 100%;
  }

  .tree-item-text {
    display: flex;
    flex-direction: column;
    font: var(--tree-item-text-font);
    color: var(--tree-item-text-color);
    padding: 0 var(--tree-item-content-gap);
  }

  .tree-item-secondary-text {
    font: var(--tree-item-secondary-font);
    color: var(--tree-item-secondary-color);
    margin-top: var(--spacing-xxs);
  }

  .tree-item-tertiary-text {
    font: var(--tree-item-tertiary-font);
    color: var(--tree-item-tertiary-color);
    font-size: var(--font-size-base200);
  }

  /* Unread styles */
  :host([unread]) .tree-item-text {
    font-weight: 600;
  }

  :host([unread]) .tree-item-secondary-text {
    font-weight: 600;
  }

  .tree-item-end-container {
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    gap: var(--spacing-xxs);
    margin-inline-start: auto;
    padding-inline-end: var(--spacing-sm);
  }

  .tree-item-end {
    display: flex;
    align-items: center;
    gap: var(--tree-item-content-gap);
  }

  /* Children */
  .tree-item-children {
    margin-top: var(--tree-vertical-spacing);
  }

  .tree-item-children ::slotted(fui-tree-item),
  .tree-item-children ::slotted(cui-tree-item) {
    margin-bottom: var(--tree-vertical-spacing);
  }

  .tree-item-children ::slotted(fui-tree-item:last-child),
  .tree-item-children ::slotted(cui-tree-item:last-child) {
    margin-bottom: 0;
  }

  /* Hide children when not open */
  :host(:not([open])) .tree-item-children {
    display: none;
  }

  /* High contrast */
  @media screen and (forced-colors: active) {
    .tree-item-container:hover {
      /* stylelint-disable-next-line property-no-unknown -- forced-color-adjust is a valid CSS property for high contrast mode */
      forced-color-adjust: none;
      background-color: ${SystemColors.Highlight};
      --tree-item-text-color: ${SystemColors.HighlightText};
      --tree-item-chevron-color: ${SystemColors.HighlightText};
      --tree-item-secondary-color: ${SystemColors.HighlightText};
    }

    .tree-item-container:hover .tree-item-chevron {
      background-color: transparent;
    }
  }

  /* Disabled styling inherited from parent tree */
  :host-context(fui-tree[disabled]),
  :host-context(cui-tree[disabled]) {
    --tree-item-text-color: var(--neutral-foreground-disabled);
    --tree-item-chevron-color: var(--neutral-foreground-disabled);
  }
  :host-context(fui-tree[disabled]) .tree-item-container,
  :host-context(fui-tree[disabled]) .tree-item-chevron,
  :host-context(cui-tree[disabled]) .tree-item-container,
  :host-context(cui-tree[disabled]) .tree-item-chevron {
    pointer-events: none;
    cursor: default;
  }
`;
