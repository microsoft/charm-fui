// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { html, PropertyValues } from 'lit';
import { property } from 'lit/decorators.js';
import { CoreAvatar } from '@charm-ux/core';
import styles from './avatar.styles.js';

import type { FluentBadge } from '../badge/badge.js';

export type AvatarShape = 'circular' | 'square';

export type AvatarColor = 'neutral' | 'brand' | 'colorful';

export type AvatarActive = 'active' | 'inactive' | 'unset';

export type AvatarActiveAppearance = 'ring' | 'shadow' | 'ring-shadow';

/**
 * An Avatar is a graphical representation of the user, team, or entity. Avatar component can support images, icons, or letters, as well as various sizes and shapes.
 *
 * @tag fui-avatar
 * @since 1.0.0
 * @status early-release
 * @figma https://www.figma.com/design/3SlxyaJA3tpLs5rVZ4oTVj/Avatar?m=auto&t=pOaFkT9zcG6EE7Mk-6
 *
 * @cssproperty --avatar-font-size - Determines the avatar font size.
 * @cssproperty --avatar-active-color - The color used for the active state indicator.
 * @cssproperty --avatar-active-ring-color - The color of the active ring around the avatar.
 * @cssproperty --avatar-indicator-background-color - The background color of the status indicator.
 * @cssproperty --avatar-indicator-border-width - The border width of the status indicator.
 * @cssproperty --avatar-indicator-border-color - The border color of the status indicator.
 * @cssproperty --avatar-indicator-border-radius - The border radius of the status indicator.
 **/

export class FluentAvatar extends CoreAvatar {
  public static override styles = [...super.styles, styles];

  /**
   * Indicates whether the avatar is in an active state.
   */
  @property({ reflect: true })
  public active?: AvatarActive;

  /**
   * Indicates the appearance of the active state.
   */
  @property({ reflect: true, attribute: 'active-appearance' })
  public activeAppearance?: AvatarActiveAppearance;

  /**
   * Defines the color theme of the avatar.
   */
  @property({ reflect: true })
  public color?: AvatarColor;

  /**
   * Property to determine the color based on an ID
   */
  @property({ reflect: true, attribute: 'id-for-color' })
  public idForColor?: string;

  /**
   * The name of the avatar user
   */
  @property({ reflect: true })
  public name = '';

  /**
   * Specifies the shape of the avatar.
   */
  @property({ reflect: true })
  public shape?: AvatarShape;

  /**
   * Controls the size of the avatar.
   */
  @property({ type: Number, reflect: true })
  public size?: 16 | 20 | 24 | 28 | 32 | 36 | 40 | 48 | 56 | 64 | 72 | 96 | 120 | 128;

  /**
   * An array of color strings representing the available color themes for the avatar.
   */
  protected avatarColors: string[] = [
    'lilac',
    'dark-red',
    'blue',
    'teal',
    'gold',
    'purple',
    'pink',
    'anchor',
    'lavender',
    'seafoam',
    'dark-green',
    'cranberry',
    'marigold',
  ];

  /**
   * Map the pixel based Avatar size to FluentBadge size.
   */
  private getBadgeSize(avatarSize?: number): FluentBadge['size'] {
    if (!avatarSize) return 'extra-small';
    else if (avatarSize <= 24) return 'tiny';
    else if (avatarSize <= 36) return 'extra-small';
    else if (avatarSize <= 56) return 'small';
    else if (avatarSize <= 72) return 'medium';
    else if (avatarSize <= 96) return 'large';
    else return 'extra-large';
  }

  protected override updated(changedProperties: PropertyValues) {
    super.updated(changedProperties);
    if ((changedProperties.has('name') && !this.initials) || changedProperties.has('size')) {
      this.setInitials();
    }
    if (changedProperties.has('color') && this.color === 'colorful') {
      this.applyDynamicColorScheme();
    }
  }

  protected override statusIndicatorSlotTemplate() {
    return html`<slot name=${this.statusIndicatorSlotName} @slotchange=${this.statusIndicatorSlotChange}></slot>`;
  }

  /**
   *  If the status indicator slot contains a badge, set the badge size based on the avatar size (if not already set).
   */
  protected statusIndicatorSlotChange() {
    const slot = this.shadowRoot?.querySelector<HTMLSlotElement>('slot[name="status-indicator"]');
    if (slot) {
      const selector = this.scope.tagName('badge');
      const statusIndicatorElements = slot
        .assignedElements({ flatten: true })
        .filter(el => el.matches(selector)) as FluentBadge[];

      if (statusIndicatorElements && statusIndicatorElements.length) {
        const badge = statusIndicatorElements[0];
        if (badge && !badge.size) {
          badge.size = this.getBadgeSize(this.size);
        }
      }
    }
  }

  /**
   * Computes the initials from the user's name. Returns one initial for one-word name; returns maximum two initials for names containing two or more words.
   */
  protected setInitials() {
    const names = this.name.split(' ');
    if (names.length > 1) {
      const firstInitial = names[0][0];
      const lastInitial = names[names.length - 1][0];
      this.initials = `${firstInitial}${!this.size || this.size > 16 ? lastInitial : ''}`;
      return;
    } else if (names.length === 1) {
      this.initials = names[0].charAt(0);
    }
  }

  /**
   * Applies a dynamic color scheme to the avatar if the 'color' property is set to 'colorful'.
   */
  protected applyDynamicColorScheme(): void {
    if (this.color === 'colorful') {
      this.color = this.avatarColors[
        Math.abs(this.getHashCode(this.idForColor ?? this.name ?? '')) % this.avatarColors.length
      ] as AvatarColor;
    }
  }

  /**
   * Generates a hash code from a given string.
   */
  protected getHashCode(inputString: string): number {
    let accumulatedHashCode = 0;
    for (let index: number = inputString.length - 1; index >= 0; index--) {
      const characterCode = inputString.charCodeAt(index);
      const bitShiftAmount = index % 8;
      accumulatedHashCode ^= (characterCode << bitShiftAmount) + (characterCode >> (8 - bitShiftAmount));
    }
    return accumulatedHashCode;
  }
}

export default FluentAvatar;
