import { CharmElement } from '@charm-ux/core';
import { property } from 'lit/decorators.js';
import styles from './color-control.styles.js';
import type { ColorChannel, HsvColor } from './color.types.js';
import { colorsEqual, normalizeHsvColor } from './color.utils.js';

export abstract class ColorControlElement extends CharmElement {
  public static override styles = [...super.styles, styles];

  private _color: HsvColor = normalizeHsvColor();

  @property({ attribute: false })
  public get color(): HsvColor {
    return this._color;
  }

  public set color(value: HsvColor) {
    const normalized = normalizeHsvColor(value);
    if (colorsEqual(this._color, normalized)) return;
    const previous = this._color;
    this._color = normalized;
    this.requestUpdate('color', previous);
  }

  @property({ reflect: true })
  public shape: 'rounded' | 'square' = 'rounded';

  @property({ type: Boolean, reflect: true })
  public disabled = false;

  protected emitColorEvent(type: 'input' | 'change', color: HsvColor, channel: ColorChannel): void {
    this.emit(type, { detail: { color: normalizeHsvColor(color), channel } });
  }
}

export default ColorControlElement;
