// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { css } from 'lit';

export default css`
  :host {
    --badge-bg-color: var(--brand-background);
    --badge-border-radius: var(--border-radius-circular);
    --badge-border-color: var(--transparent-stroke);
    --badge-border-width: var(--border-width-thin);
    --badge-fg-color: var(--neutral-foreground-on-brand);
    --badge-padding: var(--spacing-xs);
    --badge-size: 20px;
    --badge-out-of-office-color: #c239b3;
    display: inline-flex;
  }

  :host .base {
    font-family: var(--font-family-base);
    font-size: var(--font-size-base200);
    font-weight: var(--font-weight-semi-bold);
  }

  :host([size='tiny']) .base {
    --badge-size: 6px;
    font-size: 6px;
    line-height: 4px;
    padding: 0;
  }

  :host([size='extra-small']) .base {
    --badge-size: 10px;
    font-size: var(--font-size-base100);
    line-height: 6px;
    padding: 0;
  }

  :host .base ::slotted([icon]) {
    font-size: calc(var(--badge-size) - 2px);
  }

  :host([size='small']) .base {
    --badge-padding: var(--spacing-xxs);
    --badge-size: 16px;
    font-size: var(--font-size-base200);
  }
  :host([size='large']) .base {
    --badge-size: 24px;
    font-size: var(--font-size-base400);
  }

  :host([size='extra-large']) .base {
    --badge-padding: var(--spacing-s-nudge);
    --badge-size: 32px;
    font-size: var(--font-size-base500);
  }

  :host([shape='circular']) {
    --badge-border-radius: var(--border-radius-circular);
  }
  :host([shape='rounded']) {
    --badge-border-radius: var(--border-radius-md);
  }
  :host([shape='square']) {
    --badge-border-radius: var(--border-radius-none);
  }

  :host([appearance='outline']:not([shape])),
  :host([appearance='tint']:not([shape])) {
    --badge-border-radius: var(--border-radius-circular);
  }

  :host([appearance='outline']),
  :host([appearance='tint']) {
    --badge-border-color: var(--transparent-stroke);
    --badge-border-width: var(--border-width-thin);
  }

  :host([appearance='ghost']) {
    --badge-bg-color: transparent;
  }

  :host([color='brand']),
  :host([color='danger']),
  :host([color='important']),
  :host([color='severe']),
  :host([color='success']) {
    --badge-fg-color: var(--neutral-foreground-on-brand);
  }

  :host([appearance='filled'][color='brand']) {
    --badge-background-color: var(--brand-background);
  }
  :host([appearance='filled'][color='danger']) {
    --badge-bg-color: var(--danger-background1);
  }
  :host([appearance='filled'][color='important']) {
    --badge-bg-color: var(--neutral-foreground1);
    --badge-fg-color: var(--neutral-background1);
  }
  :host([appearance='filled'][color='informative']) {
    --badge-bg-color: var(--neutral-background5);
    --badge-fg-color: var(--neutral-foreground3);
  }
  :host([appearance='filled'][color='severe']) {
    --badge-bg-color: var(--severe-background1);
  }
  :host([appearance='filled'][color='subtle']) {
    --badge-bg-color: var(--neutral-background1);
    --badge-fg-color: var(--neutral-foreground1);
  }
  :host([appearance='filled'][color='success']) {
    --badge-bg-color: var(--success-background1);
  }
  :host([appearance='filled'][color='warning']) {
    --badge-bg-color: var(--warning-background1);
    --badge-fg-color: var(--neutral-foreground1Static);
  }

  :host([appearance='ghost'][color='brand']) {
    --badge-bg-color: transparent;
    --badge-fg-color: var(--brand-foreground1);
  }
  :host([appearance='ghost'][color='danger']) {
    --badge-fg-color: var(--danger-foreground1);
  }
  :host([appearance='ghost'][color='important']) {
    --badge-fg-color: var(--neutral-foreground1);
  }
  :host([appearance='ghost'][color='informative']) {
    --badge-fg-color: var(--neutral-foreground3);
  }
  :host([appearance='ghost'][color='severe']) {
    --badge-fg-color: var(--severe-background1);
  }
  :host([appearance='ghost'][color='subtle']) {
    --badge-fg-color: var(--neutral-foreground3);
  }
  :host([appearance='ghost'][color='success']) {
    --badge-fg-color: var(--success-foreground1);
  }
  :host([appearance='ghost'][color='warning']) {
    --badge-fg-color: var(--warning-foreground1);
  }

  :host([appearance='outline'][color='brand']) {
    --badge-bg-color: var(--neutral-background1);
    --badge-border-color: currentColor;
    --badge-fg-color: var(--brand-foreground1);
  }
  :host([appearance='outline'][color='danger']) {
    --badge-bg-color: var(--neutral-background1);
    --badge-border-color: currentColor;
    --badge-fg-color: var(--danger-foreground1);
  }
  :host([appearance='outline'][color='important']) {
    --badge-bg-color: var(--neutral-background1);
    --badge-border-color: currentColor;
    --badge-fg-color: var(--neutral-foreground3);
  }
  :host([appearance='outline'][color='informative']) {
    --badge-bg-color: var(--neutral-background1);
    --badge-border-color: var(--neutral-stroke2);
    --badge-fg-color: var(--neutral-foreground3);
  }
  :host([appearance='outline'][color='severe']) {
    --badge-bg-color: var(--neutral-background1);
    --badge-border-color: var(--severe-background1);
    --badge-fg-color: var(--severe-background1);
  }
  :host([appearance='outline'][color='subtle']) {
    --badge-bg-color: var(--neutral-background1);
    --badge-border-color: currentColor;
    --badge-fg-color: var(--neutral-foreground1);
  }
  :host([appearance='outline'][color='success']) {
    --badge-bg-color: var(--neutral-background1);
    --badge-border-color: currentColor;
    --badge-fg-color: var(--success-foreground1);
  }
  :host([appearance='outline'][color='warning']) {
    --badge-bg-color: var(--neutral-background1);
    --badge-border-color: var(--warning-foreground1);
    --badge-fg-color: var(--warning-foreground1);
  }

  :host([appearance='tint'][color='brand']) {
    --badge-bg-color: var(--brand-background2);
    --badge-border-color: var(--brand-stroke2);
    --badge-fg-color: var(--brand-foreground2);
  }
  :host([appearance='tint'][color='danger']) {
    --badge-bg-color: var(--danger-background2);
    --badge-border-color: var(--danger-foreground2);
    --badge-fg-color: var(--danger-foreground1);
  }
  :host([appearance='tint'][color='important']) {
    --badge-bg-color: var(--neutral-foreground3);
    --badge-border-color: var(--transparent-stroke);
    --badge-fg-color: var(--neutral-background1);
  }
  :host([appearance='tint'][color='informative']) {
    --badge-bg-color: var(--neutral-background4);
    --badge-border-color: var(--neutral-stroke2);
    --badge-fg-color: var(--neutral-foreground3);
  }
  :host([appearance='tint'][color='severe']) {
    --badge-bg-color: var(--severe-background2);
    --badge-border-color: var(--severe-foreground2);
    --badge-fg-color: var(--severe-background1);
  }
  :host([appearance='tint'][color='subtle']) {
    --badge-bg-color: var(--neutral-background1);
    --badge-border-color: var(--neutral-stroke2);
    --badge-fg-color: var(--neutral-foreground3);
  }
  :host([appearance='tint'][color='success']) {
    --badge-bg-color: var(--success-background2);
    --badge-border-color: var(--success-foreground2);
    --badge-fg-color: var(--success-foreground1);
  }
  :host([appearance='tint'][color='warning']) {
    --badge-bg-color: var(--warning-background2);
    --badge-border-color: var(--warning-foreground2);
    --badge-fg-color: var(--warning-foreground1);
  }

  /* Presence Badge */
  :host([status='available']),
  :host([status='away']),
  :host([status='busy']),
  :host([status='do-not-disturb']),
  :host([status='offline']),
  :host([status='out-of-office']),
  :host([status='blocked']),
  :host([status='unknown']) {
    --badge-bg-color: white;
  }

  :host([status]) .base {
    --badge-padding: 0;
    --badge-size: 0;
  }

  :host([status][size='small']) .base {
    font-size: var(--font-size-base400);
  }

  :host([status][size='medium']) .base {
    font-size: var(--font-size-base500);
  }

  :host([status][size='large']) .base {
    font-size: var(--font-size-base600);
  }

  :host([status][size='extra-large']) .base {
    font-size: var(--font-size-hero800);
  }

  :host([status='available']) {
    --badge-fg-color: var(--success-background1);
  }

  :host([status='away']) {
    --badge-fg-color: var(--color-caution-primary);
  }

  :host([status='busy']) {
    --badge-fg-color: var(--severe-background1);
  }

  :host([status='do-not-disturb']) {
    --badge-fg-color: var(--severe-background1);
  }

  :host([status='offline']) {
    --badge-fg-color: var(--neutral-foreground3);
  }

  :host([status='out-of-office']),
  :host([status='away'][out-of-office]),
  :host([status='offline'][out-of-office]),
  :host([status='out-of-office'][out-of-office]) {
    --badge-fg-color: var(--badge-out-of-office-color);
  }

  :host([status='blocked']) {
    --badge-fg-color: var(--severe-background1);
  }

  :host([status='unknown']) {
    --badge-fg-color: var(--neutral-foreground3);
  }
`;
