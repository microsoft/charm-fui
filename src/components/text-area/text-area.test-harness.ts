// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { elementUpdated, expect } from '@open-wc/testing';
import { CoreTextAreaTests } from '@charm-ux/core/dist/components/text-area/text-area.test-harness.js';
import type { FluentTextArea } from './index.js';

export class FluentTextAreaTests<T extends FluentTextArea> extends CoreTextAreaTests<T> {
  public constructor() {
    super();
    this.updateTests({
      base: {
        description: `"TextArea" base`,
        tests: {},
      },
      textArea: {
        description: 'textArea',
        tests: {
          properties: {
            description: 'properties',
            tests: {
              appearance: {
                description: 'should reflect appearance attribute and default to outline',
                test: async () => {
                  const el = this.component;
                  expect(el.appearance).to.equal('outline');

                  el.appearance = 'filled-darker';
                  await elementUpdated(el);
                  expect(el.appearance).to.equal('filled-darker');
                  expect(el.getAttribute('appearance')).to.equal('filled-darker');

                  el.appearance = 'filled-lighter';
                  await elementUpdated(el);
                  expect(el.appearance).to.equal('filled-lighter');
                },
              },
              size: {
                description: 'should reflect size attribute',
                test: async () => {
                  const el = this.component;
                  el.size = 'small';
                  await elementUpdated(el);
                  expect(el.size).to.equal('small');
                  expect(el.getAttribute('size')).to.equal('small');

                  el.size = 'large';
                  await elementUpdated(el);
                  expect(el.size).to.equal('large');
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
