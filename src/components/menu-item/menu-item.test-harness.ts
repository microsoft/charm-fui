// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { CoreMenuItemTests } from '@charm-ux/core/dist/components/menu-item/menu-item.test-harness.js';
import type { FluentMenuItem } from './index.js';

export class FluentMenuItemTests<T extends FluentMenuItem> extends CoreMenuItemTests<T> {
  public constructor() {
    super();
    this.updateTests({
      menuItem: {
        description: 'menuItem',
        tests: {},
      },
    });
  }
}
