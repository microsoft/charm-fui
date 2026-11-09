// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { elementUpdated, expect } from '@open-wc/testing';
import { CharmElementTests } from '@charm-ux/core/dist/base/charm-element/charm-element.test-harness.js';
import type { FluentChainOfThoughtItem } from './index.js';

export class FluentChainOfThoughtItemTests<T extends FluentChainOfThoughtItem> extends CharmElementTests<T> {
  public constructor() {
    super();
    this.updateTests({
      chainOfThoughtItem: {
        description: 'chainOfThoughtItem',
        tests: {
          properties: {
            description: 'properties',
            tests: {
              headerText: {
                description: 'should reflect header-text attribute',
                test: async () => {
                  const el = this.component;
                  el.headerText = 'Step 1';
                  await elementUpdated(el);
                  expect(el.headerText).to.equal('Step 1');
                  expect(el.getAttribute('header-text')).to.equal('Step 1');
                },
              },
              content: {
                description: 'should reflect content attribute',
                test: async () => {
                  const el = this.component;
                  el.content = 'Searching documents...';
                  await elementUpdated(el);
                  expect(el.content).to.equal('Searching documents...');
                  expect(el.getAttribute('content')).to.equal('Searching documents...');
                },
              },
              interstitialText: {
                description: 'should reflect interstitial-text attribute',
                test: async () => {
                  const el = this.component;
                  el.interstitialText = 'Found 3 results';
                  await elementUpdated(el);
                  expect(el.interstitialText).to.equal('Found 3 results');
                  expect(el.getAttribute('interstitial-text')).to.equal('Found 3 results');
                },
              },
              active: {
                description: 'should reflect active attribute',
                test: async () => {
                  const el = this.component;
                  expect(el.active).to.be.false;
                  expect(el.hasAttribute('active')).to.be.false;

                  el.active = true;
                  await elementUpdated(el);
                  expect(el.active).to.be.true;
                  expect(el.hasAttribute('active')).to.be.true;
                },
              },
            },
          },
        },
      },
    });
  }
}
