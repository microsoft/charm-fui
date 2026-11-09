// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { CharmElement, CoreCheckbox } from '@charm-ux/core';
import { property } from 'lit/decorators.js';
import FluentIcon from '../icon/icon.js';
import styles from './checkbox.styles.js';

export type CheckboxShape = 'square' | 'circular';
export type CheckboxSize = 'medium' | 'large';

/**
 * Checkboxes give people a way to select one or more items from a group, or switch between two mutually exclusive options (checked or unchecked).
 *
 * @tag fui-checkbox
 * @since 1.0.0
 * @status early-release
 * @figma https://www.figma.com/design/1a1hBVizk7aLH76IvrnPFs/Checkbox?m=auto
 *
 * @dependency icon
 *
 * @cssproperty --checkbox-active-bg-color-checked - The background color when checked and active.
 * @cssproperty --checkbox-active-border-color-checked - The border color when checked and active.
 * @cssproperty --checkbox-active-border-color-unchecked - The border color when unchecked and active.
 * @cssproperty --checkbox-active-fg-color - The foreground color when active.
 * @cssproperty --checkbox-bg-color - The background color of the checkbox.
 * @cssproperty --checkbox-bg-color-checked - The background color when checked.
 * @cssproperty --checkbox-border-color-checked - The border color when checked.
 * @cssproperty --checkbox-border-radius - The border radius of the checkbox.
 * @cssproperty --checkbox-disabled-border-color - The border color when disabled.
 * @cssproperty --checkbox-disabled-fg-color - The foreground color when disabled.
 * @cssproperty --checkbox-fg-color - The foreground color of the checkbox.
 * @cssproperty --checkbox-fg-color-checked - The foreground color when checked.
 * @cssproperty --checkbox-hover-bg-color-checked - The background color when checked and hovered.
 * @cssproperty --checkbox-hover-border-color-checked - The border color when checked and hovered.
 * @cssproperty --checkbox-hover-border-color-unchecked - The border color when unchecked and hovered.
 * @cssproperty --checkbox-hover-fg-color - The foreground color when hovered.
 * @cssproperty --checkbox-icon-size - The size of the checkbox icon.
 * @cssproperty --checkbox-size - The size of the checkbox control.
 **/
export class FluentCheckbox extends CoreCheckbox {
  public static override styles = [...super.styles, styles];

  /** The size of the checkbox. */
  @property({ reflect: true }) public size: CheckboxSize = 'medium';

  /** The shape of the checkbox. */
  @property({ reflect: true }) public shape: CheckboxShape = 'square';

  public static override get dependencies(): (typeof CharmElement)[] {
    return [FluentIcon];
  }
}

export default FluentCheckbox;
