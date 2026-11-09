// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { aTimeout, elementUpdated, expect, oneEvent } from '@open-wc/testing';
import { isSafari } from '@microsoft/applicationinsights-core-js';
import { CoreDialogTests } from '@charm-ux/core/dist/components/dialog/dialog.test-harness.js';
import { sendKeys } from '@web/test-runner-commands';
import { project } from '../../project-config.js';
import type { FluentDialog } from './index.js';

export class FluentDialogTests<T extends FluentDialog> extends CoreDialogTests<T> {
  public constructor() {
    super();
    this.updateTests({
      dialog: {
        description: 'dialog',
        tests: {
          properties: {
            description: 'properties',
            tests: {
              invokerClose: {
                description: 'should close when the invoker is clicked',
                test: async () => {
                  const closeButton = document.createElement(project.scope.tagName('button'));
                  closeButton.setAttribute('hides', 'dialog-1');
                  this.component.appendChild(closeButton);
                  await elementUpdated(this.component);

                  this.component.open = true;
                  await elementUpdated(this.component);
                  await aTimeout(100);

                  closeButton.click();
                  await elementUpdated(this.component);
                  expect(this.component.open).to.be.false;

                  await aTimeout(250);
                  const dialogElement = this.component.shadowRoot?.querySelector('dialog');
                  const openAttr = dialogElement?.getAttribute('open');
                  expect(openAttr === null || openAttr === '').to.be.true;
                },
                config: {
                  id: 'dialog-1',
                },
              },
              size: {
                description: 'should reflect size attribute',
                test: async () => {
                  const el = this.component;
                  el.size = 'small';
                  await elementUpdated(el);
                  expect(el.size).to.equal('small');
                  expect(el.getAttribute('size')).to.equal('small');

                  el.size = 'large';
                  await elementUpdated(el);
                  expect(el.size).to.equal('large');

                  el.size = 'full';
                  await elementUpdated(el);
                  expect(el.size).to.equal('full');
                },
              },
              trapFocus: {
                description: 'should trap focus within the dialog when enabled',
                test: async () => {
                  if (isSafari() || /firefox/i.test(navigator.userAgent)) return;

                  this.component.trapFocus = true;
                  const first = document.createElement('input');
                  const last = document.createElement('input');
                  this.component.append(first, last);
                  await elementUpdated(this.component);

                  this.component.show();
                  await aTimeout(300);
                  last.focus();
                  await sendKeys({ press: 'Tab' });

                  expect(this.component.shadowRoot?.activeElement).to.equal(
                    this.component.shadowRoot?.querySelector('.close-btn')
                  );
                },
              },
              focusTrap: {
                description: 'should trap focus within dialog on Tab key',
                test: async () => {
                  if (isSafari() || /firefox/i.test(navigator.userAgent)) return;

                  this.component.trapFocus = true;
                  const input1 = document.createElement('input');
                  input1.setAttribute('type', 'text');
                  input1.setAttribute('placeholder', 'First input');
                  const input2 = document.createElement('input');
                  input2.setAttribute('type', 'text');
                  input2.setAttribute('placeholder', 'Second input');
                  this.component.append(input1, input2);
                  await elementUpdated(this.component);

                  this.component.show();
                  await aTimeout(300);

                  const closeBtn = this.component.shadowRoot?.querySelector('.close-btn');
                  expect(this.component.shadowRoot?.activeElement).to.equal(closeBtn);

                  await sendKeys({ press: 'Tab' });
                  expect(document.activeElement).to.equal(input1);

                  await sendKeys({ press: 'Tab' });
                  expect(document.activeElement).to.equal(input2);
                },
              },
              focusTrapReverse: {
                description: 'should trap focus in reverse with Shift+Tab',
                test: async () => {
                  if (isSafari() || /firefox/i.test(navigator.userAgent)) return;

                  this.component.trapFocus = true;
                  const input1 = document.createElement('input');
                  input1.setAttribute('type', 'text');
                  const input2 = document.createElement('input');
                  input2.setAttribute('type', 'text');
                  this.component.append(input1, input2);
                  await elementUpdated(this.component);

                  this.component.show();
                  await aTimeout(300);

                  const closeBtn = this.component.shadowRoot?.querySelector('.close-btn');
                  expect(this.component.shadowRoot?.activeElement).to.equal(closeBtn);

                  input2.focus();
                  await sendKeys({ press: 'Shift+Tab' });
                  expect(document.activeElement).to.equal(input1);
                },
              },
              focusTrapWithTabindex: {
                description: 'should include elements with tabindex in focus trap',
                test: async () => {
                  if (isSafari() || /firefox/i.test(navigator.userAgent)) return;

                  this.component.trapFocus = true;
                  const input = document.createElement('input');
                  input.setAttribute('type', 'text');
                  const div = document.createElement('div');
                  div.setAttribute('tabindex', '0');
                  div.textContent = 'Focusable div';
                  this.component.append(input, div);
                  await elementUpdated(this.component);

                  this.component.show();
                  await aTimeout(300);

                  const closeBtn = this.component.shadowRoot?.querySelector('.close-btn');
                  expect(this.component.shadowRoot?.activeElement).to.equal(closeBtn);

                  await sendKeys({ press: 'Tab' });
                  expect(document.activeElement).to.equal(input);

                  await sendKeys({ press: 'Tab' });
                  expect(document.activeElement).to.equal(div);
                },
              },
              focusTrapIgnoresHiddenElements: {
                description: 'should ignore hidden/disabled elements in focus trap',
                test: async () => {
                  if (isSafari() || /firefox/i.test(navigator.userAgent)) return;

                  this.component.trapFocus = true;
                  const input1 = document.createElement('input');
                  input1.setAttribute('type', 'text');
                  const input2 = document.createElement('input');
                  input2.setAttribute('type', 'text');
                  input2.setAttribute('disabled', '');
                  const input3 = document.createElement('input');
                  input3.setAttribute('type', 'text');
                  this.component.append(input1, input2, input3);
                  await elementUpdated(this.component);

                  this.component.show();
                  await aTimeout(300);

                  await sendKeys({ press: 'Tab' });
                  expect(document.activeElement).to.equal(input1);

                  await sendKeys({ press: 'Tab' });
                  expect(document.activeElement).to.equal(input3);
                },
              },
              focusTrapRestoresOnClose: {
                description: 'should restore previous focus when dialog closes',
                test: async () => {
                  if (/firefox/i.test(navigator.userAgent)) return;

                  this.component.trapFocus = true;
                  const input = document.createElement('input');
                  input.setAttribute('type', 'text');
                  input.setAttribute('placeholder', 'Outside input');
                  const dialogInput = document.createElement('input');
                  dialogInput.setAttribute('type', 'text');
                  dialogInput.setAttribute('placeholder', 'Dialog input');
                  document.body.appendChild(input);
                  this.component.appendChild(dialogInput);
                  await elementUpdated(this.component);

                  input.focus();
                  expect(document.activeElement).to.equal(input);

                  this.component.show();
                  await aTimeout(300);
                  expect(document.activeElement).to.not.equal(input);

                  const afterHide = oneEvent(this.component, 'dialog-after-hide');
                  this.component.hide();
                  await afterHide;
                  expect(document.activeElement).to.equal(input);
                  input.remove();
                },
              },
              focusTrapIgnoresInertEndpoints: {
                description: 'should wrap in both directions past inert first and last controls',
                test: async () => {
                  if (isSafari() || /firefox/i.test(navigator.userAgent)) return;

                  this.component.trapFocus = true;
                  this.component.noHeader = true;
                  const inertFirst = document.createElement('input');
                  inertFirst.inert = true;
                  const first = document.createElement('input');
                  const last = document.createElement('input');
                  const inertLast = document.createElement('input');
                  inertLast.inert = true;
                  this.component.append(inertFirst, first, last, inertLast);
                  await elementUpdated(this.component);
                  this.component.shadowRoot!.querySelector<HTMLElement>('.close-btn')!.inert = true;

                  this.component.show();
                  await aTimeout(300);

                  expect(document.activeElement).to.equal(first);
                  last.focus();
                  await sendKeys({ press: 'Tab' });
                  expect(document.activeElement).to.equal(first);
                  await sendKeys({ press: 'Shift+Tab' });
                  expect(document.activeElement).to.equal(last);
                  expect(this.component.open).to.be.true;
                },
              },
              focusTrapIgnoresInertAncestors: {
                description: 'should ignore controls inside nested inert ancestors at both endpoints',
                test: async () => {
                  if (isSafari() || /firefox/i.test(navigator.userAgent)) return;

                  this.component.trapFocus = true;
                  this.component.noHeader = true;
                  const inertFirst = document.createElement('div');
                  inertFirst.inert = true;
                  const nested = document.createElement('div');
                  nested.append(document.createElement('input'));
                  inertFirst.append(nested);
                  const first = document.createElement('input');
                  const last = document.createElement('input');
                  const inertLast = inertFirst.cloneNode(true);
                  this.component.append(inertFirst, first, last, inertLast);
                  await elementUpdated(this.component);
                  this.component.shadowRoot!.querySelector<HTMLElement>('.close-btn')!.inert = true;

                  this.component.show();
                  await aTimeout(300);

                  expect(document.activeElement).to.equal(first);
                  last.focus();
                  await sendKeys({ press: 'Tab' });
                  expect(document.activeElement).to.equal(first);
                  await sendKeys({ press: 'Shift+Tab' });
                  expect(document.activeElement).to.equal(last);
                },
              },
              focusTrapIgnoresInertSlotAncestry: {
                description: 'should ignore slotted controls with an inert shadow-tree ancestor',
                test: async () => {
                  if (isSafari() || /firefox/i.test(navigator.userAgent)) return;

                  this.component.trapFocus = true;
                  const input = document.createElement('input');
                  this.component.append(input);
                  await elementUpdated(this.component);

                  this.component.show();
                  await aTimeout(300);

                  const slot = input.assignedSlot;
                  expect(slot).to.exist;
                  const wrapper = document.createElement('div');
                  wrapper.inert = true;
                  slot!.before(wrapper);
                  wrapper.append(slot!);

                  const closeBtn = this.component.shadowRoot?.querySelector<HTMLElement>('.close-btn');
                  expect(closeBtn).to.exist;
                  closeBtn!.focus();
                  await sendKeys({ press: 'Tab' });
                  expect(this.component.shadowRoot?.activeElement).to.equal(closeBtn);
                  await sendKeys({ press: 'Shift+Tab' });
                  expect(this.component.shadowRoot?.activeElement).to.equal(closeBtn);
                },
              },
              focusTrapUpdatesInertCandidates: {
                description: 'should recalculate endpoints when inert state changes while open',
                test: async () => {
                  if (isSafari() || /firefox/i.test(navigator.userAgent)) return;

                  this.component.trapFocus = true;
                  this.component.noHeader = true;
                  const first = document.createElement('input');
                  const last = document.createElement('input');
                  this.component.append(first, last);
                  await elementUpdated(this.component);
                  this.component.shadowRoot!.querySelector<HTMLElement>('.close-btn')!.inert = true;

                  this.component.show();
                  await aTimeout(300);

                  last.inert = true;
                  first.focus();
                  await sendKeys({ press: 'Tab' });
                  expect(document.activeElement).to.equal(first);

                  last.inert = false;
                  await sendKeys({ press: 'Shift+Tab' });
                  expect(document.activeElement).to.equal(last);
                  await sendKeys({ press: 'Tab' });
                  expect(document.activeElement).to.equal(first);
                },
              },
              focusTrapWithOnlyInertControls: {
                description: 'should leave Tab unhandled when no eligible controls remain',
                test: async () => {
                  this.component.trapFocus = true;
                  this.component.noHeader = true;
                  const input = document.createElement('input');
                  input.inert = true;
                  this.component.append(input);
                  await elementUpdated(this.component);
                  this.component.shadowRoot!.querySelector<HTMLElement>('.close-btn')!.inert = true;

                  this.component.show();
                  await aTimeout(300);

                  for (const shiftKey of [false, true]) {
                    const event = new KeyboardEvent('keydown', {
                      key: 'Tab',
                      shiftKey,
                      bubbles: true,
                      composed: true,
                      cancelable: true,
                    });
                    this.component.dispatchEvent(event);
                    expect(event.defaultPrevented).to.be.false;
                    expect(document.activeElement).to.not.equal(input);
                    expect(this.component.open).to.be.true;
                  }
                },
              },
              focusTrapWrapAround: {
                description: 'should wrap focus to first element when tabbing past last focusable element',
                test: async () => {
                  if (isSafari() || /firefox/i.test(navigator.userAgent)) return;

                  this.component.trapFocus = true;
                  const input1 = document.createElement('input');
                  input1.setAttribute('type', 'text');
                  const input2 = document.createElement('input');
                  input2.setAttribute('type', 'text');
                  this.component.append(input1, input2);
                  await elementUpdated(this.component);

                  this.component.show();
                  await aTimeout(300);

                  input2.focus();
                  await sendKeys({ press: 'Tab' });
                  const closeBtn = this.component.shadowRoot?.querySelector('.close-btn');
                  expect(this.component.shadowRoot?.activeElement).to.equal(closeBtn);
                },
              },
            },
          },
        },
      },
    });
  }
}
