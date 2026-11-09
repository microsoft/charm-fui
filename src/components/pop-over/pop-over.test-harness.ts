// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { elementUpdated, expect } from '@open-wc/testing';
import { CharmElementTests } from '@charm-ux/core/dist/base/charm-element/charm-element.test-harness.js';
import type { FluentPopOver } from './index.js';

export class FluentPopOverTests<T extends FluentPopOver> extends CharmElementTests<T> {
  public constructor() {
    super();
    this.updateTests({
      base: {
        description: 'base',
        tests: {},
      },
      popover: {
        description: 'pop-over',
        tests: {
          // attribute and property tests
          properties: {
            description: 'properties',
            tests: {
              ariaHaspopup: {
                description: 'should set `aria-haspopup` on anchor to "dialog"',
                test: async () => {
                  const anchor = this.component.querySelector('[slot="anchor"]')!;
                  console.log(this.component, anchor);
                  expect(anchor.getAttribute('aria-haspopup')).to.equal('dialog');
                },
              },

              ariaExpanded: {
                description: 'should set `aria-expanded` on anchor that matches `open` state',
                test: async () => {
                  const anchor = this.component.querySelector('[slot="anchor"]')!;
                  expect(anchor.getAttribute('aria-expanded')).to.equal('false');
                  await this.component.show();
                  expect(anchor.getAttribute('aria-expanded')).to.equal('true');
                },
              },
            },
          },

          // method tests
          methods: {
            description: 'methods',
            tests: {
              show: {
                description: 'should show the pop-over when `show()` is called',
                test: async () => {
                  const el = this.component;
                  await el.show();
                  expect(el.open).to.be.true;
                  /* @ts-expect-error popup property is protected */
                  expect((await el.popup).hidden).to.be.false;
                },
              },

              hide: {
                description: 'should hide the pop-over when `hide()` is called',
                test: async () => {
                  const el = this.component;
                  el.open = true;
                  await elementUpdated(el);

                  await el.hide();
                  expect(el.open).to.be.false;
                },
              },

              toggle: {
                description: 'should hide the pop-over when `hide()` is called',
                test: async () => {
                  const el = this.component;
                  await el.toggle();
                  expect(el.open).to.be.true;

                  await el.toggle();
                  expect(el.open).to.be.false;
                },
              },
            },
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
            tests: {
              default: {
                description: 'should not show the pop-over by default',
                test: async () => {
                  await this.component.updateComplete;
                  expect((await this.component!).getAttribute('open')).to.be.null;
                  const dialog = this.component.shadowRoot?.querySelector('dialog');
                  expect(dialog?.hidden).to.be.true;
                },
              },

              click: {
                description: 'should show the pop-over when anchor is clicked',
                test: async () => {
                  const el = this.component;
                  const anchor = this.component.querySelector('[slot="anchor"]')! as HTMLButtonElement;

                  anchor.click();
                  await elementUpdated(el);

                  expect(el.open).to.be.true;
                  /* @ts-expect-error popup property is protected */
                  expect((await el.popup).hidden).to.be.false;
                },
              },
            },
          },
        },
      },
    });
  }
}
