// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { CharmElement } from '@charm-ux/core';
import { html } from 'lit/static-html.js';
import { TemplateResult } from 'lit';
import styles from './chain-of-thought-indicator.styles.js';

/**
 * Small animated activity indicator used by chain-of-thought and other components.
 *
 * @tag fui-chain-of-thought-indicator
 * @since 1.0.0
 * @status early-release
 */
export class FluentChainOfThoughtIndicator extends CharmElement {
  public static override baseName = 'chain-of-thought-indicator';
  public static override styles = [...super.styles, styles];

  protected override render(): TemplateResult<1> {
    return html`
      <div class="activity-icon" part="chain-of-thought-indicator" aria-label="Loading" role="status">
        <div class="activity-circle activity-circle-1"></div>
        <div class="activity-circle activity-circle-2"></div>
        <div class="activity-circle activity-circle-3"></div>
        <div class="activity-circle activity-circle-4"></div>
        <div class="activity-circle activity-circle-5"></div>
        <div class="activity-circle activity-circle-6"></div>
      </div>
    ` as unknown as TemplateResult<1>;
  }
}

export default FluentChainOfThoughtIndicator;
