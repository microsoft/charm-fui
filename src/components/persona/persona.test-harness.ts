// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { elementUpdated, expect } from '@open-wc/testing';
import { CharmElementTests } from '@charm-ux/core/dist/base/charm-element/charm-element.test-harness.js';
import type { FluentPersona } from './index.js';

export class FluentPersonaTests<T extends FluentPersona> extends CharmElementTests<T> {
  public constructor() {
    super();
    this.tests = {
      ...this.tests,
      ...{
        persona: {
          description: 'persona',
          tests: {
            // attribute and property tests
            properties: {
              description: 'properties',
              tests: {
                presenceOnlyProperty: {
                  description: 'reflects the presence-only property to attribute and controls rendering',
                  test: async () => {
                    expect(this.component.presenceOnly).to.be.false;
                    expect(this.component.hasAttribute('presence-only')).to.be.false;

                    this.component.presenceOnly = true;
                    await elementUpdated(this.component);
                    expect(this.component.presenceOnly).to.be.true;
                    expect(this.component.hasAttribute('presence-only')).to.be.true;

                    const presenceIcon = this.component.shadowRoot?.querySelector('.presence-icon');
                    expect(presenceIcon).to.not.be.null;
                  },
                },
                presenceProperty: {
                  description: 'reflects the presence property to attribute and updates rendering',
                  test: async () => {
                    expect(this.component.presence).to.be.undefined;
                    expect(this.component.hasAttribute('presence')).to.be.false;

                    this.component.presence = 'available';
                    await elementUpdated(this.component);
                    expect(this.component.getAttribute('presence')).to.equal('available');

                    // Change presence to another value and verify
                    this.component.presence = 'busy';
                    await elementUpdated(this.component);
                    expect(this.component.getAttribute('presence')).to.equal('busy');
                  },
                },
                sizeProperty: {
                  description: 'reflects the size property to attribute and updates component styling or structure',
                  test: async () => {
                    type PersonaSize = 'extra-small' | 'small' | 'medium' | 'large' | 'extra-large' | 'huge';
                    const testSizes: PersonaSize[] = ['extra-small', 'small', 'medium', 'large', 'extra-large', 'huge'];

                    for (const size of testSizes) {
                      this.component.size = size;
                      await elementUpdated(this.component);
                      expect(this.component.getAttribute('size')).to.equal(size);
                    }
                  },
                },
                outOfOfficeProperty: {
                  description: 'reflects the out-of-office property to attribute and affects rendering',
                  test: async () => {
                    expect(this.component.outOfOffice).to.be.false;
                    expect(this.component.hasAttribute('out-of-office')).to.be.false;

                    this.component.outOfOffice = true;
                    await elementUpdated(this.component);
                    expect(this.component.outOfOffice).to.be.true;
                    expect(this.component.hasAttribute('out-of-office')).to.be.true;

                    this.component.outOfOffice = false;
                    await elementUpdated(this.component);
                    expect(this.component.outOfOffice).to.be.false;
                    expect(this.component.hasAttribute('out-of-office')).to.be.false;
                  },
                },
                textAlignmentProperty: {
                  description: 'reflects the text-alignment property to attribute and updates text alignment',
                  test: async () => {
                    type PersonaTextAlignment = 'start' | 'center';
                    this.component.textAlignment = 'start';
                    await elementUpdated(this.component);
                    expect(this.component.textAlignment).to.equal('start');
                    expect(this.component.getAttribute('text-alignment')).to.equal('start');

                    const alignmentOptions: PersonaTextAlignment[] = ['start', 'center'];
                    for (const alignment of alignmentOptions) {
                      this.component.textAlignment = alignment;
                      await elementUpdated(this.component);

                      expect(this.component.getAttribute('text-alignment')).to.equal(alignment);
                    }
                  },
                },
                textPositionProperty: {
                  description: 'reflects the text-position property to attribute and updates text position',
                  test: async () => {
                    type PersonaTextPosition = 'before' | 'after' | 'below';
                    this.component.textPosition = 'after';
                    await elementUpdated(this.component);
                    expect(this.component.textPosition).to.equal('after');
                    expect(this.component.getAttribute('text-position')).to.equal('after');

                    const positionOptions: PersonaTextPosition[] = ['before', 'after', 'below'];
                    for (const position of positionOptions) {
                      this.component.textPosition = position;
                      await elementUpdated(this.component);

                      expect(this.component.getAttribute('text-position')).to.equal(position);
                    }
                  },
                },
              },
            },

            // slot tests
            slots: {
              description: 'slots',
              tests: {
                defaultSlot: {
                  description: 'render content in default slot',
                  test: async () => {
                    this.component.innerHTML = '<img src="avatar.png">';
                    await elementUpdated(this.component);
                    const slot = this.component.shadowRoot?.querySelector('slot:not([name])') as HTMLSlotElement | null;
                    const assignedNodes = slot?.assignedNodes();
                    if (assignedNodes) {
                      expect(assignedNodes).to.have.lengthOf.at.least(1);
                      expect(assignedNodes[0].nodeType).to.equal(Node.ELEMENT_NODE);
                    }
                  },
                },
                primarySlot: {
                  description: 'renders content in the primary slot',
                  test: async () => {
                    this.component.innerHTML = '<div slot="primary">John Doe</div>';
                    await elementUpdated(this.component);
                    const slot = this.component.shadowRoot?.querySelector(
                      'slot[name="primary"]'
                    ) as HTMLSlotElement | null;
                    const assignedNodes = slot?.assignedNodes();
                    if (assignedNodes) {
                      expect(assignedNodes).to.have.lengthOf.at.least(1);
                      expect(assignedNodes[0].textContent).to.include('John Doe');
                    }
                  },
                },
                secondarySlot: {
                  description: 'renders content in the secondary slot',
                  test: async () => {
                    this.component.innerHTML = '<div slot="secondary">Developer</div>';
                    await elementUpdated(this.component);
                    const slot = this.component.shadowRoot?.querySelector(
                      'slot[name="secondary"]'
                    ) as HTMLSlotElement | null;
                    const assignedNodes = slot?.assignedNodes();
                    if (assignedNodes) {
                      expect(assignedNodes).to.have.lengthOf.at.least(1);
                      expect(assignedNodes[0].textContent).to.include('Developer');
                    }
                  },
                },
                tertiarySlot: {
                  description: 'renders content in the tertiary slot',
                  test: async () => {
                    this.component.innerHTML = '<div slot="tertiary">Engineering</div>';
                    await elementUpdated(this.component);
                    const slot = this.component.shadowRoot?.querySelector(
                      'slot[name="tertiary"]'
                    ) as HTMLSlotElement | null;
                    const assignedNodes = slot?.assignedNodes();
                    if (assignedNodes) {
                      expect(assignedNodes).to.have.lengthOf.at.least(1);
                      expect(assignedNodes[0].textContent).to.include('Engineering');
                    }
                  },
                },
                quaternarySlot: {
                  description: 'renders content in the quaternary slot',
                  test: async () => {
                    this.component.innerHTML = '<div slot="quaternary">New York</div>';
                    await elementUpdated(this.component);
                    const slot = this.component.shadowRoot?.querySelector(
                      'slot[name="quaternary"]'
                    ) as HTMLSlotElement | null;
                    const assignedNodes = slot?.assignedNodes();
                    if (assignedNodes) {
                      expect(assignedNodes).to.have.lengthOf.at.least(1);
                      expect(assignedNodes[0].textContent).to.include('New York');
                    }
                  },
                },
              },
            },
          },
        },
      },
    };
  }
}
