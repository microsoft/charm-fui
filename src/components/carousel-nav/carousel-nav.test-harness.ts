// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { elementUpdated, expect } from '@open-wc/testing';
import { CharmElementTests } from '@charm-ux/core/dist/base/charm-element/charm-element.test-harness.js';
import type { FluentCarouselNav } from './index.js';
import type { FluentCarouselItem } from '../carousel-item/carousel-item.js';
/**
 * Set up carousel-nav with test data: items array and goTo callback.
 */
function setupNav(nav: FluentCarouselNav, count: number, activeIndex = 0): number[] {
  const received: number[] = [];
  nav.items = Array.from({ length: count }, (_, i) => {
    const item = document.createElement('div');
    item.textContent = `Item ${i + 1}`;
    return item as unknown as FluentCarouselItem;
  });
  nav.activeIndex = activeIndex;
  nav.goTo = (index: number) => {
    nav.activeIndex = index;
    received.push(index);
  };
  return received;
}

/** Dispatch a KeyboardEvent directly on a shadow-DOM element. */
function dispatchKey(target: HTMLElement, key: string): void {
  target.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true }));
}

export class FluentCarouselNavTests<T extends FluentCarouselNav> extends CharmElementTests<T> {
  public constructor() {
    super();
    this.updateTests({
      carouselNav: {
        description: 'carouselNav',
        tests: {
          properties: {
            description: 'properties',
            tests: {
              navTypeDefault: {
                description: 'should default navType to "pips"',
                test: async () => {
                  expect(this.component.navType).to.equal('pips');
                },
              },
              navTypeReflects: {
                description: 'should reflect navType property to the nav-type attribute',
                test: async () => {
                  const el = this.component;
                  el.navType = 'number';
                  await elementUpdated(el);
                  expect(el.getAttribute('nav-type')).to.equal('number');
                },
              },
              navTypeFromAttribute: {
                description: 'should set the navType property when the nav-type attribute is set',
                test: async () => {
                  const el = this.component;
                  el.setAttribute('nav-type', 'letter');
                  await elementUpdated(el);
                  expect(el.navType).to.equal('letter');
                },
              },
            },
          },
          methods: {
            description: 'methods',
            tests: {},
          },
          events: {
            description: 'events',
            tests: {
              clickCallsGoTo: {
                description: 'should call goTo with the correct index when a nav item is clicked',
                test: async () => {
                  const el = this.component;
                  const received = setupNav(el, 4);
                  await elementUpdated(el);

                  const navItems = el.shadowRoot!.querySelectorAll<HTMLElement>('.nav-item');
                  navItems[2].click();

                  expect(received).to.deep.equal([2]);
                },
              },
            },
          },
          interactions: {
            description: 'interactions',
            tests: {
              containerGroupRole: {
                description: 'should render the nav container with role="group" and aria-label="Slide navigation"',
                test: async () => {
                  const el = this.component;
                  setupNav(el, 3);
                  await elementUpdated(el);

                  const container = el.shadowRoot!.querySelector('.nav-container');
                  expect(container?.getAttribute('role')).to.equal('group');
                  expect(container?.getAttribute('aria-label')).to.equal('Slide navigation');
                },
              },
              navItemsHaveRoleButton: {
                description: 'should give every pip role="button"',
                test: async () => {
                  const el = this.component;
                  setupNav(el, 3);
                  await elementUpdated(el);

                  const navItems = el.shadowRoot!.querySelectorAll('.nav-item');
                  expect(navItems.length).to.equal(3);
                  navItems.forEach(item => {
                    expect(item.getAttribute('role')).to.equal('button');
                  });
                },
              },
              rovingTabindex: {
                description: 'should set tabindex="0" on the active item and tabindex="-1" on all others',
                test: async () => {
                  const el = this.component;
                  setupNav(el, 3, 1);
                  await elementUpdated(el);

                  const navItems = el.shadowRoot!.querySelectorAll<HTMLElement>('.nav-item');
                  expect(navItems[0].tabIndex).to.equal(-1);
                  expect(navItems[1].tabIndex).to.equal(0);
                  expect(navItems[2].tabIndex).to.equal(-1);
                },
              },
              ariaCurrent: {
                description: 'should set aria-current="true" only on the active nav item',
                test: async () => {
                  const el = this.component;
                  setupNav(el, 3, 2);
                  await elementUpdated(el);

                  const navItems = el.shadowRoot!.querySelectorAll('.nav-item');
                  expect(navItems[0].getAttribute('aria-current')).to.equal('false');
                  expect(navItems[1].getAttribute('aria-current')).to.equal('false');
                  expect(navItems[2].getAttribute('aria-current')).to.equal('true');
                },
              },
              ariaLabels: {
                description: 'should label each nav item "Slide N of M"',
                test: async () => {
                  const el = this.component;
                  setupNav(el, 3);
                  await elementUpdated(el);

                  const navItems = el.shadowRoot!.querySelectorAll('.nav-item');
                  expect(navItems[0].getAttribute('aria-label')).to.equal('Slide 1 of 3');
                  expect(navItems[1].getAttribute('aria-label')).to.equal('Slide 2 of 3');
                  expect(navItems[2].getAttribute('aria-label')).to.equal('Slide 3 of 3');
                },
              },
              arrowRightAdvances: {
                description: 'should advance to the next slide on ArrowRight',
                test: async () => {
                  const el = this.component;
                  setupNav(el, 3, 0);
                  await elementUpdated(el);

                  const container = el.shadowRoot!.querySelector<HTMLElement>('.nav-container')!;
                  dispatchKey(container, 'ArrowRight');
                  await elementUpdated(el);

                  expect(el.activeIndex).to.equal(1);
                },
              },
              arrowLeftGoesBack: {
                description: 'should go to the previous slide on ArrowLeft',
                test: async () => {
                  const el = this.component;
                  setupNav(el, 3, 2);
                  await elementUpdated(el);

                  const container = el.shadowRoot!.querySelector<HTMLElement>('.nav-container')!;
                  dispatchKey(container, 'ArrowLeft');
                  await elementUpdated(el);

                  expect(el.activeIndex).to.equal(1);
                },
              },
              homeGoesToFirst: {
                description: 'should go to the first slide on Home',
                test: async () => {
                  const el = this.component;
                  setupNav(el, 3, 2);
                  await elementUpdated(el);

                  const container = el.shadowRoot!.querySelector<HTMLElement>('.nav-container')!;
                  dispatchKey(container, 'Home');
                  await elementUpdated(el);

                  expect(el.activeIndex).to.equal(0);
                },
              },
              endGoesToLast: {
                description: 'should go to the last slide on End',
                test: async () => {
                  const el = this.component;
                  setupNav(el, 3, 0);
                  await elementUpdated(el);

                  const container = el.shadowRoot!.querySelector<HTMLElement>('.nav-container')!;
                  dispatchKey(container, 'End');
                  await elementUpdated(el);

                  expect(el.activeIndex).to.equal(2);
                },
              },
              arrowRightWraps: {
                description: 'should wrap from the last slide back to the first on ArrowRight',
                test: async () => {
                  const el = this.component;
                  setupNav(el, 3, 2);
                  await elementUpdated(el);

                  const container = el.shadowRoot!.querySelector<HTMLElement>('.nav-container')!;
                  dispatchKey(container, 'ArrowRight');
                  await elementUpdated(el);

                  expect(el.activeIndex).to.equal(0);
                },
              },
              arrowLeftWraps: {
                description: 'should wrap from the first slide to the last on ArrowLeft',
                test: async () => {
                  const el = this.component;
                  setupNav(el, 3, 0);
                  await elementUpdated(el);

                  const container = el.shadowRoot!.querySelector<HTMLElement>('.nav-container')!;
                  dispatchKey(container, 'ArrowLeft');
                  await elementUpdated(el);

                  expect(el.activeIndex).to.equal(2);
                },
              },
              selectSkipsArrowNav: {
                description: 'should not handle arrow key navigation for the select nav type',
                test: async () => {
                  const el = this.component;
                  el.navType = 'select';
                  const received = setupNav(el, 3, 0);
                  await elementUpdated(el);

                  const container = el.shadowRoot!.querySelector<HTMLElement>('.nav-container')!;
                  dispatchKey(container, 'ArrowRight');

                  expect(received).to.be.empty;
                },
              },
              pipsActivePipClass: {
                description: 'should apply the pip-active class to the active pip',
                test: async () => {
                  const el = this.component;
                  setupNav(el, 3, 1);
                  await elementUpdated(el);
                  const navItems = el.shadowRoot!.querySelectorAll<HTMLElement>('.nav-item');
                  expect(navItems[0].classList.contains('pip-active')).to.be.false;
                  expect(navItems[1].classList.contains('pip-active')).to.be.true;
                  expect(navItems[2].classList.contains('pip-active')).to.be.false;
                },
              },
              numberNavType: {
                description: 'should render numeric labels for the number nav type',
                test: async () => {
                  const el = this.component;
                  el.navType = 'number';
                  setupNav(el, 3);
                  await elementUpdated(el);
                  const navItems = el.shadowRoot!.querySelectorAll<HTMLElement>('.nav-item');
                  expect(navItems[0].textContent?.trim()).to.equal('1');
                  expect(navItems[1].textContent?.trim()).to.equal('2');
                  expect(navItems[2].textContent?.trim()).to.equal('3');
                },
              },
              letterNavType: {
                description: 'should render letter labels for the letter nav type',
                test: async () => {
                  const el = this.component;
                  el.navType = 'letter';
                  setupNav(el, 3);
                  await elementUpdated(el);

                  const navItems = el.shadowRoot!.querySelectorAll<HTMLElement>('.nav-item');
                  expect(navItems[0].textContent?.trim()).to.equal('A');
                  expect(navItems[1].textContent?.trim()).to.equal('B');
                  expect(navItems[2].textContent?.trim()).to.equal('C');
                },
              },
              pipsCompactAdjacentClass: {
                description: 'should apply pip-adjacent class to the items adjacent to the active pip',
                test: async () => {
                  const el = this.component;
                  el.navType = 'pips-compact';
                  setupNav(el, 5, 2);
                  await elementUpdated(el);

                  const navItems = el.shadowRoot!.querySelectorAll<HTMLElement>('.nav-item');
                  expect(navItems[1].classList.contains('pip-adjacent')).to.be.true;
                  expect(navItems[3].classList.contains('pip-adjacent')).to.be.true;
                  expect(navItems[0].classList.contains('pip-adjacent')).to.be.false;
                  expect(navItems[4].classList.contains('pip-adjacent')).to.be.false;
                },
              },
            },
          },
        },
      },
    });
  }
}
