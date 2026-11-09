// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { CharmElement, CoreRadio } from '@charm-ux/core';
import FluentIcon from '../icon/icon.js';
import styles from './radio.styles.js';

/**
 * Radio is a component that allows users to select a single option from a list of options and is designed to be used in a Radio Group.
 *
 * @tag fui-radio
 * @since 1.0.0
 * @status early-release
 * @figma https://www.figma.com/design/4XWsJrlpEcuEpUnZbtoIBU/Radio?m=auto&t=pOaFkT9zcG6EE7Mk-6
 *
 * @dependency icon
 *
 * @cssproperty --radio-active-border-color-checked - The border color when checked and active.
 * @cssproperty --radio-active-border-color-unchecked - The border color when unchecked and active.
 * @cssproperty --radio-bg-color - The background color of the radio indicator.
 * @cssproperty --radio-border-color - The border color of the radio control.
 * @cssproperty --radio-checked-border-color - The border color when checked.
 * @cssproperty --radio-control-size - The size of the radio control.
 * @cssproperty --radio-disabled-bg-color - The background color when disabled.
 * @cssproperty --radio-disabled-border-color - The border color when disabled.
 * @cssproperty --radio-hover-bg-color - The background color when hovered.
 * @cssproperty --radio-hover-border-color-checked - The border color when checked and hovered.
 * @cssproperty --radio-hover-border-color-unchecked - The border color when unchecked and hovered.
 * @cssproperty --radio-indicator-size - The size of the radio indicator dot.
 * @cssproperty --radio-label-active-fg-color - The label foreground color when active.
 * @cssproperty --radio-label-checked-fg-color - The label foreground color when checked.
 * @cssproperty --radio-label-checked-hover-fg-color - The label foreground color when checked and hovered.
 * @cssproperty --radio-label-disabled-color - The label color when disabled.
 * @cssproperty --radio-label-unchecked-hover-fg-color - The label foreground color when unchecked and hovered.
 **/

export class FluentRadio extends CoreRadio {
  public static override styles = [...super.styles, styles];

  public static override get dependencies(): (typeof CharmElement)[] {
    return [FluentIcon];
  }
}

export default FluentRadio;
