// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { property } from 'lit/decorators.js';
import { html } from 'lit/static-html.js';
import { TemplateResult } from 'lit';
import { CharmElement } from '@charm-ux/core';
import Icon from '../icon/icon.js';
import ChainOfThoughtIndicator from '../chain-of-thought-indicator/chain-of-thought-indicator.js';
import styles from './chain-of-thought-item.styles.js';

/**
 * A chain of thought item represents a single step in a chain of thought sequence.
 * It displays an activity icon, header text, content description, and optionally interstitial text.
 *
 * @tag fui-chain-of-thought-item
 * @since 1.0.0
 * @status early-release
 *
 * @dependency icon
 * @dependency chain-of-thought-indicator
 *
 * @slot header-text - To optionally use instead of the header-text attribute
 * @slot content - To optionally use instead of the content attribute
 * @slot interstitial-text - To optionally use instead of the interstitial-text attribute
 *
 * @csspart item-header-icon - The activity icon
 * @csspart item-header-text - The header text
 * @csspart item-content - The main content/step description
 * @csspart item-interstitial-container - The container for interstitial text
 * @csspart item-interstitial-icon - The search/magnifying glass icon
 * @csspart item-interstitial-text - The interstitial text content
 **/
export class FluentChainOfThoughtItem extends CharmElement {
  public static override styles = [...super.styles, styles];
  public static override baseName = 'chain-of-thought-item';

  /** The header text for this step */
  @property({ attribute: 'header-text', reflect: true })
  public headerText?: string;

  /** The content/step description for this item */
  @property({ reflect: true })
  public content?: string;

  /** Text that will show inside a muted container below the content after a search icon */
  @property({ attribute: 'interstitial-text', reflect: true })
  public interstitialText?: string;

  /** Whether this item is in progress and should display the progress indicator */
  @property({ type: Boolean, reflect: true })
  public active: boolean = false;

  public static override get dependencies(): (typeof CharmElement)[] {
    return [Icon, ChainOfThoughtIndicator];
  }

  protected headerIconTemplate(): TemplateResult<1> {
    return html`
      <span class="item-header-icon" part="item-header-icon">
        ${this.active
          ? html`<${this.scope.tag('chain-of-thought-indicator')}></${this.scope.tag('chain-of-thought-indicator')}>`
          : html`<${this.scope.tag('icon')} class="activity-icon" name="checkmark-circle"></${this.scope.tag('icon')}>`}
      </span>
    ` as TemplateResult<1>;
  }

  protected headerTemplate(): TemplateResult<1> {
    return html`
      <div class="item-header">
        ${this.headerIconTemplate()}
        <span class="item-header-text" part="item-header-text">
          <slot name="header-text">${this.headerText}</slot>
        </span>
      </div>
    ` as TemplateResult<1>;
  }

  protected contentTemplate(): TemplateResult<1> {
    const hasUnslottedContent = Array.from(this.childNodes).some(node => {
      if (node.nodeType === Node.ELEMENT_NODE) {
        return !(node as Element).hasAttribute('slot');
      }
      if (node.nodeType === Node.TEXT_NODE) {
        return (node.textContent ?? '').trim().length > 0;
      }
      return false;
    });

    return html`
      <div class="item-content" part="item-content">
        ${hasUnslottedContent ? html`<slot></slot>` : html`${this.content}`}
      </div>
    ` as TemplateResult<1>;
  }

  protected interstitialTemplate(): TemplateResult<1> {
    return html`
      <div class="item-interstitial-container" part="item-interstitial-container">
        <span class="item-interstitial-icon" part="item-interstitial-icon">
          <${this.scope.tag('icon')} name="search">
          </${this.scope.tag('icon')}>
        </span>
        <span class="item-interstitial-text" part="item-interstitial-text">
          <slot name="interstitial-text">${this.interstitialText}</slot>
        </span>
      </div>
    ` as TemplateResult<1>;
  }

  protected override render(): TemplateResult<1> {
    return html`
      ${this.headerTemplate()} ${this.contentTemplate()}
      ${this.interstitialText || this.querySelector('[slot="interstitial-text"]')
        ? this.interstitialTemplate()
        : html``}
    ` as TemplateResult<1>;
  }
}

export default FluentChainOfThoughtItem;
