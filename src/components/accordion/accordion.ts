// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { property } from 'lit/decorators.js';
import { CoreAccordion } from '@charm-ux/core';
import styles from './accordion.styles.js';

/**
 * An accordion allows users to toggle the display of content by expanding or collapsing sections.
 *
 * @tag fui-accordion
 * @since 1.0.0
 * @status early-release
 * @figma https://www.figma.com/design/7X3Tgd3fTurii3FACrfhzo/Accordion?m=auto
 **/

export class FluentAccordion extends CoreAccordion {
  public static override styles = [...super.styles, styles];

  /**
   * Sets the size of the accordion and accepts predefined size values.
   * It reflects its value to the attribute for styling purposes. The available sizes are:
   * - 'small': Sets the accordion to a small size.
   * - 'medium': Sets the accordion to a medium size. This is the default size.
   * - 'large': Sets the accordion to a large size.
   * - 'extra-large': Sets the accordion to an extra-large size.
   */
  @property({ reflect: true })
  public size?: 'small' | 'medium' | 'large' | 'extra-large';
}

export default FluentAccordion;
