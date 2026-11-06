// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { property, query } from 'lit/decorators.js';
import { html } from 'lit/static-html.js';
import { TemplateResult } from 'lit';
import { CharmElement } from '@charm-ux/core';
import Icon from '../icon/icon.js';
import ChainOfThoughtIndicator from '../chain-of-thought-indicator/chain-of-thought-indicator.js';
import styles from './chain-of-thought.styles.js';

/**
 * A chain of thought component that displays a sequence of steps or thoughts.
 * It can be collapsed to show only the current step, or expanded to show all steps.
 *
 * @tag fui-chain-of-thought
 * @since 1.0.0
 * @status early-release
 *
 * @dependency icon
 * @dependency chain-of-thought-indicator
 *
 * @slot - Intended for instances of fui-chain-of-thought-item
 * @slot header-text - To optionally use instead of the header-text attribute
 * @slot current-step - To optionally use instead of the current-step attribute
 *
 * @csspart chain-header - The header row of the collapsed chain
 * @csspart chain-header-icon - The activity icon in the header
 * @csspart chain-header-text - The header text
 * @csspart chain-caret - The caret icon
 * @csspart chain-current-step - The current step description text
 * @csspart chain-expanded-panel - The panel containing chain items when expanded
 *
 * @event expand-change - Triggered when the expanded value changes
 **/
export class FluentChainOfThought extends CharmElement {
  public static override styles = [...super.styles, styles];
  public static override baseName = 'chain-of-thought';

  /** The header text describing the current step or activity */
  @property({ attribute: 'header-text', reflect: true })
  public headerText?: string;

  /** The description of the current step (shown when collapsed) */
  @property({ attribute: 'current-step', reflect: true })
  public currentStep?: string;

  /** Controls whether the chain of thought list is visible */
  @property({ type: Boolean, reflect: true })
  public expanded: boolean = false;

  /** Determines whether the Chain of Thought is currently in progress or finished */
  @property({ attribute: 'progress-state', reflect: true })
  public progressState?: 'loading' | 'finished';

  protected get progressStateValue(): 'loading' | 'finished' {
    return this.progressState ?? 'loading';
  }

  /** The message to announce to screen readers indicating the current progress */
  @property({ attribute: 'progress-message', reflect: true })
  public progressMessage?: string;

  @query('.chain-header')
  protected headerElement?: HTMLElement;

  @query('.expanded-panel')
  protected expandedPanelElement?: HTMLElement;

  public static override get dependencies(): (typeof CharmElement)[] {
    return [Icon, ChainOfThoughtIndicator];
  }

  /** Expand the chain of thought */
  public expand(): void {
    this.expanded = true;
    this.emit('expand-change', { detail: { expanded: true } });
  }

  /** Collapse the chain of thought */
  public collapse(): void {
    this.expanded = false;
    this.emit('expand-change', { detail: { expanded: false } });
  }

  /** Toggle the expanded state */
  public toggle(): void {
    if (this.expanded) {
      this.collapse();
    } else {
      this.expand();
    }
  }

  protected scrollToBottom(): void {
    if (this.expandedPanelElement) {
      // Use requestAnimationFrame to ensure the DOM has updated
      requestAnimationFrame(() => {
        if (this.expandedPanelElement) {
          this.expandedPanelElement.scrollTop = this.expandedPanelElement.scrollHeight;
        }
      });
    }
  }

  protected override firstUpdated(): void {
    super.firstUpdated();

    // Scroll to bottom on initial load if component starts expanded
    if (this.expanded) {
      this.scrollToBottom();
    }
  }

  protected override updated(changedProperties: Map<string, unknown>): void {
    super.updated(changedProperties);

    // Scroll to bottom when expanded changes to true
    if (this.expanded) {
      this.scrollToBottom();
    }
  }

  protected handleSlotChange(): void {
    // Scroll to bottom when new items are added to the slot
    if (this.expanded) {
      this.scrollToBottom();
    }
  }

  protected handleHeaderClick(): void {
    this.toggle();
  }

  protected handleHeaderKeydown(e: KeyboardEvent): void {
    // Handle keyboard interaction for accessibility
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      this.toggle();
    }
  }

  protected headerTextTemplate(): TemplateResult<1> {
    return html`
      <span class="header-text" part="chain-header-text">
        <slot name="header-text">${this.headerText}</slot>
      </span>
    ` as TemplateResult<1>;
  }

  protected headerIconTemplate(): TemplateResult<1> {
    if (this.expanded || this.progressStateValue !== 'loading') {
      return html`` as TemplateResult<1>;
    }

    return html`
      <span class="header-icon" part="chain-header-icon">
        <${this.scope.tag('chain-of-thought-indicator')}></${this.scope.tag('chain-of-thought-indicator')}>
      </span>
    ` as TemplateResult<1>;
  }

  protected caretTemplate(): TemplateResult<1> {
    return html`
      <span class="caret" part="chain-caret">
        <${this.scope.tag('icon')} 
          class="caret-icon" 
          name="chevron-right">
        </${this.scope.tag('icon')}>
      </span>
    ` as TemplateResult<1>;
  }

  protected headerTemplate(): TemplateResult<1> {
    return html`
      <div
        class="chain-header"
        part="chain-header"
        tabindex="0"
        role="button"
        aria-expanded="${this.expanded}"
        aria-label="${this.headerText || 'Chain of thought'}"
        @click="${this.handleHeaderClick}"
        @keydown="${this.handleHeaderKeydown}"
      >
        ${this.headerIconTemplate()} ${this.headerTextTemplate()} ${this.caretTemplate()}
      </div>
    ` as TemplateResult<1>;
  }

  protected currentStepTemplate(): TemplateResult<1> {
    return html`
      <div class="current-step" part="chain-current-step">
        ${this.progressStateValue !== 'finished' ? html`<slot name="current-step">${this.currentStep}</slot>` : html``}
      </div>
    ` as TemplateResult<1>;
  }

  protected expandedPanelTemplate(): TemplateResult<1> {
    return html`
      <div class="expanded-panel" part="chain-expanded-panel">
        <slot @slotchange="${this.handleSlotChange}"></slot>
      </div>
    ` as TemplateResult<1>;
  }

  protected override render(): TemplateResult<1> {
    return html`
      <div aria-live="polite" aria-atomic="true" class="sr-only">${this.progressMessage}</div>
      ${this.headerTemplate()} ${this.currentStepTemplate()} ${this.expandedPanelTemplate()}
    ` as TemplateResult<1>;
  }
}

export default FluentChainOfThought;
