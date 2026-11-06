// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import CharmFormControlElement from '@charm-ux/core/dist/base/form-control-element/charm-form-control-element.js';
import { CoreFormControlTests } from '@charm-ux/core/dist/base/form-control-element/charm-form-control-element.test-harness.js';
import sinon from 'sinon';
import { elementUpdated, expect } from '@open-wc/testing';
import { sendKeys } from '@web/test-runner-commands';

export class FluentSearchBoxTests<T extends CharmFormControlElement> extends CoreFormControlTests<T> {
  public constructor() {
    super();
    this.updateTests({
      base: {
        description: `"SearchBox" base`,
        tests: {},
      },
      searchBox: {
        description: 'searchBox',
        tests: {
          // attribute and property tests
          properties: {
            description: 'properties',
            tests: {},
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
              start: {
                description: 'renders content in the start slot',
                test: async () => {
                  const el = this.component;

                  el.innerHTML = '<span slot="start">Start</span>';
                  await elementUpdated(el);

                  const slot = el.shadowRoot?.querySelector('slot[name="start"]');
                  expect(slot).to.exist;
                },
              },
              end: {
                description: 'renders content in the end slot',
                test: async () => {
                  const el = this.component;

                  el.innerHTML = '<span slot="end">End</span>';
                  await elementUpdated(el);

                  const slot = el.shadowRoot?.querySelector('slot[name="end"]');
                  expect(slot).to.exist;
                },
              },
            },
          },

          // event tests
          events: {
            description: 'events',
            tests: {
              clear: {
                description: 'emits a clear event when the clear button is clicked',
                test: async () => {
                  const el = this.component;
                  const clearHandler = sinon.spy();
                  el.addEventListener('clear', clearHandler);

                  const clearButton = el.shadowRoot?.querySelector('.clear-control') as HTMLButtonElement;
                  clearButton.click();
                  await elementUpdated(el);

                  expect(clearHandler).to.have.been.calledOnce;
                },
              },
              search: {
                description: 'emits a search event when the enter key is pressed',
                test: async () => {
                  const el = this.component;
                  const searchHandler = sinon.spy();
                  el.addEventListener('search', searchHandler);

                  el.shadowRoot?.querySelector('input')?.focus();
                  await sendKeys({ press: 'Enter' });
                  await elementUpdated(el);

                  expect(searchHandler).to.have.been.calledOnce;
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
