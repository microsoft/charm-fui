// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { html } from 'lit/static-html.js';
import CharmElement from '@charm-ux/core/dist/base/charm-element/charm-element.js';
import { property, state } from 'lit/decorators.js';
import { nothing } from 'lit';
import { ifDefined } from 'lit/directives/if-defined.js';
import { classMap } from 'lit/directives/class-map.js';
import { HasSlotController } from '@charm-ux/core';
import styles from './feedback-buttons.styles.js';
import FluentIcon from '../icon/icon.js';
import FluentButton from '../button/button.js';
import FluentTooltip from '../tooltip/tooltip.js';

export type feedbackButtonsValueType = 'like' | 'dislike';

/**
 * feedback-buttons is a component that allows users to provide feedback on a page or component.
 *
 * @tag fui-feedback-buttons
 * @since 1.0.0
 * @status early-release
 * @figma https://www.figma.com/design/Nj9EBBvOZmS11zKNJfilVR/Button?m=auto&node-id=2360-431&t=BXWRXBAvm28qGQFu-1
 *
 * @dependency button
 * @dependency icon
 * @dependency tooltip
 *
 * @slot dislike-icon - The slot for the icon of the "dislike" feedback item.
 * @slot dislike-icon-active - The slot for the active icon of the "dislike" feedback item.
 * @slot dislike-label - The slot for the optional text label next to the "dislike" icon. (Defaults to a visually hidden element with the contents of the `dislike-label` attribute.)
 * @slot like-icon - The slot for the icon of the "like" feedback item.
 * @slot like-icon-active - The slot for the active icon of the "like" feedback item.
 * @slot like-label - The slot for the optional text label next to the "like" icon. (Defaults to a visually hidden element with the contents of the `like-label` attribute.)
 *
 * @event feedback-buttons-change - Event emitted when `value` is changed.
 *
 * @csspart feedback-buttons-dislike-button - The "dislike" button element.
 * @csspart feedback-buttons-dislike-icon - The default "dislike" icon.
 * @csspart feedback-buttons-dislike-icon-active - The default active "dislike" icon.
 * @csspart feedback-buttons-dislike-label - The "dislike" visually hidden label element.
 * @csspart feedback-buttons-like-button - The "like" button element.
 * @csspart feedback-buttons-like-icon - The default "like" icon.
 * @csspart feedback-buttons-like-icon-active - The default active "like" icon.
 * @csspart feedback-buttons-like-label - The "like" visually hidden label element.
 *
 * @cssproperty --feedback-buttons-gap - The gap between the feedback buttons.
 * @cssproperty --feedback-buttons-icon-size - Size of icons.
 **/
export class FluentFeedbackButtons extends CharmElement {
  public static override styles = [...super.styles, styles];
  public static override baseName = 'feedback-buttons';

  /** Label for the "like" button for assistive devices. Defaults to text for "Like". */
  @property({ attribute: 'like-label' })
  public likeLabel: string = 'like';

  /** Label for the "dislike" button for assistive devices. Defaults to text for "Dislike". */
  @property({ attribute: 'dislike-label' })
  public dislikeLabel: string = 'dislike';

  /** Label for the feedback buttons group for assistive devices. */
  @property({ attribute: 'label' })
  public label: string = 'Provide feedback';

  /** Disables the feedback-buttons. */
  @property({ type: Boolean, reflect: true })
  public disabled?: boolean;

  /** Which buttons to include. */
  @property()
  public buttons?: feedbackButtonsValueType | 'both';

  /** Stores the hover state of each button. */
  @state() protected hoverState: Record<feedbackButtonsValueType, boolean> = {
    like: false,
    dislike: false,
  };

  protected _value: feedbackButtonsValueType | undefined;
  protected readonly hasSlotController = new HasSlotController(this, 'like-label', 'dislike-label');

  public static override get dependencies(): (typeof CharmElement)[] {
    return [FluentIcon, FluentButton, FluentTooltip];
  }

  /** Current feedback-buttons value. */
  @property({ reflect: true })
  public get value(): feedbackButtonsValueType | undefined {
    return this._value;
  }

  public set value(val: feedbackButtonsValueType | undefined) {
    if (this._value === val) return;

    this._value = val;
    this.emit('feedback-buttons-change');
    this.requestUpdate('value');
  }

  public override render() {
    return this.feedbackButtonsTemplate();
  }

  /** Determines whether there is a hidden label or not. */
  protected hasHiddenLabel(slotName: string): boolean {
    // if there is nothing slotted it uses our hidden label
    if (!this.hasSlotController.test(slotName)) return true;

    const label =
      this.querySelector(`.visually-hidden [slot="${slotName}"]`) ||
      this.querySelector(`[slot="${slotName}"] .visually-hidden`);
    return !!label;
  }

  /** Handles the click of the button. */
  protected handleClick = (buttonValue: feedbackButtonsValueType | undefined) => {
    // set value to item, or set to undefined if it already is set to item
    this.value = buttonValue === this.value ? undefined : buttonValue;
  };

  /** Updates the hover state of each button. */
  protected updateHoverState(buttonValue: feedbackButtonsValueType, isHovered: boolean) {
    if (this.disabled) return;
    this.hoverState = { ...this.hoverState, [buttonValue]: isHovered };
  }

  /** Generates the template for each icon slot for each state. */
  protected iconSlotTemplate(buttonValue: feedbackButtonsValueType, filled: boolean, hidden: boolean) {
    // these slots are using `hidden` rather than just using a `when` directive so they will be prefetched
    const useFilledIcon = this.hoverState[buttonValue] || filled;
    return html`
      <slot
        slot=${ifDefined(this.hasHiddenLabel(`${buttonValue}-label`) ? undefined : 'start')}
        name="${buttonValue}-icon${useFilledIcon ? '-active' : ''}"
        ?hidden=${hidden}
      >
        <${this.scope.tag('icon')}
          part="feedback-buttons-${buttonValue}-icon${useFilledIcon ? '-active' : ''}"
          name=${`${buttonValue}`}
          selected-name=${`${buttonValue}-solid`}          
          ?selected=${useFilledIcon}
        ></${this.scope.tag('icon')}>
      </slot>
    `;
  }

  /** Generates the template for each visually hidden label. */
  protected labelTemplate(buttonValue: feedbackButtonsValueType) {
    return html`
      <div class="visually-hidden" part="feedback-buttons-${buttonValue}-label">
        <slot name="${buttonValue}-label">${this[`${buttonValue}Label`]}</slot>
      </div>
    `;
  }

  /** Generates the template for button. */
  protected buttonTemplate(buttonValue: feedbackButtonsValueType, active: boolean) {
    const isHovered = this.hoverState[buttonValue] || active;
    return html`
      <${this.scope.tag('button')}
        class=${classMap({
          [`${buttonValue}-button`]: true,
        })}
        appearance="subtle"
        part="feedback-buttons-${buttonValue}-button"
        ?icon-only=${this.hasHiddenLabel(`${buttonValue}-label`)}
        ?pressed=${active}
        ?disabled=${this.disabled}
        @click=${() => this.handleClick(buttonValue)}
        @mouseover=${() => this.updateHoverState(buttonValue, true)}
        @mouseout=${() => this.updateHoverState(buttonValue, false)}
      >
        ${this.iconSlotTemplate(buttonValue, true, !isHovered)}
        ${this.iconSlotTemplate(buttonValue, false, isHovered)}
        ${this.labelTemplate(buttonValue)}
      </${this.scope.tag('button')}>
    `;
  }

  /** Generates the template for tooltip. */
  protected tooltipTemplate(buttonValue: feedbackButtonsValueType) {
    const active = buttonValue === this.value;

    return (this.buttons !== 'like' && this.buttons !== 'dislike') || this.buttons === buttonValue
      ? html`
        <${this.scope.tag('tooltip')} arrow>
          ${this.buttonTemplate(buttonValue, active)}
          <span slot="content" aria-hidden="true">${this[`${buttonValue}Label`]}</span>
        </${this.scope.tag('tooltip')}>
      `
      : nothing;
  }

  /** Generates the template for feedback-buttons. */
  protected feedbackButtonsTemplate() {
    const _buttons = ['like' as feedbackButtonsValueType, 'dislike' as feedbackButtonsValueType];
    return html`
      <label hidden id="feedback-buttons-label"> ${this.label}</label>
      <div class="base" aria-labelledby="feedback-buttons-label" role="group">
        ${_buttons.map((buttonValue: feedbackButtonsValueType) => this.tooltipTemplate(buttonValue))}
      </div>
    `;
  }
}

export default FluentFeedbackButtons;
