// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { property } from 'lit/decorators.js';
import { CoreButton, HasSlotController } from '@charm-ux/core';
import { html } from 'lit/static-html.js';
import styles from './button.styles.js';

/**
 * A button triggers an action or event when activated.
 *
 * @tag fui-button
 * @since 1.0.0
 * @status early-release
 * @figma https://www.figma.com/design/Nj9EBBvOZmS11zKNJfilVR/Button?m=auto
 *
 * @event button-compound-change - Emitted when the compound state of the button changes.
 *
 * @slot subtext - The subtext of the button.
 *
 * @csspart subtext - The subtext of the button.
 *
 * @cssproperty --button-subtext-fg-color - The foreground color of the subtext.
 * @cssproperty --button-subtext-font-size - The font size of the subtext.
 */
export class FluentButton extends CoreButton {
  public static override styles = [...super.styles, styles];

  /** Shape of the button */
  @property({ reflect: true })
  public shape: 'rounded' | 'circular' | 'square' = 'rounded';

  /** Appearance of the button */
  @property({ reflect: true })
  public appearance: 'default' | 'primary' | 'outline' | 'subtle' | 'transparent' | 'link' | 'subtle-link' = 'default';

  /** Size of the button */
  @property({ reflect: true })
  public size: 'small' | 'medium' | 'large' = 'medium';

  protected readonly hasSlotController = new HasSlotController(this, '[default]', 'start', 'end', 'subtext');

  protected handleSubtextContentChange() {
    this.toggleAttribute('compound', this.hasSlotController.test('subtext'));
    this.emit('button-compound-change'); // this is used by button group to update styles when subtext is added/removed
  }

  /* Generate the template for the main text content of the button.*/
  protected mainTextTemplate() {
    return html`<span class="main-text">
      <slot></slot>
    </span>`;
  }

  /* Generate the template for the subtext content of the button.*/
  protected subtextTemplate() {
    return html`
      <span part="subtext" class="subtext">
        <slot name="subtext" @slotchange=${this.handleSubtextContentChange}></slot>
      </span>
    `;
  }

  /* Generate the template for the text content of the button.*/
  protected textTemplate() {
    return html`<span part="content" class="content"> ${this.mainTextTemplate()} ${this.subtextTemplate()} </span>`;
  }

  /* Generate the template for the content of the button.*/
  protected override contentTemplate() {
    return html`
      <span part="start" class="start">
        <slot name="start"></slot>
      </span>
      ${this.textTemplate()}
      <span part="end" class="end">
        <slot name="end"></slot>
      </span>
    `;
  }
}

export default FluentButton;
