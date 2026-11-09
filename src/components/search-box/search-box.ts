// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { html } from 'lit/static-html.js';
import { TemplateResult } from 'lit';
import { CharmElement } from '@charm-ux/core';
import { FluentInput } from '../input/input.js';
import { FluentIcon } from '../icon/icon.js';
import styles from './search-box.styles.js';

/**
 * The SearchBox component allows the users to access information with ease, providing flexibility and the ability to clear and filter the search.
 *
 * @tag fui-search-box
 * @since 1.0.0
 * @status early-release
 *
 * @slot start - Content to be placed at the start of the search box
 * @slot end - Content to be placed at the end of the search box
 *
 * @event clear - Dispatched when the clear button is clicked
 * @event search - Dispatched when the enter key is pressed
 *
 * @csspart search-box-start - The start slot container
 * @csspart search-box-icon - The search icon
 * @csspart search-box-end - The end slot container
 * @csspart search-box-clear-control - The clear button
 * @csspart search-box-dismiss-icon - The dismiss icon
 *
 **/
export class FluentSearchBox extends FluentInput {
  public static override styles = [...super.styles, styles];
  public static override baseName = 'search-box';

  public constructor() {
    super();
    this.type = 'search';
  }

  public static override get dependencies(): (typeof CharmElement)[] {
    return [FluentIcon];
  }

  /*
   * Generate the icon template
   */
  protected iconTemplate() {
    return html`
      <span class="start" part="search-box-start">
        <slot name="start">
          <${this.scope.tag('icon')}
            class="search-icon"
            part="search-box-icon"
            name="search">
          </${this.scope.tag('icon')}>
        </slot>
      </span>
    `;
  }

  /*
   * Override the inputStartTemplate to include the search icon
   */
  protected override inputStartTemplate(): TemplateResult<1> {
    return html`${this.iconTemplate()}` as TemplateResult<1>;
  }

  /*
   * Generate the clear button template
   */
  protected clearControlTemplate() {
    return html`
      <button 
        class="clear-control" 
        part="search-box-clear-control" 
        type="button" 
        @click=${this.handleClearInput}
        tabindex="-1">
        <${this.scope.tag('icon')} 
          class="dismiss-icon" 
          part="search-box-dismiss-icon" 
          name="dismiss">
        </${this.scope.tag('icon')}>
      </button>
    `;
  }

  /*
   * Override the inputEndTemplate to include the clear button
   */
  protected override inputEndTemplate(): TemplateResult<1> {
    return html`
      <div class="end-container" part="search-box-end">
        <span class="end" part="search-box-end">
          <slot name="end"></slot>
        </span>
        ${this.clearControlTemplate()}
      </div>
    ` as TemplateResult<1>;
  }

  /*
   * Handle the clear button click event
   */
  protected handleClearInput() {
    this.value = '';
    this.input!.value = '';
    this.emit('clear');
    this.emitSearchEvent();
  }

  /*
   * Handle the enter key event
   */
  protected override handleEnterKey(event: KeyboardEvent) {
    super.handleEnterKey(event);
    this.emitSearchEvent();
  }

  /*
   * Emit the search event
   */
  protected emitSearchEvent() {
    this.emit('search');
  }
}

export default FluentSearchBox;
