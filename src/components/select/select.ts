// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { html } from 'lit';
import { CharmElement, CoreSelect } from '@charm-ux/core';
import { property } from 'lit/decorators.js';
import { afterAnimations } from '../../shared/index.js';
import FluentIcon from '../icon/icon.js';
import styles from './select.styles.js';
import { PropertyValues } from 'lit';

/**
 * A select allows one option to be selected from multiple options. The Select component is a wrapper around the native <select> element.
 *
 * @tag fui-select
 * @since 1.0.0
 * @status early-release
 * @figma https://www.figma.com/design/0vOH481cv1VQyfQIX9JALn/Select?m=auto&t=pOaFkT9zcG6EE7Mk-6
 *
 * @dependency icon
 *
 * @cssproperty --select-placeholder-fg-color - sets the color for placeholder text.
 **/
export class FluentSelect extends CoreSelect {
  public static override styles = [...super.styles, afterAnimations, styles];

  /** Controls the size of the select. Uses `select-size` attribute to avoid conflict with the native `size` attribute. */
  @property({ type: String, reflect: true, attribute: 'select-size' }) public selectSize?: 'small' | 'medium' | 'large';

  /** Controls the appearance of the select. */
  @property({ type: String, reflect: true }) public appearance?:
    | 'outline'
    | 'underline'
    | 'filled-darker'
    | 'filled-lighter';

  /** Placeholder text displayed when no option is selected. */
  @property({ type: String, reflect: true }) public placeholder = '';

  public static override get dependencies(): (typeof CharmElement)[] {
    return [FluentIcon];
  }
  protected override optionsTemplate() {
    const options = super.optionsTemplate();
    if (!this.placeholder) {
      return options;
    }
    const placeholderOption = html`<option value="" selected hidden class="placeholder-option">
      ${this.placeholder}
    </option>`;
    if (options === '') return [placeholderOption];
    return [placeholderOption, ...options];
  }

  protected override handleSlotChange() {
    const selectedValue = this.value;
    super.handleSlotChange();
    // core select will set the value to the first option if no value is selected
    // if the placeholder is set, we need to reset the value to empty string
    if (this.placeholder && !selectedValue) {
      this.value = '';
    }
  }
  protected override updated(changedProperties: PropertyValues) {
    super.updated(changedProperties);

    // Apply the placeholder class to the input when the placeholder is set
    if (changedProperties.has('value') || changedProperties.has('placeholder')) {
      const formControl = this.shadowRoot?.querySelector('.form-control-input');
      if (formControl) {
        const showingPlaceholder = this.value === '' && !!this.placeholder;
        if (showingPlaceholder) {
          formControl.classList.add('showing-placeholder');
        } else {
          formControl.classList.remove('showing-placeholder');
        }
      }
    }
  }
}

export default FluentSelect;
