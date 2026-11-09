// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { CoreSwitchTests } from '@charm-ux/core/dist/components/switch/switch.test-harness.js';
import type { FluentSwitch } from './index.js';

export class FluentSwitchTests<T extends FluentSwitch> extends CoreSwitchTests<T> {
  public constructor() {
    super();
    this.updateTests({
      switch: {
        description: 'switch',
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
    });
  }
}
