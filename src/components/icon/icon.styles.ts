// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { css } from 'lit';

export default css`
  :host::part(icon-base) {
    display: flex;
    justify-content: center;
    align-items: center;
  }
  ::slotted(svg) {
    height: 100%;
    width: 100%;
  }
`;
