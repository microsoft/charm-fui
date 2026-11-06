// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { CoreAccordionTests } from '@charm-ux/core/dist/components/accordion/accordion.test-harness.js';
import { elementUpdated, expect } from '@open-wc/testing';
import type { FluentAccordion } from './index.js';

export class FluentAccordionTests<T extends FluentAccordion> extends CoreAccordionTests<T> {
  public constructor() {
    super();
    this.updateTests({
      accordion: {
        description: 'accordion',
        tests: {
          properties: {
            description: 'properties',
            tests: {
              sizeProperty: {
                description: 'should correctly reflect size property',
                test: async () => {
                  const el = this.component;

                  el.size = 'large';
                  await elementUpdated(el);

                  expect(el.size).to.equal('large');
                  expect(el.getAttribute('size')).to.equal('large');

                  el.size = 'small';
                  await elementUpdated(el);
                  expect(el.size).to.equal('small');
                  expect(el.getAttribute('size')).to.equal('small');

                  el.size = 'extra-large';
                  await elementUpdated(el);
                  expect(el.size).to.equal('extra-large');
                  expect(el.getAttribute('size')).to.equal('extra-large');
                },
              },
            },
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
