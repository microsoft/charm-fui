// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { CoreIcon, IconErrorEvent } from '@charm-ux/core';
import { html } from 'lit';
import { ifDefined } from 'lit/directives/if-defined.js';
import { unsafeSVG } from 'lit/directives/unsafe-svg.js';
import { property, state } from 'lit/decorators.js';
import styles from './icon.styles.js';

export type { IconErrorEvent };

/**
 * Fluent icon component.
 *
 * @tag fui-icon
 * @since 1.0.0
 * @status early-release
 * @figma https://www.figma.com/design/cyRRef5gM4YLdHo2aqNCyg/Icon?m=auto&t=pOaFkT9zcG6EE7Mk-6
 *
 * @slot - Default slot for inline SVG content.
 * @slot selected - Slot for a selected-state icon element.
 *
 * @csspart icon-base - The base wrapper of the icon.
 *
 * @event icon-load - Emitted when the icon has loaded.
 * @event {IconErrorEvent} icon-error - Emitted when the icon fails to load.
 **/
export class FluentIcon extends CoreIcon {
  public static override styles = [...super.styles, styles];

  /** Determines if selected icon is displayed - requires slotted `selected` slot or `selectedUrl` to be set */
  @property({ type: Boolean, reflect: true })
  public selected = false;

  /** A string that points to a selected icon URL */
  @property({ attribute: 'selected-url' })
  public selectedUrl?: string;

  /** The name of the selected icon to draw */
  @property({ attribute: 'selected-name' })
  public selectedName?: string;

  @state()
  protected selectedSvg = '';

  @state()
  protected hasSelectedSlotContent = false;

  protected async tryRequestIcon(url: string, isSelected: boolean) {
    try {
      const file = await this.requestIcon(url);

      if ((!isSelected && url !== this.url) || (isSelected && url !== this.selectedUrl)) {
        // If the url has changed while fetching the icon, ignore this request.
        return;
      } else if (file.ok) {
        const parser = new DOMParser();
        const doc = parser.parseFromString(file.svg, 'text/html');
        const svgEl = doc.body.querySelector('svg');

        if (svgEl) {
          if (isSelected) {
            this.selectedSvg = svgEl.outerHTML;
            if (this.selected) {
              this.emit('icon-load');
            }
          } else {
            this.svg = svgEl.outerHTML;
            if (!this.selected) {
              this.emit('icon-load');
            }
          }
        } else {
          if (isSelected) {
            this.selectedSvg = this.defaultIcon;
          } else {
            this.svg = this.defaultIcon;
          }
          this.emit('icon-error', { detail: { url, status: file.status } });
        }
      } else {
        if (isSelected) {
          this.selectedSvg = this.defaultIcon;
        } else {
          this.svg = this.defaultIcon;
        }
        this.emit('icon-error', { detail: { url, status: file.status } });
      }
    } catch {
      if (isSelected) {
        this.selectedSvg = this.defaultIcon;
      } else {
        this.svg = this.defaultIcon;
      }
      this.emit('icon-error', { detail: { url, status: -1 } });
    }
  }

  protected override async setIcon() {
    // Set whether there is a "selected" slot
    if (!!this.querySelector('[slot="selected"]')) {
      this.hasSelectedSlotContent = true;
    }

    // If no name or url is set, use the default icon.
    if (!this.name && !this.url) {
      this.svg = this.defaultIcon;
      return;
    }

    // If a name or selectedName is set, use the default icons.
    if (this.name && !this.selected) {
      this.svg = (this.icons as Record<string, string>)[this.name] || this.defaultIcon;
      return;
    }
    if (this.selected && this.selectedName) {
      this.selectedSvg = (this.icons as Record<string, string>)[this.selectedName] || this.defaultIcon;
      return;
    }

    // If we don't have a selectedUrl and are selected, but we have a name, use the non-selected icon.
    if (this.selected && !this.selectedUrl && this.name) {
      this.selectedSvg = (this.icons as Record<string, string>)[this.name] || this.defaultIcon;
      return;
    }

    // Note: removed the whole cachedUrl section here on purpose to remove potential bug risks
    // Native browser `fetch` (within `requestIcon`) handles caching just fine on its own

    // load both selected and unselected icons if URLs are provided (removes flash of blank icon when switching)
    if (this.url) {
      await this.tryRequestIcon(this.url, false);
    }
    if (this.selectedUrl) {
      await this.tryRequestIcon(this.selectedUrl, true);
    }
  }

  protected override iconTemplate() {
    return html`
      <span
        part="icon-base"
        role=${ifDefined(this.label ? 'img' : undefined)}
        aria-label=${ifDefined(this.label || undefined)}
        aria-hidden=${this.label ? 'false' : 'true'}
      >
        ${this.name || this.selectedName || this.url || this.selectedUrl
          ? unsafeSVG(this.selected ? this.selectedSvg : this.svg)
          : html`<slot
              name=${ifDefined(this.selected && this.hasSelectedSlotContent ? 'selected' : undefined)}
            ></slot>`}</span
      >
    `;
  }
}

export default FluentIcon;
