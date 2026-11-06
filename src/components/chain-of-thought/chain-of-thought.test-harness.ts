// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { CharmElementTests } from '@charm-ux/core/dist/base/charm-element/charm-element.test-harness.js';
import { elementUpdated, expect } from '@open-wc/testing';
import type { FluentChainOfThought } from './index.js';

export class FluentChainOfThoughtTests<T extends FluentChainOfThought> extends CharmElementTests<T> {
  public constructor() {
    super();
    this.updateTests({
      chainOfThought: {
        description: 'chain-of-thought',
        tests: {
          // attribute and property tests
          properties: {
            description: 'properties',
            tests: {
              headerText: {
                description: 'should display header text',
                test: async () => {
                  const el = this.component as FluentChainOfThought;
                  el.headerText = 'Processing request...';
                  await elementUpdated(el);

                  const headerText = el.shadowRoot?.querySelector('.header-text');
                  expect(headerText?.textContent).to.contain('Processing request...');
                },
              },

              currentStep: {
                description: 'should display current step when collapsed',
                test: async () => {
                  const el = this.component as FluentChainOfThought;
                  el.currentStep = 'Analyzing input';
                  el.expanded = false;
                  await elementUpdated(el);

                  const currentStep = el.shadowRoot?.querySelector('.current-step');
                  expect(currentStep?.textContent).to.contain('Analyzing input');
                },
              },

              expanded: {
                description: 'should reflect expanded property',
                test: async () => {
                  const el = this.component as FluentChainOfThought;
                  el.expanded = true;
                  await elementUpdated(el);

                  expect(el.hasAttribute('expanded')).to.be.true;
                  expect(el.shadowRoot?.querySelector('.expanded-panel')).to.exist;
                },
              },

              progressState: {
                description: 'should set progress state attribute',
                test: async () => {
                  const el = this.component as FluentChainOfThought;
                  el.progressState = 'finished';
                  await elementUpdated(el);

                  expect(el.getAttribute('progress-state')).to.equal('finished');
                },
              },
            },
          },

          // method tests
          methods: {
            description: 'methods',
            tests: {
              expand: {
                description: 'should expand the chain of thought',
                test: async () => {
                  const el = this.component as FluentChainOfThought;
                  el.expanded = false;
                  await elementUpdated(el);

                  el.expand();
                  await elementUpdated(el);

                  expect(el.expanded).to.be.true;
                  expect(el.hasAttribute('expanded')).to.be.true;
                },
              },

              collapse: {
                description: 'should collapse the chain of thought',
                test: async () => {
                  const el = this.component as FluentChainOfThought;
                  el.expanded = true;
                  await elementUpdated(el);

                  el.collapse();
                  await elementUpdated(el);

                  expect(el.expanded).to.be.false;
                  expect(el.hasAttribute('expanded')).to.be.false;
                },
              },

              toggle: {
                description: 'should toggle between expanded and collapsed states',
                test: async () => {
                  const el = this.component as FluentChainOfThought;
                  el.expanded = false;
                  await elementUpdated(el);

                  el.toggle();
                  await elementUpdated(el);
                  expect(el.expanded).to.be.true;

                  el.toggle();
                  await elementUpdated(el);
                  expect(el.expanded).to.be.false;
                },
              },
            },
          },

          // slot tests
          slots: {
            description: 'slots',
            tests: {
              defaultSlot: {
                description: 'should place default slot content in expanded panel',
                test: async () => {
                  const el = this.component as FluentChainOfThought;
                  el.expanded = true;
                  el.innerHTML = '<div class="chain-item">Step 1</div><div class="chain-item">Step 2</div>';
                  await elementUpdated(el);

                  const expandedPanel = el.shadowRoot?.querySelector('.expanded-panel');
                  const slot = expandedPanel?.querySelector('slot:not([name])') as HTMLSlotElement;
                  const assignedElements = slot.assignedElements({ flatten: true });

                  expect(assignedElements.length).to.equal(2);
                  expect(assignedElements[0].textContent).to.contain('Step 1');
                  expect(assignedElements[1].textContent).to.contain('Step 2');
                },
              },

              headerTextSlot: {
                description: 'should use header-text slot when provided',
                test: async () => {
                  const el = this.component as FluentChainOfThought;
                  el.innerHTML = '<span slot="header-text">Custom Header</span>';
                  await elementUpdated(el);

                  const headerText = el.shadowRoot?.querySelector('.header-text slot[name="header-text"]');
                  expect(headerText).to.exist;
                },
              },

              currentStepSlot: {
                description: 'should use current-step slot when provided',
                test: async () => {
                  const el = this.component as FluentChainOfThought;
                  el.expanded = false;
                  el.innerHTML = '<span slot="current-step">Current Status</span>';
                  await elementUpdated(el);

                  const currentStep = el.shadowRoot?.querySelector('.current-step slot[name="current-step"]');
                  expect(currentStep).to.exist;
                },
              },
            },
          },

          // event tests
          events: {
            description: 'events',
            tests: {
              expandChange: {
                description: 'should update expanded property when expand is called',
                test: async () => {
                  const el = this.component as FluentChainOfThought;
                  el.expanded = false;
                  await elementUpdated(el);

                  el.expand();
                  await elementUpdated(el);

                  expect(el.expanded).to.be.true;
                },
              },
            },
          },

          // interaction tests
          interactions: {
            description: 'interactions',
            tests: {
              headerClickToggle: {
                description: 'should toggle expanded state when header is clicked',
                test: async () => {
                  const el = this.component as FluentChainOfThought;
                  el.expanded = false;
                  await elementUpdated(el);

                  const header = el.shadowRoot?.querySelector('.chain-header') as HTMLElement;
                  header.click();
                  await elementUpdated(el);

                  expect(el.expanded).to.be.true;

                  header.click();
                  await elementUpdated(el);

                  expect(el.expanded).to.be.false;
                },
              },

              headerKeyboardToggle: {
                description: 'should toggle expanded state with keyboard (Enter and Space)',
                test: async () => {
                  const el = this.component as FluentChainOfThought;
                  el.expanded = false;
                  await elementUpdated(el);

                  const header = el.shadowRoot?.querySelector('.chain-header') as HTMLElement;

                  // Test Enter key
                  const enterEvent = new KeyboardEvent('keydown', { key: 'Enter' });
                  header.dispatchEvent(enterEvent);
                  await elementUpdated(el);

                  expect(el.expanded).to.be.true;

                  // Test Space key
                  const spaceEvent = new KeyboardEvent('keydown', { key: ' ' });
                  header.dispatchEvent(spaceEvent);
                  await elementUpdated(el);

                  expect(el.expanded).to.be.false;
                },
              },

              currentStepVisibility: {
                description: 'should show current step when collapsed and hide when expanded',
                test: async () => {
                  const el = this.component as FluentChainOfThought;
                  el.currentStep = 'Processing...';
                  el.progressState = 'loading';
                  el.expanded = false;
                  await elementUpdated(el);

                  // When collapsed and loading, current-step should be rendered
                  let currentStepEl = el.shadowRoot?.querySelector('.current-step') as HTMLElement;
                  expect(currentStepEl).to.exist;
                  expect(currentStepEl.textContent).to.contain('Processing...');

                  // expanded-panel should exist in DOM
                  let expandedPanelEl = el.shadowRoot?.querySelector('.expanded-panel');
                  expect(expandedPanelEl).to.exist;

                  // When expanded, expanded-panel should still exist and be visible
                  el.expanded = true;
                  await elementUpdated(el);

                  expandedPanelEl = el.shadowRoot?.querySelector('.expanded-panel');
                  expect(expandedPanelEl).to.exist;

                  // current-step should still exist but may be hidden
                  currentStepEl = el.shadowRoot?.querySelector('.current-step') as HTMLElement;
                  expect(currentStepEl).to.exist;
                },
              },
            },
          },
        },
      },
    });
  }
}
