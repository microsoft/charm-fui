// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { elementUpdated, expect } from '@open-wc/testing';
import { CoreBadgeTests } from '@charm-ux/core/dist/components/badge/badge.test-harness.js';
import type { FluentBadge } from './index.js';

export class FluentBadgeTests<T extends FluentBadge> extends CoreBadgeTests<T> {
  public constructor() {
    super();
    this.updateTests({
      properties: {
        description: 'properties',
        tests: {
          appearance: {
            description: 'should reflect changed appearance',
            test: async () => {
              this.component.appearance = 'ghost';
              await elementUpdated(this.component);
              expect(this.component.appearance).to.equal('ghost');
            },
          },
          color: {
            description: 'should reflect changed color',
            test: async () => {
              this.component.color = 'danger';
              await elementUpdated(this.component);
              expect(this.component.color).to.equal('danger');
            },
          },
          size: {
            description: 'should reflect changed size',
            test: async () => {
              this.component.size = 'large';
              await elementUpdated(this.component);
              expect(this.component.size).to.equal('large');
            },
          },
          shape: {
            description: 'should reflect changed shape',
            test: async () => {
              this.component.shape = 'rounded';
              await elementUpdated(this.component);
              expect(this.component.shape).to.equal('rounded');
            },
          },
        },
      },
    });
  }
}
