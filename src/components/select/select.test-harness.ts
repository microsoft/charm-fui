// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { elementUpdated, expect } from '@open-wc/testing';
import { CoreSelectTests } from '@charm-ux/core/dist/components/select/select.test-harness.js';
import type { FluentSelect } from './index.js';

export class FluentSelectTests<T extends FluentSelect> extends CoreSelectTests<T> {
  public constructor() {
    super();
    this.updateTests({
      select: {
        description: 'select',
        tests: {
          // attribute and property tests
          properties: {
            description: 'properties',
            tests: {
              placeholderSelectedWhenNoValue: {
                config: {
                  placeholder: 'Please select an option',
                },
                description: 'placeholder visible when no value',
                test: async () => {
                  const el = this.component;
                  const select = el.shadowRoot?.querySelector<HTMLSelectElement>('select');
                  expect(select?.selectedIndex).to.equal(0);
                  expect(select?.options[0].label).to.equal('Please select an option');
                  expect(select?.options[0].hidden).to.equal(true);
                },
              },
              selectSize: {
                description: 'should reflect select-size attribute',
                test: async () => {
                  const el = this.component;
                  el.selectSize = 'small';
                  await elementUpdated(el);
                  expect(el.selectSize).to.equal('small');
                  expect(el.getAttribute('select-size')).to.equal('small');

                  el.selectSize = 'large';
                  await elementUpdated(el);
                  expect(el.selectSize).to.equal('large');
                },
              },
              appearance: {
                description: 'should reflect appearance attribute',
                test: async () => {
                  const el = this.component;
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
          // method tests
          methods: {
            description: 'methods',
            tests: {},
          },

          // slot tests
          slots: {
            description: 'slots',
            tests: {},
          },

          // event tests
          events: {
            description: 'events',
            tests: {},
          },

          // interaction tests
          interactions: {
            description: 'interactions',
            tests: {},
          },
        },
      },
    });
  }
}
