// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { elementUpdated, expect } from '@open-wc/testing';
import { CoreButtonTests } from '@charm-ux/core/dist/components/button/button.test-harness.js';
import sinon from 'sinon';
import type { FluentButton } from './index.js';

export class FluentButtonTests<T extends FluentButton> extends CoreButtonTests<T> {
  public constructor() {
    super();
    this.updateTests({
      button: {
        description: 'button',
        tests: {
          // attribute and property tests
          properties: {
            description: 'properties',
            tests: {
              example: {
                description: 'this is a sample test',
                test: async () => {},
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
            tests: {
              subtext: {
                description: 'should have the attribute "compound" if there is a `subtext` slot',
                test: async () => {
                  const el = this.component;
                  expect(el.hasAttribute('compound')).to.be.false;

                  el.innerHTML = 'Button text <span slot="subtext">Secondary content</span>';
                  await elementUpdated(el);

                  expect(el.hasAttribute('compound')).to.be.true;
                },
              },
            },
          },

          // event tests
          events: {
            description: 'events',
            tests: {
              buttonCompoundChange: {
                description: 'should emit `button-compound-change` event when the `subtext` slot changes',
                test: async () => {
                  const el = this.component;
                  const spy = sinon.spy();
                  el.addEventListener('button-compound-change', spy);

                  el.innerHTML = 'Button text <span slot="subtext">Secondary content</span>';
                  await elementUpdated(el);

                  el.innerHTML = 'Button text <span slot="subtext">Another content</span>';
                  await elementUpdated(el);

                  expect(spy.callCount).to.equal(2);
                },
              },
            },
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
