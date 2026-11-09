// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { property } from 'lit/decorators.js';
import { CharmElement, CoreInput } from '@charm-ux/core';
import FluentIcon from '../icon/icon.js';
import styles from './input.styles.js';

/**
 * Input allows the user to enter and edit text.
 *
 * @tag fui-input
 * @since 1.0.0
 * @status early-release
 * @figma https://www.figma.com/design/TvHmWjZYxwtI9Tz6v5BT7E/Input?m=auto&t=pOaFkT9zcG6EE7Mk-6
 *
 * @cssproperty --input-focus-border-bottom-width - The width of the border bottom when the input is focused.
 * @cssproperty --input-border-bottom-radius - The border radius of the bottom corners of the input.
 *
 * @dependency icon
 */
export class FluentInput extends CoreInput {
  public static override styles = [...super.styles, styles];

  /** Controls the size of the input. */
  @property({ reflect: true })
  public size: 'small' | 'medium' | 'large' = 'medium';

  /** Controls the appearance of the input. */
  @property({ reflect: true })
  public appearance: 'outline' | 'underline' | 'filled-lighter' | 'filled-darker' = 'outline';

  public static override get dependencies(): (typeof CharmElement)[] {
    return [FluentIcon];
  }
}

export default FluentInput;
