// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { html } from 'lit/static-html.js';
import CharmElement from '@charm-ux/core/dist/base/charm-element/charm-element.js';
import styles from './nav-heading.styles.js';

/**
 * Represents a heading within a side navigation.
 *
 * @tag fui-nav-heading
 * @since 1.0.0
 * @status early-release
 *
 * @slot - Utilized for specifying the nav heading.
 *
 * @csspart nav-heading-label - The label element of the nav heading.
 *
 * @cssproperty --nav-heading-color - The color of the nav heading.
 * @cssproperty --nav-heading-font-size - The font size of the nav heading.
 * @cssproperty --nav-heading-font-weight - The font weight of the nav heading.
 * @cssproperty --nav-heading-line-height - The line height of the nav heading.
 **/

export class FluentNavHeading extends CharmElement {
  public static override styles = [...super.styles, styles];
  public static override baseName = 'nav-heading';

  public override connectedCallback(): void {
    super.connectedCallback();
    this.setAttribute('role', 'listitem');
  }

  /** The template for rendering the component content */
  protected navHeadingTemplate() {
    return html`
      <h3 class="label" part="nav-heading-label">
        <slot></slot>
      </h3>
    `;
  }

  protected override render() {
    return this.navHeadingTemplate();
  }
}

export default FluentNavHeading;
