// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { CoreTabTests } from '@charm-ux/core/dist/components/tab/tab.test-harness.js';
import type { FluentTab } from './index.js';

export class FluentTabTests<T extends FluentTab> extends CoreTabTests<T> {
  public constructor() {
    super();
  }
}
