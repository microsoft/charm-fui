// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { CoreButtonGroupOverflow } from '@charm-ux/core';
import styles from './button-group-overflow.styles.js';

/**
 * Allows multiple button groups to be nested within a parent button group.
 *
 * @tag fui-button-group-overflow
 * @since 1.0.0
 * @status early-release
 **/
export class FluentButtonGroupOverflow extends CoreButtonGroupOverflow {
  public static override styles = [...super.styles, styles];
}

export default FluentButtonGroupOverflow;
