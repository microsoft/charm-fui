// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { elementUpdated, expect } from '@open-wc/testing';
import { CoreDividerTests } from '@charm-ux/core/dist/components/divider/divider.test-harness.js';
import type { FluentDivider } from './index.js';

export class FluentDividerTests<T extends FluentDivider> extends CoreDividerTests<T> {
  public constructor() {
    super();
    this.updateTests({
      divider: {
        description: 'divider',
        tests: {
          properties: {
            description: 'properties',
            tests: {
              appearance: {
                description: 'should reflect appearance attribute',
                test: async () => {
                  const el = this.component;
                  expect(el.appearance).to.equal('default');

                  el.appearance = 'strong';
                  await elementUpdated(el);
                  expect(el.appearance).to.equal('strong');
                  expect(el.getAttribute('appearance')).to.equal('strong');

                  el.appearance = 'brand';
                  await elementUpdated(el);
                  expect(el.appearance).to.equal('brand');

                  el.appearance = 'subtle';
                  await elementUpdated(el);
                  expect(el.appearance).to.equal('subtle');
                },
              },
            },
          },
        },
      },
    });
  }
}
