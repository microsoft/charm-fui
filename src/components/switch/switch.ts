// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { CharmElement, CoreSwitch } from '@charm-ux/core';
import FluentIcon from '../icon/icon.js';
import styles from './switch.styles.js';

/**
 * Switch mimics a physical switch that can be turned on or off.
 *
 * @tag fui-switch
 * @since 1.0.0
 * @status early-release
 * @figma https://www.figma.com/design/TPQVDN5cxYBqkP9urETsCp/Switch?m=auto&t=pOaFkT9zcG6EE7Mk-6
 *
 * @dependency icon
 *
 * @cssproperty --switch-control-active-border-color - The control border color when active.
 * @cssproperty --switch-control-bg-color - The background color of the switch control.
 * @cssproperty --switch-control-border-color - The border color of the switch control.
 * @cssproperty --switch-control-checked-active-bg-color - The control background color when checked and active.
 * @cssproperty --switch-control-checked-bg-color - The control background color when checked.
 * @cssproperty --switch-control-checked-border-color - The control border color when checked.
 * @cssproperty --switch-control-checked-hover-bg-color - The control background color when checked and hovered.
 * @cssproperty --switch-control-checked-hover-border-color - The control border color when checked and hovered.
 * @cssproperty --switch-control-hover-border-color - The control border color when hovered.
 * @cssproperty --switch-control-transition - The transition applied to the switch control.
 * @cssproperty --switch-height - The height of the switch.
 * @cssproperty --switch-thumb-active-bg-color - The thumb background color when active.
 * @cssproperty --switch-thumb-bg-color - The background color of the switch thumb.
 * @cssproperty --switch-thumb-checked-active-bg-color - The thumb background color when checked and active.
 * @cssproperty --switch-thumb-checked-bg-color - The thumb background color when checked.
 * @cssproperty --switch-thumb-checked-hover-bg-color - The thumb background color when checked and hovered.
 * @cssproperty --switch-thumb-hover-bg-color - The thumb background color when hovered.
 * @cssproperty --switch-thumb-size - The size of the switch thumb.
 * @cssproperty --switch-thumb-transition - The transition applied to the switch thumb.
 * @cssproperty --switch-transition-duration - The duration of switch transitions.
 * @cssproperty --switch-transition-function - The timing function for switch transitions.
 **/

export class FluentSwitch extends CoreSwitch {
  public static override styles = [...super.styles, styles];

  public static override get dependencies(): (typeof CharmElement)[] {
    return [FluentIcon];
  }
}

export default FluentSwitch;
