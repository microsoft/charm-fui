// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { html } from 'lit/static-html.js';
import { property } from 'lit/decorators.js';
import { CharmElement } from '@charm-ux/core';
import Icon from '../icon/icon.js';
import styles from './combobox-option.styles.js';

/**
 * Combobox option is a child component of combobox that represents a single selectable option.
 * It allows arbitrary HTML/component children for rich option content.
 *
 * @tag fui-combobox-option
 * @since 1.0.0
 * @status early-release
 *
 * @dependency icon
 *
 * @slot - Default slot for option content (rich HTML/components)
 *
 * @csspart option - The option container
 *
 * @cssprop --combobox-option-height - Height of the option (default: 32px)
 * @cssprop --combobox-option-hover-bg - Background color on hover
 *
 **/
export class FluentComboboxOption extends CharmElement {
  public static override styles = [...super.styles, styles];
  public static override baseName = 'combobox-option';

  private static nextIdCounter = 0;

  /** The value of the option (what gets selected) */
  @property({ type: String, reflect: true, attribute: 'value' })
  private _internalValue: string | undefined = undefined;

  /** Optional text label when not using slot content */
  @property({ type: String, reflect: true })
  public text?: string;

  /** Whether the option is disabled */
  @property({ type: Boolean, reflect: true })
  public disabled: boolean = false;

  /** Whether the parent combobox is in multiselect mode (set by parent) */
  @property({ type: Boolean, reflect: true })
  public multiple: boolean = false;

  /** Dependencies for the component. */
  public static override get dependencies(): (typeof CharmElement)[] {
    return [Icon];
  }

  public override connectedCallback(): void {
    super.connectedCallback();
    if (!this.hasAttribute('role')) {
      this.setAttribute('role', 'option');
    }
    if (!this.hasAttribute('tabindex')) {
      this.tabIndex = -1;
    }
    if (!this.id) {
      this.id = `fui-combobox-option-${++FluentComboboxOption.nextIdCounter}`;
    }
  }

  /**
   * Get the effective value - returns explicit value, falls back to text prop,
   * then to text content of children
   */
  public get value(): string {
    // If a non-empty value is explicitly set, use it
    if (this._internalValue !== undefined && this._internalValue !== '') {
      return this._internalValue;
    }

    // Fall back to text prop
    if (this.text) {
      return this.text;
    }

    // Fall back to text content of children
    return this.textContent?.trim() || '';
  }

  /**
   * Set the value explicitly
   */
  public set value(val: string) {
    this._internalValue = val;
  }

  protected override render() {
    return html`
      <div class="option" part="option">
        ${!this.multiple
          ? html`
          <${this.scope.tag('icon')} 
            class="combobox-option-check-icon" 
            part="check-icon"
            name="checkmark"
            aria-hidden="true">
          </${this.scope.tag('icon')}>
        `
          : ''}
        <span class="option-content"><slot>${this.text}</slot></span>
      </div>
    `;
  }
}

export default FluentComboboxOption;
