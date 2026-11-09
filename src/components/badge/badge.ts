// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { property } from 'lit/decorators.js';
import { CharmElement, CoreBadge } from '@charm-ux/core';
import { html } from 'lit/static-html.js';
import { TemplateResult } from 'lit';
import { FluentIcon } from '../icon/icon.js';
import styles from './badge.styles.js';

export type BadgeStatus =
  | 'available'
  | 'away'
  | 'blocked'
  | 'busy'
  | 'do-not-disturb'
  | 'offline'
  | 'out-of-office'
  | 'unknown'
  | undefined;

/**
 * A badge is a small component typically used in user interfaces to convey additional information or status in a compact visual form.
 *
 * @tag fui-badge
 * @since 1.0.0
 * @status early-release
 * @figma https://www.figma.com/design/e0zRO2jOws26kqpJKvOgQS/Badge?m=auto&t=pOaFkT9zcG6EE7Mk-6
 *
 * @dependency icon
 *
 * @csspart badge-icon - The status icon of the badge.
 *
 */
export class FluentBadge extends CoreBadge {
  public static override styles = [...super.styles, styles];

  /**
   * Determines the visual appearance of the badge.
   */
  @property({ type: String, reflect: true })
  public appearance: 'filled' | 'ghost' | 'outline' | 'tint' = 'filled';

  /**
   * Determines the background color of the badge.
   */
  @property({ type: String, reflect: true })
  public color?: 'brand' | 'danger' | 'important' | 'informative' | 'severe' | 'subtle' | 'success' | 'warning';

  /**
   * Determines the size of the badge.
   */
  @property({ reflect: true })
  public size?: 'tiny' | 'extra-small' | 'small' | 'medium' | 'large' | 'extra-large';

  /**
   * Determines the shape of the badge.
   */
  @property({ reflect: true })
  public shape?: 'circular' | 'rounded' | 'square';

  /**
   * Determines status visual rendering of badge.
   */
  @property({ reflect: true })
  public status?: BadgeStatus;

  /** Determines presence out-of-office state. */
  @property({ type: Boolean, attribute: 'out-of-office', reflect: true })
  public outOfOffice?: boolean;

  public static override get dependencies(): (typeof CharmElement)[] {
    return [FluentIcon];
  }

  /** Determines the name of the icon based on the status. */
  protected statusIcon(status: BadgeStatus): string {
    if (status === undefined) return '';

    if (this.outOfOffice) {
      if (['away', 'offline', 'out-of-office'].includes(status)) {
        return 'presence-out-of-office';
      }
      if (status === 'busy') {
        return 'presence-unknown';
      }
      return `presence-${status}`;
    }

    if (['available', 'away', 'busy', 'do-not-disturb'].includes(status)) {
      return `presence-${status}-filled`;
    }
    return `presence-${status}`;
  }

  /** Generates the HTML template for the status icon. */
  protected iconTemplate() {
    return html`<${this.scope.tag('icon')} part="badge-icon" name="${this.statusIcon(this.status)}"></${this.scope.tag(
      'icon'
    )}>`;
  }

  /** Generates the HTML template for badge. */
  protected override badgeTemplate(): TemplateResult<1> {
    return html`<div class="base" part="badge-base">
      <slot> ${this.status ? this.iconTemplate() : ''} </slot>
    </div>` as TemplateResult<1>;
  }
}

export default FluentBadge;
