import { CharmElementTests } from '@charm-ux/core/dist/base/charm-element/charm-element.test-harness.js';
import { elementUpdated, expect } from '@open-wc/testing';
import { FluentComboboxOptionGroup } from './combobox-option-group.js';

export class FluentComboboxOptionGroupTests<T extends FluentComboboxOptionGroup> extends CharmElementTests<T> {
  public constructor() {
    super();
    this.updateTests({
      base: {
        description: '"ComboboxOptionGroup" base',
        tests: {},
      },
      comboboxOptionGroup: {
        description: 'combobox-option-group',
        tests: {
          // Label property tests
          labelProperty: {
            description: 'label property',
            tests: {
              labelCanBeSet: {
                description: 'label property can be set',
                test: async () => {
                  const el = this.component as FluentComboboxOptionGroup;
                  el.label = 'Group Label';
                  await elementUpdated(el);

                  expect(el.label).to.equal('Group Label');
                },
              },
              labelReflectsAttribute: {
                description: 'label property reflects as attribute',
                test: async () => {
                  const el = this.component as FluentComboboxOptionGroup;
                  el.label = 'Group Label';
                  await elementUpdated(el);

                  expect(el.getAttribute('label')).to.equal('Group Label');
                },
              },
              labelRendersInGroup: {
                description: 'label renders in the group',
                test: async () => {
                  const el = this.component as FluentComboboxOptionGroup;
                  el.label = 'Test Group';
                  await elementUpdated(el);

                  const labelDiv = el.shadowRoot?.querySelector('.option-group-label');
                  expect(labelDiv?.textContent).to.include('Test Group');
                },
              },
            },
          },

          // Disabled property tests
          disabledProperty: {
            description: 'disabled property',
            tests: {
              disabledCanBeSet: {
                description: 'disabled property can be set',
                test: async () => {
                  const el = this.component as FluentComboboxOptionGroup;
                  el.disabled = true;
                  await elementUpdated(el);

                  expect(el.disabled).to.be.true;
                },
              },
              disabledReflectsAttribute: {
                description: 'disabled property reflects as attribute',
                test: async () => {
                  const el = this.component as FluentComboboxOptionGroup;
                  el.disabled = true;
                  await elementUpdated(el);

                  expect(el.hasAttribute('disabled')).to.be.true;
                },
              },
            },
          },

          // Rendering tests
          rendering: {
            description: 'rendering',
            tests: {
              groupContainerExists: {
                description: 'option group container exists',
                test: async () => {
                  const el = this.component as FluentComboboxOptionGroup;
                  await elementUpdated(el);

                  const groupDiv = el.shadowRoot?.querySelector('.option-group');
                  expect(groupDiv).to.exist;
                },
              },
              groupPartExists: {
                description: 'group part exists for styling',
                test: async () => {
                  const el = this.component as FluentComboboxOptionGroup;
                  await elementUpdated(el);

                  const groupDiv = el.shadowRoot?.querySelector('[part="group"]');
                  expect(groupDiv).to.exist;
                },
              },
              labelPartExists: {
                description: 'label part exists for styling',
                test: async () => {
                  const el = this.component as FluentComboboxOptionGroup;
                  el.label = 'Group';
                  await elementUpdated(el);

                  const labelDiv = el.shadowRoot?.querySelector('[part="label"]');
                  expect(labelDiv).to.exist;
                },
              },
              slotRendersChildren: {
                description: 'slot renders child options',
                test: async () => {
                  const el = this.component as FluentComboboxOptionGroup;
                  el.innerHTML = '<option>Child 1</option><option>Child 2</option>';
                  await elementUpdated(el);

                  const slot = el.shadowRoot?.querySelector('slot');
                  expect(slot).to.exist;
                },
              },
            },
          },
        },
      },
    });
  }
}
