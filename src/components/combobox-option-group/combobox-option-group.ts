// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { html, TemplateResult } from 'lit';
import { property } from 'lit/decorators.js';
import { CharmElement } from '@charm-ux/core';
import styles from './combobox-option-group.styles.js';

/**
 * Combobox option group is a child component of combobox that groups related options together.
 * It functions like the HTML <optgroup> element.
 *
 * @tag fui-combobox-option-group
 * @since 1.0.0
 * @status early-release
 *
 * @slot - Default slot for combobox-option children
 *
 * @csspart group - The option group container
 * @csspart label - The group label
 *
 **/
export class FluentComboboxOptionGroup extends CharmElement {
  public static override styles = [...super.styles, styles];
  public static override baseName = 'combobox-option-group';

  /** The label for the option group */
  @property({ type: String, reflect: true })
  public label: string = '';

  /** Whether the option group is disabled */
  @property({ type: Boolean, reflect: true })
  public disabled: boolean = false;

  public override connectedCallback(): void {
    super.connectedCallback();
    if (!this.hasAttribute('role')) {
      this.setAttribute('role', 'group');
    }
    if (this.label) {
      this.setAttribute('aria-label', this.label);
    }
  }

  protected override updated(changedProperties: Map<string | number | symbol, unknown>): void {
    super.updated(changedProperties);
    if (changedProperties.has('label')) {
      if (this.label) {
        this.setAttribute('aria-label', this.label);
      } else {
        this.removeAttribute('aria-label');
      }
    }
  }

  protected override render(): TemplateResult<1> {
    return html`
      <div class="option-group" part="group">
        ${this.label
          ? html`<div class="option-group-label" part="label" aria-hidden="true">${this.label}</div>`
          : html``}
        <slot></slot>
      </div>
    `;
  }
}

export default FluentComboboxOptionGroup;
