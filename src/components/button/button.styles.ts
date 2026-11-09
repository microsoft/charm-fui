// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { css } from 'lit';

export default css`
  :host {
    --button-border-radius: var(--border-radius-md);
    --button-border-size: var(--border-width-thin);
    --button-border-style: solid;
    --button-font-weight: var(--font-weight-semi-bold);
    --button-padding-x: var(--spacing-md);
    --button-padding-y: 5px;
    --fui-button-icon-padding-x: inherit;
    --fui-button-icon-padding-y: inherit;
    --fui-button-fg-color: inherit;
    --fui-button-hover-bg-color: inherit;
    --fui-button-hover-fg-color: inherit;
    --fui-button-pressed-bg-color: inherit;
    --fui-button-pressed-fg-color: inherit;
    --fui-button-content-gap: inherit;
    --button-icon-padding-x: var(--fui-button-icon-padding-x, 5px);
    --button-icon-padding-y: var(--fui-button-icon-padding-y, 5px);
    --button-content-gap: var(--fui-button-content-gap, var(--spacing-s-nudge));
    --button-subtext-fg-color: var(--neutral-foreground2);
    --button-subtext-font-size: var(--font-size-base200);

    /** Rest */
    --button-bg-color: var(--neutral-background1);
    --button-border-color: var(--neutral-stroke1);
    --button-fg-color: var(--neutral-foreground1);

    /* Toggle Button  */
    --button-pressed-bg-color: var(--fui-button-pressed-bg-color, var(--neutral-background1selected));
    --button-pressed-border: 1px solid var(--neutral-stroke1);
    --button-pressed-fg-color: var(--fui-button-pressed-fg-color, var(--neutral-foreground1selected));

    /** Disabled */
    --button-disabled-bg-color: var(--neutral-background-disabled);
    --button-disabled-border-color: var(--neutral-stroke-disabled);
    --button-disabled-fg-color: var(--neutral-foreground-disabled);

    /** Hover */
    --button-hover-bg-color: var(--neutral-background1hover);
    --button-hover-border-color: var(--neutral-stroke1hover);
    --button-hover-fg-color: var(--neutral-foreground1hover);

    /** Focus */
    --button-focus-bg-color: var(--neutral-background1);
    --button-focus-border-color: var(--neutral-stroke1);
    --button-focus-fg-color: var(--neutral-foreground1);

    /** Active */
    --button-active-bg-color: var(--neutral-background1pressed);
    --button-active-border-color: var(--neutral-stroke1pressed);
    --button-active-fg-color: var(--neutral-foreground1pressed);

    font-family: var(--font-family-base);
  }

  .control {
    transition-duration: var(--duration-faster);
    transition-property: background, border, color;
    transition-timing-function: var(--timing-function-easy-ease);
    font-size: var(--font-size-base300);
    white-space: normal;
  }

  :host([size='small']) {
    --button-border-radius: 3px;
    --fui-button-content-gap: var(--spacing-xs);
    --button-font-weight: var(--font-weight-regular);
    --button-padding-x: var(--spacing-sm);
    --button-padding-y: 3px;
    --button-icon-padding-x: var(--spacing-xs);
    --button-icon-padding-y: var(--spacing-xs);
    --button-icon-size: 14px;
  }

  :host([size='medium']) {
    --button-icon-size: 20px;
  }

  :host([size='large']) {
    --button-border-radius: var(--border-radius-md);
    --button-font-weight: var(--font-weight-semi-bold);
    --button-padding-x: var(--spacing-lg);
    --button-padding-y: 7px;
    --button-icon-padding-x: 7px;
    --button-icon-padding-y: 7px;
    --button-icon-size: 24px;
    font-size: var(--font-size-base400);
  }

  :host([size='small']) .control {
    font-size: var(--font-size-base200);
    line-height: 16px;
  }

  :host([size='medium']) .control {
    line-height: 20px;
  }

  :host([size='large']) .control {
    font-size: var(--font-size-base400);
    line-height: 24px;
  }

  :host([shape='square']) {
    --button-border-radius: var(--border-radius-none);
  }

  :host([shape='circular']) {
    --button-border-radius: var(--border-radius-circular);
  }

  :host([iconOnly]) {
    --button-padding-x: 5px;
  }

  :host([appearance='primary']) {
    /** Rest */
    --button-bg-color: var(--brand-background);
    --button-border-color: transparent;
    --button-fg-color: var(--neutral-foreground-on-brand);

    /* Toggle Button  */
    --button-pressed-bg-color: var(--fui-button-pressed-bg-color, var(--brand-background-selected));
    --button-pressed-border: 1px solid transparent;
    --button-pressed-fg-color: var(--fui-button-pressed-fg-color, var(--neutral-foreground-on-brand));

    /** Disabled */
    --button-disabled-bg-color: var(--neutral-background-disabled);
    --button-disabled-border-color: transparent;
    --button-disabled-fg-color: var(--neutral-foreground-disabled);

    /** Hover */
    --button-hover-bg-color: var(--brand-background-hover);
    --button-hover-border-color: transparent;
    --button-hover-fg-color: var(--neutral-foreground-on-brand);

    /** Focus */
    --button-focus-bg-color: var(--brand-background);
    --button-focus-border-color: transparent;
    --button-focus-fg-color: var(--neutral-foreground-on-brand);
    --button-focus-shadow:
      var(--shadow-2), 0 0 0 1px var(--border-width-thin) var(--stroke-focus2) inset,
      0 0 0 var(--border-width-thick) var(--border-width-thick) var(--neutral-foreground-on-brand) inset;

    /** Active */
    --button-active-bg-color: var(--brand-background-pressed);
    --button-active-border-color: transparent;
    --button-active-fg-color: var(--neutral-foreground-on-brand);
  }

  :host([appearance='outline']) {
    /** Rest */
    --button-bg-color: var(--transparent-background);

    /* Toggle Button  */
    --button-pressed-bg-color: var(--fui-button-pressed-bg-color, var(--transparent-background-selected));
    --button-pressed-border: var(--border-width-thicker) solid var(--neutral-stroke1);
    --button-pressed-fg-color: var(--fui-button-pressed-fg-color, var(--neutral-foreground1selected));

    /** Disabled */
    --button-disabled-bg-color: transparent;
    --button-disabled-border-color: var(--neutral-stroke-disabled);
    --button-disabled-fg-color: var(--neutral-foreground-disabled);

    /** Hover */
    --button-hover-bg-color: var(--transparent-background-hover);

    /** Active */
    --button-active-bg-color: var(--transparent-background-pressed);
  }

  :host([appearance='subtle']) {
    /** Rest */
    --button-bg-color: var(--subtle-background);
    --button-border-color: transparent;
    --button-fg-color: var(--fui-button-fg-color, var(--neutral-foreground2));

    /* Toggle Button  */
    --button-pressed-bg-color: var(--fui-button-pressed-bg-color, var(--subtle-background-selected));
    --button-pressed-border: 1px solid transparent;
    --button-pressed-fg-color: var(--fui-button-pressed-fg-color, var(--neutral-foreground2selected));

    /** Disabled */
    --button-disabled-bg-color: transparent;
    --button-disabled-border-color: transparent;
    --button-disabled-fg-color: var(--neutral-foreground-disabled);

    /** Hover */
    --button-hover-bg-color: var(--fui-button-hover-bg-color, var(--subtle-background-hover));
    --button-hover-border-color: transparent;
    --button-hover-fg-color: var(--fui-button-hover-fg-color, var(--neutral-foreground2hover));

    /** Focus */
    --button-focus-bg-color: var(--subtle-background);
    --button-focus-border-color: transparent;
    --button-focus-fg-color: var(--neutral-foreground2);

    /** Active */
    --button-active-bg-color: var(--subtle-background-pressed);
    --button-active-border-color: transparent;
    --button-active-fg-color: var(--neutral-foreground2pressed);
  }

  :host([appearance='transparent']) {
    /** Rest */
    --button-bg-color: var(--transparent-background);
    --button-border-color: transparent;
    --button-fg-color: var(--neutral-foreground2);

    /* Toggle Button  */
    --button-pressed-bg-color: var(--fui-button-pressed-bg-color, var(--transparent-background-selected));
    --button-pressed-border: 1px solid transparent;
    --button-pressed-fg-color: var(--fui-button-pressed-fg-color, var(--neutral-foreground2brand-selected));

    /** Disabled */
    --button-disabled-bg-color: transparent;
    --button-disabled-border-color: transparent;
    --button-disabled-fg-color: var(--neutral-foreground-disabled);

    /** Hover */
    --button-hover-bg-color: var(--transparent-background-hover);
    --button-hover-border-color: transparent;
    --button-hover-fg-color: var(--neutral-foreground2brand-hover);

    /** Focus */
    --button-focus-bg-color: var(--transparent-background);
    --button-focus-border-color: transparent;
    --button-focus-fg-color: var(--neutral-foreground2);

    /** Active */
    --button-active-bg-color: var(--transparent-background-pressed);
    --button-active-border-color: transparent;
    --button-active-fg-color: var(--neutral-foreground2BrandPressed);
  }

  :host([href]) .control {
    text-decoration: none;
  }

  :host([appearance='link']) .control,
  :host([appearance='subtle-link']) .control {
    border: none;
    display: inline-flex;
    align-items: baseline;
    font-size: inherit;
    font-weight: var(--font-weight-regular);
    line-height: inherit;
    padding: 0;
    text-decoration: var(--link-decoration);

    /** Rest */
    --button-bg-color: transparent;
    --button-fg-color: var(--link-fg-color);

    /* Toggle Button  */
    --button-pressed-bg-color: var(--fui-button-pressed-bg-color, transparent);
    --button-pressed-fg-color: var(--fui-button-pressed-fg-color, var(--link-active-fg-color));

    /** Disabled */
    --button-disabled-bg-color: transparent;
    --button-disabled-fg-color: var(--link-disabled-fg-color);

    /** Hover */
    --button-hover-bg-color: transparent;
    --button-hover-fg-color: var(--link-hover-fg-color);

    /** Focus */
    --button-focus-bg-color: transparent;
    --button-focus-fg-color: var(--link-focus-fg-color);

    /** Active */
    --button-active-bg-color: transparent;
    --button-active-fg-color: var(--link-active-fg-color);
  }

  :host([appearance='subtle-link']) .control {
    --button-fg-color: inherit;
  }

  :host([appearance='link']) .control:active,
  :host([appearance='subtle-link']) .control:active {
    text-decoration: var(--link-active-decoration);
  }

  :host([appearance='link']) .control:hover,
  :host([appearance='subtle-link']) .control:hover {
    text-decoration: var(--link-hover-decoration);
  }

  :host([appearance='link']) .control:focus-visible,
  :host([appearance='subtle-link']) .control:focus-visible {
    text-decoration-style: double;
    text-decoration-line: underline;
    text-decoration-color: var(--stroke-focus2);
    text-decoration-thickness: 1px;
  }

  :host([appearance='link']) .control:visited,
  :host([appearance='subtle-link']) .control:visited {
    color: var(--link-visited-fg-color);
    text-decoration: var(--link-visited-decoration);
  }

  :host([appearance='link'][disabled]) .control,
  :host([appearance='subtle-link'][disabled]) .control {
    color: var(--link-disabled-fg-color);
    text-decoration: var(--link-disabled-decoration);
  }

  .end {
    grid-row: 1;
    display: flex;
    align-items: center;
    pointer-events: none;
  }

  /* Compound buttons */

  :host([compound]) {
    height: auto;
    text-align: start;

    --button-padding-y: var(--spacing-lg);
    --button-icon-size: 28px;
  }

  :host([compound]) .control {
    align-items: center;
    justify-content: center;
    text-decoration-line: none;
    vertical-align: middle;
    margin: 0px;
    overflow: hidden;
  }

  :host([compound]:not([appearance='link'])) .control {
    padding-top: calc(var(--button-padding-y) - 2px);
  }

  :host([compound]) .control {
    white-space: normal;
    align-items: start;
  }

  :host(:not([compound])) .subtext {
    display: none;
  }

  :host([compound]) .content {
    display: flex;
    flex-direction: column;
    font-weight: var(--font-weight-semi-bold);
    align-items: start;
  }

  .subtext {
    font-weight: var(--font-weight-regular);
    font-size: var(--button-subtext-font-size);
  }

  :host(:not([appearance='primary']):not([appearance='link'])) .subtext {
    --button-fg-color: var(--button-subtext-fg-color);
  }

  :host([compound][button-group-button-position='first']) .control::after,
  :host([compound][button-group-button-position='inner']) .control::after,
  :host([compound][button-group-button-position='last']) .control::after {
    height: 100%;
  }
`;
