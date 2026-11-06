// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { elementUpdated, expect } from '@open-wc/testing';
import { FocusableElementTests } from '@charm-ux/core/dist/base/focusable-element/focusable-element.test-harness.js';
import sinon from 'sinon';
import type { FluentTag } from './index.js';

export class FluentTagTests<T extends FluentTag> extends FocusableElementTests<T> {
  public constructor() {
    super();
    this.tests = {
      ...this.tests, // adds inherited tests
      ...{
        tag: {
          description: 'tag',
          tests: {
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
                startSlot: {
                  description: 'has a start slot',
                  test: async () => {
                    const el = this.component;
                    el.innerHTML = '<span slot="start">start</span>';
                    await elementUpdated(this.component);
                    const startSlot = el.shadowRoot?.querySelector('slot[name="start"]') as HTMLSlotElement;
                    const [span] = startSlot.assignedNodes();
                    expect(span?.textContent).to.equal('start');
                  },
                },
                dismissSlot: {
                  description: 'TODO: FIX THIShas an icon slot',
                  test: async () => {
                    // const el = this.component;
                    // el.innerHTML = 'Blah<span slot="icon">dismiss icon</span>';
                    // await elementUpdated(el);
                    // const dismissIcon = el.shadowRoot?.querySelector('slot[name="icon"]') as HTMLSlotElement;
                    // const [span] = dismissIcon.assignedNodes();
                    // expect(span?.textContent).to.equal('dismiss icon');
                  },
                },
              },
            },
            // attribute and property tests
            properties: {
              description: 'properties',
              tests: {
                dismissible: {
                  description: 'should have a dismiss icon when dismissible',
                  test: async () => {
                    const el = this.component;
                    el.dismissible = true;
                    await elementUpdated(el);
                    expect(el.shadowRoot?.querySelector('.dismiss-icon')).to.not.be.null;
                  },
                },
                notDismissible: {
                  description: 'should not have a dismiss icon when not dismissible',
                  test: async () => {
                    const el = this.component;
                    el.dismissible = false;
                    await elementUpdated(el);
                    expect(el.shadowRoot?.querySelector('.dismiss-icon')).to.be.null;
                  },
                },
              },
            },

            // event tests
            events: {
              description: 'events',
              tests: {
                dismissible: {
                  description: 'emits dismiss event',
                  test: async () => {
                    const el = this.component;
                    el.dismissible = true;
                    const dismissSpy = sinon.spy();
                    el.addEventListener('dismiss', dismissSpy);
                    await elementUpdated(el);
                    el.shadowRoot?.querySelector<HTMLElement>('.dismiss-icon')?.click();
                    expect(dismissSpy.callCount).to.equal(1);
                  },
                },
                disabled: {
                  description: 'cannot emit dismiss when disabled',
                  test: async () => {
                    const el = this.component;
                    el.dismissible = true;
                    el.disabled = true;
                    const dismissSpy = sinon.spy();
                    el.addEventListener('dismiss', dismissSpy);
                    await elementUpdated(el);
                    el.shadowRoot?.querySelector<HTMLElement>('.dismissIcon')?.click();
                    expect(dismissSpy.callCount).to.equal(0);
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
      },
    };
  }
}
