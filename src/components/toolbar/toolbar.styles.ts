// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { css } from 'lit';

export default css`
  :host {
    --toolbar-group-gap: inherit;
    --toolbar-padding-x: inherit;
    --toolbar-padding-y: inherit;
    --toolbar-bg-color: inherit;
    --toolbar-fg-color: inherit;
    --toolbar-divider-color: inherit;
    --toolbar-divider-height: inherit;
    --toolbar-button-pressed-bg-color: inherit;
    --toolbar-button-pressed-fg-color: inherit;
    --toolbar-transition-in: inherit;
    --toolbar-transition-out: inherit;
    --button-icon-size: 20px;
    --button-border-size: 0;
    --fui-button-fg-color: var(--toolbar-fg-color, var(--neutral-foreground3));
    --button-group-gap: var(--toolbar-group-gap, 0);
    --fui-button-content-gap: 0;
    --fui-button-icon-padding-x: 5px;
    --fui-button-icon-padding-y: 5px;
    --fui-button-pressed-fg-color: var(--toolbar-button-pressed-fg-color, var(--compound-brand-foreground1));
    --fui-button-pressed-bg-color: var(--toolbar-button-pressed-bg-color, var(--button-bg-color));
    --overflow-collapsing-container-display: inline-flex;
    --fui-divider-border: 1px solid var(--toolbar-divider-color, var(--default-border-color));
    --divider-padding: 0 12px;
    --divider-vertical-min-height: var(--toolbar-divider-height, 20px);
    --popup-transition-in: var(--toolbar-transition-in, 0.2s ease-in);
    --popup-transition-out: var(--toolbar-transition-out, 0.2s ease-out);
    width: auto;
  }

  .button-group {
    background-color: var(--toolbar-bg-color, var(--neutral-background1));
    border-radius: var(--border-radius-md);
    display: flex;
    flex-wrap: nowrap;
    padding: var(--toolbar-padding-y, var(--spacing-xs)) var(--toolbar-padding-x, var(--spacing-sm));
    justify-content: space-between;
  }

  :host([size='small']) {
    --toolbar-padding-x: var(--spacing-xs);
    --toolbar-padding-y: 0;
  }

  :host([size='large']) {
    --toolbar-padding-x: var(--spacing-xl);
    --toolbar-padding-y: var(--spacing-sm);
  }

  :host([size='large']) .button-group {
    box-shadow: inset 0 -1px 0 var(--default-border-color);
    border-radius: 0;
  }

  :host(:not([vertical])) .main {
    display: flex;
    align-items: center;
    min-width: 0;
  }

  :host(:not([vertical])[has-overflow]) .main {
    flex: 1;
  }

  :host(:not([vertical])) .content {
    display: flex;
    flex-shrink: 0;
  }

  :host(:not([vertical])) ::slotted([button-group]) {
    display: inline-flex;
  }

  :host(:not([vertical])) {
    width: 100%;
  }

  :host([vertical]) {
    --toolbar-padding-x: 0;
    --toolbar-padding-y: 0;
    --divider-padding: 12px 6px;
  }

  :host([vertical]) .button-group {
    height: 100%;
  }

  :host([vertical]) ::slotted([button-group]) {
    display: block;
  }

  :host([floating]) {
    --pop-over-padding: 0;
    --pop-over-width: 100%;
    --toolbar-padding-x: 0;
    --toolbar-padding-y: 0;
  }

  @media (prefers-contrast: more) {
    :host {
      --toolbar-bg-color: black;
      --toolbar-divider-color: var(--color-neutral-88);
      --fui-button-fg-color: white;
      --fui-button-pressed-fg-color: black;
      --fui-button-pressed-bg-color: var(--color-highlight-1);
      --fui-button-hover-bg-color: var(--color-highlight-1);
      --fui-button-hover-fg-color: black;
    }
    .button-group {
      box-shadow: 0 0 0 1px #ffff;
    }
  }
`;
