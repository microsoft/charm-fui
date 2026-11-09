// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { CoreAccordionItemTests } from '@charm-ux/core/dist/components/accordion-item/accordion-item.test-harness.js';
import type { FluentAccordionItem } from './index.js';

export class FluentAccordionItemTests<T extends FluentAccordionItem> extends CoreAccordionItemTests<T> {
  public constructor() {
    super();
    this.updateTests({
      accordionItem: {
        description: 'accordionItem',
        tests: {
          properties: {
            description: 'properties',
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
