// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { expect } from '@open-wc/testing';
import { CoreBreadcrumbItemTests } from '@charm-ux/core/dist/components/breadcrumb-item/breadcrumb-item.test-harness.js';
import type { FluentBreadcrumbItem } from './index.js';

export class FluentBreadcrumbItemTests<T extends FluentBreadcrumbItem> extends CoreBreadcrumbItemTests<T> {
  public constructor() {
    super();
    this.updateTests({
      breadcrumbItem: {
        description: 'breadcrumbItem',
        tests: {
          properties: {
            description: 'properties',
            tests: {
              sizePropertyReflectsAttribute: {
                description: 'size property reflects attribute',
                test: async () => {
                  const el = this.component;

                  el.size = 'small';
                  await el.updateComplete;

                  expect(el.getAttribute('size')).to.equal('small');
                },
              },
              activePropertyReflectsAttribute: {
                description: 'active state property reflects as an attribute',
                test: async () => {
                  const el = this.component;

                  expect(el.active).to.be.false;
                  expect(el.hasAttribute('active')).to.be.false;

                  el.active = true;
                  await el.updateComplete;

                  expect(el.active).to.be.true;
                  expect(el.hasAttribute('active')).to.be.true;

                  el.active = false;
                  await el.updateComplete;

                  expect(el.active).to.be.false;
                  expect(el.hasAttribute('active')).to.be.false;
                },
              },
            },
          },
        },
      },
    });
  }
}
