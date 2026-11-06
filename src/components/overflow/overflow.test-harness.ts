// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { aTimeout, elementUpdated, expect } from '@open-wc/testing';
import { setViewport } from '@web/test-runner-commands';
import { CoreOverflowTests } from '@charm-ux/core/dist/components/overflow/overflow.test-harness.js';
import type { FluentOverflow } from './index.js';

export class FluentOverflowTests<T extends FluentOverflow> extends CoreOverflowTests<T> {
  public constructor() {
    super();
    this.updateTests({
      overflow: {
        description: 'overflow',
        tests: {
          // attribute and property tests
          properties: {
            description: 'properties',
            tests: {
              overflowMenuShow: {
                description: 'should have dropdown menu when overflowing',
                test: async () => {
                  expect(this.component.shadowRoot!.querySelector('[menu]')).to.not.exist;

                  await setViewport({ width: 100, height: 600 });
                  await elementUpdated(this.component);
                  await aTimeout(100);
                  expect(this.component.shadowRoot!.querySelector('[menu]')).to.exist;
                },
              },
              overflowMenuHide: {
                description: 'should not have dropdown menu when not overflowing',
                test: async () => {
                  await setViewport({ width: 100, height: 600 });
                  await elementUpdated(this.component);
                  await aTimeout(20);

                  expect(this.component.shadowRoot!.querySelector('[menu]')).to.exist;

                  await setViewport({ width: 600, height: 600 });
                  await elementUpdated(this.component);
                  await aTimeout(20);

                  expect(this.component.shadowRoot!.querySelector('[menu]')).to.not.exist;
                },
              },
              overflowMenuItems: {
                description: 'should have overflowing items in dropdown menu',
                test: async () => {
                  await setViewport({ width: 100, height: 600 });

                  await elementUpdated(this.component);
                  await aTimeout(20);

                  const menu = this.component.shadowRoot!.querySelector('[menu]');

                  // no items until menu is opened
                  expect(menu!.querySelectorAll('[menu-item]').length).to.equal(0);

                  const trigger = this.component.shadowRoot!.querySelector(
                    '[menu] > [slot="trigger"]'
                  ) as HTMLButtonElement;
                  trigger.click();
                  await aTimeout(20);

                  expect(menu!.querySelectorAll('[menu-item]').length).to.equal(3);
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
          // children tests
          children: {
            description: 'children',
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
