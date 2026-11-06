// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import {
  CoreButtonGroupTests,
  CoreNoDropdownButtonGroupTests,
  CoreButtonGroupNestedToolbarTests,
} from '@charm-ux/core/dist/components/button-group/button-group.test-harness.js';
import type { FluentButtonGroup } from './index.js';

export class FluentButtonGroupTests<T extends FluentButtonGroup> extends CoreButtonGroupTests<T> {
  public constructor() {
    super();
    this.updateTests({
      buttonGroup: {
        description: 'button-group',
        tests: {
          // attribute and property tests
          properties: { description: 'properties', tests: {} },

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
export class FluentNoDropdownButtonGroupTests<T extends FluentButtonGroup> extends CoreNoDropdownButtonGroupTests<T> {
  public constructor() {
    super();
    this.updateTests({});
  }
}
export class FluentButtonGroupNestedToolbarTests<
  T extends FluentButtonGroup,
> extends CoreButtonGroupNestedToolbarTests<T> {
  public constructor() {
    super();
    this.updateTests({});
  }
}
