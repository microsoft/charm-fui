// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { CoreDisclosureTests } from '@charm-ux/core/dist/components/disclosure/disclosure.test-harness.js';
import type { FluentDisclosure } from './index.js';

export class FluentDisclosureTests<T extends FluentDisclosure> extends CoreDisclosureTests<T> {
  public constructor() {
    super();
    this.updateTests({
      disclosure: {
        description: 'disclosure',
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
