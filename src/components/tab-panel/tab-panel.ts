// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { CoreTabPanel } from '@charm-ux/core';
import styles from './tab-panel.styles.js';

/**
 * Tab panel is a sub element that is used within Tabs. This sub components represents the content which belongs to a certain Tab.
 *
 * @tag fui-tab-panel
 * @since 1.0.0
 * @status early-release
 * @figma https://www.figma.com/design/dK5AnDvvnSTWV9lduQWeDk/TabList?m=auto&t=pOaFkT9zcG6EE7Mk-6
 *
 * @cssproperty --tab-panel-transition - The transition applied to the tab panel.
 **/
export class FluentTabPanel extends CoreTabPanel {
  public static override styles = [...super.styles, styles];
}

export default FluentTabPanel;
