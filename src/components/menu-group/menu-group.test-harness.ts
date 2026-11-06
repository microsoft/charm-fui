// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { CoreMenuGroupTests } from '@charm-ux/core/dist/components/menu-group/menu-group.test-harness.js';
import type { FluentMenuGroup } from './index.js';

export class FluentMenuGroupTests<T extends FluentMenuGroup> extends CoreMenuGroupTests<T> {
  public constructor() {
    super();
    this.updateTests({
      menuItem: {
        description: 'menuGroup',
        tests: {},
      },
    });
  }
}
