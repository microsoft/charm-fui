import { query } from 'lit/decorators.js';
import { html } from 'lit/static-html.js';
import styles from './alpha-slider.styles.js';
import ColorControlElement from '../color-picker/color-control.js';
import { clampUnit } from '../color-picker/color.utils.js';

/**
 * A range slider for the alpha (transparency) channel. Can be used standalone or nested inside `fui-color-picker`.
 *
 * @tag fui-alpha-slider
 * @since 0.0.0
 * @status early-release
 *
 * @event input - Fired continuously while dragging. Detail: `{ color, channel: 'alpha' }`
 * @event change - Fired on commit. Detail: `{ color, channel: 'alpha' }`
 *
 * @csspart slider - The native range input.
 */
export class FluentAlphaSlider extends ColorControlElement {
  public static override styles = [...super.styles, styles];
  public static override baseName = 'alpha-slider';
  @query('input') private input?: HTMLInputElement;

  protected override updated(): void {
    if (!this.input) return;
    this.input.value = String(this.color.a ?? 1);
    this.style.setProperty(
      '--alpha-slider-color',
      `hsl(${this.color.h} ${this.color.s * 100}% ${this.color.v * 100}%)`
    );
    this.style.setProperty(
      '--alpha-slider-thumb-color',
      `hsla(${this.color.h} ${this.color.s * 100}% ${this.color.v * 100}% / ${this.color.a ?? 1})`
    );
  }

  private handleInput = (event: Event, committed: boolean): void => {
    const color = { ...this.color, a: clampUnit(Number((event.target as HTMLInputElement).value)) };
    this.color = color;
    this.emitColorEvent(committed ? 'change' : 'input', color, 'alpha');
  };

  protected override render() {
    return html`
      <div class="slider-wrapper" part="slider-wrapper">
        <div class="track" part="track" aria-hidden="true"></div>
        <input
          class="slider"
          part="slider"
          type="range"
          min="0"
          max="1"
          step="0.01"
          .value=${String(this.color.a ?? 1)}
          aria-label="alpha"
          @input=${(event: Event) => this.handleInput(event, false)}
          @change=${(event: Event) => this.handleInput(event, true)}
        />
      </div>
    `;
  }
}

export default FluentAlphaSlider;
