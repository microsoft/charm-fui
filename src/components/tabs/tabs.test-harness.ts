// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { elementUpdated, expect } from '@open-wc/testing';
import { CoreTabsTests, CoreDisabledTabsTests } from '@charm-ux/core/dist/components/tabs/tabs.test-harness.js';
import type { FluentTabs } from './index.js';

export class FluentTabsTests<T extends FluentTabs> extends CoreTabsTests<T> {
  public constructor() {
    super();
    this.updateTests({
      tabs: {
        description: 'tabs',
        tests: {
          properties: {
            description: 'properties',
            tests: {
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
              appearance: {
                description: 'should reflect appearance attribute',
                test: async () => {
                  const el = this.component;
                  el.appearance = 'subtle';
                  await elementUpdated(el);
                  expect(el.appearance).to.equal('subtle');
                  expect(el.getAttribute('appearance')).to.equal('subtle');

                  el.appearance = 'transparent';
                  await elementUpdated(el);
                  expect(el.appearance).to.equal('transparent');
                },
              },
              disableAnimation: {
                description: 'should reflect disable-animation attribute',
                test: async () => {
                  const el = this.component;
                  el.disableAnimation = true;
                  await elementUpdated(el);
                  expect(el.disableAnimation).to.be.true;
                  expect(el.hasAttribute('disable-animation')).to.be.true;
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
export class FluentDisabledTabsTests<T extends FluentTabs> extends CoreDisabledTabsTests<T> {
  public constructor() {
    super();
    this.updateTests({});
  }
}
