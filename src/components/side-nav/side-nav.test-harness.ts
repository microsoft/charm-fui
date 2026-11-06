// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { aTimeout, elementUpdated, expect } from '@open-wc/testing';
import { CharmElementTests } from '@charm-ux/core/dist/base/charm-element/charm-element.test-harness.js';
import { sendKeys } from '@web/test-runner-commands';
import FluentNavItem from '../nav-item/nav-item.js';
import type { FluentSideNav } from './index.js';

export class FluentSideNavTests<T extends FluentSideNav> extends CharmElementTests<T> {
  public constructor() {
    super();
    this.tests = {
      ...this.tests,
      ...{
        sideNav: {
          description: 'side-nav',
          tests: {
            // attribute and property tests
            properties: {
              description: 'properties',
              tests: {
                expandModeMultiple: {
                  description: 'should handle multiple expand mode correctly',
                  test: async () => {
                    const el = this.component;
                    const navItems = Array.from(el.querySelectorAll('[nav-item]')) as FluentNavItem[];
                    el.expandMode = 'multiple';
                    await elementUpdated(el);
                    const button1 = navItems[1].shadowRoot?.querySelector('.control') as HTMLButtonElement;
                    const button2 = navItems[5].shadowRoot?.querySelector('.control') as HTMLButtonElement;
                    navItems[1].expanded = false;
                    navItems[5].expanded = false;
                    button1.click();
                    await elementUpdated(el);
                    button2.click();
                    await elementUpdated(el);
                    expect(navItems[1].expanded).to.be.true;
                    expect(navItems[5].expanded).to.be.true;
                  },
                },
                expandModeSingle: {
                  description: 'should handle single expand mode correctly',
                  test: async () => {
                    const el = this.component;
                    const navItems = Array.from(el.querySelectorAll('[nav-item]')) as FluentNavItem[];
                    el.expandMode = 'single';
                    await elementUpdated(el);
                    const button1 = navItems[1].shadowRoot?.querySelector('.control') as HTMLButtonElement;
                    const button2 = navItems[5].shadowRoot?.querySelector('.control') as HTMLButtonElement;
                    navItems[1].expanded = false;
                    navItems[5].expanded = false;
                    button1.click();
                    await elementUpdated(el);
                    button2.click();
                    await elementUpdated(el);
                    expect(navItems[1].expanded).to.be.false;
                    expect(navItems[5].expanded).to.be.true;
                  },
                },
                setSelectedItem: {
                  description: 'should set the selected item correctly',
                  test: async () => {
                    const el = this.component;
                    const navItems = Array.from(el.querySelectorAll('[nav-item]')) as FluentNavItem[];
                    el.selectedItem = navItems[2];
                    await elementUpdated(el);
                    expect(navItems[2].selected).to.be.true;
                    expect(navItems[0].selected).to.be.false;
                  },
                },
              },
            },

            // method tests
            methods: {
              description: 'methods',
              tests: {
                indicatorMovesCorrectly: {
                  description: 'should move the indicator from child item to parent item correctly',
                  test: async () => {
                    const el = this.component;
                    await aTimeout(20);

                    const navItems = Array.from(el.querySelectorAll('[nav-item]:not([hidden]')) as FluentNavItem[];

                    const button1 = navItems[2].shadowRoot?.querySelector('.control') as HTMLButtonElement;
                    const button2 = navItems[5].shadowRoot?.querySelector('.control') as HTMLButtonElement;

                    expect(navItems[2].expanded).to.be.true;

                    button2.click();
                    await elementUpdated(el);

                    expect(navItems[5].selected).to.be.true;

                    button1.click();
                    await elementUpdated(el);

                    expect(navItems[2].expanded).to.be.false;
                    expect(navItems[2].selected).to.be.true;

                    expect(navItems[5].selected).to.be.false;

                    button1.click();
                    await elementUpdated(el);

                    expect(navItems[2].expanded).to.be.true;
                    expect(navItems[2].selected).to.be.false;

                    expect(navItems[5].selected).to.be.true;
                  },
                },
                indicatorClearedFromChild: {
                  description:
                    'should clear indicator from child item when the group is collapsed and a level one nav item is selected',
                  test: async () => {
                    const el = this.component;
                    await aTimeout(20);

                    const navItems = Array.from(el.querySelectorAll('[nav-item]:not([hidden]')) as FluentNavItem[];

                    const expandButton = navItems[2].shadowRoot?.querySelector('.control') as HTMLButtonElement;
                    const childButton = navItems[3].shadowRoot?.querySelector('.control') as HTMLButtonElement;
                    const siblingButton = navItems[0].shadowRoot?.querySelector('.control') as HTMLButtonElement;

                    expect(navItems[2].expanded).to.be.true;

                    childButton.click();
                    await elementUpdated(el);

                    expect(navItems[3].selected).to.be.true;

                    expandButton.click();
                    await elementUpdated(el);

                    expect(navItems[2].expanded).to.be.false;
                    expect(navItems[2].selected).to.be.true;
                    expect(navItems[3].selected).to.be.false;

                    siblingButton.click();
                    await elementUpdated(el);

                    expect(navItems[2].selected).to.be.false;
                    expect(navItems[3].selected).to.be.false;
                    expect(navItems[0].selected).to.be.true;

                    expandButton.click();
                    await elementUpdated(el);

                    expect(navItems[0].selected).to.be.true;
                    expect(navItems[3].selected).to.be.false;
                  },
                },
              },
            },

            // slot tests
            slots: {
              description: 'slots',
              tests: {
                placesChildrenInDefaultSlot: {
                  description: 'should place children in the default slot',
                  test: async () => {
                    const el = this.component;
                    const defaultSlot = el.shadowRoot?.querySelector('slot:not([name])') as HTMLSlotElement;

                    expect(defaultSlot).to.not.be.undefined;

                    const slotChildren = defaultSlot.assignedElements();
                    expect(slotChildren.length).to.equal(4);
                  },
                },
              },
            },

            // event tests
            events: {
              description: 'events',
              tests: {
                eventPropagation: {
                  description: 'should correctly propagate custom events',
                  test: async () => {
                    const el = this.component;
                    const navItem = el.querySelector('[nav-item]') as FluentNavItem;
                    const button = navItem.shadowRoot?.querySelector('.control') as HTMLButtonElement;

                    let selectEventEmitted = false;

                    el.addEventListener('nav-item-select', () => {
                      selectEventEmitted = true;
                    });

                    button.click();
                    await elementUpdated(el);

                    expect(selectEventEmitted).to.be.true;
                  },
                },
              },
            },

            // interaction tests
            interactions: {
              description: 'interactions',
              tests: {
                itemSelection: {
                  description: 'should handle item selection correctly when an item is clicked',
                  test: async () => {
                    const el = this.component;
                    const navItems = Array.from(el.querySelectorAll('[nav-item]:not([hidden])')) as FluentNavItem[];

                    const navItem1 = navItems[0];
                    const navItem4 = navItems[3];

                    const button1 = navItem1.shadowRoot?.querySelector('.control') as HTMLButtonElement;
                    const button2 = navItem4.shadowRoot?.querySelector('.control') as HTMLButtonElement;

                    button1.click();
                    await elementUpdated(el);
                    await aTimeout(50);

                    expect(navItem1.selected).to.be.true;

                    button2.click();
                    await elementUpdated(el);
                    await aTimeout(50);

                    expect(navItem1.selected).to.be.false;
                    expect(navItem4.selected).to.be.true;
                  },
                },
                focusOnFirstItem: {
                  description: 'should set focus on first item when tabbing into the nav',
                  test: async () => {
                    const el = this.component;
                    const navItems = Array.from(el.querySelectorAll('[nav-item]:not([hidden])')) as FluentNavItem[];

                    await elementUpdated(el);

                    await sendKeys({ press: 'Tab' });
                    await elementUpdated(el);

                    navItems[0].focus();
                    await elementUpdated(el);

                    expect(el.querySelectorAll('[nav-item]')[0].getAttribute('tabindex')).to.equal('0');
                  },
                },
                focusOnHome: {
                  description: 'should set tabindex="0" on first item when Home key is pressed',
                  test: async () => {
                    const el = this.component;
                    const navItems = Array.from(el.querySelectorAll('[nav-item]:not([hidden])')) as FluentNavItem[];

                    await sendKeys({ press: 'ArrowDown' });
                    await elementUpdated(el);

                    await sendKeys({ press: 'ArrowDown' });
                    await elementUpdated(el);

                    await sendKeys({ press: 'Home' });
                    await elementUpdated(el);

                    expect(navItems[0].getAttribute('tabindex')).to.equal('0');
                  },
                },
                focusOnEnd: {
                  description: 'should focus the last item when End key is pressed',
                  test: async () => {
                    const el = this.component;
                    await aTimeout(20);

                    const navItems = Array.from(el.querySelectorAll('[nav-item]:not([hidden])')) as FluentNavItem[];

                    navItems[1].focus();
                    await elementUpdated(el);

                    await sendKeys({ press: 'End' });

                    expect(navItems[6].getAttribute('tabindex')).to.equal('0');
                  },
                },
                arrowUpAndDown: {
                  description: 'should navigate up and down when ArrowUp and ArrowDown keys are pressed',
                  test: async () => {
                    const el = this.component;
                    await aTimeout(20);

                    const navItems = Array.from(el.querySelectorAll('[nav-item]:not([hidden])')) as FluentNavItem[];

                    await sendKeys({ press: 'Tab' });
                    expect(navItems[0].getAttribute('tabindex')).to.equal('0');

                    await sendKeys({ press: 'ArrowDown' });
                    await elementUpdated(el);

                    navItems[1].focus();

                    await sendKeys({ press: 'ArrowDown' });
                    await elementUpdated(el);

                    navItems[2].focus();

                    await sendKeys({ press: 'ArrowDown' });
                    await elementUpdated(el);

                    navItems[3].focus();

                    await sendKeys({ press: 'ArrowUp' });
                    await elementUpdated(el);

                    navItems[2].focus();
                  },
                },
                loopingThroughItems: {
                  description: 'should loop through items when ArrowUp and ArrowDown keys are pressed',
                  test: async () => {
                    const el = this.component;
                    await aTimeout(20);

                    const navItems = Array.from(el.querySelectorAll('[nav-item]:not([hidden])')) as FluentNavItem[];

                    await sendKeys({ press: 'ArrowUp' });
                    await elementUpdated(el);

                    navItems[1].focus();

                    await sendKeys({ press: 'ArrowUp' });
                    await elementUpdated(el);

                    navItems[0].focus();

                    await sendKeys({ press: 'ArrowUp' });
                    await elementUpdated(el);

                    navItems[6].focus();

                    await sendKeys({ press: 'ArrowDown' });
                    await elementUpdated(el);

                    navItems[0].focus();
                  },
                },
                setFocusOnLastFocusedItem: {
                  description: 'should set focus on the last focused item when navigating back to side nav',
                  test: async () => {
                    const el = this.component;
                    await aTimeout(20);

                    const navItems = Array.from(el.querySelectorAll('[nav-item]:not([hidden])')) as FluentNavItem[];

                    navItems[3].focus();
                    await elementUpdated(el);

                    await sendKeys({ press: 'Tab' });
                    await elementUpdated(el);

                    await sendKeys({ press: 'Shift+Tab' });
                    await elementUpdated(el);

                    navItems[3].focus();
                  },
                },
                ignoreHiddenItems: {
                  description: 'should ignore hidden items when navigating',
                  test: async () => {
                    const el = this.component;
                    await aTimeout(20);

                    const navItems = Array.from(el.querySelectorAll('[nav-item]:not([hidden])')) as FluentNavItem[];

                    navItems[1].focus();
                    await elementUpdated(el);

                    await sendKeys({ press: 'ArrowDown' });
                    await elementUpdated(el);

                    navItems[2].focus();
                  },
                },
              },
            },
          },
        },
      },
    };
  }
}
