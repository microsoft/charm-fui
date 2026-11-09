// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { aTimeout, elementUpdated, expect } from '@open-wc/testing';
import { CharmElementTests } from '@charm-ux/core/dist/base/charm-element/charm-element.test-harness.js';
import type { FluentCarouselItem } from './index.js';

export class FluentCarouselItemTests<T extends FluentCarouselItem> extends CharmElementTests<T> {
  public constructor() {
    super();
    this.updateTests({
      carouselItem: {
        description: 'carouselItem',
        tests: {
          properties: {
            description: 'properties',
            tests: {
              ariaCurrent: {
                description: 'should set aria-current="page" when active is true and omit it otherwise',
                test: async () => {
                  const el = this.component;

                  el.active = true;
                  await elementUpdated(el);
                  await aTimeout(200);
                  expect(el.getAttribute('aria-current')).to.equal('page');

                  el.active = false;
                  await elementUpdated(el);
                  await aTimeout(200);
                  expect(el.hasAttribute('aria-current')).to.be.false;
                },
              },
            },
          },
        },
      },
    });
  }
}
