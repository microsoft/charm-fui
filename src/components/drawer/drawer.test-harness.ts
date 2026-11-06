// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { aTimeout, elementUpdated, expect, waitUntil } from '@open-wc/testing';
import { CharmElementTests } from '@charm-ux/core/dist/base/charm-element/charm-element.test-harness.js';
import sinon from 'sinon';
import type { FluentDrawer } from './index.js';

export class FluentDrawerTests<T extends FluentDrawer> extends CharmElementTests<T> {
  public constructor() {
    super();
    this.updateTests({
      drawer: {
        description: 'drawer',
        tests: {
          // properties tests
          properties: {
            description: 'properties',
            tests: {
              inline: {
                description: 'should render the push pane when `inline` is true',
                test: async () => {
                  this.component.inline = true;
                  await elementUpdated(this.component);
                  expect(this.component.shadowRoot?.querySelector('.overlay-drawer')).to.not.exist;
                  expect(this.component.shadowRoot?.querySelector('.inline-drawer')).to.exist;
                },
              },
              overlay: {
                description: 'should render the push pane when `inline` is true',
                test: async () => {
                  expect(this.component.shadowRoot?.querySelector('.overlay-drawer')).to.exist;
                  expect(this.component.shadowRoot?.querySelector('.inline-drawer')).to.not.exist;
                },
              },
            },
          },

          // method tests
          methods: {
            description: 'methods',
            tests: {
              show: {
                description: 'should open the pane',
                test: async () => {
                  this.component.show();
                  await elementUpdated(this.component);
                  expect(this.component.open).to.be.true;
                },
              },
              hide: {
                description: 'should close the pane',
                test: async () => {
                  this.component.show();
                  await elementUpdated(this.component);
                  this.component.open = false;
                  await elementUpdated(this.component);
                  expect(this.component.open).to.be.false;
                },
              },
              toggle: {
                description: 'should toggle the drawer',
                test: async () => {
                  this.component.toggle();
                  await elementUpdated(this.component);
                  expect(this.component.open).to.be.true;

                  this.component.toggle();
                  await elementUpdated(this.component);
                  expect(this.component.open).to.be.false;
                },
              },
            },
          },

          // slot tests
          slots: {
            description: 'slots',
            tests: {},
          },

          // event tests
          events: {
            description: 'events',
            tests: {
              emitShow: {
                description: 'should emit "drawer-show',
                test: async () => {
                  const spy = sinon.spy();
                  this.component.addEventListener('drawer-show', spy);
                  this.component.show();
                  await elementUpdated(this.component);
                  expect(this.component.open).to.be.true;
                  expect(spy).to.have.been.calledOnce;
                },
              },
              emitHide: {
                description: 'should emit "drawer-hide"',
                test: async () => {
                  const spy = sinon.spy();
                  this.component.addEventListener('drawer-hide', spy);
                  this.component.show();

                  await elementUpdated(this.component);
                  this.component.hide();
                  await elementUpdated(this.component);

                  await waitUntil(() => spy.calledOnce);

                  expect(this.component.open).to.be.false;
                  expect(spy).to.have.been.calledOnce;
                },
              },
              emitAfterShow: {
                description: 'should emit "drawer-after-show" after it is shown',
                test: async () => {
                  const spy = sinon.spy();
                  this.component.addEventListener('drawer-after-show', spy);
                  this.component.show();
                  await aTimeout(1000);

                  expect(spy).to.have.been.called;
                },
              },
              emitAfterHide: {
                description: 'should emit "drawer-after-hide" after it is hidden',
                test: async () => {
                  const spy = sinon.spy();
                  this.component.addEventListener('drawer-after-hide', spy);
                  this.component.show();
                  await elementUpdated(this.component);
                  await aTimeout(1000);

                  this.component.hide();
                  await elementUpdated(this.component);
                  await aTimeout(1000);

                  expect(this.component.open).to.be.false;
                  expect(spy).to.have.been.called;
                },
              },
            },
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
