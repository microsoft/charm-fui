// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { elementUpdated, expect } from '@open-wc/testing';
import CharmFormControlElement from '@charm-ux/core/dist/base/form-control-element/charm-form-control-element.js';
import { CoreFormControlTests } from '@charm-ux/core/dist/base/form-control-element/charm-form-control-element.test-harness.js';
import { sendKeys } from '@web/test-runner-commands';
import sinon from 'sinon';
import { isSafari } from '@microsoft/applicationinsights-core-js';

export class FluentSliderTests<T extends CharmFormControlElement> extends CoreFormControlTests<T> {
  public constructor() {
    super();
    this.updateTests({
      formControl: {
        description: 'form-control',
        tests: {
          interactions: {
            description: 'interactions',
            tests: {
              focusDelegation: {
                description: 'focuses the input when clicking on the label',
                test: async () => {
                  const inputHandler = sinon.spy();
                  this.component.addEventListener('focus', inputHandler);
                  this.component.shadowRoot?.querySelector('label')?.click();
                  await elementUpdated(this.component);
                  if (!isSafari) {
                    expect(inputHandler).to.have.been.callCount(1);
                  }
                },
              },
            },
          },
        },
      },

      slider: {
        description: 'slider',
        tests: {
          properties: {
            description: 'properties',
            tests: {
              accessibilityVertical: {
                description: 'should be accessible when vertical',
                test: async () => {
                  this.component.setAttribute('orientation', 'vertical');
                  await elementUpdated(this.component);
                  await expect(this.component).to.be.accessible();
                },
              },
              accessibilityStep: {
                description: 'should be accessible when the step is set',
                test: async () => {
                  this.component.setAttribute('step', '2');
                  await elementUpdated(this.component);
                  await expect(this.component).to.be.accessible();
                },
              },
              accessibilityReadonly: {
                description: 'should be accessible when readonly',
                test: async () => {
                  this.component.readonly = true;
                  await elementUpdated(this.component);
                  await expect(this.component).to.be.accessible();
                },
              },
              percent: {
                description: 'should update `--slider-percent` when value changes',
                test: async () => {
                  this.component.setAttribute('min', '0');
                  this.component.setAttribute('max', '100');
                  this.component.value = '50';
                  await elementUpdated(this.component);
                  let componentStyle = window.getComputedStyle(this.component);
                  expect(componentStyle.getPropertyValue('--slider-percent')).to.equal('50%');

                  this.component.value = '60';
                  await elementUpdated(this.component);
                  componentStyle = window.getComputedStyle(this.component);
                  expect(componentStyle.getPropertyValue('--slider-percent')).to.equal('60%');
                },
              },
            },
          },

          // event tests
          events: {
            description: 'events',
            tests: {},
          },

          // interaction tests
          interactions: {
            description: 'interactions',
            tests: {
              arrowRight: {
                description: 'should add value by step when pressing arrow right or arrow up',
                test: async () => {
                  this.component.setAttribute('min', '0');
                  this.component.setAttribute('max', '100');
                  this.component.setAttribute('step', '5');
                  this.component.focus();
                  await elementUpdated(this.component);
                  expect(document.activeElement).to.equal(this.component);

                  await sendKeys({ press: 'ArrowRight' });
                  elementUpdated(this.component);
                  expect(this.component.value).to.equal('5');

                  await sendKeys({ press: 'ArrowUp' });
                  elementUpdated(this.component);
                  expect(this.component.value).to.equal('10');
                },
              },

              arrowLeft: {
                description: 'should reduce value by step when pressing arrow left or arrow down',
                test: async () => {
                  this.component.setAttribute('min', '0');
                  this.component.setAttribute('max', '100');
                  this.component.setAttribute('step', '5');
                  this.component.setAttribute('value', '50');
                  this.component.focus();
                  await elementUpdated(this.component);
                  expect(document.activeElement).to.equal(this.component);

                  await sendKeys({ press: 'ArrowLeft' });
                  elementUpdated(this.component);
                  expect(this.component.value).to.equal('45');

                  await sendKeys({ press: 'ArrowDown' });
                  elementUpdated(this.component);
                  expect(this.component.value).to.equal('40');
                },
              },

              readonly: {
                description: 'should not update value on key press when readonly',
                test: async () => {
                  this.component.readonly = true;
                  this.component.focus();
                  await elementUpdated(this.component);

                  await sendKeys({ press: 'ArrowRight' });
                  elementUpdated(this.component);
                  expect(this.component.value).to.equal('0');
                },
              },
            },
          },
        },
      },
    });
  }
}
