// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { CoreCardTests } from '@charm-ux/core/dist/components/card/card.test-harness.js';
import { elementUpdated, expect } from '@open-wc/testing';
import type { FluentCard } from './index.js';

export class FluentCardTests<T extends FluentCard> extends CoreCardTests<T> {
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
      card: {
        description: 'card',
        tests: {
          // attribute and property tests
          properties: {
            description: 'properties',
            tests: {
              appearance: {
                description: 'should reflect appearance attribute',
                test: async () => {
                  const el = this.component;
                  el.appearance = 'filled';
                  await elementUpdated(el);
                  expect(el.appearance).to.equal('filled');
                  expect(el.getAttribute('appearance')).to.equal('filled');

                  el.appearance = 'outline';
                  await elementUpdated(el);
                  expect(el.appearance).to.equal('outline');

                  el.appearance = 'subtle';
                  await elementUpdated(el);
                  expect(el.appearance).to.equal('subtle');
                },
              },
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
            tests: {
              mediaStartSlot: {
                description: 'places children in the media start slot',
                test: async () => {
                  const el = this.component;
                  const slotContent = '<div slot="media-start">Media Start Content</div>';

                  el.innerHTML = slotContent;
                  await elementUpdated(el);

                  const mediaStartSlot = el.shadowRoot?.querySelector('slot[name="media-start"]') as HTMLSlotElement;
                  const assignedElements = mediaStartSlot.assignedElements({ flatten: true });

                  expect(assignedElements.length).to.equal(1);
                  expect(assignedElements[0].textContent).to.contain('Media Start Content');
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
            tests: {},
          },
        },
      },
    });
  }
}
