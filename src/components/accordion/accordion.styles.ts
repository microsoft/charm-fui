// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { css } from 'lit';
import { altColor, color } from '../../themes/fluent/token-helpers.js';

export default css`
  :host([disabled]) {
    opacity: var(--form-control-opacity-disabled, 0.4);
    background-color: ${color('danger', 'shade-30')};
    color: ${altColor('danger', 'shade-30')};
  }

  ::slotted([accordion-item]) {
    font-size: var(--font-size-base300);
  }

  :host([size='small']) ::slotted([accordion-item]) {
    font-size: var(--font-size-base200);
    min-height: 32px;
  }

  :host([size='large']) ::slotted([accordion-item]) {
    font-size: var(--font-size-base400);
  }

  :host([size='extra-large']) ::slotted([accordion-item]) {
    font-size: var(--font-size-base500);
  }
`;
