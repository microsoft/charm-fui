// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { CharmElementTests } from '@charm-ux/core/dist/base/charm-element/charm-element.test-harness.js';
import { elementUpdated, expect } from '@open-wc/testing';
import type { FluentNavHeading } from './index.js';

export class FluentNavHeadingTests<T extends FluentNavHeading> extends CharmElementTests<T> {
  public constructor() {
    super();
    this.updateTests({
      navHeading: {
        description: 'navHeading',
        tests: {
          // attribute and property tests
          properties: {
            description: 'properties',
            tests: {
              roleAttribute: {
                description: 'The role attribute should be set to "listitem".',
                test: async () => {
                  const el = this.component.querySelector('[nav-heading]') as FluentNavHeading;

                  expect(el.getAttribute('role')).to.equal('listitem');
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
              defaultSlot: {
                description: 'places children in the default slot',
                test: async () => {
                  const el = this.component.querySelector('[nav-heading]') as FluentNavHeading;

                  el.innerHTML = 'Nav Heading Content';
                  await elementUpdated(el);

                  const defaultSlot = el.shadowRoot?.querySelector('slot:not(name)') as HTMLSlotElement;
                  expect(defaultSlot).to.not.be.null;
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
