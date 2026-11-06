// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { CharmElementTests } from '@charm-ux/core/dist/base/charm-element/charm-element.test-harness.js';
import { elementUpdated, expect } from '@open-wc/testing';
import type { FluentNavItem } from './index.js';

export class FluentNavItemTests<T extends FluentNavItem> extends CharmElementTests<T> {
  public constructor() {
    super();
    this.updateTests({
      navItem: {
        description: 'navItem',
        tests: {
          // attribute and property tests
          properties: {
            description: 'properties',
            tests: {
              checkDisabledProperty: {
                description: 'should reflect the disabled property to the attribute',
                test: async () => {
                  const el = this.component.querySelector('[nav-item]') as FluentNavItem;
                  el.disabled = true;
                  await elementUpdated(el);
                  expect(el.hasAttribute('disabled')).to.be.true;
                },
              },
              checkExpandedProperty: {
                description: 'should toggle expanded state',
                test: async () => {
                  const el = this.component.querySelector('[nav-item]') as FluentNavItem;
                  el.expanded = true;
                  await elementUpdated(el);
                  expect(el.expanded).to.be.true;
                },
              },
            },
          },

          // method tests
          methods: {
            description: 'methods',
            tests: {
              addHiddenAttribute: {
                description: 'should add hidden attribute to the child item when expanded is false',
                test: async () => {
                  const el = this.component.querySelector('[nav-item]') as FluentNavItem;

                  el.expanded = false;

                  await elementUpdated(el);

                  const defaultSlot = el.shadowRoot?.querySelector('slot:not([name])') as HTMLSlotElement;
                  const slotContent = defaultSlot.assignedElements({ flatten: true });

                  if (slotContent.length > 0) {
                    slotContent.forEach(childItem => {
                      expect(childItem.hasAttribute('hidden')).to.be.true;
                    });
                  }
                },
              },
            },
          },

          // slot tests
          slots: {
            description: 'slots',
            tests: {
              labelSlotProjection: {
                description: 'should project content into the label slot',
                test: async () => {
                  const el = this.component.querySelector('[nav-item]') as FluentNavItem;
                  const labelSlot = el.shadowRoot?.querySelector('slot[name="label"]') as HTMLSlotElement;
                  expect(labelSlot).to.not.be.undefined;
                  const slotContent = labelSlot.assignedElements({ flatten: true });
                  expect(slotContent.length).to.be.greaterThan(0);
                },
              },
              iconSlotProjection: {
                description: 'should project content into the icon slot',
                test: async () => {
                  const el = this.component.querySelector('[nav-item]') as FluentNavItem;
                  const iconSlot = el.shadowRoot?.querySelector('slot[name="icon"]') as HTMLSlotElement;
                  expect(iconSlot).to.not.be.undefined;
                  const slotContent = iconSlot.assignedElements({ flatten: true });
                  expect(slotContent.length).to.be.greaterThan(0);
                },
              },
            },
          },

          // event tests
          events: {
            description: 'events',
            tests: {
              emitSelectEvent: {
                description: 'should emit nav-item-select when the item is clicked',
                test: async () => {
                  const el = this.component.querySelector('[nav-item]') as FluentNavItem;
                  const button = el.shadowRoot?.querySelector('.control') as HTMLButtonElement;

                  let selectEventEmitted = false;
                  el.addEventListener('nav-item-select', () => (selectEventEmitted = true));

                  button.click();
                  await elementUpdated(el);

                  expect(selectEventEmitted).to.be.true;
                },
              },
              emitExpandEvent: {
                description: 'should emit "nav-item-expand" when the item is clicked',
                test: async () => {
                  const el = this.component.querySelector('[nav-item]') as FluentNavItem;
                  el.split = false;

                  const defaultSlot = el.shadowRoot?.querySelector('slot:not([name])') as HTMLSlotElement;
                  const slotContent = defaultSlot.assignedElements({ flatten: true });

                  if (slotContent.length > 0) {
                    const button = el.shadowRoot?.querySelector('.control') as HTMLButtonElement;

                    let expandEventEmitted = false;
                    el.addEventListener('nav-item-expand', () => {
                      expandEventEmitted = true;
                    });

                    button.click();
                    await elementUpdated(el);

                    expect(expandEventEmitted).to.be.true;
                  }
                },
              },
            },
          },

          // interaction tests
          interactions: {
            description: 'interactions',
            tests: {
              selectedItem: {
                description: 'should set selected attribute when the item is clicked',
                test: async () => {
                  const el = this.component.querySelector('[nav-item]') as FluentNavItem;

                  el.addEventListener('nav-item-select', () => {
                    el.setAttribute('selected', '');
                  });

                  const button = el.shadowRoot?.querySelector('.control') as HTMLButtonElement;

                  button.click();
                  await elementUpdated(el);

                  expect(el.hasAttribute('selected')).to.be.true;
                },
              },
              expandItemWithChildren: {
                description: 'should toggle expanded attribute when the item is clicked',
                test: async () => {
                  const el = this.component.querySelector('[nav-item]') as FluentNavItem;
                  el.split = false;
                  el.expanded = false;

                  const defaultSlot = el.shadowRoot?.querySelector('slot:not([name])') as HTMLSlotElement;
                  const slotContent = defaultSlot.assignedElements({ flatten: true });

                  if (slotContent.length > 0) {
                    const button = el.shadowRoot?.querySelector('.control') as HTMLButtonElement;

                    button.click();
                    await elementUpdated(el);

                    expect(el.expanded).to.be.true;

                    button.click();
                    await elementUpdated(el);

                    expect(el.expanded).to.be.false;
                  }
                },
              },
            },
          },
        },
      },
    });
  }
}
