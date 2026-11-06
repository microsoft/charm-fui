// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { elementUpdated, expect } from '@open-wc/testing';
import { CoreCheckboxTests } from '@charm-ux/core/dist/components/checkbox/checkbox.test-harness.js';
import type { FluentCheckbox } from './index.js';

export class FluentCheckboxTests<T extends FluentCheckbox> extends CoreCheckboxTests<T> {
  public constructor() {
    super();
    this.updateTests({
      checkbox: {
        description: 'checkbox',
        tests: {
          properties: {
            description: 'properties',
            tests: {
              size: {
                description: 'should reflect size attribute and default to medium',
                test: async () => {
                  const el = this.component;
                  expect(el.size).to.equal('medium');

                  el.size = 'large';
                  await elementUpdated(el);
                  expect(el.size).to.equal('large');
                  expect(el.getAttribute('size')).to.equal('large');
                },
              },
              shape: {
                description: 'should reflect shape attribute and default to square',
                test: async () => {
                  const el = this.component;
                  expect(el.shape).to.equal('square');

                  el.shape = 'circular';
                  await elementUpdated(el);
                  expect(el.shape).to.equal('circular');
                  expect(el.getAttribute('shape')).to.equal('circular');
                },
              },
            },
          },
        },
      },
    });
  }
}
