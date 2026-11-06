// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { aTimeout, elementUpdated, expect, fixture, html } from '@open-wc/testing';
import { CoreBreadcrumbTests } from '@charm-ux/core/dist/components/breadcrumb/breadcrumb.test-harness.js';
import { customElement } from 'lit/decorators.js';
import FluentBreadcrumbItem from '../breadcrumb-item/breadcrumb-item.js';
import { FluentBreadcrumb } from './index.js';
import type { FluentBreadcrumb as TFluentBreadcrumb } from './index.js';

@customElement('mock-fui-breadcrumb')
class MockFluentBreadcrumb extends FluentBreadcrumb {
  public mockSlottedNodes() {
    return this.slottedNodes;
  }
}

export class FluentBreadcrumbTests<T extends TFluentBreadcrumb> extends CoreBreadcrumbTests<T> {
  public constructor() {
    super();
    this.updateTests({
      breadcrumb: {
        description: 'breadcrumb',
        tests: {
          events: {
            description: 'events',
            tests: {
              sizeChangeEvent: {
                description: 'handleSizeChange correctly updates the size of slotted FluentBreadcrumbItem elements',
                test: async () => {
                  const el = this.component;
                  const breadcrumb1 = el.querySelector('#item1') as FluentBreadcrumbItem;
                  const breadcrumb2 = el.querySelector('#item2') as FluentBreadcrumbItem;
                  const breadcrumb3 = el.querySelector('#item3') as FluentBreadcrumbItem;

                  el.size = 'large';
                  await elementUpdated(el);
                  expect(el.size).to.equal('large');
                  expect(el.getAttribute('size')).to.equal('large');

                  expect(breadcrumb1.size).to.equal('large');
                  expect(breadcrumb2.size).to.equal('large');
                  expect(breadcrumb3.size).to.equal('large');

                  el.size = 'medium';
                  await elementUpdated(el);
                  expect(el.size).to.equal('medium');
                  expect(el.getAttribute('size')).to.equal('medium');

                  expect(breadcrumb1.size).to.equal('medium');
                  expect(breadcrumb2.size).to.equal('medium');
                  expect(breadcrumb3.size).to.equal('medium');
                },
              },
            },
          },
        },
      },
    });
  }

  public async createComponent() {
    const el = await fixture<MockFluentBreadcrumb>(html`
      <mock-fui-breadcrumb>
        <ch-breadcrumb-item id="id1">Breadcrumb Item 1</ch-breadcrumb-item>
        <ch-breadcrumb-item id="id2">Breadcrumb Item 2</ch-breadcrumb-item>
        <ch-breadcrumb-item id="id3">Breadcrumb Item 3</ch-breadcrumb-item>
      </mock-fui-breadcrumb>
    `);

    const breadcrumbItem1: FluentBreadcrumbItem = el.querySelector('#id1')!;
    const breadcrumbItem2: FluentBreadcrumbItem = el.querySelector('#id2')!;
    const breadcrumbItem3: FluentBreadcrumbItem = el.querySelector('#id3')!;

    await aTimeout(0);

    return { el, breadcrumbItem1, breadcrumbItem2, breadcrumbItem3 };
  }
}
