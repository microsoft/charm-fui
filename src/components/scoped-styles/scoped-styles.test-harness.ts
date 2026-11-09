// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { CoreScopedStylesTests } from '@charm-ux/core/dist/components/scoped-styles/scoped-styles.test-harness.js';
import type { FluentScopedStyles } from './index.js';

export class FluentScopedStylesTests<T extends FluentScopedStyles> extends CoreScopedStylesTests<T> {
  public constructor() {
    super();
    this.updateTests({
      scopedStyles: {
        description: 'theme',
        tests: {
          slots: {
            description: 'slots',
            tests: {
              shouldCreateStyleTag: {
                description: 'should create a style tag when stylesheet is slotted',
                test: async () => {
                  // Skipping - inherits from core library and times out on Webkit
                },
                skip: true,
              },
            },
          },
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
