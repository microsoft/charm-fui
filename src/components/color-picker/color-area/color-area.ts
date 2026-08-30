import { property, query } from 'lit/decorators.js';
import { html } from 'lit/static-html.js';
import styles from './color-area.styles.js';
import ColorControlElement from '../color-control.js';
import { clampUnit } from '../color.utils.js';

export class FluentColorArea extends ColorControlElement {
  public static override styles = [...super.styles, styles];
  public static override baseName = 'color-area';
  @query('.area') private area?: HTMLElement;
  @property({ type: Number, attribute: 'hue' }) public hue = 0;

  protected override updated(): void {
    this.style.setProperty('--color-area-hue', `${this.color.h}`);
  }

  private handlePointer = (event: PointerEvent, committed: boolean): void => {
    if (this.disabled || !this.area) return;
    const bounds = this.area.getBoundingClientRect();
    if (bounds.width === 0 || bounds.height === 0) return;
    const color = {
      ...this.color,
      h: this.hue,
      s: clampUnit((event.clientX - bounds.left) / bounds.width),
      v: clampUnit(1 - (event.clientY - bounds.top) / bounds.height),
    };
    this.color = color;
    this.emitColorEvent(committed ? 'change' : 'input', color, 'area');
  };

  protected override render() {
    return html`
      <div class="area" part="color-area" role="slider" aria-label="Color area"
        aria-valuemin="0" aria-valuemax="1" aria-valuenow="${this.color.v}"
        @pointerdown=${(event: PointerEvent) => this.handlePointer(event, false)}
        @pointermove=${(event: PointerEvent) => event.buttons && this.handlePointer(event, false)}
        @pointerup=${(event: PointerEvent) => this.handlePointer(event, true)}>
        <span class="thumb" part="thumb" style="left: ${this.color.s * 100}%; bottom: ${this.color.v * 100}%"></span>
      </div>
    `;
  }
}

export default FluentColorArea;
