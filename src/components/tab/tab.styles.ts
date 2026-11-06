// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { SystemColors } from '@charm-ux/core';
import { css } from 'lit';

export default css`
  :host {
    position: relative;
    --tab-fg-color: var(--neutral-foreground2);
    --tab-active-fg-color: var(--neutral-foreground2pressed);
    --tab-hover-fg-color: var(--neutral-foreground2hover);
    --tab-disabled-fg-color: var(--neutral-foreground-disabled);

    --tab-hover-indicator-active-bg-color: var(--neutral-stroke1pressed);
    --tab-hover-indicator-bg-color: var(--neutral-stroke1hover);
    --tab-hover-indicator-border-radius: var(--border-radius-circular);
    --tab-hover-indicator-thickness: var(--border-width-thicker);
  }

  :host([selected]) {
    -webkit-text-stroke: var(--tab-text-stroke-width, 0.6px) var(--neutral-foreground2pressed);
    color: var(--neutral-foreground2pressed);
  }

  :host([selected]) ::slotted([icon]) {
    color: var(--neutral-foreground2brand-selected);
  }

  /* Hover Indicator */
  :host([selected])::before,
  :host([disabled])::before {
    background: none;
  }

  :host(:not([selected]):not([disabled])) :hover::before,
  :host(:not([selected]):not([disabled])) :active::before {
    content: '';
    display: flex;
    align-self: center;
    justify-content: center;
    text-align: center;
    position: absolute;
    bottom: calc(-1 * var(--tab-hover-indicator-thickness));
    width: calc(100% - (var(--tab-padding-x) * 2));
    height: var(--tab-hover-indicator-thickness);
    border-radius: var(--tab-hover-indicator-border-radius);
  }

  :host([layout='vertical']:not([selected]):not([disabled])) :hover::before,
  :host([layout='vertical']:not([selected]):not([disabled])) :active::before {
    content: '';
    display: flex;
    align-self: center;
    justify-content: center;
    text-align: center;
    position: absolute;
    left: calc(-1 * var(--tab-hover-indicator-thickness));
    top: 0;
    bottom: 0;
    height: calc(100% - (var(--tab-padding-y) * 2) - 5px);
    width: var(--tab-hover-indicator-thickness);
    border-radius: var(--tab-hover-indicator-border-radius);
  }

  :host(:not([selected]):not([disabled])) :hover::before {
    background: var(--tab-hover-indicator-bg-color);
  }

  :host(:not([selected]):not([disabled])) :active::before {
    background: var(--tab-hover-indicator-active-bg-color);
  }

  @media screen and (forced-colors: active) {
    :host([disabled]) {
      color: ${SystemColors.GrayText};
    }

    :host(:hover:not([disabled]))::before {
      background: ${SystemColors.Highlight};
    }
  }
`;
