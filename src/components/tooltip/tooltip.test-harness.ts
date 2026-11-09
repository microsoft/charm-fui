// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { elementUpdated, expect } from '@open-wc/testing';
import { CoreTooltipTests } from '@charm-ux/core/dist/components/tooltip/tooltip.test-harness.js';
import type { FluentTooltip } from './index.js';

export class FluentTooltipTests<T extends FluentTooltip> extends CoreTooltipTests<T> {
  public constructor() {
    super();
    this.updateTests({
      tooltip: {
        description: 'tooltip',
        tests: {
          properties: {
            description: 'properties',
            tests: {
              appearance: {
                description: 'should reflect appearance attribute',
                test: async () => {
                  const el = this.component;
                  el.appearance = 'inverted';
                  await elementUpdated(el);
                  expect(el.appearance).to.equal('inverted');
                  expect(el.getAttribute('appearance')).to.equal('inverted');

                  el.appearance = 'normal';
                  await elementUpdated(el);
                  expect(el.appearance).to.equal('normal');
                },
              },
            },
          },
          methods: {
            description: 'methods',
            tests: {},
          },
          slots: {
            description: 'slots',
            tests: {},
          },
          events: {
            description: 'events',
            tests: {},
          },
          interactions: {
            description: 'interactions',
            tests: {},
          },
        },
      },
    });
  }
}
