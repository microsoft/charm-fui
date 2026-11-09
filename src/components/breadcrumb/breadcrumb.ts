// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { property, queryAssignedElements } from 'lit/decorators.js';
import { CharmElement, CoreBreadcrumb } from '@charm-ux/core';
import { FluentBreadcrumbItem } from '../breadcrumb-item/index.js';
import { FluentIcon } from '../icon/icon.js';

/**
 * Breadcrumbs should be used as a navigational aid in your app or site. They indicate the current page’s location within a hierarchy and help the user understand where they are in relation to the rest of that hierarchy.
 *
 * @tag fui-breadcrumb
 * @since 1.0.0
 * @status early-release
 * @figma https://www.figma.com/design/kFS0a9HlhSRCtSUuZK2g4v/Breadcrumb?m=auto&t=pOaFkT9zcG6EE7Mk-6
 *
 * @dependency icon
 **/
export class FluentBreadcrumb extends CoreBreadcrumb {
  /** The size of the breadcrumb. */
  @property({ reflect: true }) public size?: 'small' | 'medium' | 'large';

  @queryAssignedElements()
  protected override slottedNodes!: Array<FluentBreadcrumbItem>;

  public static override get dependencies(): (typeof CharmElement)[] {
    return [FluentIcon];
  }

  public override firstUpdated(): void {
    super.firstUpdated();
    this.handleSizeChange();
  }

  /** Handles the change of the `size` property. */
  protected handleSizeChange() {
    this.slottedNodes.forEach((item: FluentBreadcrumbItem) => {
      item.size = this.size;
    });
  }

  protected override willUpdate(changedProperties: Map<string | number | symbol, unknown>) {
    super.willUpdate(changedProperties);
    if (changedProperties.has('size')) {
      this.handleSizeChange();
    }
  }
}

export default FluentBreadcrumb;
