import { CoreScopedStylesTests } from '@charm-ux/core/dist/components/scoped-styles/scoped-styles.test-harness.js';
import type { FluentScopedStyles } from './index.js';

export class FluentScopedStylesTests<T extends FluentScopedStyles> extends CoreScopedStylesTests<T> {
  public constructor() {
    super();
    this.updateTests({
      scopedStyles: {
        description: 'theme',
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
