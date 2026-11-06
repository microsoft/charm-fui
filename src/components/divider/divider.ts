// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { property } from 'lit/decorators.js';
import { CoreDivider } from '@charm-ux/core';
import styles from './divider.styles.js';

/**
 * Divider is a horizontal or vertical rule that separates content.
 *
 * @tag fui-divider
 * @since 1.0.0
 * @status early-release
 * @figma https://www.figma.com/design/TQO8qAOcrwU3ig2CTcan0e/Divider?m=auto&t=pOaFkT9zcG6EE7Mk-6
 *
 * @cssproperty --fui-divider-border - The border style of the divider (overrides --divider-border).
 * @cssproperty --divider-border - The border style of the divider.
 * @cssproperty --divider-padding - The padding of the divider.
 * @cssproperty --divider-text-gap - The gap between the divider line and text content.
 * @cssproperty --divider-text-offset - The offset of the text content from center.
 **/

export class FluentDivider extends CoreDivider {
  public static override styles = [...super.styles, styles];

  /** A divider can have one of the preset appearances. When not specified, the divider has its default appearance. */
  @property({ reflect: true }) public appearance: 'strong' | 'brand' | 'subtle' | 'default' = 'default';
}

export default FluentDivider;
