// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { elementUpdated, expect } from '@open-wc/testing';
import { CoreSkeletonTests } from '@charm-ux/core/dist/components/skeleton/skeleton.test-harness.js';
import type { FluentSkeleton } from './index.js';

export class FluentSkeletonTests<T extends FluentSkeleton> extends CoreSkeletonTests<T> {
  public constructor() {
    super();
    this.updateTests({
      skeleton: {
        description: 'skeleton',
        tests: {
          properties: {
            description: 'properties',
            tests: {
              appearance: {
                description: 'should reflect appearance attribute',
                test: async () => {
                  const el = this.component;
                  el.appearance = 'opaque';
                  await elementUpdated(el);
                  expect(el.appearance).to.equal('opaque');
                  expect(el.getAttribute('appearance')).to.equal('opaque');

                  el.appearance = 'translucent';
                  await elementUpdated(el);
                  expect(el.appearance).to.equal('translucent');
                },
              },
              animation: {
                description: 'should reflect animation attribute and default to wave',
                test: async () => {
                  const el = this.component;
                  expect(el.animation).to.equal('wave');

                  el.animation = 'pulse';
                  await elementUpdated(el);
                  expect(el.animation).to.equal('pulse');
                  expect(el.getAttribute('animation')).to.equal('pulse');
                },
              },
            },
          },
        },
      },
    });
  }
}
