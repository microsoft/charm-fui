// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { property } from 'lit/decorators.js';
import { ifDefined } from 'lit/directives/if-defined.js';
import { CoreTabs, TabsChangeEvent } from '@charm-ux/core';
import { html } from 'lit';
import styles from './tabs.styles.js';
import type { CoreTab } from '@charm-ux/core';

export type { TabsChangeEvent };

/**
 * Tabs provides single selection from tabs. When a tab is selected, the application displays content associated with the selected tab and hides other content.
 *
 * @tag fui-tabs
 * @since 1.0.0
 * @status early-release
 * @figma https://www.figma.com/design/dK5AnDvvnSTWV9lduQWeDk/TabList?m=auto&t=pOaFkT9zcG6EE7Mk-6
 *
 * @csspart tabs-active-indicator - The active indicator.
 *
 * @cssproperty --tabs-active-indicator-active-bg-color - The active indicator's background when the tab is active.
 * @cssproperty --tabs-active-indicator-bg-color - The active's indicator background.
 * @cssproperty --tabs-active-indicator-disabled-bg-color - The active indicator's background when the tab is disabled.
 * @cssproperty --tabs-active-indicator-focus-bg-color - The active indicator's background when the tab is focused.
 * @cssproperty --tabs-active-indicator-hover-bg-color - The active indicator's background when the tab is hovered.
 * @cssproperty --tabs-active-indicator-length - The active's indicator size depending on the tabs orientation.
 * @cssproperty --tabs-active-indicator-thickness - The height or width of the active indicator depending on the tabs orientation.
 * @cssproperty --tabs-active-indicator-transition - The active indicator's CSS transition.
 **/
export class FluentTabs extends CoreTabs {
  public static override styles = [...super.styles, styles];

  /**
   * Disabled the sliding animation.
   */
  @property({ attribute: 'disable-animation', type: Boolean, reflect: true })
  public disableAnimation?: boolean;

  /**
   * A set of tabs can be one of several preset sizes.
   */
  @property({ type: String, reflect: true })
  public size?: 'small' | 'medium' | 'large';

  /** Tabs supports 'transparent' and 'subtle' appearance.
   * 'subtle': Minimizes emphasis to blend into the background until hovered or focused.
   * 'transparent': No background and border styling The appearance affects each of the contained tabs.
   */
  @property({ type: String, reflect: true })
  public appearance?: 'subtle' | 'transparent';

  protected override updateSelection(next: CoreTab, nextIndex?: number) {
    super.updateSelection(next, nextIndex);
    if (!next?.disabled) {
      if (!nextIndex) {
        this.focusedIndex = this.tabs.indexOf(next);
      }
      const activeIndicator = this.shadowRoot?.querySelector('.active-indicator') as HTMLElement | null;
      if (activeIndicator !== null) {
        const gridProperty = this.layout === 'vertical' ? 'gridRow' : 'gridColumn';

        if (this.disableAnimation) {
          activeIndicator.style[gridProperty] = (this.focusedIndex + 1).toString();
        } else {
          this.animateActiveIndicator(gridProperty, activeIndicator);
        }
      }
    }
  }

  /** Generates the template for the tab list. */
  protected override tabListTemplate() {
    return html`
      <div class="tablist" part="tabs-tablist" role="tablist" aria-orientation=${ifDefined(this.layout)}>
        <slot
          @slotchange=${this.handleTabsSlotChange}
          @click=${this.handleTabClick}
          @keydown=${this.handleTabKeyDown}
        ></slot>
        <div class="active-indicator" part="tabs-active-indicator"></div>
      </div>
    `;
  }

  protected animateActiveIndicator(gridProperty: 'gridColumn' | 'gridRow', activeIndicator: HTMLElement): void {
    const translateProperty = this.layout === 'vertical' ? 'translateY' : 'translateX';
    const offsetProperty = this.layout === 'vertical' ? 'offsetTop' : 'offsetLeft';

    const getAnimationTravelDistance = (): number => {
      // Represents the amount in pixels in the column line that is in
      const prev: number = activeIndicator[offsetProperty];
      activeIndicator.style[gridProperty] = (this.focusedIndex + 1).toString();
      // Represents the amount in pixels in the column line that is in the new specified grid line.
      const next: number = activeIndicator[offsetProperty];
      // sets it back to the original to translate the pixel amounts.
      activeIndicator.style[gridProperty] = `${this.prevSelectedIndex + 1}`;
      return next - prev;
    };

    const handleTransitionEnd = () => {
      activeIndicator.style[gridProperty] = (this.focusedIndex + 1).toString();
      activeIndicator.style.transform = `${translateProperty}(0px)`;
      activeIndicator.classList.remove('active-indicator-transition');
      activeIndicator.removeEventListener('transitionend', handleTransitionEnd);
    };

    const dif = getAnimationTravelDistance();

    activeIndicator.style.transform = `${translateProperty}(${dif}px)`;
    activeIndicator.classList.add('active-indicator-transition');
    activeIndicator.addEventListener('transitionend', handleTransitionEnd);
  }

  protected override isInvalidKeyForLayout() {
    // allow ArrowUp to work as ArrowLeft and ArrowDown to work as ArrowRight no matter what the layout is
    return false;
  }
}

export default FluentTabs;
