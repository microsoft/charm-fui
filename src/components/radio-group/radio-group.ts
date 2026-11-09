// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { CharmElement, CoreRadioGroup } from '@charm-ux/core';
import FluentIcon from '../icon/icon.js';
import styles from './radio-group.styles.js';
/**
 * A radio group is a set of radio buttons, which can have no more than one button selected at a time.
 *
 * @tag fui-radio-group
 * @since 1.0.0
 * @status early-release
 * @figma https://www.figma.com/design/4XWsJrlpEcuEpUnZbtoIBU/Radio?m=auto&t=pOaFkT9zcG6EE7Mk-6
 *
 * @dependency icon
 *
 * @cssproperty --radio-group-radio-gap - The gap between radio buttons in the group.
 **/

export class FluentRadioGroup extends CoreRadioGroup {
  public static override styles = [...super.styles, styles];

  public static override get dependencies(): (typeof CharmElement)[] {
    return [FluentIcon];
  }
}

export default FluentRadioGroup;
