// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import type { TemplateResult } from 'lit';
import { html } from 'lit/static-html.js';
import { property } from 'lit/decorators.js';
import { CharmElement } from '@charm-ux/core';

import Button from '../button/button.js';
import Input from '../input/input.js';
import type { FluentCarouselItem } from '../carousel-item/carousel-item.js';
import styles from './carousel-nav.styles.js';

export type NavType =
  | 'pips'
  | 'thumbnails'
  | 'pips-large'
  | 'pips-compact'
  | 'number'
  | 'letter'
  | 'buttons'
  | 'select';

/**
 * A Carousel navigation component contains the controls for navigating through carousel items.
 *
 * @tag fui-carousel-nav
 * @since 1.0.0
 * @status early-release
 * @figma https://www.figma.com/design/sYs7FK5EFbIxedSGbGIZQa/Carousel?m=auto
 *
 * @dependency button
 * @dependency input
 *
 * @csspart nav-container - The container for the navigation items.
 * @cssproperty --nav-background-color - The background color of the navigation container.
 * @cssproperty --nav-border-radius - The border radius of the navigation container.
 * @cssproperty --nav-padding - The padding of the navigation container.
 * @cssproperty --nav-item-gap - The gap between navigation items.
 * @cssproperty --pip-color - The color of inactive pip indicators.
 * @cssproperty --pip-active-color - The color of the active pip indicator.
 * @cssproperty --thumbnail-size - The width and height of inactive thumbnail indicators.
 * @cssproperty --thumbnail-active-size - The width and height of the active thumbnail indicator.
 * @cssproperty --thumbnail-border-radius - The border radius of thumbnail indicators.
 * @cssproperty --token-active-background - The background color of the active letter/number token and large pip.
 ***/
export class FluentCarouselNav extends CharmElement {
  public static override styles = [...super.styles, styles];
  public static override baseName = 'carousel-nav';

  public static override get dependencies(): (typeof CharmElement)[] {
    return [Button, Input];
  }

  @property({ type: Array })
  public items: FluentCarouselItem[] = [];

  @property({ type: Number })
  public activeIndex: number = 0;

  @property({ type: Function })
  public goTo: (index: number) => void = () => {};

  protected thumbnails: HTMLElement[] = [];

  /**
   * The type of navigation for the carousel.
   */
  @property({ reflect: true, attribute: 'nav-type' })
  public navType: NavType = 'pips';

  public override willUpdate() {
    if (!this.thumbnails.length && this.items?.length) {
      this.thumbnails = this.items
        .map((el: HTMLElement) => {
          const thumbnailEl = el.querySelector('[slot="thumbnail"]');
          const clone = thumbnailEl ? (thumbnailEl.cloneNode(true) as HTMLElement) : null;
          if (clone) {
            clone.removeAttribute('slot');
            thumbnailEl?.remove();
          }
          return clone;
        })
        .filter(Boolean) as HTMLElement[];
    }
  }

  protected onNavKeydown(e: KeyboardEvent): void {
    if (this.navType === 'select') return;

    const total = this.items?.length ?? 0;
    if (total === 0) return;

    const current = this.activeIndex ?? 0;
    let next: number;

    switch (e.key) {
      case 'ArrowRight':
      case 'ArrowDown':
        next = (current + 1) % total;
        break;
      case 'ArrowLeft':
      case 'ArrowUp':
        next = (current - 1 + total) % total;
        break;
      case 'Home':
        next = 0;
        break;
      case 'End':
        next = total - 1;
        break;
      case 'Enter':
      case ' ':
        e.preventDefault();
        this.goTo(current);
        return;
      default:
        return;
    }

    e.preventDefault();
    this.goTo(next);
    this.updateComplete.then(() => {
      const navItems = this.renderRoot.querySelectorAll<HTMLElement>('.nav-item');
      navItems[next]?.focus();
    });
  }

  protected getThumbnailsTemplate(activeIndex: number) {
    const total = this.thumbnails.length;
    return html`${this.thumbnails.map((item, index) => {
      return html`<div
        class=${`thumbnail${index === activeIndex ? ' thumbnail-active' : ''} nav-item`}
        role="button"
        tabindex=${index === activeIndex ? 0 : -1}
        aria-label="Slide ${index + 1} of ${total}"
        aria-current=${index === activeIndex ? 'true' : 'false'}
        @click=${() => this.goTo(index)}
      >
        ${item}
      </div>`;
    })}`;
  }

  private getPipClassName(index: number, activeIndex: number, includeAdjacent = true) {
    const isActive = index === activeIndex;
    const isAdjacent = includeAdjacent && (index === activeIndex - 1 || index === activeIndex + 1);
    return `pip${isActive ? ' pip-active' : isAdjacent ? ' pip-adjacent' : ''}`;
  }

  protected getPipsTemplate(items: FluentCarouselItem[], activeIndex: number) {
    const total = items?.length ?? 0;
    return html`${items?.map(
      (_, index) =>
        html`<div
          class="${this.getPipClassName(index, activeIndex)} nav-item"
          role="button"
          tabindex=${index === activeIndex ? 0 : -1}
          aria-label="Slide ${index + 1} of ${total}"
          aria-current=${index === activeIndex ? 'true' : 'false'}
          @click=${() => this.goTo(index)}
        ></div>`
    )}`;
  }

  protected getPipsCompactTemplate(items: FluentCarouselItem[], activeIndex: number) {
    const total = items?.length ?? 0;
    return html`${items?.map(
      (_, index) =>
        html`<div
          class="${this.getPipClassName(index, activeIndex, true)} nav-item"
          role="button"
          tabindex=${index === activeIndex ? 0 : -1}
          aria-label="Slide ${index + 1} of ${total}"
          aria-current=${index === activeIndex ? 'true' : 'false'}
          @click=${() => this.goTo(index)}
        ></div>`
    )}`;
  }

  protected getLetterTemplate(items: FluentCarouselItem[], activeIndex: number) {
    const total = items?.length ?? 0;
    return html`${items?.map(
      (_, index) =>
        html`<div
          class="${activeIndex === index ? 'active ' : ''}token nav-item"
          role="button"
          tabindex=${index === activeIndex ? 0 : -1}
          aria-label="Slide ${index + 1} of ${total}"
          aria-current=${activeIndex === index ? 'true' : 'false'}
          @click=${() => this.goTo(index)}
        >
          ${String.fromCharCode(65 + index)}
        </div>`
    )}`;
  }

  protected getNumberTemplate(items: FluentCarouselItem[], activeIndex: number) {
    const total = items?.length ?? 0;
    return html`${items?.map(
      (_, index) =>
        html`<div
          class="${activeIndex === index ? 'active ' : ''}token nav-item"
          role="button"
          tabindex=${index === activeIndex ? 0 : -1}
          aria-label="Slide ${index + 1} of ${total}"
          aria-current=${activeIndex === index ? 'true' : 'false'}
          @click=${() => this.goTo(index)}
        >
          ${index + 1}
        </div>`
    )}`;
  }

  protected getButtonsTemplate(items: FluentCarouselItem[], activeIndex: number) {
    return html`${items?.map(
      (_, index) =>
        html`<${this.scope.tag('button')}
          class="${activeIndex === index ? 'active ' : ''}nav-item"
          @click=${() => this.goTo(index)}
          appearance="${index === activeIndex ? 'primary' : 'default'}"
          size="small"
          tabindex=${index === activeIndex ? 0 : -1}
          aria-current=${index === activeIndex ? 'true' : 'false'}
          >${index + 1}</${this.scope.tag('button')}>`
    )}`;
  }

  protected getSelectTemplate(items: FluentCarouselItem[], activeIndex: number) {
    return html`<${this.scope.tag('input')}
        hide-label
        type="text"
        inputmode="numeric"
        label="Go to slide"
        size="small"
        @blur="${(e: FocusEvent) => this.onSelectedInputChange(e, items.length)}"
        value=${activeIndex + 1}
      ></${this.scope.tag('input')}
      ><span aria-hidden="true">of</span>
      <div aria-hidden="true">${items.length}</div>`;
  }

  protected onSelectedInputChange(e: FocusEvent, itemCount: number) {
    const input = e?.target as HTMLInputElement;
    const value = parseInt(input.value, 10);
    if (!isNaN(value)) {
      const index = Math.max(0, Math.min(value - 1, itemCount - 1));
      this.goTo(index);
      input.value = String(index + 1);
    } else {
      input.value = String(this.activeIndex + 1);
    }
  }

  protected getItemsTemplate(items: FluentCarouselItem[], activeIndex: number) {
    return this.getNavTemplate(items, activeIndex);
  }

  protected getNavTemplate(items: FluentCarouselItem[], activeIndex: number): TemplateResult {
    switch (this.navType) {
      case 'thumbnails':
        return this.getThumbnailsTemplate(activeIndex);
      case 'pips-large':
        return this.getPipsTemplate(items, activeIndex);
      case 'pips-compact':
        return this.getPipsCompactTemplate(items, activeIndex);
      case 'number':
        return this.getNumberTemplate(items, activeIndex);
      case 'letter':
        return this.getLetterTemplate(items, activeIndex);
      case 'buttons':
        return this.getButtonsTemplate(items, activeIndex);
      case 'select':
        return this.getSelectTemplate(items, activeIndex);
      case 'pips':
      default:
        return this.getPipsTemplate(items, activeIndex);
    }
  }

  public override render() {
    return html`<div
      class="nav-container"
      part="nav-container"
      role="group"
      aria-label="Slide navigation"
      @keydown=${this.onNavKeydown}
    >
      ${this.getItemsTemplate(this.items, this.activeIndex)}
    </div>`;
  }
}

export default FluentCarouselNav;
