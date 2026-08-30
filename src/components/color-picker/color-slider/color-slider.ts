import { property, query } from 'lit/decorators.js';
import { html } from 'lit/static-html.js';
import styles from './color-slider.styles.js';
import ColorControlElement from '../color-control.js';
import { clamp } from '../color.utils.js';
import type { ColorChannel } from '../color.types.js';

export class FluentColorSlider extends ColorControlElement {
  public static override styles = [...super.styles, styles];
  public static override baseName = 'color-slider';
  @query('input') private input?: HTMLInputElement;
  @property({ reflect: true }) public channel: Exclude<ColorChannel, 'area' | 'alpha'> = 'hue';

  protected override updated(): void {
    if (!this.input) return;
    this.input.value = String(this.valueForChannel());
  }

  private valueForChannel(): number {
    if (this.channel === 'hue') return this.color.h;
    return this.channel === 'saturation' ? this.color.s : this.color.v;
  }

  private handleInput = (event: Event, committed: boolean): void => {
    const value = Number((event.target as HTMLInputElement).value);
    const color = { ...this.color, [this.channel]: this.channel === 'hue' ? clamp(value, 0, 360) : clamp(value, 0, 1) };
    this.color = color;
    this.emitColorEvent(committed ? 'change' : 'input', color, this.channel);
  };

  protected override render() {
    const max = this.channel === 'hue' ? 360 : 1;
    const step = this.channel === 'hue' ? 1 : 0.01;
    const value = this.valueForChannel();
    return html`<input class="slider" part="slider" type="range" min="0" max="${max}" step="${step}" .value=${String(value)} aria-label="${this.channel}"
      @input=${(event: Event) => this.handleInput(event, false)} @change=${(event: Event) => this.handleInput(event, true)} />`;
  }
}

export default FluentColorSlider;
