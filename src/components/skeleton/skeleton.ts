// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { CoreSkeleton } from '@charm-ux/core';
import { property } from 'lit/decorators.js';
import styles from './skeleton.styles.js';

/**
 * The Skeleton component is a temporary animation placeholder for when a service call takes time to return data and we don't want to block rendering the rest of the UI.
 *
 * @tag fui-skeleton
 * @since 1.0.0
 * @status early-release
 * @figma https://www.figma.com/design/RM9ovqZPrrxId3xj3Qyrln/Skeleton?m=auto&t=pOaFkT9zcG6EE7Mk-6
 *
 * @cssproperty --skeleton-bg-color - The background color of the skeleton.
 * @cssproperty --skeleton-sheen-color - The color of the skeleton sheen effect.
 **/
export class FluentSkeleton extends CoreSkeleton {
  public static override styles = [...super.styles, styles];

  /** The appearance of the skeleton. */
  @property({ type: String, reflect: true })
  public appearance?: 'opaque' | 'translucent';

  /** The animation type of the skeleton. */
  @property({ type: String, reflect: true })
  public override animation?: 'wave' | 'pulse' = 'wave';
}

export default FluentSkeleton;
