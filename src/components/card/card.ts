// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { CoreCard } from '@charm-ux/core';
import { property } from 'lit/decorators.js';
import { html } from 'lit';
import styles from './card.styles.js';

/**
 *
 * A card is a container that holds information and actions related to a single concept or object, like a document or a contact.
 *
 * @tag fui-card
 * @since 1.0.0
 * @status early-release
 * @figma https://www.figma.com/design/GvIcCw0tWaJVDSWD4f1OIW/Fluent-2-web?node-id=1011-48412&t=L7fFJ88gNbFkJpqO-0
 *
 * @slot media-start - Utilized for specifying the media content at the start of the card.
 *
 * @cssproperty --card-bg-color - The background color of the card.
 * @cssproperty --card-border-radius - The border radius of the card.
 * @cssproperty --card-box-shadow - The box shadow of the card.
 * @cssproperty --card-content-gap - The gap between content sections in the card.
 * @cssproperty --card-heading-size - The font size of the card heading.
 * @cssproperty --card-heading-weight - The font weight of the card heading.
 * @cssproperty --card-padding - The padding of the card.
 * @cssproperty --card-subheading-size - The font size of the card subheading.
 **/
export class FluentCard extends CoreCard {
  public static override styles = [...super.styles, styles];

  /**
   * The appearance property defines the visual style of the component.
   */
  @property({ reflect: true })
  public appearance?: 'filled' | 'filled-alternative' | 'outline' | 'subtle';

  /**
   * The size property defines the size of the card.
   */
  @property({ reflect: true })
  public size?: 'small' | 'medium' | 'large';

  /**
   * In this override, a new slot named 'media-slot' has been added to allow for the insertion of content at the start of the card.
   */
  protected override mediaTemplate() {
    return html`<div ?hidden=${!this.hasSlotController.hasNamedSlot('media')} class="card-media" part="card-media">
      <slot name="media-start"></slot>
      <slot name="media"></slot>
    </div>`;
  }
}

export default FluentCard;
