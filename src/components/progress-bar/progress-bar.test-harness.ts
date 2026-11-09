// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { elementUpdated, expect } from '@open-wc/testing';
import { CoreProgressBarTests } from '@charm-ux/core/dist/components/progress-bar/progress-bar.test-harness.js';
import type { FluentProgressBar } from './index.js';

export class FluentProgressBarTests<T extends FluentProgressBar> extends CoreProgressBarTests<T> {
  public constructor() {
    super();
    this.updateTests({
      progressBar: {
        description: 'progressBar',
        tests: {
          properties: {
            description: 'properties',
            tests: {
              shape: {
                description: 'should reflect shape attribute',
                test: async () => {
                  const el = this.component;
                  el.shape = 'rounded';
                  await elementUpdated(el);
                  expect(el.shape).to.equal('rounded');
                  expect(el.getAttribute('shape')).to.equal('rounded');

                  el.shape = 'square';
                  await elementUpdated(el);
                  expect(el.shape).to.equal('square');
                  expect(el.getAttribute('shape')).to.equal('square');
                },
              },
              thickness: {
                description: 'should reflect thickness attribute',
                test: async () => {
                  const el = this.component;
                  el.thickness = 'large';
                  await elementUpdated(el);
                  expect(el.thickness).to.equal('large');
                  expect(el.getAttribute('thickness')).to.equal('large');
                },
              },
              color: {
                description: 'should reflect color attribute',
                test: async () => {
                  const el = this.component;
                  el.color = 'brand';
                  await elementUpdated(el);
                  expect(el.color).to.equal('brand');
                  expect(el.getAttribute('color')).to.equal('brand');

                  el.color = 'error';
                  await elementUpdated(el);
                  expect(el.color).to.equal('error');

                  el.color = 'success';
                  await elementUpdated(el);
                  expect(el.color).to.equal('success');
                },
              },
            },
          },
        },
      },
    });
  }
}
