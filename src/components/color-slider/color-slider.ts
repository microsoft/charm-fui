import { property, query } from 'lit/decorators.js';
import { html } from 'lit/static-html.js';
import styles from './color-slider.styles.js';
import ColorControlElement from '../color-picker/color-control.js';
import { clamp, hsvToRgbString } from '../color-picker/color.utils.js';
import type { ColorChannel } from '../color-picker/color.types.js';

/**
 * A single-channel range slider for hue, saturation, or value. Can be used standalone or nested inside `fui-color-picker`.
 *
 * @tag fui-color-slider
 * @since 0.0.0
 * @status early-release
 *
 * @event input - Fired continuously while dragging. Detail: `{ color, channel }`
 * @event change - Fired on commit. Detail: `{ color, channel }`
 *
 * @csspart slider - The native range input.
 */
export class FluentColorSlider extends ColorControlElement {
  public static override styles = [...super.styles, styles];
  public static override baseName = 'color-slider';
  @query('input') private input?: HTMLInputElement;
  @property({ reflect: true }) public channel: Exclude<ColorChannel, 'area' | 'alpha'> = 'hue';

  protected override updated(): void {
    if (!this.input) return;
    this.input.value = String(this.valueForChannel());
    this.style.setProperty('--color-slider-thumb-color', hsvToRgbString(this.color));

    const background = this.trackBackground();
    if (background) {
      this.style.setProperty('--color-slider-track-background', background);
    } else {
      this.style.removeProperty('--color-slider-track-background');
    }
  }

  private valueForChannel(): number {
    if (this.channel === 'hue') return this.color.h;
    return this.channel === 'saturation' ? this.color.s : this.color.v;
  }

  // reflects the actual channel being adjusted; hue keeps the static CSS rainbow track
  private trackBackground(): string {
    if (this.channel === 'hue') return '';

    if (this.channel === 'saturation') {
      const min = hsvToRgbString({ h: this.color.h, s: 0, v: this.color.v });
      const max = hsvToRgbString({ h: this.color.h, s: 1, v: this.color.v });
      return `linear-gradient(90deg, ${min}, ${max})`;
    }

    const min = hsvToRgbString({ h: this.color.h, s: this.color.s, v: 0 });
    const max = hsvToRgbString({ h: this.color.h, s: this.color.s, v: 1 });
    return `linear-gradient(90deg, ${min}, ${max})`;
  }

  private handleInput = (event: Event, committed: boolean): void => {
    const value = Number((event.target as HTMLInputElement).value);
    const color = { ...this.color };

    if (this.channel === 'hue') {
      color.h = clamp(value, 0, 360);
    } else if (this.channel === 'saturation') {
      color.s = clamp(value, 0, 1);
    } else {
      color.v = clamp(value, 0, 1);
    }

    this.color = color;
    this.emitColorEvent(committed ? 'change' : 'input', color, this.channel);
  };

  private handleThumbKeydown = (event: KeyboardEvent): void => {
    const step = event.shiftKey ? (this.channel === 'hue' ? 10 : 0.1) : this.channel === 'hue' ? 1 : 0.01;
    let value = this.valueForChannel();

    if (event.key === 'ArrowLeft' || event.key === 'ArrowDown') value -= step;
    else if (event.key === 'ArrowRight' || event.key === 'ArrowUp') value += step;
    else return;

    event.preventDefault();
    const input = this.input;
    if (!input) return;
    input.value = String(clamp(value, 0, this.channel === 'hue' ? 360 : 1));
    this.handleInput({ target: input } as unknown as Event, false);
  };

  private handlePointerDown = (): void => {
    this.shadowRoot?.querySelector<HTMLElement>('.thumb')?.focus();
  };

  private thumbPosition(value: number, max: number): string {
    const percent = value / max;
    const thumbSize = parseFloat(getComputedStyle(this).getPropertyValue('--color-picker-thumb-size')) || 16;
    return `calc(${percent * 100}% + ${(0.5 - percent) * thumbSize}px)`;
  }

  protected override render() {
    const max = this.channel === 'hue' ? 360 : 1;
    const step = this.channel === 'hue' ? 1 : 0.01;
    const value = this.valueForChannel();
    return html`
      <div class="slider-wrapper" part="slider-wrapper">
        <div class="track" part="track" aria-hidden="true"></div>
        <span
          class="thumb"
          part="thumb"
          role="slider"
          tabindex="0"
          aria-label="${this.channel}"
          aria-valuemin="0"
          aria-valuemax="${max}"
          aria-valuenow="${value}"
          style="left: ${this.thumbPosition(value, max)}"
          @keydown=${this.handleThumbKeydown}
        ></span>
        <input
          class="slider"
          part="slider"
          type="range"
          min="0"
          max="${max}"
          step="${step}"
          .value=${String(value)}
          tabindex="-1"
          aria-hidden="true"
          @pointerdown=${this.handlePointerDown}
          @input=${(event: Event) => this.handleInput(event, false)}
          @change=${(event: Event) => this.handleInput(event, true)}
        />
      </div>
    `;
  }
}

export default FluentColorSlider;
