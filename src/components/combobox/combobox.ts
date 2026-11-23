import { html } from 'lit/static-html.js';
import { TemplateResult, PropertyValues } from 'lit';
import { property, state } from 'lit/decorators.js';
import { classMap } from 'lit/directives/class-map.js';
import { CharmElement } from '@charm-ux/core';
import Input from '../input/input.js';
import Icon from '../icon/icon.js';
import Checkbox from '../checkbox/checkbox.js';
import ComboboxOption from '../combobox-option/combobox-option.js';
import ComboboxOptionGroup from '../combobox-option-group/combobox-option-group.js';
import styles from './combobox.styles.js';

// Incrementing id used to give each combobox instance a unique listbox id.
let comboboxListboxId = 0;

function needsWebKitLiveAnnouncements(): boolean {
  const userAgent = navigator.userAgent;
  // WebKit exposes the property, but VoiceOver misses slotted-option changes.
  // Keep its live-region fallback rather than inferring speech support from the API.
  const isWebKit = /AppleWebKit\//.test(userAgent) && !/(?:Chrome|Chromium|Edg|OPR)\//.test(userAgent);
  return isWebKit;
}

/**
 * A combobox combines a text field with a dropdown list, allowing users to select from a list of options or enter a custom value.
 *
 * @tag fui-combobox
 * @since 1.0.0
 * @status early-release
 *
 * @slot - Default slot for combobox options
 * @slot end - Content to be placed at the end of the combobox
 * @slot help-text - The combobox's help text. Alternatively, you can use the help-text prop.
 * @slot label - The combobox's label. Alternatively, you can use the label prop.
 * @slot start - Content to be placed at the start of the combobox
 *
 * @event clear - Dispatched when the clear button is activated
 * @event filter - Dispatched when the user types to filter the options
 *
 * @csspart clear-button - The clear button
 * @csspart combobox-chevron - The dropdown chevron icon
 * @csspart combobox-listbox - The listbox container
 * @csspart dismiss-icon - The dismiss icon
 * @csspart end - Container for end slot.
 * @csspart input - The native input element.
 * @csspart input-base - The component's base wrapper.
 * @csspart input-control - The wrapper for start, input, and end.
 * @csspart input-label - The label.
 * @csspart start - Container for start slot.
 *
 * @cssprop --combobox-listbox-max-height - Maximum height of the dropdown listbox (default: 300px)
 * @cssprop --combobox-listbox-bg-color - Background color of the listbox
 * @cssprop --combobox-listbox-border-color - Border color of the listbox
 * @cssprop --combobox-option-padding - Padding of each option
 * @cssprop --combobox-option-height - Height of each option (default: 32px)
 * @cssprop --combobox-option-hover-bg - Background color of hovered option
 * @cssprop --combobox-option-selected-bg - Background color of selected option
 * @cssprop --combobox-option-highlighted-bg - Background color of highlighted option (keyboard navigation)
 * @cssprop --combobox-option-fg-color - Text color of options
 * @cssprop --combobox-option-selected-fg-color - Text color of selected options
 *
 * @dependency icon
 * @dependency combobox-option
 * @dependency combobox-option-group
 *
 **/
export class FluentCombobox extends Input {
  public static override styles = [...super.styles, styles];
  public static override baseName = 'combobox';

  /** Unique id for the listbox element, used for aria-controls / aria-activedescendant linkage. */
  private readonly listboxId = `${this.scope.tagName('combobox')}-listbox-${++comboboxListboxId}`;

  /** Whether the dropdown is open */
  @property({ type: Boolean, reflect: true })
  public open: boolean = false;

  /** The combo box's label. If you need to display HTML, you can use the `label` slot instead. */
  @property({ type: String, reflect: true })
  public override label?: string;

  /** Indicates that multiple options can be selected in the list */
  @property({ type: Boolean, reflect: true })
  public multiple: boolean = false;

  /** Array of selected option values (only used in multiple mode) */
  @property({ type: Array })
  public selectedOptions: string[] = [];

  /** Whether the combobox shows a clear button */
  @property({ type: Boolean, reflect: true })
  public clearable: boolean = false;

  /** Allows users to enter their own value rather than selecting from available options */
  @property({ type: Boolean, reflect: true })
  public freeform: boolean = false;

  /** The number of options visible in the list at one time */
  @property({ type: Number, reflect: true, attribute: 'list-size' })
  public listSize?: number;

  /** Index of the currently highlighted option for keyboard navigation */
  @state()
  private highlightedIndex: number = -1;

  private highlightedOption: ComboboxOption | null = null;

  /**
   * Text announced by the polite live region whenever the highlighted option
   * changes in WebKit or browsers without element-reference ARIA support.
   * ID references cannot cross from the shadow input to light-DOM options.
   * WebKit retains element references alongside its aria-live fallback.
   * When arrow navigation crosses
   * into a new option-group, the group's label is prepended so screen
   * readers announce the section change (e.g. "Add numbers, Upload order").
   */
  @state()
  private liveAnnouncement: string = '';

  /** Label of the option-group the previously-highlighted option belonged to (if any). */
  private previousGroupLabel: string | null = null;

  /** Track the search/filter text the user is typing (separate from component value) */
  @state()
  private searchText: string = '';

  /** Track if we're currently processing a checkbox change to avoid re-updating */
  private isProcessingCheckboxChange = false;

  /** Track pending RAF ID for checkbox updates so we can cancel them */
  private pendingCheckboxUpdateRafId: number | null = null;

  /** Defer WebKit's opening highlight announcement until the popup has rendered. */
  private pendingWebKitHighlight = false;

  /** Cancel the deferred opening announcement when its highlight is cleared. */
  private pendingWebKitHighlightRafId: number | null = null;

  /** Track the last time a combobox-internal event changed the open state */
  private lastInternalStateChange: number = 0;

  /** MutationObserver for detecting changes to option elements */
  private optionMutationObserver?: MutationObserver;

  /** Option hosts registered for direct accessibility activation and listener cleanup. */
  private readonly optionMouseDownTargets = new Set<ComboboxOption>();

  /** Constructor for the component class. */
  public constructor() {
    super();
    this.type = 'text';
    this.autocomplete = 'off';
  }

  /** Dependencies for the component. */
  public static override get dependencies(): (typeof CharmElement)[] {
    return [Icon, Checkbox, ComboboxOption, ComboboxOptionGroup];
  }

  /** Synchronize owned option listeners and resume observation on connection. */
  public override connectedCallback(): void {
    super.connectedCallback();
    this.updateOptionMouseDownListeners();
    this.optionMutationObserver ??= new MutationObserver(() => {
      this.updateOptionMouseDownListeners();
      if (this.highlightedOption) {
        const index = this.getVisibleOptions().indexOf(this.highlightedOption);
        if (index !== this.highlightedIndex) {
          this.highlightedIndex = index;
          this.updateHighlighting();
        }
      }
      this.requestUpdate();
    });
    this.optionMutationObserver.observe(this, {
      childList: true,
      subtree: true,
      characterData: false,
      attributes: true,
      attributeFilter: ['hidden', 'disabled', 'aria-hidden', 'style', 'class'],
    });
  }

  protected override firstUpdated(): void {
    super.firstUpdated();

    // Attach event listeners after first render
    this.addEventListener('click', this.handleHostClick);

    // Add input listener to the input element for typing detection
    // Use capture phase to intercept before parent's listener and prevent value updates on typing
    if (this.input) {
      this.input.addEventListener('input', this.handleInputChange, { capture: true });
      this.input.addEventListener('click', this.handleInputClick);
      this.input.addEventListener('blur', this.handleInputBlur);
      this.input.addEventListener('keydown', this.handleInputKeyDown);

      // Wire ARIA combobox semantics on the native input so screen readers can
      // follow keyboard navigation through the listbox.
      this.input.setAttribute('role', 'combobox');
      this.input.setAttribute('aria-autocomplete', 'list');
      this.input.setAttribute('aria-controls', this.listboxId);
      this.input.setAttribute('aria-expanded', this.open ? 'true' : 'false');
    }

    // Close dropdown when window loses focus or document becomes hidden
    window.addEventListener('blur', this.handleWindowBlur);
    document.addEventListener('visibilitychange', this.handleVisibilityChange);

    // Close dropdown on outside clicks
    document.addEventListener('click', this.handleDocumentClick);

    this.updateOptionMouseDownListeners();
  }

  protected override willUpdate(changedProperties: PropertyValues): void {
    super.willUpdate(changedProperties);
    if (changedProperties.has('open') && !this.open) {
      this.highlightedIndex = -1;
      this.updateHighlighting();
    }
  }

  protected override updated(changedProperties: PropertyValues): void {
    super.updated(changedProperties);

    if (
      changedProperties.has('open') &&
      this.isConnected &&
      this.input &&
      Reflect.has(this.input, 'ariaActiveDescendantElement') &&
      needsWebKitLiveAnnouncements()
    ) {
      // Expose the popup before notifying WebKit that the combobox expanded.
      this.input.setAttribute('aria-expanded', this.open ? 'true' : 'false');
    }

    if (this.pendingWebKitHighlight && this.pendingWebKitHighlightRafId === null && this.open && this.isConnected) {
      this.pendingWebKitHighlightRafId = requestAnimationFrame(() => {
        this.pendingWebKitHighlightRafId = null;
        this.pendingWebKitHighlight = false;
        // Read the current highlight, not the option from the opening key.
        this.updateHighlighting();
      });
    }

    // Update listbox max-height based on listSize when it opens or when listSize changes
    if ((changedProperties.has('listSize') || changedProperties.has('open')) && this.open) {
      if (this.listSize && this.listSize > 0) {
        // Use requestAnimationFrame to ensure the DOM is fully rendered before measuring
        requestAnimationFrame(() => {
          const firstOption = this.querySelector('[combobox-option]') as HTMLElement;
          if (firstOption) {
            // Measure the inner .option element which has the min-height
            const optionDiv = firstOption.shadowRoot?.querySelector('.option') as HTMLElement;
            const optionHeight = optionDiv?.offsetHeight || firstOption.offsetHeight;
            // Add 8px for listbox padding
            const maxHeight = `${this.listSize! * optionHeight + 8}px`;
            this.style.setProperty('--combobox-listbox-max-height', maxHeight);
          }
        });
      }
    } else if (changedProperties.has('open') && !this.open) {
      // Reset to default when closing
      this.style.removeProperty('--combobox-listbox-max-height');
    }

    // Update checkboxes when multiple mode is active
    if (
      this.multiple &&
      !this.isProcessingCheckboxChange &&
      (changedProperties.has('multiple') || changedProperties.has('selectedOptions') || changedProperties.has('open'))
    ) {
      // Set the multiple attribute on all options so they know to hide the check icon
      const options = Array.from(this.querySelectorAll('[combobox-option]')) as ComboboxOption[];
      options.forEach(option => {
        option.multiple = true;
      });
      // Cancel any pending RAF if we're scheduling a new one
      if (this.pendingCheckboxUpdateRafId !== null) {
        cancelAnimationFrame(this.pendingCheckboxUpdateRafId);
      }
      this.pendingCheckboxUpdateRafId = requestAnimationFrame(() => {
        this.updateCheckboxesInOptions();
        this.pendingCheckboxUpdateRafId = null;
      });
    } else if (changedProperties.has('multiple') && !this.multiple) {
      // When switching to single-select mode, set multiple to false on all options
      const options = Array.from(this.querySelectorAll('[combobox-option]')) as ComboboxOption[];
      options.forEach(option => {
        option.multiple = false;
      });
    }
  }

  /**
   * Update checkboxes in options for multiple mode using proper DOM creation
   */
  private updateCheckboxesInOptions(): void {
    if (!this.multiple) return;

    const options = Array.from(this.querySelectorAll('[combobox-option]')) as ComboboxOption[];

    options.forEach(option => {
      // Check if wrapper already exists
      let wrapper = option.querySelector('.combobox-option-checkbox-wrapper');
      if (!wrapper) {
        // Save the original content before we replace innerHTML
        const originalContent = option.innerHTML;

        // Create wrapper div using proper DOM methods
        wrapper = document.createElement('div');
        wrapper.className = 'combobox-option-checkbox-wrapper';

        // Create checkbox using proper element creation (not innerHTML)
        const checkbox = document.createElement(this.scope.tagName('checkbox'));
        checkbox.className = 'combobox-option-checkbox';
        checkbox.addEventListener('change', this.handleCheckboxChange);

        // Create content div
        const contentDiv = document.createElement('div');
        contentDiv.className = 'combobox-option-content';
        contentDiv.innerHTML = originalContent;

        // Assemble the wrapper
        wrapper.appendChild(checkbox);
        wrapper.appendChild(contentDiv);

        // Clear the option and insert our wrapper
        option.innerHTML = '';
        option.appendChild(wrapper);
      }

      // Update checkbox state using class selector
      if (wrapper && option.value !== undefined && Array.isArray(this.selectedOptions)) {
        const checkbox = wrapper.querySelector<Checkbox>('.combobox-option-checkbox');
        if (checkbox) {
          checkbox.checked = this.selectedOptions.includes(option.value);
        }
      }
    });
  }

  /**
   * Handle change events from checkboxes in multiple mode
   */
  private handleCheckboxChange = (event: Event) => {
    event.stopPropagation();
    const checkbox = event.target as Checkbox;
    const optionEl = checkbox.closest('[combobox-option]') as ComboboxOption | null;

    if (!optionEl || optionEl.disabled) {
      return;
    }

    // The checkbox's checked property has already been toggled by the checkbox component
    // Build a new array based on the checkbox state
    if (!Array.isArray(this.selectedOptions)) {
      this.selectedOptions = [];
    }

    const currentSelected = Array.from(this.selectedOptions);
    const index = currentSelected.indexOf(optionEl.value);

    if (checkbox.checked && index < 0) {
      // Checkbox is now checked, add to selectedOptions
      currentSelected.push(optionEl.value);
    } else if (!checkbox.checked && index >= 0) {
      // Checkbox is now unchecked, remove from selectedOptions
      currentSelected.splice(index, 1);
    }

    // Set flag BEFORE updating the property so updated() skips checkbox updates
    this.isProcessingCheckboxChange = true;

    // Assign the new array (this triggers reactivity)
    this.selectedOptions = currentSelected;
    this.updateAriaSelected();
    this.emitChange();

    // Keep the flag true for a longer time to cover multiple update cycles
    // Reset after 100ms to allow the update to complete
    setTimeout(() => {
      this.isProcessingCheckboxChange = false;
    }, 100);
  };

  /**
   * Handle slot change to update checkboxes in multiple mode
   */
  protected override handleSlotChange = () => {
    this.updateOptionMouseDownListeners();
    // Set multiple attribute on options
    const options = Array.from(this.querySelectorAll('[combobox-option]')) as ComboboxOption[];
    options.forEach(option => {
      option.multiple = this.multiple;
    });
    if (this.multiple && !this.isProcessingCheckboxChange) {
      this.updateCheckboxesInOptions();
    }
    super.handleSlotChange?.call(this);
  };

  public override disconnectedCallback(): void {
    super.disconnectedCallback();
    this.cancelPendingWebKitHighlight();
    this.optionMouseDownTargets.forEach(option => option.removeEventListener('mousedown', this.handleOptionMouseDown));
    this.optionMouseDownTargets.clear();
    this.removeEventListener('click', this.handleHostClick);

    // Remove input listener if it exists
    if (this.input) {
      this.input.removeEventListener('input', this.handleInputChange, { capture: true });
      this.input.removeEventListener('click', this.handleInputClick);
      this.input.removeEventListener('blur', this.handleInputBlur);
      this.input.removeEventListener('keydown', this.handleInputKeyDown);
    }

    // Remove checkbox change listeners
    const checkboxes = this.querySelectorAll('.combobox-option-checkbox');
    checkboxes.forEach(checkbox => {
      checkbox.removeEventListener('change', this.handleCheckboxChange);
    });

    // Remove window/document listeners
    window.removeEventListener('blur', this.handleWindowBlur);
    document.removeEventListener('visibilitychange', this.handleVisibilityChange);
    document.removeEventListener('click', this.handleDocumentClick);

    // Close dropdown when disconnecting
    this.hide();

    // Clean up MutationObserver
    if (this.optionMutationObserver) {
      this.optionMutationObserver.disconnect();
    }
  }

  /**
   * Handle the clear button click event
   */
  protected handleClearInput(event: MouseEvent) {
    if (this.disabled || this.readonly) return;
    event.stopPropagation();
    event.preventDefault();
    this.value = '';
    const oldSearch = this.searchText;
    this.searchText = '';
    if (this.input) {
      this.input.value = '';
    }
    this.emit('clear');
    if (oldSearch !== this.searchText) {
      this.emitFilter();
    }
  }

  /**
   * Handle clicks on the host element
   * Only toggle if clicking on the border/label area (not input or chevron)
   */
  private handleHostClick = (event: MouseEvent) => {
    if (this.disabled || this.readonly) return;

    // Use composedPath to check for shadow DOM elements since event.target gets retargeted
    const path = event.composedPath();

    // Check if click originated from input or its descendants
    if (this.input && (path.includes(this.input) || this.input.contains(path[0] as HTMLElement))) {
      return;
    }

    // Chevron click is handled by handleChevronClick - check via composedPath
    const chevron = this.shadowRoot?.querySelector('.combobox-chevron');
    if (chevron && path.includes(chevron)) {
      return;
    }

    // Clear button is handled by handleClearInput - check via composedPath
    const clearBtn = this.shadowRoot?.querySelector('.clear-control');
    if (clearBtn && path.includes(clearBtn)) {
      return;
    }

    // All other clicks on the host should open the dropdown
    this.show();
  };

  /**
   * Handle clicks on the input element - open dropdown
   */
  private handleInputClick = () => {
    if (this.disabled || this.readonly) return;
    this.show();
  };

  /**
   * Handle blur on the input element - close dropdown and validate input text
   */
  private handleInputBlur = (event: FocusEvent) => {
    if (this.disabled || this.readonly) return;
    // Voice Access can focus an option before dispatching its activation click.
    if (this.open && this.getSelectableOption(event.relatedTarget)) return;
    // If a combobox-internal state change just happened (within 50ms), don't close yet
    // This prevents the dropdown from closing when the chevron click blurs the input
    if (Date.now() - this.lastInternalStateChange < 50) return;
    this.validateAndFixInputText();
    this.hide();
  };

  /**
   * Validate and fix input text based on freeform mode
   * In normal mode: Clear input if it doesn't match any non-disabled option value
   * In freeform mode: Save the input text to the value property
   */
  private validateAndFixInputText(): void {
    if (!this.input) return;

    const currentInputValue = this.input.value;

    if (this.freeform) {
      // In freeform mode, save whatever is in the input to the value property
      if (currentInputValue !== this.value) {
        const oldSearch = this.searchText;
        this.value = currentInputValue;
        this.searchText = currentInputValue;
        this.updateAriaSelected();
        this.emitChange();
        if (oldSearch !== this.searchText) this.emitFilter();
      }
    } else {
      // In normal mode, clear the input if it doesn't match any available option
      const options = Array.from(this.querySelectorAll('[combobox-option]')) as ComboboxOption[];
      const matchingOption = options.find(opt => opt.value === currentInputValue && !opt.disabled);

      if (!matchingOption && currentInputValue !== '') {
        // Input value doesn't match any non-disabled option, clear it
        this.input.value = '';
        const oldSearch = this.searchText;
        this.searchText = '';
        if (this.value !== '') {
          this.value = '';
          this.updateAriaSelected();
          this.emitChange();
        }
        if (oldSearch !== this.searchText) this.emitFilter();
      }
    }
  }

  /**
   * Emit a `filter` event with the current `searchText` so external
   * consumers can update which options are visible. Call whenever
   * `searchText` changes programmatically.
   */
  private emitFilter(): void {
    this.emit('filter', {
      detail: { searchText: this.searchText },
    });
  }

  /**
   * Handle mousedown on the chevron icon - prevent input focus
   */
  private handleChevronMouseDown = (event: MouseEvent) => {
    event.preventDefault(); // Prevent focus from moving to input
  };

  /**
   * Handle clicks on the chevron icon - toggle dropdown
   */
  private handleChevronClick = (event: MouseEvent) => {
    if (this.disabled || this.readonly) return;
    // Set this FIRST before anything else happens, so focus events that fire as a result know it's internal
    this.lastInternalStateChange = Date.now();
    event.stopPropagation();
    event.preventDefault();
    this.toggle();
  };

  /**
   * Handle clicks outside the combobox - close dropdown
   */
  private handleDocumentClick = (event: MouseEvent) => {
    // If dropdown is closed, ignore
    if (!this.open) return;

    // If a combobox-internal state change just happened (within 50ms), don't close yet
    // This prevents the dropdown from closing immediately after being opened by chevron click
    if (Date.now() - this.lastInternalStateChange < 50) return;

    // If click is inside the combobox or on the combobox itself (retargeted from shadow DOM), ignore
    const target = event.target as HTMLElement;
    if (target === this || this.contains(target)) return;

    // Also check if click is on the chevron (which is in shadow DOM)
    const chevron = this.shadowRoot?.querySelector('.combobox-chevron');
    if (chevron && (target === chevron || event.composedPath().includes(chevron))) return;

    // Click is outside - close dropdown
    this.hide();
  };

  /**
   * Handle keyboard navigation in the combobox input element
   */
  private handleInputKeyDown = (event: KeyboardEvent) => {
    if (this.disabled) return;

    // Handle combobox-specific keyboard navigation
    switch (event.key) {
      case 'ArrowDown':
        event.preventDefault();
        if (!this.open) {
          this.show();
          // Immediately highlight the first selectable option
          const firstSelectableIndex = this.getFirstSelectableIndex();
          if (firstSelectableIndex >= 0) {
            this.highlightedIndex = firstSelectableIndex;
            this.updateHighlighting();
            this.scrollHighlightedIntoView();
          }
        } else {
          const optionCount = this.getOptionCount();
          this.highlightedIndex = Math.min(this.highlightedIndex + 1, optionCount - 1);
          this.updateHighlighting();
          this.scrollHighlightedIntoView();
        }
        return;
      case 'ArrowUp':
        event.preventDefault();
        if (this.open) {
          this.highlightedIndex = Math.max(this.highlightedIndex - 1, -1);
          this.updateHighlighting();
          if (this.highlightedIndex === -1) {
            this.hide();
          } else {
            this.scrollHighlightedIntoView();
          }
        }
        return;
      case 'Enter':
        event.preventDefault();
        if (this.open && this.highlightedIndex >= 0) {
          const option = this.getOptionAtIndex(this.highlightedIndex);
          if (option && !option.disabled) {
            if (this.multiple) {
              // In multiple mode, toggle selection without closing dropdown
              if (!Array.isArray(this.selectedOptions)) {
                this.selectedOptions = [];
              }
              const index = this.selectedOptions.indexOf(option.value);
              if (index >= 0) {
                this.selectedOptions.splice(index, 1);
              } else {
                this.selectedOptions.push(option.value);
              }
              // Trigger reactivity
              this.selectedOptions = [...this.selectedOptions];
              this.updateAriaSelected();
              this.emitChange();
            } else {
              // Single selection mode
              this.value = option.value;
              this.searchText = option.value;
              if (this.input) {
                this.input.value = option.value;
              }
              this.updateAriaSelected();
              this.hide();
              this.emitChange();
            }
          }
        } else if (this.freeform && this.searchText) {
          // Freeform mode - allow custom value on Enter
          this.value = this.searchText;
          this.updateAriaSelected();
          this.hide();
          this.emitChange();
        } else {
          // Normal mode with no selection - validate the input
          this.validateAndFixInputText();
          this.hide();
        }
        return;
      case ' ':
        event.preventDefault();
        if (this.open && this.highlightedIndex >= 0) {
          const option = this.getOptionAtIndex(this.highlightedIndex);
          if (option && !option.disabled) {
            if (this.multiple) {
              // In multiple mode, toggle selection without closing dropdown
              if (!Array.isArray(this.selectedOptions)) {
                this.selectedOptions = [];
              }
              const index = this.selectedOptions.indexOf(option.value);
              if (index >= 0) {
                this.selectedOptions.splice(index, 1);
              } else {
                this.selectedOptions.push(option.value);
              }
              // Trigger reactivity
              this.selectedOptions = [...this.selectedOptions];
              this.updateAriaSelected();
              this.emitChange();
            } else {
              // In single selection mode, behave like Enter - select and close
              this.value = option.value;
              this.searchText = option.value;
              if (this.input) {
                this.input.value = option.value;
              }
              this.updateAriaSelected();
              this.hide();
              this.emitChange();
            }
          }
        }
        return;
      case 'Escape':
        if (this.open) {
          event.preventDefault();
          this.hide();
          return;
        }
        break;
    }
  };

  /**
   * Handle input changes for filtering options
   */
  private handleInputChange = (event: Event) => {
    // Stop propagation to prevent parent's input listener from updating the value
    event.stopImmediatePropagation();

    if (this.disabled) return;

    // If a space was just added and dropdown is open with highlighted option, remove it
    // This prevents space from being typed when we want to use it for selection
    if (this.input && this.input.value.endsWith(' ') && this.open && this.highlightedIndex >= 0) {
      this.input.value = this.input.value.slice(0, -1);
      return;
    }

    // Update searchText to track what user is typing
    if (this.input) {
      this.searchText = this.input.value;
    }

    // Emit filter event for external listeners
    this.emit('filter', {
      detail: { searchText: this.searchText },
    });

    // Open dropdown when user starts typing
    if (!this.open && !this.freeform) {
      this.show();
    }

    // Auto-highlight the first matching option based on the search text
    this.highlightFirstMatchingOption(this.searchText);
  };

  /**
   * Find and highlight the first option whose text starts with or contains the search text.
   * Prefers "starts with" matches over "contains" matches.
   * Clears highlighting if no match or search text is empty.
   */
  private highlightFirstMatchingOption(search: string): void {
    if (!search) {
      this.highlightedIndex = -1;
      this.updateHighlighting();
      return;
    }

    const visible = this.getVisibleOptions();
    const lowerSearch = search.toLowerCase();

    // First pass: find first visible option that starts with the search text
    let matchIndex = visible.findIndex(opt => {
      const optionText = (opt.textContent?.trim() || opt.value || '').toLowerCase();
      return optionText.startsWith(lowerSearch);
    });

    // Second pass: if no "starts with" match, find first visible option that contains the search text
    if (matchIndex === -1) {
      matchIndex = visible.findIndex(opt => {
        const optionText = (opt.textContent?.trim() || opt.value || '').toLowerCase();
        return optionText.includes(lowerSearch);
      });
    }

    this.highlightedIndex = matchIndex;
    this.updateHighlighting();

    if (matchIndex >= 0) {
      this.scrollHighlightedIntoView();
    }
  }

  /**
   * Handle window blur to close the dropdown
   */
  private handleWindowBlur = () => {
    this.hide();
  };

  /**
   * Handle document visibility change to close the dropdown
   */
  private handleVisibilityChange = () => {
    if (document.hidden) {
      this.hide();
    }
  };

  /**
   * Get the count of available options
   */
  private getOptionCount(): number {
    return this.getVisibleOptions().length;
  }

  /**
   * Return the list of options that are visible and selectable.
   * This filters out disabled, hidden, or otherwise non-visible options so
   * keyboard navigation and type-ahead operate only on visible items.
   */
  private getVisibleOptions(): ComboboxOption[] {
    const options = Array.from(this.querySelectorAll('[combobox-option]')) as ComboboxOption[];
    return options.filter(opt => {
      if (!opt) return false;
      if (opt.disabled) return false;
      for (let el: HTMLElement | null = opt; el && el !== this; el = el.parentElement) {
        if (el.hasAttribute('hidden') || el.getAttribute('aria-hidden') === 'true') return false;
        const style = window.getComputedStyle(el);
        if (style.display === 'none' || (el === opt && style.visibility === 'hidden')) return false;
      }

      return true;
    });
  }

  /**
   * Get the index of the first selectable option, skipping disabled options
   */
  private getFirstSelectableIndex(): number {
    const visible = this.getVisibleOptions();
    if (!visible || visible.length === 0) return -1;
    return 0;
  }

  /**
   * Get the option element at a specific index
   */
  private getOptionAtIndex(index: number): ComboboxOption | null {
    const visible = this.getVisibleOptions();
    return (visible[index] as ComboboxOption) || null;
  }

  /**
   * Update highlighting on option elements
   */
  private updateHighlighting(): void {
    const options = Array.from(this.querySelectorAll('[combobox-option]')) as ComboboxOption[];
    const visible = this.getVisibleOptions();

    // Clear highlighted class from all options first
    this.highlightedOption?.classList.remove('highlighted');
    options.forEach(option => option.classList.remove('highlighted'));

    // Apply highlighted to the visible option at highlightedIndex
    if (this.open && this.highlightedIndex >= 0 && this.highlightedIndex < visible.length) {
      const opt = visible[this.highlightedIndex];
      this.highlightedOption = opt;
      opt.classList.add('highlighted');
      if (this.input && Reflect.has(this.input, 'ariaActiveDescendantElement')) {
        if (
          needsWebKitLiveAnnouncements() &&
          (this.pendingWebKitHighlight || this.shadowRoot?.querySelector('.combobox-listbox')?.hasAttribute('hidden'))
        ) {
          this.pendingWebKitHighlight = true;
          this.requestUpdate();
          return;
        }
        this.input.ariaActiveDescendantElement = opt;
        if (!needsWebKitLiveAnnouncements()) {
          this.liveAnnouncement = '';
          this.previousGroupLabel = null;
          return;
        }
      } else {
        // Ensure the option has an id we can point aria-activedescendant at
        if (!opt.id) {
          opt.id = `${this.scope.tagName('combobox')}-${crypto.randomUUID()}`;
        }
        this.input?.setAttribute('aria-activedescendant', opt.id);
      }

      // Compose the polite-live announcement. Include the parent group's
      // label the first time we highlight an option inside that group so
      // screen readers announce the section change.
      const groupEl = opt.closest('[role="group"]') as HTMLElement | null;
      const groupLabel = (groupEl?.getAttribute('aria-label') || groupEl?.getAttribute('label') || '').trim() || null;
      const optionLabel = (opt.getAttribute('aria-label') || opt.textContent || '').trim();

      const groupChanged = groupLabel !== this.previousGroupLabel;
      const prefix = groupChanged && groupLabel ? `${groupLabel}, group, ` : '';
      this.liveAnnouncement = optionLabel
        ? `${prefix}${optionLabel}, ${this.highlightedIndex + 1} of ${visible.length}`
        : '';
      this.previousGroupLabel = groupLabel;
    } else {
      this.cancelPendingWebKitHighlight();
      this.highlightedOption = null;
      if (this.input && 'ariaActiveDescendantElement' in this.input) {
        this.input.ariaActiveDescendantElement = null;
      }
      this.input?.removeAttribute('aria-activedescendant');
      this.liveAnnouncement = '';
      this.previousGroupLabel = null;
    }
  }

  /** Discard an opening announcement after closing, clearing, or invalidating the highlight. */
  private cancelPendingWebKitHighlight(): void {
    if (this.pendingWebKitHighlightRafId !== null) {
      cancelAnimationFrame(this.pendingWebKitHighlightRafId);
      this.pendingWebKitHighlightRafId = null;
    }
    this.pendingWebKitHighlight = false;
  }

  /**
   * Update aria-selected on option elements based on current value or selectedOptions
   */
  private updateAriaSelected(): void {
    const options = Array.from(this.querySelectorAll('[combobox-option]')) as ComboboxOption[];
    options.forEach(option => {
      if (!option || option.value === undefined) return;

      if (this.multiple) {
        if (this.selectedOptions && this.selectedOptions.includes(option.value)) {
          option.setAttribute('aria-selected', 'true');
        } else {
          option.setAttribute('aria-selected', 'false');
        }
      } else {
        if (option.value === this.value) {
          option.setAttribute('aria-selected', 'true');
        } else {
          option.setAttribute('aria-selected', 'false');
        }
      }
    });
  }

  /**
   * Scroll the highlighted option into view within the listbox
   */
  private scrollHighlightedIntoView(): void {
    requestAnimationFrame(() => {
      const listbox = this.shadowRoot?.querySelector('.combobox-listbox') as HTMLElement | undefined;
      const visible = this.getVisibleOptions();
      const highlighted = visible[this.highlightedIndex] as HTMLElement | undefined;

      if (listbox && highlighted) {
        const listboxRect = listbox.getBoundingClientRect();
        const optionRect = highlighted.getBoundingClientRect();

        // Calculate position of option relative to listbox's scroll area
        const relativeTop = optionRect.top - listboxRect.top + listbox.scrollTop;
        const optionHeight = optionRect.height;
        const listboxHeight = listbox.clientHeight;

        // Scroll up if option is above the visible area
        if (relativeTop < listbox.scrollTop) {
          listbox.scrollTop = relativeTop;
        }
        // Scroll down if option is below the visible area
        else if (relativeTop + optionHeight > listbox.scrollTop + listboxHeight) {
          listbox.scrollTop = relativeTop + optionHeight - listboxHeight;
        }
      }
    });
  }

  /**
   * Get a selectable option owned by this combobox from an event target.
   */
  private getSelectableOption(target: EventTarget | null): ComboboxOption | null {
    if (!(target instanceof Element)) return null;
    const option = target.closest<ComboboxOption>('[combobox-option]');
    if (!option || option.closest('[combobox]') !== this) return null;
    return this.getVisibleOptions().includes(option) ? option : null;
  }

  /** Keep option-host activation listeners synchronized with slotted ownership. */
  private updateOptionMouseDownListeners(): void {
    const options = new Set(
      Array.from(this.querySelectorAll<ComboboxOption>('[combobox-option]')).filter(
        option => option.closest('[combobox]') === this
      )
    );
    this.optionMouseDownTargets.forEach(option => {
      if (!options.has(option)) {
        option.removeEventListener('mousedown', this.handleOptionMouseDown);
        this.optionMouseDownTargets.delete(option);
      }
    });
    options.forEach(option => {
      if (!this.optionMouseDownTargets.has(option)) {
        // Keep this listener on the host for cross-shadow accessibility activation.
        option.addEventListener('mousedown', this.handleOptionMouseDown);
        this.optionMouseDownTargets.add(option);
      }
    });
  }

  /** Preserve input focus without interfering with checkbox or non-primary actions. */
  private handleOptionMouseDown = (event: MouseEvent) => {
    if (this.disabled || this.readonly || event.button !== 0) return;
    if (this.multiple && event.target instanceof Element && event.target.closest('[checkbox]')) return;
    if (this.getSelectableOption(event.target)) {
      event.preventDefault();
    }
  };

  /** Dismiss when assistive-technology focus leaves an owned option for an outside target. */
  private handleOptionFocusOut = (event: FocusEvent) => {
    if (!this.getSelectableOption(event.target) || event.relatedTarget === this.input) return;
    this.handleInputBlur(event);
  };

  /**
   * Handle option click event
   */
  private handleOptionClick = (event: MouseEvent) => {
    if (this.disabled || this.readonly) return;
    const target = event.target as HTMLElement;

    // In multiple mode, if the click is on a checkbox, skip it - let the change event handle it
    if (this.multiple && target.closest('[checkbox]')) {
      return;
    }

    const optionEl = this.getSelectableOption(target);
    if (!optionEl) return;

    event.stopPropagation();

    if (this.multiple) {
      // In multiple mode, always toggle selection
      if (!Array.isArray(this.selectedOptions)) {
        this.selectedOptions = [];
      }
      const index = this.selectedOptions.indexOf(optionEl.value);
      if (index >= 0) {
        this.selectedOptions.splice(index, 1);
      } else {
        this.selectedOptions.push(optionEl.value);
      }
      // Trigger reactivity
      this.selectedOptions = [...this.selectedOptions];
      this.updateAriaSelected();
      this.emitChange();
      // Don't close dropdown in multiple mode
    } else {
      // Single selection mode (existing logic)
      this.value = optionEl.value;
      this.searchText = optionEl.value;
      if (this.input) {
        this.input.value = optionEl.value;
      }
      this.updateAriaSelected();
      this.hide();
      if (optionEl.matches(':focus-within')) {
        this.input?.focus({ preventScroll: true });
      }
      this.emitChange();
    }
  };

  /**
   * Show the dropdown
   */
  public show(): void {
    if (!this.open) {
      this.open = true;
      this.lastInternalStateChange = Date.now();
      this.highlightedIndex = -1;
      // Reset searchText to match current value when opening
      this.searchText = this.input?.value || '';
      this.updateHighlighting();
      this.updateAriaSelected();
      if (!this.input || !Reflect.has(this.input, 'ariaActiveDescendantElement') || !needsWebKitLiveAnnouncements()) {
        this.input?.setAttribute('aria-expanded', 'true');
      }
      this.emit('combobox-show');
      requestAnimationFrame(() => {
        this.emit('combobox-after-show');
      });
    }
  }

  /**
   * Hide the dropdown
   */
  public hide(): void {
    if (this.open) {
      this.open = false;
      this.lastInternalStateChange = Date.now();
      this.highlightedIndex = -1;
      this.validateAndFixInputText();
      this.updateHighlighting();
      this.input?.setAttribute('aria-expanded', 'false');
      this.emit('combobox-hide');
      requestAnimationFrame(() => {
        this.emit('combobox-after-hide');
      });
    }
  }

  /**
   * Toggle the dropdown visibility
   */
  public toggle(): void {
    if (this.open) {
      this.hide();
    } else {
      this.show();
    }
  }

  /**
   * Generate the dropdown chevron icon template
   */
  protected chevronTemplate() {
    // Hide chevron when clearable and there's a value (clear button is shown instead)
    const shouldHideChevron = this.clearable && this.value;
    return html`
      <${this.scope.tag('icon')}
        class="combobox-chevron"
        part="combobox-chevron"
        name="chevron-down"
        ?hidden=${shouldHideChevron}
        @mousedown=${this.handleChevronMouseDown}
        @click=${this.handleChevronClick}>
      </${this.scope.tag('icon')}>
    `;
  }

  /**
   * Generate the clear button template
   */
  protected clearControlTemplate() {
    // Only show clear button if clearable is true and there's a value to clear
    if (!this.clearable || !this.value) {
      return html``;
    }

    return html`
      <button 
        class="clear-control" 
        part="clear-button" 
        type="button" 
        @click=${this.handleClearInput}
        tabindex="-1"
        aria-label="Clear input">
        <${this.scope.tag('icon')} 
          class="dismiss-icon" 
          part="dismiss-icon" 
          name="dismiss">
        </${this.scope.tag('icon')}>
      </button>
    `;
  }

  /**
   * Generate the listbox template for dropdown options
   */
  protected listboxTemplate() {
    const hasOptions = this.getOptionCount() > 0;
    return html`
      <div
        id=${this.listboxId}
        class="combobox-listbox"
        part="combobox-listbox"
        role="listbox"
        ?hidden=${!this.open}
        @focusout=${this.handleOptionFocusOut}
        @click=${this.handleOptionClick}
        @slotchange=${this.handleSlotChange}
      >
        ${hasOptions ? html`<slot></slot>` : html`<div class="combobox-no-options">No options available</div>`}
      </div>
    `;
  }

  /**
   * Override the inputEndTemplate to include the clear button and chevron
   */
  protected override inputEndTemplate(): TemplateResult<1> {
    return html`
      <div class="end-container" part="combobox-end">
        <span class="end">
          <slot name="end"></slot>
        </span>
        ${this.clearControlTemplate()} ${this.chevronTemplate()}
      </div>
    ` as TemplateResult<1>;
  }

  /**
   * Override the inputTemplate to include the listbox after the input control
   */
  protected override inputTemplate() {
    return html` <div
      part="input-base"
      class=${classMap({
        'form-control': true,
        'form-control-has-error': this.invalid,
        'form-control-has-interaction': this.hadFocus,
        'form-control-has-help-text': this.hasHelpText,
        'form-control-has-label': this.hasLabel,
      })}
    >
      <label
        aria-hidden=${this.label ? 'false' : 'true'}
        part="input-label"
        class=${classMap({
          'form-control-label': true,
          'visually-hidden': this.hideLabel,
        })}
        for="input"
      >
        ${this.labelContentTemplate()}
      </label>

      ${this.helpTextTemplate()} ${this.inputControlTemplate()} ${this.listboxTemplate()}
      <div
        class="combobox-live-region"
        role="status"
        aria-live="polite"
        aria-atomic="true"
        style="position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap;border:0;"
      >
        ${this.liveAnnouncement}
      </div>
      ${this.errorMessageTemplate()}
    </div>`;
  }
}

export default FluentCombobox;
