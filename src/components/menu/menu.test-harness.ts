// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { CoreMenuTests } from '@charm-ux/core/dist/components/menu/menu.test-harness.js';
import type { FluentMenu } from './index.js';

export class FluentMenuTests<T extends FluentMenu> extends CoreMenuTests<T> {
  public constructor() {
    super();
    this.updateTests({});
  }
}
