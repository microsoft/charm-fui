// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { html, type PropertyValues } from 'lit';
import { property } from 'lit/decorators.js';
import { CharmElement } from '@charm-ux/core';

import styles from './carousel-item.styles.js';

/**
 * A Carousel item component contains the content for a single item within a carousel, including an optional thumbnail for image navigation.
 *
 * @tag fui-carousel-item
 * @since 1.0.0
 * @status early-release
 * @figma https://www.figma.com/design/sYs7FK5EFbIxedSGbGIZQa/Carousel?m=auto
 *
 * @slot default - Default slot contains carousel item content.
 * @slot thumbnail - Optional thumbnail for image navigation.
 *
 * @csspart content - The wrapper for the default slot content.
 *
 * @cssproperty --carousel-item-border-radius - The border radius of the carousel item.
 * @cssproperty --carousel-item-shadow - The box shadow of the carousel item.
 ***/

export class FluentCarouselItem extends CharmElement {
  public static override styles = [...super.styles, styles];
  public static override baseName = 'carousel-item';

  /**
   * Whether the carousel item is currently active.
   */
  @property({ type: Boolean, reflect: true })
  public active?: boolean;

  protected override updated(changedProperties: PropertyValues<this>): void {
    super.updated(changedProperties);
    if (changedProperties.has('active')) {
      if (this.active) {
        this.setAttribute('aria-current', 'page');
      } else {
        this.removeAttribute('aria-current');
      }
    }
  }

  public override render() {
    return html`<div part="content"><slot></slot></div>
      <slot name="thumbnail"></slot>`;
  }
}

export default FluentCarouselItem;
