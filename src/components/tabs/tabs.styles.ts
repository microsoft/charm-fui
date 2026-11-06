// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { SystemColors } from '@charm-ux/core';
import { css } from 'lit';

const fallbackStyles = {
  tabsActiveIndicatorBgColor: css`var(--compound-brand-stroke)`,
  tabsActiveIndicatorActiveBgColor: css`var(--compound-brand-stroke-pressed)`,
  tabsActiveIndicatorDisabledBgColor: css`var(--neutral-foreground-disabled)`,
  tabsActiveIndicatorHoverBgColor: css`var(--compound-brand-stroke-hover)`,
  tabsActiveIndicatorThickness: css`var(--border-width-thicker)`,
  tabsActiveIndicatorFocusBgColor: css`var(--compound-brand-stroke-focus)`,
  tabsActiveIndicatorTransition: css`width 0.2s ease-in-out`,
  tabsActiveIndicatorLength: css`calc(100% - (var(--tab-padding-x) * 2))`,
  tabsGap: css`var(--spacing-xxs)`,
  tabsAlign: css`start`,
};

export default css`
  :host {
    --tabs-active-indicator-bg-color: inherit;
    --tabs-active-indicator-active-bg-color: inherit;
    --tabs-active-indicator-disabled-bg-color: inherit;
    --tabs-active-indicator-focus-bg-color: inherit;
    --tabs-active-indicator-hover-bg-color: inherit;
    --tabs-active-indicator-length: inherit;
    --tabs-active-indicator-thickness: inherit;
    --tabs-active-indicator-transition: inherit;
    --tabs-gap: inherit;
    --tabs-align: inherit;

    --tab-padding-x: var(--spacing-m-nudge);
    --tab-padding-y: var(--spacing-m-nudge);

    --tab-border-radius: var(--border-radius-md);

    --tab-panel-padding-x: var(--tab-padding-x);
    --tab-panel-padding-y: var(--tab-padding-y);
    --tab-hover-indicator-thickness: var(--border-width-thinner);

    font-family: var(--font-family-base);
    font-size: var(--font-size-base300);
  }

  .active-indicator {
    grid-row: 2;
    grid-column: 1;
    height: var(--tabs-active-indicator-thickness, ${fallbackStyles.tabsActiveIndicatorThickness});
    width: var(--tabs-active-indicator-length, ${fallbackStyles.tabsActiveIndicatorLength});
    justify-self: center;
    background: var(--tabs-active-indicator-bg-color, ${fallbackStyles.tabsActiveIndicatorBgColor});
    transition: var(--tabs-active-indicator-transition, ${fallbackStyles.tabsActiveIndicatorTransition});
    border-radius: var(--border-radius-circular);
  }
  .active-indicator-transition {
    --tabs-active-indicator-transition: transform 0.2s ease-in-out, width 0.2s ease-in-out;
  }

  :host([layout='vertical']) {
    --tab-padding-y: var(--spacing-s-nudge);
  }

  :host([layout='vertical']) .active-indicator {
    grid-column: 1 !important;
    grid-row: 1;
    width: var(--tabs-active-indicator-thickness, ${fallbackStyles.tabsActiveIndicatorThickness});
    height: var(--tabs-active-indicator-length, calc(100% - (var(--tab-padding-y) * 2) - 5px));
    align-self: center;
  }

  :host([size='small']) {
    --tab-padding-x: var(--spacing-s-nudge);
    --tab-padding-y: var(--spacing-s-nudge);
    --tabs-gap: var(--spacing-xxs);
  }

  :host([size='large']) {
    font-size: var(--font-size-base400);
    --tab-padding-x: var(--spacing-lg);
    --tab-padding-y: var(--spacing-lg);
    --tabs-gap: var(--spacing-s-nudge);
  }

  :host([appearance='subtle']) {
    --tab-hover-bg-color: var(--subtle-background-hover);
    --tab-active-bg-color: transparent;
  }

  :host([appearance='subtle']) ::slotted([role='tab']:active) {
    --tab-active-bg-color: var(--subtle-background-pressed);
  }

  ::slotted([role='tab'][selected]:hover) {
    --tabs-active-indicator-bg-color: var(
      --tabs-active-indicator-hover-bg-color,
      ${fallbackStyles.tabsActiveIndicatorHoverBgColor}
    );
  }
  ::slotted([role='tab'][disabled]) {
    --tabs-active-indicator-bg-color: var(
      --tabs-active-indicator-disabled-bg-color,
      ${fallbackStyles.tabsActiveIndicatorDisabledBgColor}
    );
  }
  ::slotted([role='tab']:not([disabled]):focus) {
    --tabs-active-indicator-bg-color: var(
      --tabs-active-indicator-focus-bg-color,
      ${fallbackStyles.tabsActiveIndicatorFocusBgColor}
    );
  }
  ::slotted([role='tab']:not([disabled]):active) {
    --tabs-active-indicator-bg-color: var(
      --tabs-active-indicator-active-bg-color,
      ${fallbackStyles.tabsActiveIndicatorActiveBgColor}
    );
  }

  @media screen and (forced-colors: active) {
    .active-indicator {
      --tabs-active-indicator-bg-color: ${SystemColors.ButtonText};
    }
  }
`;
