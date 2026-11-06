// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { elementUpdated, expect } from '@open-wc/testing';
import { FluentElementTests } from '../../base/fluent-element/fluent-element.test-harness.js';
import type { FluentMenu } from './index.js';

export class FluentMenuTests<T extends FluentMenu> extends FluentElementTests<T> {
  public constructor() {
    super();
    this.updateTests({
      checkboxSelected: {
        description: 'should keep menu open when a checkbox item is selected',
        test: async () => {
          const el = this.component;
          const menuItem = el.querySelector('[role="menuitemcheckbox"]') as HTMLElement | null;
          const checkbox = menuItem?.querySelector('.checkbox') as HTMLInputElement | null;
          checkbox?.click();
          await elementUpdated(el);
          expect(el.hasAttribute('open')).to.equal(true);
        },
      },
    });
  }
}
