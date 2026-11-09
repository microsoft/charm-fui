// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { elementUpdated, expect } from '@open-wc/testing';
import { CharmElementTests } from '@charm-ux/core/dist/base/charm-element/charm-element.test-harness.js';
import type { FluentMessageBar } from './index.js';
import sinon from 'sinon';

export class FluentMessageBarTests<T extends FluentMessageBar> extends CharmElementTests<T> {
  public constructor() {
    super();
    this.updateTests({
      messageBar: {
        description: 'messageBar',
        tests: {
          // attribute and property tests
          properties: {
            description: 'properties',
            tests: {
              intent: {
                description: 'should reflect the intent attribute',
                test: async () => {
                  const el = this.component;
                  el.intent = 'success';
                  await el.updateComplete;
                  expect(el.getAttribute('intent')).to.equal('success');
                },
              },
              layout: {
                description: 'should reflect the layout attribute',
                test: async () => {
                  const el = this.component;
                  el.layout = 'multi';
                  await el.updateComplete;
                  expect(el.getAttribute('layout')).to.equal('multi');
                },
              },
              shape: {
                description: 'should reflect the shape attribute',
                test: async () => {
                  const el = this.component;
                  el.shape = 'rounded';
                  await el.updateComplete;
                  expect(el.getAttribute('shape')).to.equal('rounded');
                },
              },
            },
          },

          // method tests
          methods: {
            description: 'methods',
            tests: {
              show: {
                description: 'should show the message bar',
                test: async () => {
                  const el = this.component;
                  await el.show();
                  expect(el.hidden).to.be.false;
                },
              },
              hide: {
                description: 'should hide the message bar',
                test: async () => {
                  const el = this.component;
                  await el.show();
                  await el.hide();
                  expect(el.open).to.not.be.true;
                },
              },
            },
          },

          // slot tests
          slots: {
            description: 'slots',
            tests: {
              defaultSlot: {
                description: 'places children in the default slot',
                test: async () => {
                  this.component.innerHTML = 'Default';
                  await elementUpdated(this.component);
                  const defaultSlot = this.component.shadowRoot?.querySelector('slot:not(name)') as HTMLSlotElement;
                  expect(defaultSlot).to.not.be.null;
                },
              },
              actionSlot: {
                description: 'should render action slot content',
                test: async () => {
                  const el = this.component;
                  el.innerHTML = '<span slot="action">action</span>';
                  await elementUpdated(this.component);
                  const actionSlot = el.shadowRoot?.querySelector('slot[name="action"]') as HTMLSlotElement;
                  const [span] = actionSlot.assignedNodes();
                  expect(span?.textContent).to.equal('action');
                },
              },
              iconSlot: {
                description: 'should render icon slot content',
                test: async () => {
                  const el = this.component;
                  el.innerHTML = '<span slot="icon">icon</span>';
                  await elementUpdated(this.component);
                  const iconSlot = el.shadowRoot?.querySelector('slot[name="icon"]') as HTMLSlotElement;
                  const [span] = iconSlot.assignedNodes();
                  expect(span?.textContent).to.equal('icon');
                },
              },
            },
          },

          // event tests
          events: {
            description: 'events',
            tests: {
              show: {
                description: 'should fire the show event',
                test: async () => {
                  const el = this.component;
                  const handler = sinon.spy();
                  el.addEventListener('message-bar-show', handler);

                  await el.show();
                  expect(handler.calledOnce).to.be.true;
                },
              },
              hide: {
                description: 'should fire the hide event',
                test: async () => {
                  const el = this.component;
                  const handler = sinon.spy();
                  el.addEventListener('message-bar-hide', handler);

                  await el.show();
                  await el.hide();
                  expect(handler.calledOnce).to.be.true;
                },
              },
            },
          },

          // interaction tests
          interactions: {
            description: 'interactions',
            tests: {
              focusOnContentOpen: {
                description: 'should focus on content when opened',
                test: async () => {
                  const el = this.component;
                  await el.show();

                  expect(el.shadowRoot?.activeElement).to.equal(
                    el.shadowRoot?.querySelector('.alert-message-inner-container')
                  );
                },
              },
            },
          },
        },
      },
    });
  }
}
