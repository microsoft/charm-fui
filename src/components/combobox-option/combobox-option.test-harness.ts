import { CharmElementTests } from '@charm-ux/core/dist/base/charm-element/charm-element.test-harness.js';
import { elementUpdated, expect } from '@open-wc/testing';
import { FluentComboboxOption } from './combobox-option.js';

export class FluentComboboxOptionTests<T extends FluentComboboxOption> extends CharmElementTests<T> {
  public constructor() {
    super();
    this.updateTests({
      base: {
        description: '"ComboboxOption" base',
        tests: {},
      },
      comboboxOption: {
        description: 'combobox-option',
        tests: {
          // Value property tests
          valueProperty: {
            description: 'value property',
            tests: {
              valueIsAccessible: {
                description: 'value property is accessible',
                test: async () => {
                  const el = this.component as FluentComboboxOption;
                  el.value = 'test-value';
                  await elementUpdated(el);

                  expect(el.value).to.equal('test-value');
                },
              },
              fallsBackToTextProp: {
                description: 'value falls back to text property',
                test: async () => {
                  const el = this.component as FluentComboboxOption;
                  el.value = '';
                  el.text = 'Option Text';
                  await elementUpdated(el);

                  expect(el.value).to.equal('Option Text');
                },
              },
              fallsBackToTextContent: {
                description: 'value falls back to text content',
                test: async () => {
                  const el = this.component as FluentComboboxOption;
                  el.value = '';
                  el.text = '';
                  el.innerHTML = 'Slotted Content';
                  await elementUpdated(el);

                  expect(el.value).to.include('Slotted Content');
                },
              },
              explicitValueTakesPriority: {
                description: 'explicit value takes priority over text',
                test: async () => {
                  const el = this.component as FluentComboboxOption;
                  el.value = 'explicit-value';
                  el.text = 'Text Value';
                  await elementUpdated(el);

                  expect(el.value).to.equal('explicit-value');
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
                  const el = this.component as FluentComboboxOption;
                  el.disabled = true;
                  await elementUpdated(el);

                  expect(el.disabled).to.be.true;
                },
              },
              disabledReflectsAttribute: {
                description: 'disabled property reflects as attribute',
                test: async () => {
                  const el = this.component as FluentComboboxOption;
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
              textPropRenders: {
                description: 'text property renders in option',
                test: async () => {
                  const el = this.component as FluentComboboxOption;
                  el.text = 'Option Label';
                  await elementUpdated(el);

                  const optionDiv = el.shadowRoot?.querySelector('.option');
                  expect(optionDiv?.textContent).to.include('Option Label');
                },
              },
              slotContentRenders: {
                description: 'slotted content renders when text is not set',
                test: async () => {
                  const el = this.component as FluentComboboxOption;
                  el.innerHTML = '<span>Rich Content</span>';
                  await elementUpdated(el);

                  const slot = el.shadowRoot?.querySelector('slot');
                  expect(slot).to.exist;
                },
              },
              partExists: {
                description: 'option part exists for styling',
                test: async () => {
                  const el = this.component as FluentComboboxOption;
                  await elementUpdated(el);

                  const optionDiv = el.shadowRoot?.querySelector('[part="option"]');
                  expect(optionDiv).to.exist;
                },
              },
            },
          },
        },
      },
    });
  }
}
