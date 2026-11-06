// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { elementUpdated, expect } from '@open-wc/testing';
import { CoreInputTests } from '@charm-ux/core/dist/components/input/input.test-harness.js';

import type { FluentInput } from './index.js';

export class FluentInputTests<T extends FluentInput> extends CoreInputTests<T> {
  public constructor() {
    super();
    this.updateTests({
      base: {
        description: `"Input" base`,
        tests: {},
      },

      input: {
        description: 'input',
        tests: {
          properties: {
            description: 'properties',
            tests: {
              size: {
                description: 'should reflect size attribute and default to medium',
                test: async () => {
                  const el = this.component;
                  expect(el.size).to.equal('medium');

                  el.size = 'small';
                  await elementUpdated(el);
                  expect(el.size).to.equal('small');
                  expect(el.getAttribute('size')).to.equal('small');

                  el.size = 'large';
                  await elementUpdated(el);
                  expect(el.size).to.equal('large');
                },
              },
              appearance: {
                description: 'should reflect appearance attribute and default to outline',
                test: async () => {
                  const el = this.component;
                  expect(el.appearance).to.equal('outline');

                  el.appearance = 'underline';
                  await elementUpdated(el);
                  expect(el.appearance).to.equal('underline');
                  expect(el.getAttribute('appearance')).to.equal('underline');

                  el.appearance = 'filled-darker';
                  await elementUpdated(el);
                  expect(el.appearance).to.equal('filled-darker');
                },
              },
            },
          },
          methods: {
            description: 'methods',
            tests: {},
          },
          slots: {
            description: 'slots',
            tests: {},
          },
          events: {
            description: 'events',
            tests: {},
          },
          interactions: {
            description: 'interactions',
            tests: {},
          },
        },
      },
    });
  }
}
