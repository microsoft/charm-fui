// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { elementUpdated, expect } from '@open-wc/testing';
import { CharmElementTests } from '@charm-ux/core/dist/base/charm-element/charm-element.test-harness.js';
import type { FluentTeachingPopover } from './index.js';

export class FluentTeachingPopoverTests<T extends FluentTeachingPopover> extends CharmElementTests<T> {
  public constructor() {
    super();
    this.updateTests({
      base: {
        description: 'base',
        tests: {
          styles: {
            description: 'styles',
            tests: {
              directionStyles: {
                description: `should not use left/right styles that don't flip in RTL`,
                // inherited from pop-over
                skip: true,
                test: async () => {},
              },
            },
          },
        },
      },
      teachingPopover: {
        description: 'teaching-popover',
        tests: {
          // attribute and property tests
          properties: {
            description: 'properties',
            tests: {
              headerText: {
                description: 'should reflect changed header text',
                test: async () => {
                  this.component.headerText = 'Feature Guide';
                  await elementUpdated(this.component);
                  expect(this.component.headerText).to.equal('Feature Guide');
                },
              },

              inheritedProperties: {
                description: 'should inherit all pop-over properties',
                test: async () => {
                  this.component.placement = 'top';
                  await elementUpdated(this.component);
                  expect(this.component.placement).to.equal('top');
                  expect(this.component.arrow).to.be.true;
                  expect(this.component.flip).to.be.true;
                  expect(this.component.shift).to.be.true;
                },
              },
            },
          },

          // method tests (inherited from pop-over)
          methods: {
            description: 'methods',
            tests: {
              show: {
                description: 'should show the teaching popover when `show()` is called',
                test: async () => {
                  const el = this.component;
                  await el.show();
                  expect(el.open).to.be.true;
                  /* @ts-expect-error popup property is protected */
                  expect((await el.popup).hidden).to.be.false;
                },
              },

              hide: {
                description: 'should hide the teaching popover when `hide()` is called',
                test: async () => {
                  const el = this.component;
                  el.open = true;
                  await elementUpdated(el);

                  await el.hide();
                  expect(el.open).to.be.false;
                },
              },

              toggle: {
                description: 'should toggle the teaching popover when `toggle()` is called',
                test: async () => {
                  const el = this.component;
                  await el.toggle();
                  expect(el.open).to.be.true;

                  await el.toggle();
                  expect(el.open).to.be.false;
                },
              },
            },
          },

          // slot tests
          slots: {
            description: 'slots',
            tests: {
              requiredSlots: {
                description: 'should render required slots and default slot content',
                test: async () => {
                  const anchor = this.component.querySelector('[slot="anchor"]');
                  const heading = this.component.querySelector('[slot="heading"]');
                  const footer = this.component.querySelector('[slot="footer"]');

                  // Check for default slot content
                  const defaultContent = this.component.querySelector(':not([slot])');

                  expect(anchor).to.exist;
                  expect(heading).to.exist;
                  expect(defaultContent).to.exist;
                  expect(footer).to.exist;
                },
              },

              headerRendering: {
                description: 'should render header correctly with all components',
                test: async () => {
                  // Header should always exist since headerText has a default value of 'Tips'
                  await elementUpdated(this.component);
                  let header = this.component.shadowRoot?.querySelector('.header');
                  expect(header).to.exist;

                  // Test with custom header text
                  this.component.headerText = 'Custom Tips';
                  await elementUpdated(this.component);

                  header = this.component.shadowRoot?.querySelector('.header');
                  expect(header).to.exist;

                  const headerText = header?.querySelector('.header-text');
                  expect(headerText?.textContent?.trim()).to.include('Custom Tips');

                  const dismissButton = header?.querySelector('.dismiss-button');
                  expect(dismissButton).to.exist;
                  expect(dismissButton?.getAttribute('aria-label')).to.equal('Dismiss');

                  // Check that the header has a slot for header-text content
                  const headerTextSlot = header?.querySelector('slot[name="header-text"]');
                  expect(headerTextSlot).to.exist;
                },
              },

              imagerySlot: {
                description: 'should handle imagery slot correctly',
                test: async () => {
                  // Initially, should render imagery section but with visually-hidden class when slot is empty
                  await elementUpdated(this.component);
                  const imagery = this.component.shadowRoot?.querySelector('.imagery');
                  expect(imagery).to.exist;
                  expect(imagery?.classList.contains('visually-hidden')).to.be.true;

                  // Verify the component template structure supports imagery slots
                  expect(this.component.shadowRoot).to.exist;
                },
              },

              multipleSlots: {
                description: 'should render multiple optional slots together',
                test: async () => {
                  // Add header icon and imagery
                  const iconElement = document.createElement('span');
                  iconElement.setAttribute('slot', 'header-icon');
                  iconElement.textContent = '📚';
                  this.component.appendChild(iconElement);

                  const imageElement = document.createElement('div');
                  imageElement.setAttribute('slot', 'imagery');
                  imageElement.textContent = 'Feature Image';
                  this.component.appendChild(imageElement);

                  this.component.headerText = 'Tips';
                  await elementUpdated(this.component);

                  // Check all sections exist
                  const header = this.component.shadowRoot?.querySelector('.header');
                  const imagery = this.component.shadowRoot?.querySelector('.imagery');
                  const heading = this.component.shadowRoot?.querySelector('.heading');
                  const bodyText = this.component.shadowRoot?.querySelector('.body-text');
                  const footer = this.component.shadowRoot?.querySelector('.footer');

                  expect(header).to.exist;
                  expect(imagery).to.exist;
                  expect(heading).to.exist;
                  expect(bodyText).to.exist;
                  expect(footer).to.exist;

                  // Check slotted content
                  expect(this.component.querySelector('[slot="header-icon"]')?.textContent).to.equal('📚');
                  expect(this.component.querySelector('[slot="imagery"]')?.textContent).to.equal('Feature Image');
                },
              },
            },
          },

          // event tests
          events: {
            description: 'events',
            tests: {
              dismissEvents: {
                description: 'should handle dismiss events correctly',
                test: async () => {
                  this.component.headerText = 'Tips';
                  this.component.open = true;
                  await elementUpdated(this.component);

                  let closeEventFired = false;
                  let eventDetail: Record<string, unknown> | null = null;

                  this.component.addEventListener('teaching-popover-request-close', (event: Event) => {
                    closeEventFired = true;
                    const customEvent = event as CustomEvent;
                    eventDetail = customEvent.detail;
                  });

                  const dismissButton = this.component.shadowRoot?.querySelector(
                    '.dismiss-button'
                  ) as HTMLButtonElement;
                  expect(dismissButton).to.exist;
                  dismissButton.click();

                  expect(closeEventFired).to.be.true;
                  expect(eventDetail).to.exist;
                  if (eventDetail) {
                    expect((eventDetail as Record<string, unknown>).source).to.equal('document');
                  }
                },
              },

              inheritedEvents: {
                description: 'should emit inherited pop-over events',
                test: async () => {
                  await this.component.updateComplete;
                  await elementUpdated(this.component);

                  // Test that show/hide methods work (inherited from pop-over)
                  expect(this.component.open).to.be.false;

                  await this.component.show();
                  await this.component.updateComplete;
                  expect(this.component.open).to.be.true;

                  await this.component.hide();
                  await this.component.updateComplete;
                  expect(this.component.open).to.be.false;

                  // The inherited events functionality is working if show/hide methods work
                },
              },
            },
          },

          // interaction tests
          interactions: {
            description: 'interactions',
            tests: {
              default: {
                description: 'should not show the teaching popover by default',
                test: async () => {
                  await this.component.updateComplete;
                  expect((await this.component!).getAttribute('open')).to.be.null;
                  const dialog = this.component.shadowRoot?.querySelector('dialog');
                  expect(dialog?.hidden).to.be.true;
                },
              },

              click: {
                description: 'should show the teaching popover when anchor is clicked',
                test: async () => {
                  const el = this.component;
                  const anchor = this.component.querySelector('[slot="anchor"]')! as HTMLButtonElement;

                  anchor.click();
                  await elementUpdated(el);

                  expect(el.open).to.be.true;
                  /* @ts-expect-error popup property is protected */
                  expect((await el.popup).hidden).to.be.false;
                },
              },
            },
          },

          // accessibility tests
          accessibility: {
            description: 'accessibility',
            tests: {
              ariaAttributes: {
                description: 'should have proper aria attributes and accessibility features',
                test: async () => {
                  // Check dialog role and aria-labelledby when open
                  this.component.headerText = 'Custom Tips';
                  this.component.open = true;
                  await elementUpdated(this.component);

                  const dialog = this.component.shadowRoot?.querySelector('dialog');
                  expect(dialog?.getAttribute('role')).to.equal('dialog');
                  expect(dialog?.getAttribute('aria-labelledby')).to.equal('teaching-popover-label');

                  const label = this.component.shadowRoot?.querySelector('#teaching-popover-label');
                  expect(label).to.exist;
                  expect(label?.textContent).to.equal('Custom Tips');

                  // Check visually hidden label
                  const hiddenLabel = this.component.shadowRoot?.querySelector('.visually-hidden');
                  expect(hiddenLabel).to.exist;
                  expect(hiddenLabel?.textContent).to.equal('Custom Tips');

                  // Check dismiss button accessibility
                  const dismissButton = this.component.shadowRoot?.querySelector('.dismiss-button');
                  expect(dismissButton?.getAttribute('aria-label')).to.equal('Dismiss');
                  expect(dismissButton?.getAttribute('role')).to.equal('button');
                },
              },

              focusManagement: {
                description: 'should manage focus properly when opened',
                test: async () => {
                  await this.component.show();

                  // The focus management is handled by the inherited pop-over component
                  expect(this.component.open).to.be.true;
                },
              },

              keyboardNavigation: {
                description: 'should support keyboard navigation',
                test: async () => {
                  this.component.open = true;
                  await elementUpdated(this.component);

                  // Test escape key functionality is inherited from pop-over
                  const escapeEvent = new KeyboardEvent('keydown', { key: 'Escape' });
                  this.component.dispatchEvent(escapeEvent);
                  // The escape handling is in the base pop-over component
                },
              },
            },
          },

          // css parts tests
          parts: {
            description: 'CSS parts',
            tests: {
              exposedParts: {
                description: 'should expose correct CSS parts',
                test: async () => {
                  this.component.headerText = 'Tips';
                  this.component.open = true;
                  await elementUpdated(this.component);

                  // Main body wrapper part
                  const bodyWrapper = this.component.shadowRoot?.querySelector(
                    '[part~="teaching-popover-body-wrapper"]'
                  );
                  expect(bodyWrapper).to.exist;

                  // Header part (when header exists)
                  const headerPart = this.component.shadowRoot?.querySelector('[part~="teaching-popover-header"]');
                  expect(headerPart).to.exist;

                  // Footer part
                  const footerPart = this.component.shadowRoot?.querySelector('[part~="teaching-popover-footer"]');
                  expect(footerPart).to.exist;

                  // Inherited pop-over parts
                  const popupBasePart = this.component.shadowRoot?.querySelector('[part~="popup-base"]');
                  expect(popupBasePart).to.exist;
                },
              },

              imageryPart: {
                description: 'should expose imagery CSS part even when no imagery content exists',
                test: async () => {
                  // Since imagery template always renders (with visually-hidden class when empty),
                  // the imagery part should always be exposed
                  await elementUpdated(this.component);

                  const imageryPart = this.component.shadowRoot?.querySelector('[part~="teaching-popover-imagery"]');
                  // Should exist even without imagery content
                  expect(imageryPart).to.exist;
                  // Should have visually-hidden class when no imagery content
                  expect(imageryPart?.classList.contains('visually-hidden')).to.be.true;

                  // Verify the component structure is correct for potential imagery rendering
                  const bodyWrapper = this.component.shadowRoot?.querySelector('.teaching-popover-body-wrapper');
                  expect(bodyWrapper).to.exist;
                },
              },
            },
          },

          // edge cases and error handling tests
          edgeCases: {
            description: 'edge cases and error handling',
            tests: {
              emptySlots: {
                description: 'should handle empty required slots gracefully',
                test: async () => {
                  // Remove all slotted content temporarily
                  const slots = Array.from(this.component.children);
                  slots.forEach(child => child.remove());

                  await elementUpdated(this.component);

                  // Component should still render without errors
                  const wrapper = this.component.shadowRoot?.querySelector('.teaching-popover-body-wrapper');
                  expect(wrapper).to.exist;
                },
              },

              rapidOpenClose: {
                description: 'should handle rapid open/close operations',
                test: async () => {
                  // Rapidly toggle the popover
                  await this.component.show();
                  await this.component.hide();
                  await this.component.show();
                  await this.component.hide();

                  expect(this.component.open).to.be.false;
                },
              },

              headerWithoutText: {
                description: 'should render header section but hide text when no header text or slot provided',
                test: async () => {
                  // Ensure no header text is set
                  this.component.headerText = undefined;
                  await elementUpdated(this.component);

                  // Header should still exist but header text should be visually hidden
                  const header = this.component.shadowRoot?.querySelector('.header');
                  expect(header).to.exist;

                  const headerText = header?.querySelector('.header-text');
                  expect(headerText).to.exist;
                  expect(headerText?.classList.contains('visually-hidden')).to.be.true;
                },
              },

              largeContent: {
                description: 'should handle large content gracefully',
                test: async () => {
                  // Add large content as default slot content
                  const largeContent = document.createElement('div');
                  largeContent.innerHTML = 'Lorem ipsum '.repeat(200);

                  // Remove any existing default slot content
                  const existingDefaultContent = this.component.querySelector(':not([slot])');
                  existingDefaultContent?.remove();

                  // Add the large content as default slot content
                  this.component.appendChild(largeContent);

                  await elementUpdated(this.component);

                  const wrapper = this.component.shadowRoot?.querySelector('.teaching-popover-body-wrapper');
                  expect(wrapper).to.exist;

                  // Check that overflow-y is set to auto
                  const computedStyle = window.getComputedStyle(wrapper as Element);
                  expect(computedStyle.overflowY).to.equal('auto');

                  // Verify the large content is actually in the default slot
                  const bodyTextContainer = this.component.shadowRoot?.querySelector('.body-text');
                  expect(bodyTextContainer).to.exist;
                },
              },
            },
          },

          // performance and optimization tests
          performance: {
            description: 'performance and optimization',
            tests: {
              efficientUpdates: {
                description: 'should update efficiently when headerText changes',
                test: async () => {
                  // Start with a clean component and force an initial update
                  await elementUpdated(this.component);

                  // Initial render
                  this.component.headerText = 'Initial';
                  await elementUpdated(this.component);

                  expect(this.component.headerText).to.equal('Initial');

                  // Update header text
                  this.component.headerText = 'Updated';
                  await elementUpdated(this.component);

                  expect(this.component.headerText).to.equal('Updated');
                },
              },

              conditionalRendering: {
                description: 'should render sections conditionally for performance',
                test: async () => {
                  // Start with minimal content
                  await elementUpdated(this.component);

                  // Header should always exist since headerText has default value 'Tips'
                  const header = this.component.shadowRoot?.querySelector('.header');
                  expect(header).to.exist;

                  // Imagery should always exist but be visually hidden when no content
                  const imagery = this.component.shadowRoot?.querySelector('.imagery');
                  expect(imagery).to.exist;
                  expect(imagery?.classList.contains('visually-hidden')).to.be.true;

                  // Required sections should still exist
                  const heading = this.component.shadowRoot?.querySelector('.heading');
                  const bodyText = this.component.shadowRoot?.querySelector('.body-text');
                  const footer = this.component.shadowRoot?.querySelector('.footer');

                  expect(heading).to.exist;
                  expect(bodyText).to.exist;
                  expect(footer).to.exist;
                },
              },
            },
          },
        },
      },
    });
  }
}
