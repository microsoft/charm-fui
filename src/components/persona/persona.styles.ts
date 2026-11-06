// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { css } from 'lit';

export default css`
  :host {
    --persona-image-spacing-x: inherit;
    --persona-image-spacing-y: inherit;
    display: grid;
    font-family: var(--font-family-base);
  }

  .persona {
    display: inline-grid;
    grid-auto-rows: max-content;
    grid-auto-flow: column;
    align-items: center;
    justify-items: start;
    grid-template-columns: max-content auto;
  }

  .image {
    grid-column: 1;
    margin-inline-end: var(--persona-image-spacing-x, var(--spacing-sm));
    display: inline-flex;
    align-items: start;
  }

  .text {
    grid-column: 2;
    display: flex;
    flex-direction: column;
    text-align: start;
  }

  ::slotted([slot='primary']) {
    color: var(--neutral-foreground1);
    font-size: var(--font-size-base300);
    font-weight: var(--font-weight-regular);
    line-height: var(--line-height-sm);
  }

  ::slotted([slot='secondary']),
  ::slotted([slot='tertiary']),
  ::slotted([slot='quaternary']) {
    color: var(--neutral-foreground2);
    font-size: var(--font-size-base200);
    font-weight: var(--font-weight-regular);
    line-height: var(--line-height-sm);
  }

  :host([text-alignment='center']) .image {
    align-items: center;
  }

  :host([text-position='before']) .image {
    grid-column: 2;
    margin-inline-start: var(--persona-image-spacing-x, var(--spacing-sm));
  }

  :host([text-position='before']) .text {
    grid-column: 1;
    text-align: end;
  }

  :host([text-position='below']) .persona {
    grid-auto-flow: unset;
    justify-items: center;
    grid-template-columns: unset;
  }

  :host([text-position='below']) .image {
    grid-column: unset;
    margin-inline: unset;
    margin-bottom: var(--persona-image-spacing-y, var(--spacing-sm));
  }

  :host([text-position='below']) .text {
    grid-column: unset;
    text-align: center;
  }

  :host([size='extra-small'][presence-only]) .image ::slotted(*),
  :host([size='extra-small'][presence-only]) .presence-icon {
    --avatar-size: 6px;
    width: 6px;
    padding-top: 100%;
    display: flex;
    align-items: flex-start;
  }

  :host([size='small'][presence-only]) .image ::slotted(*),
  :host([size='small'][presence-only]) .presence-icon {
    width: 10px;
  }

  :host([size='medium'][presence-only]) .image ::slotted(*),
  :host([size='medium'][presence-only]) .presence-icon {
    width: 12px;
  }

  :host([size='large'][presence-only]) .image ::slotted(*),
  :host([size='large'][presence-only]) .presence-icon {
    width: 16px;
  }

  :host([size='extra-large'][presence-only]) .image ::slotted(*),
  :host([size='extra-large'][presence-only]) .presence-icon,
  :host([size='huge'][presence-only]) .image ::slotted(*),
  :host([size='huge'][presence-only]) .presence-icon {
    width: 20px;
  }

  :host([size='extra-small']) .image ::slotted(*) {
    --avatar-size: 20px;
  }

  :host([size='small']) .image ::slotted(*) {
    --avatar-size: 28px;
  }

  :host([size='medium']) .image ::slotted(*) {
    --avatar-size: 32px;
  }

  :host([size='large']) .image ::slotted(*) {
    --avatar-size: 36px;
  }

  :host([size='extra-large']) .image ::slotted(*) {
    --avatar-size: 40px;
  }

  :host([size='huge']) .image ::slotted(*) {
    --avatar-size: 56px;
  }

  :host([presence='available']) {
    color: var(--success-background1);
  }

  :host([presence='away']) {
    color: color('caution', 'tint-10');
  }

  :host([presence='busy']),
  :host([presence='blocked']),
  :host([presence='do-not-disturb']) {
    color: var(--danger-background1);
  }

  :host([presence='offline']) {
    color: var(--neutral-foreground3);
  }

  :host([presence='out-of-office']) {
    color: #c239b3;
  }
`;
