// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { CoreRadioGroupTests } from '@charm-ux/core/dist/components/radio-group/radio-group.test-harness.js';
import type { FluentRadioGroup } from './index.js';

export class FluentRadioGroupTests<T extends FluentRadioGroup> extends CoreRadioGroupTests<T> {
  public constructor() {
    super();
    this.tests = {
      ...this.tests, // adds inherited tests
      ...{
        radioGroup: {
          description: 'radioGroup',
          tests: {
            // attribute and property tests
            properties: {
              description: 'properties',
              tests: {},
            },

            // method tests
            methods: {
              description: 'methods',
              tests: {},
            },

            // slot tests
            slots: {
              description: 'slots',
              tests: {},
            },

            // event tests
            events: {
              description: 'events',
              tests: {},
            },

            // interaction tests
            interactions: {
              description: 'interactions',
              tests: {},
            },
          },
        },
      },
    };
  }
}
