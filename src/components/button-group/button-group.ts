// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { CoreButtonGroup } from '@charm-ux/core';
import styles from './button-group.styles.js';

const BUTTON_GROUP_CHILDREN = ['button-group'];
/**
 * Button groups can be used to group related buttons into sections.
 *
 * @tag fui-button-group
 * @since 1.0.0
 * @status early-release
 *
 * @cssproperty --button-group-divider-color - The color of dividers between buttons in the group.
 **/
export class FluentButtonGroup extends CoreButtonGroup {
  public static override styles = [...super.styles, styles];

  /** all child button group elements including nested children */
  protected get buttonGroups(): FluentButtonGroup[] {
    const buttonGroupChildren = BUTTON_GROUP_CHILDREN.map(tag => this.scope.tagName(tag));
    return this.slottedElements.flatMap(el =>
      buttonGroupChildren.includes(el.tagName.toLowerCase())
        ? [el as FluentButtonGroup]
        : [...el.querySelectorAll<FluentButtonGroup>(buttonGroupChildren.join(','))]
    );
  }
}

export default FluentButtonGroup;
