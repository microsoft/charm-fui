// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { html } from 'lit';
import CharmElement from '@charm-ux/core/dist/base/charm-element/charm-element.js';
import { property } from 'lit/decorators.js';
import styles from './persona.styles.js';
import {
  availableIcon,
  awayIcon,
  blockedIcon,
  busyIcon,
  doNotDisturbIcon,
  offlineIcon,
  outOfOfficeIcon,
} from './persona.presence.icons.js';

type PersonaTextAlignment = 'start' | 'center';
type PersonaTextPosition = 'before' | 'after' | 'below';
type PersonaSize = 'extra-small' | 'small' | 'medium' | 'large' | 'extra-large' | 'huge';
type PresenceType = 'available' | 'away' | 'busy' | 'blocked' | 'do-not-disturb' | 'offline' | 'out-of-office';

/**
 * A Persona is a visual representation of a person or status that showcases an Avatar, PresenceBadge, or an Avatar with a PresenceBadge.
 *
 * @tag fui-persona
 * @since 1.0.0
 * @status early-release
 * @figma https://www.figma.com/design/ayf1r31NnONkfiE00g9QOv/Persona?m=auto&t=pOaFkT9zcG6EE7Mk-6
 *
 * @slot default - Utilized for specifying the default element, typically an avatar component.
 * @slot primary - Utilized for specifying the primary text.
 * @slot secondary - Utilized for specifying the secondary text.
 * @slot tertiary - Utilized for specifying the tertiary text.
 * @slot quaternary - Utilized for specifying the quaternary text.
 *
 * @cssproperty --persona-image-spacing-x - The horizontal spacing between the persona image and the text.
 * @cssproperty --persona-image-spacing-y - The vertical spacing between the persona image and the text.
 *
 * @csspart persona-base - The root container of the persona.
 * @csspart persona-image - The image/avatar container.
 * @csspart presence-status-icon - The presence status icon.
 * @csspart persona-text - The text container.
 **/
export class FluentPersona extends CharmElement {
  public static override styles = [...super.styles, styles];
  public static override baseName = 'persona';

  /**
   * Specifies whether the persona should only display the presence icon.
   */
  @property({ type: Boolean, reflect: true, attribute: 'presence-only' })
  public presenceOnly = false;

  /**
   * Specifies the presence of the persona.
   */
  @property({ reflect: true })
  public presence?: PresenceType;

  /**
   * Specifies the size of the persona.
   */
  @property({ reflect: true })
  public size?: PersonaSize;

  /**
   * Specifies whether the persona is out of office.
   */
  @property({ type: Boolean, reflect: true, attribute: 'out-of-office' })
  public outOfOffice = false;

  /**
   * Specifies the text alignment of the persona.
   */
  @property({ reflect: true, attribute: 'text-alignment' })
  public textAlignment?: PersonaTextAlignment;

  /**
   * Specifies the text position of the persona.
   */
  @property({ reflect: true, attribute: 'text-position' })
  public textPosition?: PersonaTextPosition;

  /**
   * Responds to property changes and updates the `presence-only` property based on the presence status.
   * Specifically, it checks if the `presence` property has changed. If so, it sets the `presence-only` property to `true` if `presence` is set (non-empty),
   * or `false` otherwise.
   */
  protected override willUpdate(changedProperties: Map<string | number | symbol, unknown>): void {
    super.willUpdate(changedProperties);
    if (changedProperties.has('presence')) {
      this.presenceOnly = !!this.presence;
    }
  }

  /**
   * Generates the template for the persona avatar, including the presence icon.
   * It conditionally renders the avatar slot based on the presence of the `presence` property. If `presence`
   * is set (indicating the user's availability status is specified), the avatar slot will not be rendered, focusing
   * instead on displaying the presence icon.
   */
  protected personaAvatarTemplate() {
    return html`
      <span role="img" aria-hidden="true" class="image" part="persona-image">
        ${this.presence ? '' : html`<slot></slot>`}
        <span class="presence-icon" part="presence-status-icon"> ${this.renderPresenceIcon(this.presence || '')} </span>
      </span>
    `;
  }

  /**
   * This method generates a template that includes slots for primary, secondary, tertiary, and quaternary text content.
   * It is designed to allow easy insertion of text content into the persona component at various levels of hierarchy,
   * facilitating flexible and semantic markup for displaying user information.
   */
  protected personaTextTemplate() {
    return html`
      <div class="text" part="persona-text">
        <slot name="primary"></slot>
        <slot name="secondary"></slot>
        <slot name="tertiary"></slot>
        <slot name="quaternary"></slot>
      </div>
    `;
  }

  /**
   * This method combines the avatar and text templates, structuring the persona component's overall layout.
   */
  protected personaTemplate() {
    return html`
      <div class="persona" part="persona-base">${this.personaAvatarTemplate()} ${this.personaTextTemplate()}</div>
    `;
  }

  protected override render() {
    return this.personaTemplate();
  }

  /**
   * Dynamically generates the appropriate presence icon based on the user's presence status.
   * This method selects an icon to represent the user's current presence status, such as 'available', 'away', 'busy', etc.
   * It also accounts for the 'outOfOffice' property to override the presence icon with an out-of-office icon when this property is true,
   * regardless of the actual presence status.
   */
  protected renderPresenceIcon(presence: string) {
    switch (presence) {
      case 'available':
        return this.outOfOffice ? html`${outOfOfficeIcon}` : html`${availableIcon}`;
      case 'away':
        return this.outOfOffice ? html`${outOfOfficeIcon}` : html`${awayIcon}`;
      case 'blocked':
        return this.outOfOffice ? html`${outOfOfficeIcon}` : html`${blockedIcon}`;
      case 'busy':
        return this.outOfOffice ? html`${outOfOfficeIcon}` : html`${busyIcon}`;
      case 'do-not-disturb':
        return this.outOfOffice ? html`${outOfOfficeIcon}` : html`${doNotDisturbIcon}`;
      case 'offline':
        return this.outOfOffice ? html`${outOfOfficeIcon}` : html`${offlineIcon}`;
      case 'out-of-office':
        return this.outOfOffice ? html`${outOfOfficeIcon}` : html`${outOfOfficeIcon}`;
      default:
        return '';
    }
  }
}

export default FluentPersona;
