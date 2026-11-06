// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { elementUpdated, expect } from '@open-wc/testing';
import { CoreSpinnerTests } from '@charm-ux/core/dist/components/spinner/spinner.test-harness.js';
import type { FluentSpinner } from './index.js';

export class FluentSpinnerTests<T extends FluentSpinner> extends CoreSpinnerTests<T> {
  public constructor() {
    super();
    this.updateTests({
      spinner: {
        description: 'spinner',
        tests: {
          properties: {
            description: 'properties',
            tests: {
              size: {
                description: 'should reflect size attribute',
                test: async () => {
                  const el = this.component;
                  el.size = 'tiny';
                  await elementUpdated(el);
                  expect(el.size).to.equal('tiny');
                  expect(el.getAttribute('size')).to.equal('tiny');

                  el.size = 'large';
                  await elementUpdated(el);
                  expect(el.size).to.equal('large');
                },
              },
              appearance: {
                description: 'should reflect appearance attribute',
                test: async () => {
                  const el = this.component;
                  el.appearance = 'primary';
                  await elementUpdated(el);
                  expect(el.appearance).to.equal('primary');
                  expect(el.getAttribute('appearance')).to.equal('primary');

                  el.appearance = 'inverted';
                  await elementUpdated(el);
                  expect(el.appearance).to.equal('inverted');
                },
              },
            },
          },
          methods: {
            description: 'methods',
            tests: {},
          },
        },
      },
    });
  }
}
