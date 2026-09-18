import { CharmElement } from '@charm-ux/core';
import { PropertyValues } from 'lit';
import { property, query } from 'lit/decorators.js';
import { html } from 'lit/static-html.js';
import styles from './color-picker.styles.js';
import type { ColorChannel, ColorControlChangeDetail, ColorPickerChangeDetail, HsvColor } from './color.types.js';
import { colorsEqual, normalizeHsvColor } from './color.utils.js';

type ColorChildBaseName = 'color-area' | 'color-slider' | 'alpha-slider';

const COLOR_PICKER_CHILDREN: readonly ColorChildBaseName[] = ['color-area', 'color-slider', 'alpha-slider'];

type ColorChildElement = HTMLElement & {
  color?: HsvColor;
  hue?: number;
  shape?: 'rounded' | 'square';
  disabled?: boolean;
};

/**
 * Coordinates color subcontrols (area/sliders), owns canonical HSV state,
 * and emits picker-level color events.
 *
 * @tag fui-color-picker
 * @since 0.0.0
 * @status early-release
 *
 * @slot - One `fui-color-area`, one or more `fui-color-slider`, and optionally one `fui-alpha-slider`.
 * @slot label - Accessible label content for the picker group.
 * @slot help-text - Supplementary description rendered below the picker.
 *
 * @event color-input - Fired continuously during interaction. Detail: `{ color, channel? }`
 * @event color-change - Fired on commit and reset. Detail: `{ color, channel? }`
 *
 * @csspart color-picker-base - Host wrapper.
 * @csspart color-picker-label - Label slot container.
 * @csspart color-picker-body - Container around area and sliders.
 * @csspart color-picker-help-text - Help-text slot container.
 *
 * @cssproperty --color-picker-gap - Spacing between the area and sliders.
 * @cssproperty --color-picker-thumb-size - Diameter of child thumbs.
 * @cssproperty --color-picker-border-radius - Corner radius when shape is rounded.
 */
export class FluentColorPicker extends CharmElement {
  public static override styles = [...super.styles, styles];
  public static override baseName = 'color-picker';

  private _color: HsvColor = normalizeHsvColor();
  private _defaultColor?: HsvColor;
  private _initialColorSnapshot?: HsvColor;

  @query('slot:not([name])')
  private defaultSlot?: HTMLSlotElement;

  @property({ reflect: true })
  public shape: 'rounded' | 'square' = 'rounded';

  @property({ type: Boolean, reflect: true })
  public disabled = false;

  @property({ attribute: false })
  public get color(): HsvColor {
    return this._color;
  }

  public set color(value: HsvColor) {
    const normalized = normalizeHsvColor(value);
    const previous = this._color;

    if (colorsEqual(previous, normalized)) return;

    this._color = normalized;
    this.requestUpdate('color', previous);
    this.syncChildren();
  }

  @property({ attribute: false })
  public get defaultColor(): HsvColor | undefined {
    return this._defaultColor;
  }

  public set defaultColor(value: HsvColor | undefined) {
    const previous = this._defaultColor;

    if (value == null) {
      this._defaultColor = undefined;
      this.requestUpdate('defaultColor', previous);
      return;
    }

    const normalized = normalizeHsvColor(value);
    if (previous && colorsEqual(previous, normalized)) return;

    this._defaultColor = normalized;
    this.requestUpdate('defaultColor', previous);

    if (!this._initialColorSnapshot) {
      this._initialColorSnapshot = normalized;
    }
  }

  public override connectedCallback() {
    super.connectedCallback();

    if (!this._initialColorSnapshot) {
      this._initialColorSnapshot = normalizeHsvColor(this._color);
    }

    this.addEventListener('input', this.handleChildInput as EventListener);
    this.addEventListener('change', this.handleChildChange as EventListener);
  }

  public override disconnectedCallback() {
    this.removeEventListener('input', this.handleChildInput as EventListener);
    this.removeEventListener('change', this.handleChildChange as EventListener);

    super.disconnectedCallback();
  }

  public override updated(changedProps: PropertyValues<this>) {
    super.updated(changedProps);

    if (changedProps.has('shape') || changedProps.has('disabled')) {
      this.syncChildren();
    }
  }

  /**
   * Restore to defaultColor if set, otherwise restore to initial snapshot.
   * Emits `color-change` without channel (programmatic origin).
   */
  public reset(): void {
    const target = this._defaultColor ?? this._initialColorSnapshot ?? this._color;
    const normalized = normalizeHsvColor(target);
    const previous = this._color;

    if (!colorsEqual(previous, normalized)) {
      this._color = normalized;
      this.requestUpdate('color', previous);
      this.syncChildren();
    }

    if (!this.disabled) {
      const detail: ColorPickerChangeDetail = { color: this._color };
      this.emit('color-change', { detail });
    }
  }

  private readonly handleDefaultSlotChange = (): void => {
    this.syncChildren();
  };

  private readonly handleChildInput = (event: Event): void => {
    this.handleChildColorEvent(event, 'color-input');
  };

  private readonly handleChildChange = (event: Event): void => {
    this.handleChildColorEvent(event, 'color-change');
  };

  private handleChildColorEvent(event: Event, outputEventName: 'color-input' | 'color-change'): void {
    if (this.disabled) return;

    const source = event.target as HTMLElement | null;
    if (!this.isColorChildElement(source)) return;

    const customEvent = event as CustomEvent<ColorControlChangeDetail | ColorPickerChangeDetail>;
    const detail = customEvent.detail;

    if (!detail || !detail.color) return;

    const normalized = normalizeHsvColor(detail.color);
    const previous = this._color;

    if (!colorsEqual(previous, normalized)) {
      this._color = normalized;
      this.requestUpdate('color', previous);
      this.syncChildren();
    }

    const channel = this.extractChannel(detail, source);
    const outputDetail: ColorPickerChangeDetail = channel ? { color: this._color, channel } : { color: this._color };

    this.emit(outputEventName, { detail: outputDetail });
  }

  private extractChannel(
    detail: ColorControlChangeDetail | ColorPickerChangeDetail,
    source: HTMLElement | null
  ): ColorChannel | undefined {
    if ('channel' in detail && detail.channel) return detail.channel;
    return this.inferChannelFromElement(source);
  }

  private inferChannelFromElement(source: HTMLElement | null): ColorChannel | undefined {
    const tag = this.getColorChildBaseName(source);
    if (tag === 'color-area') return 'area';
    if (tag === 'alpha-slider') return 'alpha';
    return undefined;
  }

  private isColorChildElement(element: HTMLElement | null): element is ColorChildElement {
    return this.getColorChildBaseName(element) !== undefined;
  }

  private getColorChildBaseName(element: HTMLElement | null): ColorChildBaseName | undefined {
    if (!element) return undefined;

    return COLOR_PICKER_CHILDREN.find(baseName => this.scope.tagName(baseName) === element.localName);
  }

  private getColorChildren(): ColorChildElement[] {
    return (this.defaultSlot?.assignedElements({ flatten: true }) ?? []).filter(el =>
      this.isColorChildElement(el as HTMLElement)
    ) as ColorChildElement[];
  }

  private syncChildren(): void {
    const children = this.getColorChildren();

    for (const child of children) {
      child.color = this._color;
      if (this.getColorChildBaseName(child) === 'color-area') {
        child.hue = this._color.h;
      }
      child.shape = this.shape;
      child.disabled = this.disabled;
    }
  }

  protected override render() {
    return html`
      <div class="color-picker-base" part="color-picker-base">
        <div class="color-picker-label" part="color-picker-label">
          <slot name="label"></slot>
        </div>

        <div class="color-picker-body" part="color-picker-body">
          <slot @slotchange=${this.handleDefaultSlotChange}></slot>
        </div>

        <div class="color-picker-help-text" part="color-picker-help-text">
          <slot name="help-text"></slot>
        </div>
      </div>
    `;
  }
}

export default FluentColorPicker;
