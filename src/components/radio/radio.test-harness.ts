// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { CoreRadioTests } from '@charm-ux/core/dist/components/radio/radio.test-harness.js';
import type { FluentRadio } from './index.js';

export class FluentRadioTests<T extends FluentRadio> extends CoreRadioTests<T> {
  public constructor() {
    super();
    this.tests = {
      ...{
        radio: {
          description: 'radio',
          tests: {},
        },
      },
    };
  }
}
