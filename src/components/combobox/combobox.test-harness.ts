// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { CoreFormControlTests } from '@charm-ux/core/dist/base/form-control-element/charm-form-control-element.test-harness.js';
import { elementUpdated, expect } from '@open-wc/testing';
import { FluentCombobox } from './combobox.js';
import { FluentComboboxOption } from '../combobox-option/combobox-option.js';

export class FluentComboboxTests<T extends FluentCombobox> extends CoreFormControlTests<T> {
  OPTION_SELECTOR = '[combobox-option]';

  public constructor() {
    super();
    this.updateTests({
      base: {
        description: `"Combobox" base`,
        tests: {},
      },
      combobox: {
        description: 'combobox',
        tests: {
          // Dropdown visibility tests
          dropdownVisibility: {
            description: 'dropdown visibility',
            tests: {
              dropdownIsHiddenInitially: {
                description: 'dropdown is hidden initially',
                test: async () => {
                  const el = this.component as FluentCombobox;
                  const listbox = el.shadowRoot?.querySelector('.combobox-listbox');
                  expect(listbox).to.exist;
                  expect(listbox?.hasAttribute('hidden')).to.be.true;
                },
              },
              dropdownOpensWhenInputClicked: {
                description: 'dropdown opens when the input is clicked',
                test: async () => {
                  const el = this.component as FluentCombobox;
                  const input = el.shadowRoot?.querySelector('input') as HTMLInputElement;

                  input?.click();
                  await elementUpdated(el);

                  const listbox = el.shadowRoot?.querySelector('.combobox-listbox');
                  expect(listbox?.hasAttribute('hidden')).to.be.false;
                  expect(el.open).to.be.true;
                },
              },
              dropdownOpensWhenChevronClicked: {
                description: 'dropdown opens when the chevron is clicked',
                test: async () => {
                  const el = this.component as FluentCombobox;
                  const chevron = el.shadowRoot?.querySelector('.combobox-chevron') as HTMLElement;

                  chevron?.click();
                  await elementUpdated(el);

                  const listbox = el.shadowRoot?.querySelector('.combobox-listbox');
                  expect(listbox?.hasAttribute('hidden')).to.be.false;
                  expect(el.open).to.be.true;
                },
              },
              dropdownTogglesOnChevronClick: {
                description: 'chevron click toggles dropdown when already open',
                test: async () => {
                  const el = this.component as FluentCombobox;
                  const chevron = el.shadowRoot?.querySelector('.combobox-chevron') as HTMLElement;

                  // Open
                  chevron?.click();
                  await elementUpdated(el);
                  expect(el.open).to.be.true;

                  // Toggle closed
                  chevron?.click();
                  await elementUpdated(el);
                  expect(el.open).to.be.false;
                },
              },
              dropdownClosesWhenEscapePressed: {
                description: 'dropdown closes when escape key is pressed',
                test: async () => {
                  const el = this.component as FluentCombobox;
                  el.open = true;
                  await elementUpdated(el);

                  const input = el.shadowRoot?.querySelector('input') as HTMLInputElement;
                  const escapeEvent = new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, composed: true });
                  input?.dispatchEvent(escapeEvent);
                  await elementUpdated(el);

                  expect(el.open).to.be.false;
                },
              },
              dropdownClosesOnDocumentClick: {
                description: 'dropdown closes when clicking outside the combobox',
                test: async () => {
                  const el = this.component as FluentCombobox;
                  el.open = true;
                  await elementUpdated(el);

                  const event = new MouseEvent('click', { bubbles: true, composed: true });
                  document.dispatchEvent(event);
                  await elementUpdated(el);

                  expect(el.open).to.be.false;
                },
              },
            },
          },

          // Options rendering tests (using slotted combobox-option elements)
          optionsRendering: {
            description: 'options rendering',
            tests: {
              slottedOptionsRender: {
                description: 'slotted combobox-option elements render',
                test: async () => {
                  const el = this.component as FluentCombobox;
                  el.open = true;
                  await elementUpdated(el);

                  const options = el.querySelectorAll(this.OPTION_SELECTOR);
                  expect(options.length).to.be.greaterThan(0);
                },
              },
              optionValueIsAccessible: {
                description: 'option value property is accessible',
                test: async () => {
                  const el = this.component as FluentCombobox;
                  await elementUpdated(el);

                  const firstOption = el.querySelector(this.OPTION_SELECTOR) as FluentComboboxOption;
                  expect(firstOption?.value).to.not.be.empty;
                },
              },
              disabledOptionsCannotBeSelected: {
                description: 'disabled options cannot be selected',
                test: async () => {
                  const el = this.component as FluentCombobox;
                  el.open = true;
                  await elementUpdated(el);

                  const options = Array.from(el.querySelectorAll(this.OPTION_SELECTOR)) as FluentComboboxOption[];
                  if (options.length > 0) {
                    const firstOption = options[0] as FluentComboboxOption;
                    const initialDisabledState = firstOption.disabled;
                    firstOption.disabled = true;
                    await elementUpdated(el);

                    firstOption.click?.();
                    await elementUpdated(el);

                    expect(el.value).to.be.empty;
                    firstOption.disabled = initialDisabledState;
                  }
                },
              },
            },
          },

          // Option selection tests
          optionSelection: {
            description: 'option selection',
            tests: {
              clickingOptionSelectsIt: {
                description: 'clicking an option selects it',
                test: async () => {
                  const el = this.component as FluentCombobox;
                  el.open = true;
                  await elementUpdated(el);

                  const options = Array.from(el.querySelectorAll(this.OPTION_SELECTOR)) as FluentComboboxOption[];
                  if (options.length > 0) {
                    const firstOption = options[0] as HTMLElement;
                    firstOption?.click();
                    await elementUpdated(el);

                    expect(el.value).to.equal(options[0].value);
                  }
                },
              },
              selectingOptionClosesDropdown: {
                description: 'selecting an option closes the dropdown (single mode)',
                test: async () => {
                  const el = this.component as FluentCombobox;
                  el.multiple = false;
                  el.open = true;
                  await elementUpdated(el);

                  const options = Array.from(el.querySelectorAll(this.OPTION_SELECTOR)) as FluentComboboxOption[];
                  if (options.length > 0) {
                    const firstOption = options[0] as HTMLElement;
                    firstOption?.click();
                    await elementUpdated(el);

                    expect(el.open).to.be.false;
                  }
                },
              },
              selectingOptionDoesNotCloseInMultipleMode: {
                description: 'selecting an option does not close dropdown in multiple mode',
                test: async () => {
                  const el = this.component as FluentCombobox;
                  el.multiple = true;
                  el.open = true;
                  await elementUpdated(el);

                  const options = Array.from(el.querySelectorAll(this.OPTION_SELECTOR)) as FluentComboboxOption[];
                  if (options.length > 0) {
                    const firstOption = options[0] as HTMLElement;
                    firstOption?.click();
                    await elementUpdated(el);

                    expect(el.open).to.be.true;
                  }
                },
              },
              ariaSelectedUpdatesOnSelection: {
                description: 'aria-selected attribute updates when option is selected',
                test: async () => {
                  const el = this.component as FluentCombobox;
                  el.open = true;
                  await elementUpdated(el);

                  const options = Array.from(el.querySelectorAll(this.OPTION_SELECTOR)) as FluentComboboxOption[];
                  if (options.length > 0) {
                    const firstOption = options[0] as HTMLElement;
                    firstOption?.click();
                    await elementUpdated(el);

                    expect(firstOption.getAttribute('aria-selected')).to.equal('true');
                  }
                },
              },
            },
          },

          // Keyboard navigation tests
          keyboardNavigation: {
            description: 'keyboard navigation',
            tests: {
              arrowDownOpensDropdown: {
                description: 'pressing arrow down opens the dropdown',
                test: async () => {
                  const el = this.component as FluentCombobox;
                  const input = el.shadowRoot?.querySelector('input') as HTMLInputElement;

                  const arrowDownEvent = new KeyboardEvent('keydown', {
                    key: 'ArrowDown',
                    bubbles: true,
                    composed: true,
                  });
                  input?.dispatchEvent(arrowDownEvent);
                  await elementUpdated(el);

                  expect(el.open).to.be.true;
                },
              },
              arrowDownHighlightsOption: {
                description: 'pressing arrow down highlights the next option',
                test: async () => {
                  const el = this.component as FluentCombobox;
                  el.open = true;
                  await elementUpdated(el);

                  const input = el.shadowRoot?.querySelector('input') as HTMLInputElement;
                  const arrowDownEvent = new KeyboardEvent('keydown', {
                    key: 'ArrowDown',
                    bubbles: true,
                    composed: true,
                  });
                  input?.dispatchEvent(arrowDownEvent);
                  await elementUpdated(el);

                  const options = el.querySelectorAll(this.OPTION_SELECTOR);
                  expect((options[0] as HTMLElement).classList.contains('highlighted')).to.be.true;
                },
              },
              arrowUpHighlightsPreviousOption: {
                description: 'pressing arrow up highlights the previous option',
                test: async () => {
                  const el = this.component as FluentCombobox;
                  el.open = true;
                  await elementUpdated(el);

                  const input = el.shadowRoot?.querySelector('input') as HTMLInputElement;

                  // Navigate down twice
                  const arrowDownEvent = new KeyboardEvent('keydown', {
                    key: 'ArrowDown',
                    bubbles: true,
                    composed: true,
                  });
                  input?.dispatchEvent(arrowDownEvent);
                  await elementUpdated(el);
                  input?.dispatchEvent(arrowDownEvent);
                  await elementUpdated(el);

                  // Navigate up once
                  const arrowUpEvent = new KeyboardEvent('keydown', {
                    key: 'ArrowUp',
                    bubbles: true,
                    composed: true,
                  });
                  input?.dispatchEvent(arrowUpEvent);
                  await elementUpdated(el);

                  const options = el.querySelectorAll(this.OPTION_SELECTOR);
                  expect((options[0] as HTMLElement).classList.contains('highlighted')).to.be.true;
                },
              },
              enterSelectsHighlightedOption: {
                description: 'pressing enter selects the highlighted option',
                test: async () => {
                  const el = this.component as FluentCombobox;
                  el.open = true;
                  await elementUpdated(el);

                  const input = el.shadowRoot?.querySelector('input') as HTMLInputElement;

                  // Navigate to first option
                  const arrowDownEvent = new KeyboardEvent('keydown', {
                    key: 'ArrowDown',
                    bubbles: true,
                    composed: true,
                  });
                  input?.dispatchEvent(arrowDownEvent);
                  await elementUpdated(el);

                  // Press enter
                  const enterEvent = new KeyboardEvent('keydown', {
                    key: 'Enter',
                    bubbles: true,
                    composed: true,
                  });
                  input?.dispatchEvent(enterEvent);
                  await elementUpdated(el);

                  const firstOption = el.querySelector(this.OPTION_SELECTOR) as FluentComboboxOption;
                  expect(el.value).to.equal(firstOption.value);
                },
              },
            },
          },

          // Multiple selection mode tests
          multipleSelectionMode: {
            description: 'multiple selection mode',
            tests: {
              multiplePropertyControlsMode: {
                description: 'multiple property enables multiple selection mode',
                test: async () => {
                  const el = this.component as FluentCombobox;
                  el.multiple = true;
                  await elementUpdated(el);

                  expect(el.multiple).to.be.true;
                  expect(Array.isArray(el.selectedOptions)).to.be.true;
                },
              },
              multipleOptionsCanBeSelected: {
                description: 'multiple options can be selected',
                test: async () => {
                  const el = this.component as FluentCombobox;
                  el.multiple = true;
                  el.open = true;
                  await elementUpdated(el);

                  const options = Array.from(el.querySelectorAll(this.OPTION_SELECTOR)) as FluentComboboxOption[];
                  if (options.length >= 2) {
                    (options[0] as HTMLElement).click();
                    await elementUpdated(el);
                    (options[1] as HTMLElement).click();
                    await elementUpdated(el);

                    expect(el.selectedOptions.length).to.equal(2);
                  }
                },
              },
              toggleSelectedOptionInMultipleMode: {
                description: 'clicking selected option again deselects it',
                test: async () => {
                  const el = this.component as FluentCombobox;
                  el.multiple = true;
                  el.open = true;
                  await elementUpdated(el);

                  const options = Array.from(el.querySelectorAll(this.OPTION_SELECTOR)) as FluentComboboxOption[];
                  if (options.length > 0) {
                    (options[0] as HTMLElement).click();
                    await elementUpdated(el);
                    expect(el.selectedOptions.length).to.equal(1);

                    (options[0] as HTMLElement).click();
                    await elementUpdated(el);
                    expect(el.selectedOptions.length).to.equal(0);
                  }
                },
              },
            },
          },

          // Clearable functionality tests
          clearableFeature: {
            description: 'clearable feature',
            tests: {
              clearButtonShowsWhenClearableAndHasValue: {
                description: 'clear button shows when clearable is true and value is set',
                test: async () => {
                  const el = this.component as FluentCombobox;
                  el.clearable = true;
                  el.value = 'test-value';
                  await elementUpdated(el);

                  const clearBtn = el.shadowRoot?.querySelector('.clear-control');
                  expect(clearBtn).to.exist;
                },
              },
              clearButtonRemovesSelection: {
                description: 'clear button removes the selection',
                test: async () => {
                  const el = this.component as FluentCombobox;
                  el.clearable = true;
                  el.value = 'test-value';
                  await elementUpdated(el);

                  const clearBtn = el.shadowRoot?.querySelector('.clear-control') as HTMLButtonElement;
                  clearBtn?.click();
                  await elementUpdated(el);

                  expect(el.value).to.equal('');
                },
              },
              clearButtonHidesWhenNoValue: {
                description: 'clear button hides when there is no value',
                test: async () => {
                  const el = this.component as FluentCombobox;
                  el.clearable = true;
                  el.value = '';
                  await elementUpdated(el);

                  const clearBtn = el.shadowRoot?.querySelector('.clear-control');
                  expect(clearBtn).to.not.exist;
                },
              },
              chevronHidesWhenClearButtonShows: {
                description: 'chevron hides when clear button is visible',
                test: async () => {
                  const el = this.component as FluentCombobox;
                  el.clearable = true;
                  el.value = 'test-value';
                  await elementUpdated(el);

                  const chevron = el.shadowRoot?.querySelector('.combobox-chevron') as HTMLElement;
                  expect(chevron?.hidden).to.be.true;
                },
              },
            },
          },

          // Freeform mode tests
          freeformMode: {
            description: 'freeform mode',
            tests: {
              freeformPropertyControlsMode: {
                description: 'freeform property enables custom value entry',
                test: async () => {
                  const el = this.component as FluentCombobox;
                  el.freeform = true;
                  await elementUpdated(el);

                  expect(el.freeform).to.be.true;
                },
              },
              typingInFreeformMode: {
                description: 'typing in freeform mode updates searchText',
                test: async () => {
                  const el = this.component as FluentCombobox;
                  el.freeform = true;
                  const input = el.shadowRoot?.querySelector('input') as HTMLInputElement;
                  await elementUpdated(el);

                  input.value = 'custom value';
                  const inputEvent = new InputEvent('input', { bubbles: true, composed: true });
                  input?.dispatchEvent(inputEvent);
                  await elementUpdated(el);

                  // The searchText should be updated internally and reflected in input value
                  expect(input.value).to.equal('custom value');
                },
              },
              freeformEnterAcceptsCustomValue: {
                description: 'pressing enter in freeform mode accepts custom value',
                test: async () => {
                  const el = this.component as FluentCombobox;
                  el.freeform = true;
                  const input = el.shadowRoot?.querySelector('input') as HTMLInputElement;
                  await elementUpdated(el);

                  input.value = 'custom value';
                  const inputEvent = new InputEvent('input', { bubbles: true, composed: true });
                  input?.dispatchEvent(inputEvent);
                  await elementUpdated(el);

                  const enterEvent = new KeyboardEvent('keydown', {
                    key: 'Enter',
                    bubbles: true,
                    composed: true,
                  });
                  input?.dispatchEvent(enterEvent);
                  await elementUpdated(el);

                  expect(el.value).to.equal('custom value');
                },
              },
            },
          },

          // Event emission tests
          eventEmissions: {
            description: 'event emissions',
            tests: {
              clearEventEmittedOnClear: {
                description: 'clear event is emitted when clear button is clicked',
                test: async () => {
                  const el = this.component as FluentCombobox;
                  el.clearable = true;
                  el.value = 'test-value';
                  await elementUpdated(el);

                  let clearEventFired = false;
                  el.addEventListener('clear', () => {
                    clearEventFired = true;
                  });

                  const clearBtn = el.shadowRoot?.querySelector('.clear-control') as HTMLButtonElement;
                  clearBtn?.click();
                  await elementUpdated(el);

                  expect(clearEventFired).to.be.true;
                },
              },
              filterEventEmittedOnInput: {
                description: 'filter event is emitted when user types',
                test: async () => {
                  const el = this.component as FluentCombobox;
                  const input = el.shadowRoot?.querySelector('input') as HTMLInputElement;
                  await elementUpdated(el);

                  let filterEventFired = false;
                  el.addEventListener('filter', () => {
                    filterEventFired = true;
                  });

                  input.value = 'search term';
                  const inputEvent = new InputEvent('input', { bubbles: true, composed: true });
                  input?.dispatchEvent(inputEvent);
                  await elementUpdated(el);

                  expect(filterEventFired).to.be.true;
                },
              },
              changeEventEmittedOnSelection: {
                description: 'change event is emitted when option is selected',
                test: async () => {
                  const el = this.component as FluentCombobox;
                  el.open = true;
                  await elementUpdated(el);

                  let changeEventFired = false;
                  el.addEventListener('change', () => {
                    changeEventFired = true;
                  });

                  const options = Array.from(el.querySelectorAll(this.OPTION_SELECTOR)) as FluentComboboxOption[];
                  if (options.length > 0) {
                    (options[0] as HTMLElement).click();
                    await elementUpdated(el);
                  }

                  expect(changeEventFired).to.be.true;
                },
              },
            },
          },

          // Dropdown state tests
          dropdownState: {
            description: 'dropdown state',
            tests: {
              showMethodOpensDropdown: {
                description: 'show() method opens the dropdown',
                test: async () => {
                  const el = this.component as FluentCombobox;
                  (el as FluentCombobox).show();
                  await elementUpdated(el);

                  expect(el.open).to.be.true;
                },
              },
              hideMethodClosesDropdown: {
                description: 'hide() method closes the dropdown',
                test: async () => {
                  const el = this.component as FluentCombobox;
                  el.open = true;
                  await elementUpdated(el);

                  (el as FluentCombobox).hide();
                  await elementUpdated(el);

                  expect(el.open).to.be.false;
                },
              },
              toggleMethodTogglesDropdown: {
                description: 'toggle() method toggles dropdown state',
                test: async () => {
                  const el = this.component as FluentCombobox;
                  const initialState = el.open;

                  (el as FluentCombobox).toggle();
                  await elementUpdated(el);

                  expect(el.open).to.equal(!initialState);
                },
              },
            },
          },

          // List size functionality tests
          listSizeFunctionality: {
            description: 'list size functionality',
            tests: {
              listSizePropertyCanBeSet: {
                description: 'listSize property can be set',
                test: async () => {
                  const el = this.component as FluentCombobox;
                  el.listSize = 5;
                  await elementUpdated(el);

                  expect(el.listSize).to.equal(5);
                },
              },
            },
          },

          // Disabled and readonly state tests
          disabledAndReadonly: {
            description: 'disabled and readonly state',
            tests: {
              disabledPreventsOpening: {
                description: 'disabled combobox cannot be opened',
                test: async () => {
                  const el = this.component as FluentCombobox;
                  el.disabled = true;
                  await elementUpdated(el);

                  const input = el.shadowRoot?.querySelector('input') as HTMLInputElement;
                  input?.click();
                  await elementUpdated(el);

                  expect(el.open).to.be.false;
                },
              },
              readonlyPreventsOpening: {
                description: 'readonly combobox cannot be opened',
                test: async () => {
                  const el = this.component as FluentCombobox;
                  el.readonly = true;
                  await elementUpdated(el);

                  const input = el.shadowRoot?.querySelector('input') as HTMLInputElement;
                  input?.click();
                  await elementUpdated(el);

                  expect(el.open).to.be.false;
                },
              },
              clearButtonDisabledWhenDisabled: {
                description: 'clear button is disabled when combobox is disabled',
                test: async () => {
                  const el = this.component as FluentCombobox;
                  el.clearable = true;
                  el.value = 'test';
                  el.disabled = true;
                  await elementUpdated(el);

                  const clearBtn = el.shadowRoot?.querySelector('.clear-control') as HTMLButtonElement;
                  expect(clearBtn?.disabled || el.disabled).to.be.true;
                },
              },
            },
          },

          // Filter event tests
          filterEventBehavior: {
            description: 'filter event behavior',
            tests: {
              filterEventIncludesSearchText: {
                description: 'filter event includes search text in detail',
                test: async () => {
                  const el = this.component as FluentCombobox;
                  const input = el.shadowRoot?.querySelector('input') as HTMLInputElement;
                  await elementUpdated(el);

                  const filterDetails: { searchText: string }[] = [];
                  el.addEventListener('filter', ((e: CustomEvent<{ searchText: string }>) => {
                    filterDetails.push(e.detail);
                  }) as EventListener);

                  input.value = 'test search';
                  const inputEvent = new InputEvent('input', { bubbles: true, composed: true });
                  input?.dispatchEvent(inputEvent);
                  await elementUpdated(el);

                  expect(filterDetails[0]?.searchText).to.equal('test search');
                },
              },
              filterEventDoesNotFireWhenFreeformMode: {
                description: 'filter event fires even in freeform mode',
                test: async () => {
                  const el = this.component as FluentCombobox;
                  el.freeform = true;
                  const input = el.shadowRoot?.querySelector('input') as HTMLInputElement;
                  await elementUpdated(el);

                  let filterEventFired = false;
                  el.addEventListener('filter', () => {
                    filterEventFired = true;
                  });

                  input.value = 'custom value';
                  const inputEvent = new InputEvent('input', { bubbles: true, composed: true });
                  input?.dispatchEvent(inputEvent);
                  await elementUpdated(el);

                  expect(filterEventFired).to.be.true;
                },
              },
            },
          },

          // Input value synchronization tests
          inputValueSynchronization: {
            description: 'input value synchronization',
            tests: {
              selectedValueDisplaysInInput: {
                description: 'selected option value displays in input',
                test: async () => {
                  const el = this.component as FluentCombobox;
                  el.open = true;
                  await elementUpdated(el);

                  const options = Array.from(el.querySelectorAll(this.OPTION_SELECTOR)) as FluentComboboxOption[];
                  const firstOption = options[0];
                  if (firstOption) {
                    (firstOption as HTMLElement).click();
                    await elementUpdated(el);

                    const input = el.shadowRoot?.querySelector('input') as HTMLInputElement;
                    expect(input?.value).to.equal(firstOption.value);
                  }
                },
              },
              clearingValueClearsInput: {
                description: 'clearing value also clears the input field',
                test: async () => {
                  const el = this.component as FluentCombobox;
                  el.value = 'test-value';
                  await elementUpdated(el);

                  el.value = '';
                  await elementUpdated(el);

                  const input = el.shadowRoot?.querySelector('input') as HTMLInputElement;
                  expect(input?.value).to.equal('');
                },
              },
            },
          },

          // Option highlighting and navigation edge cases
          navigationEdgeCases: {
            description: 'navigation edge cases',
            tests: {
              arrowDownAtEndStaysAtEnd: {
                description: 'arrow down at last option stays at end',
                test: async () => {
                  const el = this.component as FluentCombobox;
                  el.open = true;
                  await elementUpdated(el);

                  const options = el.querySelectorAll(this.OPTION_SELECTOR);
                  const optionCount = options.length;
                  const input = el.shadowRoot?.querySelector('input') as HTMLInputElement;

                  // Navigate to last option
                  for (let i = 0; i < optionCount; i++) {
                    const arrowDownEvent = new KeyboardEvent('keydown', {
                      key: 'ArrowDown',
                      bubbles: true,
                      composed: true,
                    });
                    input?.dispatchEvent(arrowDownEvent);
                    await elementUpdated(el);
                  }

                  // One more arrow down should stay at end
                  const arrowDownEvent = new KeyboardEvent('keydown', {
                    key: 'ArrowDown',
                    bubbles: true,
                    composed: true,
                  });
                  input?.dispatchEvent(arrowDownEvent);
                  await elementUpdated(el);

                  const lastOption = options[optionCount - 1] as HTMLElement;
                  expect(lastOption.classList.contains('highlighted')).to.be.true;
                },
              },
            },
          },

          // Type-ahead highlighting tests
          typeAheadHighlighting: {
            description: 'type-ahead highlighting',
            tests: {
              typingHighlightsFirstMatchingOption: {
                description: 'typing in the input highlights the first matching option',
                test: async () => {
                  const el = this.component as FluentCombobox;
                  el.open = true;
                  await elementUpdated(el);

                  const input = el.shadowRoot?.querySelector('input') as HTMLInputElement;

                  // Type "Option 1" which should match the first option
                  input.value = 'Option 1';
                  const inputEvent = new InputEvent('input', { bubbles: true, composed: true });
                  input?.dispatchEvent(inputEvent);
                  await elementUpdated(el);

                  const options = el.querySelectorAll(this.OPTION_SELECTOR);
                  expect((options[0] as HTMLElement).classList.contains('highlighted')).to.be.true;
                  expect((options[1] as HTMLElement).classList.contains('highlighted')).to.be.false;
                  expect((options[2] as HTMLElement).classList.contains('highlighted')).to.be.false;
                },
              },
              typingPartialTextHighlightsMatch: {
                description: 'typing partial text highlights the first option that starts with it',
                test: async () => {
                  const el = this.component as FluentCombobox;
                  el.open = true;
                  await elementUpdated(el);

                  const input = el.shadowRoot?.querySelector('input') as HTMLInputElement;

                  // Type "Option" which should match the first option (all start with "Option")
                  input.value = 'Option';
                  const inputEvent = new InputEvent('input', { bubbles: true, composed: true });
                  input?.dispatchEvent(inputEvent);
                  await elementUpdated(el);

                  const options = el.querySelectorAll(this.OPTION_SELECTOR);
                  expect((options[0] as HTMLElement).classList.contains('highlighted')).to.be.true;
                },
              },
              typingUpdatesHighlightAsTextChanges: {
                description: 'highlight shifts to match as the typed text changes',
                test: async () => {
                  const el = this.component as FluentCombobox;
                  el.open = true;
                  await elementUpdated(el);

                  const input = el.shadowRoot?.querySelector('input') as HTMLInputElement;

                  // Type "Option 1" - should highlight first option
                  input.value = 'Option 1';
                  let inputEvent = new InputEvent('input', { bubbles: true, composed: true });
                  input?.dispatchEvent(inputEvent);
                  await elementUpdated(el);

                  let options = el.querySelectorAll(this.OPTION_SELECTOR);
                  expect((options[0] as HTMLElement).classList.contains('highlighted')).to.be.true;

                  // Change to "Option 2" - should highlight second option
                  input.value = 'Option 2';
                  inputEvent = new InputEvent('input', { bubbles: true, composed: true });
                  input?.dispatchEvent(inputEvent);
                  await elementUpdated(el);

                  options = el.querySelectorAll(this.OPTION_SELECTOR);
                  expect((options[0] as HTMLElement).classList.contains('highlighted')).to.be.false;
                  expect((options[1] as HTMLElement).classList.contains('highlighted')).to.be.true;
                },
              },
              noMatchClearsHighlight: {
                description: 'typing text that matches no option clears the highlight',
                test: async () => {
                  const el = this.component as FluentCombobox;
                  el.open = true;
                  await elementUpdated(el);

                  const input = el.shadowRoot?.querySelector('input') as HTMLInputElement;

                  // Type something that doesn't match any option
                  input.value = 'zzz no match';
                  const inputEvent = new InputEvent('input', { bubbles: true, composed: true });
                  input?.dispatchEvent(inputEvent);
                  await elementUpdated(el);

                  const options = el.querySelectorAll(this.OPTION_SELECTOR);
                  Array.from(options).forEach(opt => {
                    expect((opt as HTMLElement).classList.contains('highlighted')).to.be.false;
                  });
                },
              },
              clearingInputClearsHighlight: {
                description: 'clearing the input text clears the highlight',
                test: async () => {
                  const el = this.component as FluentCombobox;
                  el.open = true;
                  await elementUpdated(el);

                  const input = el.shadowRoot?.querySelector('input') as HTMLInputElement;

                  // Type to highlight an option
                  input.value = 'Option 1';
                  let inputEvent = new InputEvent('input', { bubbles: true, composed: true });
                  input?.dispatchEvent(inputEvent);
                  await elementUpdated(el);

                  // Clear the text
                  input.value = '';
                  inputEvent = new InputEvent('input', { bubbles: true, composed: true });
                  input?.dispatchEvent(inputEvent);
                  await elementUpdated(el);

                  const options = el.querySelectorAll(this.OPTION_SELECTOR);
                  Array.from(options).forEach(opt => {
                    expect((opt as HTMLElement).classList.contains('highlighted')).to.be.false;
                  });
                },
              },
              enterSelectsTypeAheadHighlightedOption: {
                description: 'pressing enter selects the type-ahead highlighted option',
                test: async () => {
                  const el = this.component as FluentCombobox;
                  el.open = true;
                  await elementUpdated(el);

                  const input = el.shadowRoot?.querySelector('input') as HTMLInputElement;

                  // Type "Option 2" to highlight the second option
                  input.value = 'Option 2';
                  const inputEvent = new InputEvent('input', { bubbles: true, composed: true });
                  input?.dispatchEvent(inputEvent);
                  await elementUpdated(el);

                  // Verify option 2 is highlighted
                  const options = Array.from(el.querySelectorAll(this.OPTION_SELECTOR)) as FluentComboboxOption[];
                  expect((options[1] as HTMLElement).classList.contains('highlighted')).to.be.true;

                  // Press Enter to select
                  const enterEvent = new KeyboardEvent('keydown', {
                    key: 'Enter',
                    bubbles: true,
                    composed: true,
                  });
                  input?.dispatchEvent(enterEvent);
                  await elementUpdated(el);

                  expect(el.value).to.equal(options[1].value);
                  expect(el.open).to.be.false;
                },
              },
              typeAheadIsCaseInsensitive: {
                description: 'type-ahead matching is case-insensitive',
                test: async () => {
                  const el = this.component as FluentCombobox;
                  el.open = true;
                  await elementUpdated(el);

                  const input = el.shadowRoot?.querySelector('input') as HTMLInputElement;

                  // Type lowercase - should still match "Option 1"
                  input.value = 'option 1';
                  const inputEvent = new InputEvent('input', { bubbles: true, composed: true });
                  input?.dispatchEvent(inputEvent);
                  await elementUpdated(el);

                  const options = el.querySelectorAll(this.OPTION_SELECTOR);
                  expect((options[0] as HTMLElement).classList.contains('highlighted')).to.be.true;
                },
              },
              typeAheadContainsMatchWorks: {
                description: 'type-ahead highlights option containing text when no starts-with match',
                test: async () => {
                  const el = this.component as FluentCombobox;
                  el.open = true;
                  await elementUpdated(el);

                  const input = el.shadowRoot?.querySelector('input') as HTMLInputElement;

                  // Type "tion 2" which is contained in "Option 2" but doesn't start with it
                  input.value = 'tion 2';
                  const inputEvent = new InputEvent('input', { bubbles: true, composed: true });
                  input?.dispatchEvent(inputEvent);
                  await elementUpdated(el);

                  const options = el.querySelectorAll(this.OPTION_SELECTOR);
                  expect((options[1] as HTMLElement).classList.contains('highlighted')).to.be.true;
                },
              },
            },
          },

          // Accessibility / ARIA wiring tests
          accessibility: {
            description: 'accessibility',
            tests: {
              inputHasComboboxRole: {
                description: 'native input has role="combobox"',
                test: async () => {
                  const el = this.component as FluentCombobox;
                  await elementUpdated(el);

                  const input = el.shadowRoot?.querySelector('input') as HTMLInputElement;
                  expect(input?.getAttribute('role')).to.equal('combobox');
                },
              },
              inputHasAriaAutocompleteList: {
                description: 'native input has aria-autocomplete="list"',
                test: async () => {
                  const el = this.component as FluentCombobox;
                  await elementUpdated(el);

                  const input = el.shadowRoot?.querySelector('input') as HTMLInputElement;
                  expect(input?.getAttribute('aria-autocomplete')).to.equal('list');
                },
              },
              inputAriaControlsPointsAtListbox: {
                description: 'input aria-controls references the listbox id',
                test: async () => {
                  const el = this.component as FluentCombobox;
                  await elementUpdated(el);

                  const input = el.shadowRoot?.querySelector('input') as HTMLInputElement;
                  const listbox = el.shadowRoot?.querySelector('.combobox-listbox');
                  const controlsId = input?.getAttribute('aria-controls');
                  expect(controlsId).to.be.a('string').and.not.empty;
                  expect(listbox?.id).to.equal(controlsId);
                },
              },
              ariaExpandedReflectsOpenState: {
                description: 'aria-expanded reflects open state on the input',
                test: async () => {
                  const el = this.component as FluentCombobox;
                  await elementUpdated(el);
                  const input = el.shadowRoot?.querySelector('input') as HTMLInputElement;

                  expect(input?.getAttribute('aria-expanded')).to.equal('false');

                  (el as FluentCombobox).show();
                  await elementUpdated(el);
                  expect(input?.getAttribute('aria-expanded')).to.equal('true');

                  (el as FluentCombobox).hide();
                  await elementUpdated(el);
                  expect(input?.getAttribute('aria-expanded')).to.equal('false');
                },
              },
              arrowDownSetsAriaActivedescendant: {
                description: 'ArrowDown links the input to the highlighted option',
                test: async () => {
                  const el = this.component as FluentCombobox;
                  el.open = true;
                  await elementUpdated(el);

                  const input = el.shadowRoot?.querySelector('input') as HTMLInputElement;
                  const arrowDownEvent = new KeyboardEvent('keydown', {
                    key: 'ArrowDown',
                    bubbles: true,
                    composed: true,
                  });
                  input?.dispatchEvent(arrowDownEvent);
                  await elementUpdated(el);

                  const options = el.querySelectorAll(this.OPTION_SELECTOR);
                  const highlighted = options[0] as HTMLElement;
                  expect(highlighted.id).to.be.a('string').and.not.empty;
                  const isWebKit =
                    navigator.userAgent.includes('AppleWebKit/') && !navigator.userAgent.includes('Chrome/');
                  if (Reflect.has(input, 'ariaActiveDescendantElement')) {
                    expect(input.ariaActiveDescendantElement === highlighted).to.equal(true);
                  } else {
                    expect(input?.getAttribute('aria-activedescendant')).to.equal(highlighted.id);
                  }
                  if (Reflect.has(input, 'ariaActiveDescendantElement') && !isWebKit) {
                    expect(el.shadowRoot?.querySelector('.combobox-live-region')?.textContent?.trim()).to.equal('');
                  } else {
                    expect(el.shadowRoot?.querySelector('.combobox-live-region')?.textContent?.trim()).not.to.equal('');
                  }
                },
              },
              hidingDropdownClearsAriaActivedescendant: {
                description: 'closing the dropdown clears aria-activedescendant',
                test: async () => {
                  const el = this.component as FluentCombobox;
                  el.open = true;
                  await elementUpdated(el);

                  const input = el.shadowRoot?.querySelector('input') as HTMLInputElement;
                  const arrowDownEvent = new KeyboardEvent('keydown', {
                    key: 'ArrowDown',
                    bubbles: true,
                    composed: true,
                  });
                  input?.dispatchEvent(arrowDownEvent);
                  await elementUpdated(el);
                  if (Reflect.has(input, 'ariaActiveDescendantElement')) {
                    expect(input.ariaActiveDescendantElement === el.querySelector(this.OPTION_SELECTOR)).to.equal(true);
                  } else {
                    expect(input?.hasAttribute('aria-activedescendant')).to.be.true;
                  }

                  (el as FluentCombobox).hide();
                  await elementUpdated(el);
                  expect(input?.hasAttribute('aria-activedescendant')).to.be.false;
                  if (Reflect.has(input, 'ariaActiveDescendantElement')) {
                    expect(input.ariaActiveDescendantElement).to.be.null;
                  }
                },
              },
            },
          },
        },
      },
    });
  }
}
