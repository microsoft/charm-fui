// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { CoreAccordionItem } from '@charm-ux/core';
import styles from './accordion-item.styles.js';

/**
 * An accordion item is a single selectable item in an accordion. It is used to create a collapsible section of content.
 *
 * @tag fui-accordion-item
 * @since 1.0.0
 * @status early-release
 * @figma https://www.figma.com/design/7X3Tgd3fTurii3FACrfhzo/Accordion?m=auto
 *
 * @dependency icon
 *
 * @cssproperty --accordion-item-disabled-fg-color - The foreground color when the accordion item is disabled.
 * @cssproperty --accordion-item-fg-color - The foreground color of the accordion item.
 * @cssproperty --accordion-item-focus-border-color - The border color when the accordion item is focused.
 * @cssproperty --accordion-item-icon-down-start-transform - The transform applied to the expand/collapse icon.
 **/
export class FluentAccordionItem extends CoreAccordionItem {
  public static override styles = [...super.styles, styles];
}

export default FluentAccordionItem;
