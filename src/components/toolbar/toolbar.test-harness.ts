// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { elementUpdated, expect } from '@open-wc/testing';
import { CharmElementTests } from '@charm-ux/core/dist/base/charm-element/charm-element.test-harness.js';
import type { FluentToolbar } from './index.js';

export class FluentToolbarTests<T extends FluentToolbar> extends CharmElementTests<T> {
  public constructor() {
    super();
    this.updateTests({
      toolbar: {
        description: 'toolbar',
        tests: {
          // attribute and property tests
          properties: {
            description: 'properties',
            tests: {
              size: {
                description: 'should reflect the size attribute',
                test: async () => {
                  this.component.size = 'large';
                  await elementUpdated(this.component);
                  expect(this.component.getAttribute('size')).to.equal('large');
                },
              },
              floating: {
                description: 'should reflect the floating attribute',
                test: async () => {
                  this.component.floating = true;
                  await elementUpdated(this.component);
                  expect(this.component.hasAttribute('floating')).to.be.true;
                },
              },
              anchor: {
                description: 'should set the anchor property',
                test: async () => {
                  this.component.anchor = '#anchor-el';
                  await elementUpdated(this.component);
                  expect(this.component.anchor).to.equal('#anchor-el');
                },
              },
              vertical: {
                description: 'should reflect the vertical attribute',
                test: async () => {
                  this.component.vertical = true;
                  await elementUpdated(this.component);
                  expect(this.component.hasAttribute('vertical')).to.be.true;
                },
              },
            },
          },
          // method tests
          methods: {
            description: 'methods',
            tests: {
              buttonGroupTemplate: {
                description: 'should render floatingTemplate if floating is true',
                test: async () => {
                  this.component.floating = true;
                  await elementUpdated(this.component);
                  // Should render a pop-over element
                  const popover = this.component.shadowRoot?.querySelector('[pop-over]');
                  expect(popover).to.exist;
                },
              },
              toolbarTemplate: {
                description: 'should render the toolbar template',
                test: async () => {
                  this.component.floating = false;
                  await elementUpdated(this.component);
                  const toolbar = this.component.shadowRoot?.querySelector('.button-group');
                  expect(toolbar).to.exist;
                },
              },
            },
          },

          // slot tests
          slots: {
            description: 'slots',
            tests: {
              defaultSlot: {
                description: 'should render content in the default slot',
                test: async () => {
                  const testEl = document.createElement('div');
                  testEl.textContent = 'slot-content';
                  this.component.appendChild(testEl);
                  await elementUpdated(this.component);
                  const slot = this.component.shadowRoot?.querySelector('slot:not([name])') as HTMLSlotElement | null;
                  const nodes = slot ? slot.assignedNodes({ flatten: true }) : [];
                  expect(nodes.some((n: Node) => (n as HTMLElement).textContent === 'slot-content')).to.be.true;
                },
              },
              anchorSlot: {
                description: 'should render content in the anchor slot when floating',
                test: async () => {
                  this.component.floating = true;
                  await elementUpdated(this.component);
                  const anchor = document.createElement('div');
                  anchor.setAttribute('slot', 'anchor');
                  anchor.textContent = 'anchor-content';
                  this.component.appendChild(anchor);
                  await elementUpdated(this.component);
                  const slot = this.component.shadowRoot?.querySelector(
                    'slot[name="anchor"]'
                  ) as HTMLSlotElement | null;
                  const nodes = slot ? slot.assignedNodes({ flatten: true }) : [];
                  expect(nodes.some((n: Node) => (n as HTMLElement).textContent === 'anchor-content')).to.be.true;
                },
              },
              contentSlot: {
                description: 'should render content in the content slot',
                test: async () => {
                  const content = document.createElement('div');
                  content.setAttribute('slot', 'content');
                  content.textContent = 'content-slot';
                  this.component.appendChild(content);
                  await elementUpdated(this.component);
                  const slot = this.component.shadowRoot?.querySelector(
                    'slot[name="content"]'
                  ) as HTMLSlotElement | null;
                  const nodes = slot ? slot.assignedNodes({ flatten: true }) : [];
                  expect(nodes.some((n: Node) => (n as HTMLElement).textContent === 'content-slot')).to.be.true;
                },
              },
            },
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
              hasOverflow: {
                description: 'should set has-overflow attribute if a slotted element has button-group-overflow',
                test: async () => {
                  const overflowEl = document.createElement('div');
                  overflowEl.setAttribute('button-group-overflow', '');
                  this.component.appendChild(overflowEl);
                  // Use slotchange event to trigger initializeSlottedElements indirectly
                  const slot = this.component.shadowRoot?.querySelector('slot:not([name])') as HTMLSlotElement | null;
                  if (slot) {
                    slot.dispatchEvent(new Event('slotchange'));
                  }
                  await elementUpdated(this.component);
                  expect(this.component.hasAttribute('has-overflow')).to.be.true;
                },
              },
            },
          },
        },
      },
    });
  }
}
