import { property, query } from 'lit/decorators.js';
import { html } from 'lit/static-html.js';
import styles from './color-area.styles.js';
import ColorControlElement from '../color-picker/color-control.js';
import { clampUnit, hsvToRgbString } from '../color-picker/color.utils.js';

/**
 * A 2D saturation/value color picking surface. Can be used standalone or nested inside `fui-color-picker`.
 *
 * @tag fui-color-area
 * @since 0.0.0
 * @status early-release
 *
 * @event input - Fired continuously while dragging. Detail: `{ color, channel: 'area' }`
 * @event change - Fired on pointer release. Detail: `{ color, channel: 'area' }`
 *
 * @csspart color-area - The saturation/value surface.
 * @csspart thumb - The draggable position indicator.
 */
export class FluentColorArea extends ColorControlElement {
  public static override styles = [...super.styles, styles];
  public static override baseName = 'color-area';
  @query('.area') private area?: HTMLElement;
  @property({ type: Number, attribute: 'hue' }) public hue = 0;

  protected override updated(): void {
    this.style.setProperty('--color-area-hue', `${this.color.h}`);
    this.style.setProperty('--color-area-thumb-color', hsvToRgbString(this.color));
  }

  private handlePointer = (event: PointerEvent, committed: boolean): void => {
    if (this.disabled || !this.area) return;
    const bounds = this.area.getBoundingClientRect();
    if (bounds.width === 0 || bounds.height === 0) return;
    const color = {
      ...this.color,
      h: this.hue || this.color.h,
      s: clampUnit((event.clientX - bounds.left) / bounds.width),
      v: clampUnit(1 - (event.clientY - bounds.top) / bounds.height),
    };
    this.color = color;
    this.emitColorEvent(committed ? 'change' : 'input', color, 'area');
  };

  // capture the pointer so dragging keeps tracking even once the cursor leaves the area's bounds
  private handlePointerDown = (event: PointerEvent): void => {
    (event.currentTarget as Element).setPointerCapture(event.pointerId);
    this.handlePointer(event, false);
  };

  private handleThumbKeydown = (event: KeyboardEvent): void => {
    if (this.disabled) return;

    const step = event.shiftKey ? 0.1 : 0.01;
    let saturation = this.color.s;
    let value = this.color.v;

    if (event.key === 'ArrowLeft') saturation -= step;
    else if (event.key === 'ArrowRight') saturation += step;
    else if (event.key === 'ArrowDown') value -= step;
    else if (event.key === 'ArrowUp') value += step;
    else return;

    event.preventDefault();
    const color = {
      ...this.color,
      h: this.hue || this.color.h,
      s: clampUnit(saturation),
      v: clampUnit(value),
    };
    this.color = color;
    this.emitColorEvent('input', color, 'area');
  };

  protected override render() {
    return html`
      <div
        class="area"
        part="color-area"
        @pointerdown=${this.handlePointerDown}
        @pointermove=${(event: PointerEvent) => event.buttons && this.handlePointer(event, false)}
        @pointerup=${(event: PointerEvent) => this.handlePointer(event, true)}
      >
        <span
          class="thumb"
          part="thumb"
          role="slider"
          tabindex="0"
          aria-label="Color area"
          aria-valuemin="0"
          aria-valuemax="1"
          aria-valuenow="${this.color.s}"
          aria-valuetext="Saturation ${Math.round(this.color.s * 100)}%, value ${Math.round(this.color.v * 100)}%"
          style="left: ${this.color.s * 100}%; bottom: ${this.color.v * 100}%"
          @keydown=${this.handleThumbKeydown}
        ></span>
      </div>
    `;
  }
}

export default FluentColorArea;
