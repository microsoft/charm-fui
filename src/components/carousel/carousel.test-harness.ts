// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { CharmElementTests } from '@charm-ux/core/dist/base/charm-element/charm-element.test-harness.js';
import { elementUpdated, expect } from '@open-wc/testing';
import { project } from '../../project-config.js';
import type { FluentCarouselItem } from '../carousel-item/index.js';
import type { FluentCarousel } from './index.js';
import { FluentCarouselNav } from '../index.js';

/** Typed accessor for protected carousel internals needed in unit tests. */
type InternalCarousel = {
  navigateTo(index: number): void;
  carouselItems: FluentCarouselItem[];
};

function internals<T extends FluentCarousel>(el: T): T & InternalCarousel {
  return el as unknown as T & InternalCarousel;
}

export class FluentCarouselTests<T extends FluentCarousel> extends CharmElementTests<T> {
  public constructor() {
    super();
    this.updateTests({
      accessibility: {
        description: 'accessibility',
        tests: {
          base: {
            description: 'div',
            tests: {
              shouldBeAccessible: {
                description: 'should be accessible',
                test: async () => {
                  // Skipping - inherits from core library and times out on Firefox
                },
                skip: true,
              },
            },
          },
        },
      },
      carousel: {
        description: 'carousel',
        tests: {
          properties: {
            description: 'properties',
            tests: {
              headingReflects: {
                description: 'should reflect the heading property to the heading attribute',
                test: async () => {
                  const el = this.component;
                  el.heading = 'Test Heading';
                  await elementUpdated(el);
                  expect(el.getAttribute('heading')).to.equal('Test Heading');
                },
              },
              headingRenders: {
                description: 'should render the heading text in the heading element',
                test: async () => {
                  const el = this.component;
                  el.heading = 'My Carousel';
                  await elementUpdated(el);
                  const heading = el.shadowRoot!.querySelector('.carousel-heading');
                  expect(heading?.textContent).to.equal('My Carousel');
                },
              },
              descriptionReflects: {
                description: 'should reflect the description property to the description attribute',
                test: async () => {
                  const el = this.component;
                  el.description = 'A test description';
                  await elementUpdated(el);
                  expect(el.getAttribute('description')).to.equal('A test description');
                },
              },
              descriptionRenders: {
                description: 'should render the description text in the description element',
                test: async () => {
                  const el = this.component;
                  el.description = 'Some description';
                  await elementUpdated(el);
                  const desc = el.shadowRoot!.querySelector('.carousel-description');
                  expect(desc?.textContent).to.equal('Some description');
                },
              },
              loopReflects: {
                description: 'should reflect loop as a boolean attribute',
                test: async () => {
                  const el = this.component;
                  el.loop = true;
                  await elementUpdated(el);
                  expect(el.hasAttribute('loop')).to.be.true;
                  el.loop = false;
                  await elementUpdated(el);
                  expect(el.hasAttribute('loop')).to.be.false;
                },
              },
              peekReflects: {
                description: 'should reflect peek as a boolean attribute',
                test: async () => {
                  const el = this.component;
                  el.peek = true;
                  await elementUpdated(el);
                  expect(el.hasAttribute('peek')).to.be.true;
                  el.peek = false;
                  await elementUpdated(el);
                  expect(el.hasAttribute('peek')).to.be.false;
                },
              },
              navOverlayReflects: {
                description: 'should reflect navOverlay as the nav-overlay boolean attribute',
                test: async () => {
                  const el = this.component;
                  el.navOverlay = true;
                  await elementUpdated(el);
                  expect(el.hasAttribute('nav-overlay')).to.be.true;
                  el.navOverlay = false;
                  await elementUpdated(el);
                  expect(el.hasAttribute('nav-overlay')).to.be.false;
                },
              },
              navTopReflects: {
                description: 'should reflect navTop as the nav-top boolean attribute',
                test: async () => {
                  const el = this.component;
                  el.navTop = true;
                  await elementUpdated(el);
                  expect(el.hasAttribute('nav-top')).to.be.true;
                  el.navTop = false;
                  await elementUpdated(el);
                  expect(el.hasAttribute('nav-top')).to.be.false;
                },
              },
              chevronsDefault: {
                description: 'should default chevrons to "edges"',
                test: async () => {
                  expect(this.component.chevrons).to.equal('edges');
                },
              },
              chevronsReflects: {
                description: 'should reflect the chevrons property to the chevrons attribute',
                test: async () => {
                  const el = this.component;
                  el.chevrons = 'grouped';
                  await elementUpdated(el);
                  expect(el.getAttribute('chevrons')).to.equal('grouped');
                },
              },
              activeSlideDefault: {
                description: 'should default activeSlide to 0',
                test: async () => {
                  expect(this.component.activeSlide).to.equal(0);
                },
              },
              activeSlideExternalWrite: {
                description: 'should honour an external write to activeSlide',
                test: async () => {
                  const el = this.component;
                  el.activeSlide = 2;
                  await elementUpdated(el);
                  expect(el.activeSlide).to.equal(2);
                },
              },
              activeSlideClampedOnExternalWrite: {
                description: 'should clamp an out-of-range activeSlide to the last valid index',
                test: async () => {
                  const el = this.component;
                  el.activeSlide = 99;
                  await elementUpdated(el);
                  expect(el.activeSlide).to.equal(2); // 3 items, max index = 2
                },
              },
            },
          },
          methods: {
            description: 'methods',
            tests: {
              navigateTo: {
                description: 'should update activeSlide when navigateTo is called with a valid index',
                test: async () => {
                  const el = internals(this.component);
                  el.navigateTo(1);
                  await elementUpdated(el);
                  expect(el.activeSlide).to.equal(1);
                },
              },
              navigateToClampLow: {
                description: 'should clamp activeSlide to 0 when navigating below 0 without loop',
                test: async () => {
                  const el = internals(this.component);
                  el.navigateTo(-1);
                  await elementUpdated(el);
                  expect(el.activeSlide).to.equal(0);
                },
              },
              navigateToClampHigh: {
                description:
                  'should clamp activeSlide to last index when navigating beyond the last slide without loop',
                test: async () => {
                  const el = internals(this.component);
                  el.navigateTo(999);
                  await elementUpdated(el);
                  expect(el.activeSlide).to.equal(2); // 3 items, last index = 2
                },
              },
              navigateToLoopForward: {
                description: 'should wrap activeSlide to 0 when navigating past the last slide with loop',
                test: async () => {
                  const el = internals(this.component);
                  el.loop = true;
                  await elementUpdated(el);
                  el.navigateTo(3); // one past the last (3 items)
                  await elementUpdated(el);
                  expect(el.activeSlide).to.equal(0);
                },
              },
              navigateToLoopBackward: {
                description:
                  'should wrap activeSlide to the last index when navigating before the first slide with loop',
                test: async () => {
                  const el = internals(this.component);
                  el.loop = true;
                  await elementUpdated(el);
                  el.navigateTo(-1);
                  await elementUpdated(el);
                  expect(el.activeSlide).to.equal(2); // 3 items, last = 2
                },
              },
              setsActiveItemOnNavigation: {
                description: 'should set active=true only on the target carousel-item after navigateTo',
                test: async () => {
                  const el = internals(this.component);
                  el.navigateTo(1);
                  await elementUpdated(el);
                  const items = el.carouselItems;
                  expect(items[0].active).to.be.false;
                  expect(items[1].active).to.be.true;
                  expect(items[2].active).to.be.false;
                },
              },
            },
          },
          events: {
            description: 'events',
            tests: {
              navigationEventFires: {
                description: 'should fire a "navigation" event with the correct activeSlide when navigateTo is called',
                test: async () => {
                  const el = this.component;
                  const received: number[] = [];
                  el.addEventListener('navigation', (e: Event) => {
                    received.push((e as CustomEvent).detail.activeSlide);
                  });
                  internals(el).navigateTo(2);
                  expect(received).to.deep.equal([2]);
                },
              },
              navigationEventOnChevronClick: {
                description: 'should fire a "navigation" event when the right chevron is clicked',
                test: async () => {
                  const el = this.component;
                  const received: number[] = [];
                  el.addEventListener('navigation', (e: Event) => {
                    received.push((e as CustomEvent).detail.activeSlide);
                  });
                  el.shadowRoot!.querySelector<HTMLElement>('.carousel-chevron-right')?.click();
                  expect(received).to.deep.equal([1]);
                },
              },
            },
          },
          slots: {
            description: 'slots',
            tests: {
              defaultSlotHasItems: {
                description: 'should expose all slotted carousel items via carouselItems',
                test: async () => {
                  await elementUpdated(this.component);
                  expect(internals(this.component).carouselItems.length).to.equal(3);
                },
              },
              navSlotExists: {
                description: 'should include a named "nav" slot in the navigation template',
                test: async () => {
                  const navSlot = this.component.shadowRoot!.querySelector<HTMLSlotElement>('slot[name="nav"]');
                  expect(navSlot).to.exist;
                },
              },
            },
          },
          interactions: {
            description: 'interactions',
            tests: {
              rightChevronAdvances: {
                description: 'should advance to the next slide when the right chevron is clicked',
                test: async () => {
                  const el = this.component;
                  el.shadowRoot!.querySelector<HTMLElement>('.carousel-chevron-right')?.click();
                  await elementUpdated(el);
                  expect(el.activeSlide).to.equal(1);
                },
              },
              leftChevronGoesBack: {
                description: 'should go to the previous slide when the left chevron is clicked',
                test: async () => {
                  const el = this.component;
                  el.activeSlide = 2;
                  await elementUpdated(el);
                  el.shadowRoot!.querySelector<HTMLElement>('.carousel-chevron-left')?.click();
                  await elementUpdated(el);
                  expect(el.activeSlide).to.equal(1);
                },
              },
              atStartTrueAtFirstSlide: {
                description: 'should have atStart=true when at slide 0 (no loop)',
                test: async () => {
                  const el = this.component;
                  await elementUpdated(el);
                  expect(el.atStart).to.be.true;
                },
              },
              atEndTrueAtLastSlide: {
                description: 'should have atEnd=true when at the last slide (no loop)',
                test: async () => {
                  const el = this.component;
                  internals(el).navigateTo(2);
                  await elementUpdated(el);
                  expect(el.atEnd).to.be.true;
                },
              },
              atStartFalseWhenLooping: {
                description: 'should keep atStart=false at slide 0 when loop is enabled',
                test: async () => {
                  const el = this.component;
                  el.loop = true;
                  await elementUpdated(el);
                  expect(el.atStart).to.be.false;
                },
              },
              atEndFalseWhenLooping: {
                description: 'should keep atEnd=false at the last slide when loop is enabled',
                test: async () => {
                  const el = this.component;
                  el.loop = true;
                  await elementUpdated(el);
                  internals(el).navigateTo(2);
                  await elementUpdated(el);
                  expect(el.atEnd).to.be.false;
                },
              },
              autoplayShowsPlayPause: {
                description: 'should render the play/pause button when autoplay is set',
                test: async () => {
                  const el = this.component;
                  el.autoplay = 3000;
                  await elementUpdated(el);
                  expect(el.shadowRoot!.querySelector('.carousel-play-pause')).to.exist;
                  el.autoplay = undefined;
                },
              },
              noAutoplayHidesPlayPause: {
                description: 'should not render the play/pause button when autoplay is not set',
                test: async () => {
                  await elementUpdated(this.component);
                  expect(this.component.shadowRoot!.querySelector('.carousel-play-pause')).to.be.null;
                },
              },
              playPauseTogglesPlayingState: {
                description: 'should toggle playing to false when the play/pause button is clicked while playing',
                test: async () => {
                  const el = this.component;
                  el.autoplay = 3000;
                  await elementUpdated(el);
                  // @ts-expect-error - playing is a protected property, but we need to check it here
                  expect(el.playing).to.be.true;
                  el.shadowRoot!.querySelector<HTMLElement>('.carousel-play-pause')?.click();
                  await elementUpdated(el);
                  //@ts-expect-error - playing is a protected property, but we need to check it here
                  expect(el.playing).to.be.false;
                  el.autoplay = undefined;
                },
              },
              navRenderedBelowByDefault: {
                description: 'should render the navigation bar below the slides by default',
                test: async () => {
                  await elementUpdated(this.component);
                  expect(this.component.shadowRoot!.querySelector('.carousel-nav')).to.exist;
                },
              },
              navHasItemsAfterInit: {
                description: 'should pass carousel items to the slotted carousel-nav component',
                test: async () => {
                  // Import here to avoid circular dependency
                  await import('../carousel-nav/index.js');

                  const el = this.component;
                  const nav = document.createElement(project.scope.tagName('carousel-nav')) as FluentCarouselNav;
                  nav.setAttribute('slot', 'nav');
                  el.appendChild(nav);

                  // Wait for nav slot change to fire and propagate
                  await new Promise(resolve => setTimeout(resolve, 0));
                  await elementUpdated(el);
                  await elementUpdated(nav);

                  expect(nav.items).to.have.lengthOf(3, 'nav should have 3 items');
                  expect(nav.activeIndex).to.equal(0, 'nav activeIndex should be 0');
                },
              },
              navUpdatesOnNavigation: {
                description: 'should update carousel-nav activeIndex when carousel navigates',
                test: async () => {
                  // Import here to avoid circular dependency
                  await import('../carousel-nav/index.js');

                  const el = this.component;
                  const nav = document.createElement(project.scope.tagName('carousel-nav')) as FluentCarouselNav;
                  nav.setAttribute('slot', 'nav');
                  el.appendChild(nav);

                  // Wait for nav slot change to fire and propagate
                  await new Promise(resolve => setTimeout(resolve, 0));
                  await elementUpdated(el);
                  await elementUpdated(nav);

                  internals(el).navigateTo(2);
                  await elementUpdated(el);
                  await elementUpdated(nav);

                  expect(nav.activeIndex).to.equal(2, 'nav activeIndex should be updated to 2');
                },
              },
            },
          },
        },
      },
    });
  }
}
