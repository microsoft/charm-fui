// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { CharmElement, CoreTextArea } from '@charm-ux/core';
import { property } from 'lit/decorators.js';
import FluentIcon from '../icon/icon.js';
import styles from './text-area.styles.js';

/**
 * Textarea allows the user to enter and edit multiline text.
 *
 * @tag fui-text-area
 * @since 1.0.0
 * @status early-release
 * @figma https://www.figma.com/design/UVQP1vcIzaqavjxbDMXSA4/Textarea?m=auto&t=pOaFkT9zcG6EE7Mk-6
 *
 * @dependency icon
 *
 * @cssproperty --text-area-min-height - The minimum height of the text area.
 * @cssproperty --text-area-max-height - The maximum height of the text area.
 **/
export class FluentTextArea extends CoreTextArea {
  public static override styles = [...super.styles, styles];

  /** The `appearance` prop can change how the text area is filled */
  @property({ reflect: true }) public appearance: 'outline' | 'filled-darker' | 'filled-lighter' = 'outline';

  /** Controls the size of the text area. */
  @property({ reflect: true }) public size?: 'small' | 'medium' | 'large';

  public constructor() {
    super();
    this.rows = 2;
  }

  public static override get dependencies(): (typeof CharmElement)[] {
    return [FluentIcon];
  }
}

export default FluentTextArea;
