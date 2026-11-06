// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { property } from 'lit/decorators.js';
import { CoreInput } from '@charm-ux/core';
import { html } from 'lit/static-html.js';
import { TemplateResult } from 'lit';
import { startTemplate } from '@charm-ux/core/dist/templates/start.js';
import { endTemplate } from '@charm-ux/core/dist/templates/end.js';
import styles from './slider.styles.js';

/**
 * A Slider represents an input that allows user to choose a value from within a specific range.
 *
 * @tag fui-slider
 * @since 1.0.0
 * @status early-release
 * @figma https://www.figma.com/design/IBCBJxEbPKS7CvLHG55Wn9/Slider?m=auto
 *
 * @csspart slider-input-control-wrapper - The wrapper of the start slot, form control input, and end slot.
 *
 * @cssproperty --slider-ticks-thickness - The thickness of the slider's ticks.
 * @cssproperty --slider-thumb-outline - The outline of the slider's thumb.
 * @cssproperty --vertical-slider-height - Slider height in vertical orientation.
 **/

export class FluentSlider extends CoreInput {
  public static override styles = [...super.styles, styles];
  public static override baseName = 'slider';

  /** The input's minimum value. */
  @property({ type: Number, reflect: true }) public override min: number = 0;

  /** The input's maximum value. */
  @property({ type: Number, reflect: true }) public override max: number = 10;

  /** Stepping interval to specify the level of granularity allowed for value. */
  @property({ type: Number, reflect: true }) public override step?: number;

  /** The size of the slider. */
  @property({ type: String, reflect: true }) public size?: 'small' | 'medium';

  @property({ attribute: true, type: String, reflect: true })
  public override readonly type = 'range' as const;

  protected override _value = '0';
  protected _orientation: 'vertical' | 'horizontal' | undefined = 'horizontal';

  /** Orientation of the slider. */
  @property({ reflect: true })
  public get orientation(): 'vertical' | 'horizontal' | undefined {
    return this._orientation;
  }

  /** Value of the slider. */
  public override get value(): string {
    return this._value || '0';
  }

  public set orientation(val: 'vertical' | 'horizontal' | undefined) {
    this._orientation = val;
    this.handleOrientationChange();
  }

  public override set value(val: string) {
    super.value = val;
    this.syncRange();
  }

  public override connectedCallback() {
    super.connectedCallback();
    this.syncRange();
  }

  /** Handles the change of the orientation. */
  protected handleOrientationChange() {
    if (this.input == null) return;
    this.input.setAttribute('aria-orientation', this.orientation ?? 'horizontal');
  }

  /** Updates the position of the thumb. */
  protected syncRange() {
    const percent = Math.max(0, (Number(this._value) - this.min) / (this.max - this.min));
    this.syncProgress(percent);
  }

  /** Updates the percent of the slider's progress. */
  protected syncProgress(percent: number) {
    this.style.setProperty('--slider-percent', `${percent * 100}%`);
  }

  /** Generates the options in the datalist. */
  protected override optionsTemplate(): TemplateResult<1>[] {
    if (this.step && this.step !== 0) {
      const stepValues = [];
      for (let i = this.min; i <= this.max; i += this.step) {
        stepValues.push(i);
      }
      return (stepValues?.map(o => html`<option .value=${o.toString()}></option>`) as TemplateResult<1>[]) || '';
    }
    return (
      (this.options?.map(o => html`<option .value=${o.value}>${o.textContent}</option>`) as TemplateResult<1>[]) || ''
    );
  }

  /** Generates the template for the input's control. */
  protected override inputControlTemplate(): TemplateResult<1> {
    return html` <div class="input-control-wrapper" part="slider-input-control-wrapper">
      ${startTemplate()}
      <div class="form-control-input">${this.inputElementTemplate()} ${this.dataListTemplate()}</div>
      ${endTemplate()}
    </div>` as TemplateResult<1>;
  }
}
export default FluentSlider;
