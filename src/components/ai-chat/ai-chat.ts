// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { html } from 'lit/static-html.js';
import { DirectiveResult } from 'lit/directive.js';
import CharmElement from '@charm-ux/core/dist/base/charm-element/charm-element.js';
import { property, query, queryAsync, state } from 'lit/decorators.js';
import { ifDefined } from 'lit/directives/if-defined.js';
import { when } from 'lit/directives/when.js';
import { repeat } from 'lit/directives/repeat.js';
import { unsafeHTML, UnsafeHTMLDirective } from 'lit/directives/unsafe-html.js';
import { classMap } from 'lit/directives/class-map.js';
import { marked } from 'marked';
import Button from '../button/button.js';
import ProgressBar from '../progress-bar/progress-bar.js';
import PopOver from '../pop-over/pop-over.js';
import Icon from '../icon/icon.js';
import Divider from '../divider/divider.js';
import Tooltip from '../tooltip/tooltip.js';
import FeedbackButtons from '../feedback-buttons/feedback-buttons.js';
import styles from './ai-chat.styles.js';

export interface AiChatResponse {
  value?: string;
  hideFeedback?: boolean;
  hideAiDisclaimer?: boolean;
  hideHeader?: boolean;
  actions?: Action[] | null;
  references?: AiChatReference[];
  suggestions?: string[];
  count?: number;
}

export interface AiChatReference {
  excerpt?: string;
  graphicURL?: string;
  linkText?: string;
  linkURL?: string;
  name?: string;
  primaryText?: string;
  secondaryText?: string;
  tertiaryText?: string;
  title: string;
}

export interface AiChatInput {
  value: string;
  promptId?: string;
  isSuggestion?: boolean;
}

export interface AiChatFeedback {
  value: string;
  promptId: string;
}

export interface AiChatPrompt {
  id: string;
  timestamp: string;
  response: AiChatResponse;
}

export interface AiChatResponseUpdate {
  id: string;
  response: AiChatResponse;
}

export interface Action {
  id?: number;
  data?: string;
  content?: string;
  promptId?: string;
}

/**
 * The AI Chat component is a chat window that allows users to ask questions and receive responses. It can be used with any backend service that can provide responses to user input.
 *
 * @tag fui-ai-chat
 * @since 1.0.0
 * @status early-release
 * @figma https://www.figma.com/files/588096576863690753/project/213878146?fuid=1193335298406340806
 *
 * @dependency button
 * @dependency divider
 * @dependency feedback-buttons
 * @dependency icon
 * @dependency overflow
 * @dependency pop-over
 * @dependency progress-bar
 *
 * @slot ai-message - A slot use to add rich content to a response in place of the default AI disclaimer.
 * @slot input-footer-actions - The actions button in the input footer.
 * @slot loading-content - Content that is displayed while loading.
 * @slot loading-progress-text - Content of loading progress text.
 * @slot [promptId]-body - A dynamic slot use to add rich content to a response body in place of a response `value`.
 * @slot [promptId]-feedback - A dynamic slot use to add rich content to a response in place of the default feedback control.
 * @slot [promptId]-response-count-message - A dynamic slot for adding your own content for the response count.
 * @slot [promptId]-response-footer - A dynamic slot for adding additional content at the end of the response.
 *
 * @event ai-chat-cancel - Emitted when the user clicks on the stop generation button.
 * @event ai-chat-prompt-guide - Emitted when the user clicks the prompt guide button.
 * @event ai-chat-regenerate - Emitted when the user clicks on the regenerate button.
 * @event {Action} ai-chat-action - Emitted when the user clicks on an actionable insight.
 * @event {AiChatFeedback} ai-chat-feedback - Emitted when the user clicks on feedback options.
 * @event {AiChatInput} ai-chat-input - Emitted when the user submits a question or request.
 *
 **/

export class FluentAiChat extends CharmElement {
  public static override styles = [...super.styles, styles];
  public static override baseName = 'ai-chat';

  /** The label used by assistive technologies for the input field. */
  @property()
  public inputLabel: string = 'Ask a question or request info';

  /** The label used by assistive technologies. */
  @property()
  public label: string = 'AI Chat Window';

  /** The label of the send icon in the input used by assistive technologies. */
  @property({ attribute: 'send-icon-label' })
  public sendIconLabel: string = 'send';

  /** The label of the citation button with a number in it used by assistive technologies. */
  @property({ attribute: 'citation-label' })
  public citationLabel: string = 'citation';

  /** The label for the AI Chat messages for assistive technologies before reading the content of the message. */
  @property({ attribute: 'message-label' })
  public messageLabel: string = 'AI Chat says';

  /** The label for the suggestions for assistive technologies before reading the content of the suggestions. */
  @property({ attribute: 'suggestions-label' })
  public suggestionsLabel: string = 'Suggested responses';

  /** The default progress text in loading. */
  @property({ attribute: 'loading-label' })
  public loadingLabel: string = 'Looking for references...';

  /** The label of the stop generation button in the loading state. */
  @property({ attribute: 'loading-stop-generation-button-label' })
  public stopGenerationButtonLabel: string = 'Stop generating';

  /** The label of the regeneration button after the loading state. */
  @property({ attribute: 'regenerate-button-label' })
  public RegenerateButtonLabel: string = 'Regenerate';

  /** The placeholder text for the input. */
  @property()
  public placeholder: string = 'Ask a question or request info';

  /** The placeholder text for the input. */
  @property({ attribute: false })
  public suggestions?: string[];

  /** The maximum number of characters allowed for the input. */
  @property({ type: Number })
  public maxlength?: number;

  /** The error message of the input. */
  @property({ attribute: 'error-message' })
  public errorMessage?: string;

  /** The maximum number of responses in the conversation. */
  @property({ attribute: 'max-response-count', type: Number })
  public maxResponseCount?: number;

  /** The number of remaining responses in the conversation before the reponse count start showing. */
  @property({ attribute: 'hide-response-count-until-remaining', type: Number })
  public hideResponseCountUntilRemaining?: number;

  /** Disables the input and submission button so that users are not able to add input to the chat window. */
  @property({ type: Boolean, attribute: 'disable-input' })
  public disableInput?: boolean;

  /** Save the in sessionStorage and restore it when the component is reloaded. */
  @property({ type: Boolean, attribute: 'save-transcript' })
  public saveTranscript?: boolean;

  /** Hides empty state. */
  @property({ type: Boolean, attribute: 'hide-stop-generation-button', reflect: true })
  public hideStopGenerationButton?: boolean;

  /** Show the prompt guide button. This will also hide the refresh button. */
  @property({ type: Boolean, attribute: 'prompt-guide' })
  public promptGuide?: boolean;

  /** Allows user to type in input when the input length is longer than the maxlength. */
  @property({ type: Boolean, attribute: 'allow-input-over-maxlength' })
  public allowInputOverMaxlength?: boolean;

  /** The heading in the response chat. */
  @property()
  public heading?: string;

  @state()
  protected _transcript: AiChatPrompt[] = [];

  @state()
  protected _responseCount: number = 0;

  @state()
  protected _inputCount: number = 0;

  @state()
  protected _loading: boolean = false;

  @state()
  protected loadingFromTranscript: boolean = false;

  @state()
  protected inputLength: number = 0;

  @state()
  protected isSendHovered?: boolean;

  @state()
  protected afterLoad: boolean = false;

  @state()
  protected customResponseHeadingIcon: string = '';

  @query('.form-input')
  protected input!: HTMLInputElement;

  @queryAsync('.content')
  protected content!: Promise<HTMLDivElement>;

  public constructor() {
    super();
    marked.use();
  }

  public static override get dependencies(): (typeof CharmElement)[] {
    return [Button, ProgressBar, PopOver, Icon, Divider, Tooltip, FeedbackButtons];
  }

  /** Enables the loading state of the component. */
  @property({ type: Boolean, reflect: true })
  public get loading(): boolean {
    return this._loading;
  }

  /** A record of the conversation. */
  @property({ attribute: false })
  public get transcript(): AiChatPrompt[] {
    return this._transcript;
  }

  /** The number of responses that have occurred in this conversation. */
  @property({ attribute: false })
  public get responseCount(): number {
    return this._responseCount;
  }

  /** The number of user inputs that have occurred in this conversation. */
  @property({ attribute: false })
  public get inputCount(): number {
    return this._inputCount;
  }

  public set loading(value: boolean) {
    /*
     * This must wait for the component to update before going into the loading state.
     * Otherwise, the new message gets cut off if the user adds an input and it is immediately put in a loading state.
     */
    this.updateComplete.then(() => {
      this._loading = value;
      if (value) {
        this.afterLoad = value;
      }
    });
  }

  public set transcript(value: AiChatPrompt[]) {
    this._transcript = value || [];
    this.setPromptsFromTranscript();
  }

  public override connectedCallback(): void {
    super.connectedCallback();
    if (this.saveTranscript) {
      this.loadConversationData();
    }
  }

  /** Adds a response to display for a given user's input. */
  public addResponse(response: AiChatResponse) {
    this.handleResponse(response);
  }

  /** Updates the information for a specified response */
  public updateResponse(response: AiChatResponseUpdate) {
    this.handleUpdate(response);
  }

  /** Adds a input to display. */
  public addInput(input: AiChatInput) {
    this.addInputToChat(input.value, input.isSuggestion, undefined);
  }

  /** Resets the input field. */
  public resetInput() {
    this.input.value = '';
    this.input.style.height = 'auto';
    this.inputLength = 0;
  }

  /** Adds input text without submitting it and sets the focus on the chat input. */
  public addText(text: string) {
    this.input.value = text;
    this.handleInput();
    this.input.setSelectionRange(text.length, text.length);
    this.input.focus();
  }

  /** Sets the display of prompts based on transcript */
  protected async setPromptsFromTranscript() {
    this.loadingFromTranscript = true;
    this._responseCount = 0;
    this._inputCount = 0;

    for (const prompt of this._transcript) {
      if (prompt.id.startsWith('input')) {
        await this.addInputToChat(prompt.response.value || '', false, prompt.timestamp);
      } else {
        this.addResponse(prompt.response);
      }
    }

    // update storage even if transcript is empty
    if (this.saveTranscript && !this._transcript.length) {
      this.saveConversationData();
    }

    this.loadingFromTranscript = false;
  }

  /** Handles the submission of an input */
  protected handleSubmit(e: Event) {
    e.preventDefault();
    if (this._loading || this.disableInput) {
      return;
    }

    const value = this.input.value;
    if (!value) {
      return;
    }

    this.resetInput();
    this.addInputToChat(value);
  }

  /** Adds an input to chat. */
  protected async addInputToChat(value: string, isSuggestion = false, timestamp?: string) {
    if (!value) {
      return;
    }

    this._inputCount++;
    const promptId = `input-${this._inputCount}`;

    const suggestions = this.shadowRoot?.querySelectorAll('.suggestion');
    suggestions?.forEach(suggestion => {
      suggestion.classList.add('suggestion-exit'); // Trigger exit animation
      setTimeout(() => {
        this.suggestions = [];
      }, 250); // Match duration of the slideDown animation
    });

    this.addPromptToTranscript(promptId, { value }, timestamp);

    if (!this.loadingFromTranscript) {
      const eventPayload: AiChatInput = {
        value,
        promptId,
        isSuggestion,
      };

      this.emit('ai-chat-input', {
        detail: eventPayload,
      });

      this.afterLoad = false;
    }

    await this.updateComplete;
    const chatContent = await this.content;
    chatContent.scrollTop = chatContent.scrollHeight;
  }

  /** Handles the change of the value of the feedback-buttons. */
  protected handleFeedbackButtonsChange(e: CustomEvent) {
    const el = e.target as HTMLInputElement;
    const value = el.value;
    const eventPayload: AiChatFeedback = {
      value,
      promptId: el.dataset.response as string,
    };

    this.emit('ai-chat-feedback', {
      detail: eventPayload,
    });
  }

  /** Handles the click of the loading button. */
  protected handleLoadingButtonClick() {
    this.emit('ai-chat-cancel');
  }

  /** Handles the click of the regenerate button. */
  protected handleRegenerateButtonClick() {
    this.emit('ai-chat-regenerate');
  }

  /** Handles input. */
  protected handleInput() {
    this.input.style.height = this.input.scrollHeight + 'px';
    this.inputLength = this.input.value.length;
  }

  /** Handles response. */
  protected handleResponse(response: AiChatResponse) {
    this._responseCount++;
    const responseId = `response-${this._responseCount}`;
    this.addPromptToTranscript(responseId, response);
    this.updateResponseUI(response.suggestions);
    this.saveConversationData();
  }

  /** Updates the UI of a response. */
  protected updateResponseUI(suggestions: string[] = []) {
    this.suggestions = suggestions;

    this.updateComplete.then(async () => {
      const chatContent = await this.content;
      chatContent.scrollTop = chatContent.scrollHeight;
    });
  }

  /** Handles the update of a response. */
  protected handleUpdate(response: AiChatResponseUpdate) {
    const prompt = this._transcript.find(prompt => prompt.id === response.id);
    if (!prompt) {
      return;
    }

    prompt.response = { ...prompt.response, ...response.response };
    this.requestUpdate();
    this.updateResponseUI(response.response.suggestions);
  }

  /** Handles the click of a citation button. */
  protected getResponseBody(promptId: string, response: AiChatResponse) {
    let value = response.value || '';
    if (response.references?.length) {
      response.references.forEach((_, index) => {
        const refNumber = index + 1;
        const citationId = `${promptId}-ref-${refNumber}`;
        value = value.replace(new RegExp(`\\[\\^${refNumber}\\]`, 'g'), () => {
          return `<button 
            class="citation"
            part="ai-chat-citation"
            id="citation-${citationId}"
            aria-label=${this.citationLabel}
            data-response="${promptId}" 
            data-ref="${citationId}"
            aria-controls="${citationId}"
            aria-expanded="false"
            slot="anchor"
          >
          ${refNumber}
        </button>`;
        });
      });
    }
    return this.markdownToHTML(value);
  }

  /** Transform a markdown to html format. */
  protected markdownToHTML(value: string): DirectiveResult<typeof UnsafeHTMLDirective> {
    return unsafeHTML(marked.parse(value) as string);
  }

  /** Handles clicking on actionable insights. */
  protected handleActionClick(detail: Action) {
    this.emit('ai-chat-action', { detail });
  }

  /** Handles the change of the actionable insights slot. */
  protected handleActionsSlotChange(e: Event, hasActionsProp: boolean) {
    const slot = e.target as HTMLSlotElement;
    const assignedNodes = slot.assignedNodes({ flatten: true });
    slot.parentElement?.toggleAttribute('hidden', !assignedNodes?.length && !hasActionsProp);
  }

  /** Handles clicking on a suggestion. */
  protected handleSuggestionClick(e: MouseEvent) {
    const target = e.target as HTMLElement;
    const suggestion = target.textContent || '';
    this.addInputToChat(suggestion, true);
  }

  /** Handles clicking on the prompt guide button. */
  protected handlePromptGuideClick() {
    this.emit('ai-chat-prompt-guide');
  }

  /** Handles keydown event on the input. */
  protected handleInputKeydown(e: KeyboardEvent) {
    const key = e.key;
    if (key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      this.handleSubmit(e as Event);
    }
  }

  /** Saves transcript in sessionStorage. */
  protected saveConversationData() {
    if (this.saveTranscript) {
      sessionStorage.setItem('aiChatConversation', JSON.stringify(this.transcript));
    }
  }

  /** Load transcript from sessionStorage. */
  protected loadConversationData() {
    const conversationData = sessionStorage.getItem('aiChatConversation');
    if (conversationData) {
      this.transcript = JSON.parse(conversationData);
    }
  }

  /** Adds a prompt to transcript. */
  protected addPromptToTranscript(id: string, response: AiChatResponse, timestamp?: string) {
    if (!this.loadingFromTranscript) {
      this._transcript.push({
        id,
        timestamp: timestamp || new Date().toLocaleString(),
        response,
      });
    }

    this.saveConversationData();
  }

  /** Generates the template of the input chat bubble. */
  protected getInputTemplate(prompt: AiChatPrompt) {
    return html`<div
      id="${prompt.id}"
      class=${classMap({
        message: true,
        'message-input': true,
        'message-has-animation': `${prompt.id}` === `input-${this._inputCount}`,
      })}
      part="ai-chat-message ai-chat-message-input"
      tabindex="0"
    >
      <span class="visually-hidden">You said</span>
      <span class="message-value" part="ai-chat-message-value">${prompt.response.value}</span>
    </div>`;
  }

  /** Generates the template for the response heading. */
  protected responseHeadingTemplate(hideDisclaimer: boolean = false, hideHeader: boolean = false) {
    return !hideHeader
      ? html`
        <div class="message-response-heading">
          ${this.customResponseHeadingIcon ? html`<${this.scope.tag('icon')} class="response-copilot-icon">${unsafeHTML(this.customResponseHeadingIcon)}</${this.scope.tag('icon')}>` : html`<${this.scope.tag('icon')} class="response-copilot-icon" name="sparkle"></${this.scope.tag('icon')}>`}
          </${this.scope.tag('icon')}> ${this.heading ?? 'Assistant'}
          ${this.aiDisclaimerWrapperTemplate(hideDisclaimer)}
        </div>
      `
      : '';
  }

  /** Generates the template of the response chat bubble. */
  protected getResponseTemplate(prompt: AiChatPrompt) {
    const { id, response } = prompt;

    return html`
      <div
        id="${id}"
        class=${classMap({
          message: true,
          'message-response': true,
          'message-has-animation': id === `response-${this._responseCount}`,
        })}
        part="ai-chat-message ai-chat-message-response"
        role="alert"
        aria-live="assertive"
      >
        <span class="visually-hidden">${this.messageLabel}</span>
        ${this.responseHeadingTemplate(response.hideAiDisclaimer, response.hideHeader)}
        <div class="message-content" part="ai-chat-message-content">
          <div class="message-response-content" part="ai-chat-message-response" tabindex="0">
            <slot name="${id}-body">${this.getResponseBody(id, response)}</slot>
          </div>

          ${this.getResponseReferencesTemplate(id, response)} ${this.getResponseFooterTemplate(id, response)}
        </div>

        <slot name="${id}-response-footer"></slot>
      </div>
    `;
  }

  /** Generates the template of the loading state. */
  protected getLoadingTemplate() {
    const loadingTemplate = html`
      <div class="loading" role="alert" part="ai-chat-loading-wrapper">
        <div class="message-loading message message-has-animation" role="alert"  tabindex="0" part="ai-chat-loading-message">
              ${this.responseHeadingTemplate()}
              <span class="message-content loading-progress-text" part="ai-chat-loading-progress-text"><slot name="loading-progress-text">${
                this.loadingLabel
              }</slot></span>
            <div class=" loading-content">
              <slot name="loading-content"></slot>
            </div>

              <${this.scope.tag('progress-bar')}  class="loading-progress" indeterminate value="40"></${this.scope.tag(
                'progress-bar'
              )}>
       
        </div>
        <div 
          class="loading-stop" 
          @click=${this.handleLoadingButtonClick} 
          ?hidden=${this.hideStopGenerationButton}
          part="ai-chat-loading-stop-wrapper"
        >
          <${this.scope.tag('button')} class="stop-generation-button" appearance="subtle">
            <${this.scope.tag('icon')} class="stop-generation-icon" name="cancel" slot="start">
            </${this.scope.tag('icon')}>
            ${this.stopGenerationButtonLabel}
          </${this.scope.tag('button')}>
        </div>
      </div>
    `;
    return this._loading ? html`${loadingTemplate}` : '';
  }

  /** Generates the template for the regenerate button. */
  protected regenerateButtonTemplate() {
    const regenerateButton = html`
        <div 
          class="regenerate" 
          part="ai-chat-regenerate-wrapper"
        >
        <${this.scope.tag(
          'button'
        )} class="regenerate-button" part="ai-chat-regenerate-button" appearance="subtle" @click=${
          this.handleRegenerateButtonClick
        }>
        <${this.scope.tag(
          'icon'
        )} class="regenerate-icon" part="ai-chat-regenerate-icon" name="arrow-sync" slot="start"></${this.scope.tag(
          'icon'
        )}>
        ${this.RegenerateButtonLabel}
        </${this.scope.tag('button')}>
      </div>
    `;
    return this.afterLoad && !this.loading ? html`${regenerateButton}` : '';
  }

  /** Generates the template for the actionable insights. */
  protected getActionsTemplate(promptId: string, actions?: Action[] | null) {
    return html`
      <div class="actions" part="ai-chat-actions-wrapper" ?hidden=${!actions?.length}>
        <slot
          name="${promptId}-actions"
          @slotchange=${(e: Event) => this.handleActionsSlotChange(e, !!actions?.length)}
        >
          ${actions?.length &&
          actions?.map(
            insight =>
              html`<button
                class="action"
                part="ai-chat-action"
                @click=${() =>
                  this.handleActionClick({
                    promptId,
                    id: insight.id || -1,
                    ...insight,
                  })}
              >
                ${insight.content}
              </button>`
          )}
        </slot>
      </div>
    `;
  }

  /** Handles changes in the response heading slot. */
  protected handleResponseHeadingIconSlotChange(e: Event) {
    const slot = e.target as HTMLSlotElement;
    const slotHtml = (slot.assignedNodes()[0].parentNode as HTMLElement).innerHTML;
    this.customResponseHeadingIcon = slotHtml.replace('slot="response-heading-icon"', 'slot');
  }

  /** Handles changes in the footer slot. */
  protected handleFooterSlotChange(e: Event, hasDefaultContent: boolean, promptId: string) {
    const slot = e.target as HTMLSlotElement;
    const hasContent = slot.assignedNodes().length > 0;
    const footerElement = this.shadowRoot?.getElementById(`${promptId}-footer`) as HTMLElement;
    if (footerElement) footerElement.classList.toggle('footer-has-content', hasContent || hasDefaultContent);
  }

  /** Generates the template for the AI disclaimer. */
  protected aiDisclaimerTemplate() {
    return html`<slot name="ai-message" class="disclaimer" part="ai-chat-disclaimer">
      AI-generated content may be incorrect
    </slot>`;
  }

  /** Generates the template for the wrapper of the AI disclaimer. */
  protected aiDisclaimerWrapperTemplate(hideDisclaimer: boolean = false) {
    return html`
      <span class="ai-message" part="ai-chat-message"> ${!hideDisclaimer ? this.aiDisclaimerTemplate() : ''} </span>
    `;
  }

  /** Generates the template for the feedback slot and feedback buttons. */
  protected feedbackTemplate(hasDefaultContent: boolean, promptId: string, response: AiChatResponse) {
    return html`
      <span class="feedback" part="ai-chat-feedback">
        <slot
          name="${promptId}-feedback"
          @slotchange=${(e: Event) => this.handleFooterSlotChange(e, hasDefaultContent, promptId)}
        >
          ${!response.hideFeedback
            ? html`
                <${this.scope.tag('feedback-buttons')}
                  class="feedback-buttons"
                  part="ai-chat-feedback-buttons"
                  data-response=${promptId}
                  @feedback-buttons-change=${this.handleFeedbackButtonsChange}
                >
                </${this.scope.tag('feedback-buttons')}>`
            : ''}
        </slot>
      </span>
    `;
  }

  /** Generates the template for the response footer that contains the AI disclaimer and the feedback buttons. */
  protected getResponseFooterTemplate(promptId: string, response: AiChatResponse) {
    const hasDefaultContent = !response.hideAiDisclaimer || !response.hideFeedback;
    return html`
      <div
        class=${classMap({
          'message-footer': true,
          'footer-has-content': hasDefaultContent,
        })}
        part="ai-chat-message-footer"
        id="${promptId}-footer"
      >
        ${this.feedbackTemplate(hasDefaultContent, promptId, response)}
        ${this.getActionsTemplate(promptId, response.actions)} ${this.getResponseCountTemplate(promptId, response)}
      </div>
    `;
  }

  /** Generates the template for the references wrapper in a response. */
  protected getResponseReferencesTemplate(promptId: string, response: AiChatResponse) {
    return response.references?.length
      ? html`
          <div class="message-references" part="ai-chat-references">
            ${this.getReferencesTemplate(promptId, response)}
          </div>
        `
      : '';
  }

  protected referenceCardContentTemplate(reference: AiChatReference, refNumber: number) {
    const mediaAndTitle = html`
      <span class="citation-media" part="ai-chat-citation-media">
        ${reference.graphicURL && reference.name
          ? html`<image alt=${reference.name} src=${reference.graphicURL} />`
          : ``}
      </span>
      <span class="reference-title-content" part="ai-chat-reference-title-content">${reference.title}</span>
    `;

    const divider = html`<${this.scope.tag(
      'divider'
    )} orientation="vertical" class="reference-divider"></${this.scope.tag('divider')}>`;

    return html`
      <span class="reference-card" part="ai-chat-reference-card">
        <span class="reference-card-heading" part="ai-chat-reference-card-heading">
          <span class="citation-number citation" part="ai-chat-citation">${refNumber}</span>
          ${mediaAndTitle}
        </span>
        ${when(
          reference.primaryText || reference.secondaryText || reference.tertiaryText,
          () =>
            html` <span class="reference-card-subtitle" part="ai-chat-reference-card-subtitle">
              ${when(reference.primaryText, () => html`<span>${reference.primaryText}</span>`)}
              ${when(reference.primaryText && reference.secondaryText, () => divider)}
              ${when(reference.secondaryText, () => html`<span>${reference.secondaryText}</span>`)}
              ${when(reference.secondaryText && reference.tertiaryText, () => divider)}
              ${when(reference.tertiaryText, () => html`<span>${reference.tertiaryText}</span>`)}
            </span>`
        )}
        ${when(
          reference.excerpt,
          () =>
            html`<span class="reference-card-excerpt" part="ai-chat-reference-card-excerpt">${reference.excerpt}</span>`
        )}
        ${when(
          reference.linkURL,
          () =>
            html`<${this.scope.tag('button')} appearance="link" size="medium" href=${reference.linkURL}>${reference.linkText || reference.linkURL}</${this.scope.tag('button')}>`
        )}
      </span>
    `;
  }

  protected referenceCardTemplate(reference: AiChatReference, refNumber: number, promptId: string) {
    const citationId = `${promptId}-ref-${refNumber}`;

    const mediaAndTitle = html`
      <span class="citation-media" part="ai-chat-citation-media">
        ${reference.graphicURL && reference.name
          ? html`<image alt=${reference.name} src=${reference.graphicURL} />`
          : ``}
      </span>
      <span class="reference-title-content" part="ai-chat-reference-title-content">${reference.title}</span>
    `;

    return html`
        <${this.scope.tag('pop-over')}
          class="reference ${promptId}-ref-${refNumber}"
          part="ai-chat-reference"
          id="${citationId}"
          fixed-placement 
        >
          <button slot="anchor" id="citation-${citationId}" class="reference-title">
            <span class="citation-number">${refNumber}</span> 
            <${this.scope.tag('divider')} orientation="vertical" class="reference-divider"></${this.scope.tag(
              'divider'
            )}>
            ${mediaAndTitle}
          </button> 
           ${this.referenceCardContentTemplate(reference, refNumber)}
        </${this.scope.tag('pop-over')}>
        `;
  }

  /** Generates the template for the the list of references tooltip. */
  protected getReferencesTemplate(promptId: string, response: AiChatResponse) {
    return response.references?.map((reference, index) => {
      const refNumber = index + 1;
      return this.referenceCardTemplate(reference, refNumber, promptId);
    });
  }

  /** Generates the template for the prompt guide. */
  protected promptGuideTemplate() {
    const showPromptGuideLabel = this.promptGuide && !this.suggestions?.length;

    return this.promptGuide
      ? html`
        <${this.scope.tag('button')}
            class="prompt-guide"
            appearance="subtle"
            @click=${this.handlePromptGuideClick}
            ?hidden=${!this.promptGuide}
            ?icon-only=${!showPromptGuideLabel}
        >
          <${this.scope.tag('icon')}
            name="prompt"
            slot=${ifDefined(showPromptGuideLabel ? 'start' : undefined)}
            label="${ifDefined(showPromptGuideLabel ? undefined : 'view prompt')}"
          ></${this.scope.tag('icon')}>
          ${showPromptGuideLabel ? 'View prompt' : ''}
         </${this.scope.tag('button')}>
    `
      : '';
  }

  /** Generates the template for the suggestions and the prompt guide. */
  protected getSuggestionsTemplate() {
    return this.suggestions?.length && !this._loading
      ? html`
          <div class="suggestions" aria-live="polite">
            <span class="visually-hidden">${this.suggestionsLabel}</span>
            ${this.promptGuideTemplate()}
            ${this.suggestions.map(
              suggestion => html`<button class="suggestion" @click=${this.handleSuggestionClick}>${suggestion}</button>`
            )}
          </div>
        `
      : html`${this.promptGuideTemplate()}`;
  }

  /** Handles the change of the change of the response count. */
  protected handleConversationLimiterChange(e: Event, noDefaultLimiter: boolean) {
    const slot = e.target as HTMLSlotElement;
    const hasContent = slot.assignedNodes().length > 0;
    const limiterElement = this.shadowRoot?.getElementById(slot.name) as HTMLElement;
    limiterElement.classList.toggle('response-count-message-has-content', hasContent || !noDefaultLimiter);
  }

  /** Generates the template for the response count. */
  protected getResponseCountTemplate(id: string, response: AiChatResponse) {
    const remaining = this.maxResponseCount ? this.maxResponseCount - (response.count || 0) : 0;
    const noDefaultLimiter =
      !this.maxResponseCount ||
      response.count === undefined ||
      !!(this.hideResponseCountUntilRemaining && this.hideResponseCountUntilRemaining < remaining);

    return html`
      <${this.scope.tag('divider')} class="response-count" part="ai-chat-response-count" aria-live="polite" ?hidden=${noDefaultLimiter}>
        <div
          class=${classMap({
            'response-count-message': true,
            'response-count-message-has-content': !noDefaultLimiter,
          })}
          part="ai-chat-response-count-message"
          id="${id.replace('response-', '')}-response-count-message"
        >
          <slot
            name="${id.replace('response-', '')}-response-count-message"
            @slotchange=${(e: Event) => this.handleConversationLimiterChange(e, noDefaultLimiter)}
          >
            ${
              noDefaultLimiter
                ? ' '
                : html`
                <label>${remaining} request${remaining !== 1 ? 's' : ''} left</label>
                <${this.scope.tag('tooltip')}
                  content="The number of responses in a chat are limited. Start a new chat for more responses.."
                  placement="top"
                  trigger="click"
                  arrow
                >
                  <${this.scope.tag('button')} icon-only appearance="transparent">
                    <${this.scope.tag('icon')} part="ai-chat-response-count-icon" name="info"></${this.scope.tag('icon')}>
                    <${this.scope.tag('icon')} part="ai-chat-response-count-icon-active" name="info-filled"></${this.scope.tag('icon')}>
                  </${this.scope.tag('button')}>
                </${this.scope.tag('tooltip')}>
              `
            }
          </slot>
        </div>
      </${this.scope.tag('divider')}>
    `;
  }

  /** Generates the template for the chat content. */
  protected chatContentTemplate() {
    return html`
      <div class="content" part="ai-chat-content">
        ${repeat(
          this._transcript,
          transcript => transcript.id,
          transcript =>
            transcript.id.startsWith('input') ? this.getInputTemplate(transcript) : this.getResponseTemplate(transcript)
        )}
        ${this.getLoadingTemplate()} ${this.regenerateButtonTemplate()}
      </div>
    `;
  }

  /** Generates the template for the send button in the footer form. */
  protected sendButtonTemplate() {
    const disabled = Boolean(
      this.disableInput || this.loading || (this.maxlength && this.inputLength > this.maxlength)
    );

    return html`
    <button 
      class="form-send-button" 
      part="ai-chat-send-button"
      aria-busy="${this._loading}" 
      aria-disabled="${disabled}"
      ?disabled=${disabled}
      @mouseover=${() => (this.isSendHovered = true)}
      @mouseout=${() => (this.isSendHovered = false)}
    >
      <${this.scope.tag('icon')} 
        class="form-send-icon"
        class="ai-chat-send-icon"
        name="send" 
        label=${this.sendIconLabel}
        ?selected=${disabled ? false : this.isSendHovered}
        selected-name="send-solid"
      >
      </${this.scope.tag('icon')}>
    </button>
    `;
  }

  /** Generates the template for the footer of the form in the input. */
  protected formFooterTemplate() {
    return html`
      <div class="form-footer" part="ai-chat-form-footer">
        <slot name="input-footer-actions" class="form-footer-buttons"></slot>
        ${this.sendButtonTemplate()}
      </div>
    `;
  }

  /** Generates the template for form control error message */
  protected errorMessageTemplate() {
    if (!this.errorMessage) {
      return '';
    }
    return html`
      <div
        part="ai-chat-error-text"
        id="error-text"
        class="form-control-error-text"
        aria-live="assertive"
        role="alert"
      >
       <${this.scope.tag('icon')}
          part="ai-chat-error-text-icon"
          class="form-control-error-text-icon"
          name="error-circle"
        ></${this.scope.tag('icon')}>
        <span part="form-control-error-text-message" class="form-control-error-text-message">${this.errorMessage}</span>
      </div>
    `;
  }

  /** Generates the template for the text area in the footer form. */
  protected textAreaTemplate() {
    return html`
      <label for="ai-chat-input" class="visually-hidden">${this.inputLabel}</label>
      <textarea
        id="ai-chat-input"
        class="form-input"
        part="ai-chat-form-input"
        placeholder="${this.placeholder}"
        rows="1"
        maxlength=${ifDefined(this.allowInputOverMaxlength ? undefined : this.maxlength)}
        enterkeyhint="send"
        autocapitalize="off"
        autocomplete="off"
        aria-busy="${this._loading}"
        aria-disabled="${ifDefined(this.disableInput)}"
        aria-invalid="${this.errorMessage ? 'true' : 'false'}"
        aria-describedby="error-text"
        ?readonly=${this.disableInput}
        @keydown=${this.handleInputKeydown}
        @input=${this.handleInput}
      ></textarea>
    `;
  }

  /** Generates the template for the chat input. */
  protected inputTemplate() {
    return html`
      <form
        class="form"
        part="ai-chat-form"
        autocomplete="off"
        aria-live="polite"
        aria-atomic="true"
        aria-busy="${this._loading}"
        @submit=${this.handleSubmit}
        @click=${() => this.input.focus()}
      >
        ${this.textAreaTemplate()} ${this.errorMessageTemplate()}
        ${this.maxlength
          ? html`<span
              class=${classMap({
                'form-input-counter': true,
                'form-input-counter-error': this.inputLength > this.maxlength,
              })}
              part="ai-chat-input-counter"
            >
              ${this.inputLength}/${this.maxlength}
            </span>`
          : ''}
        ${this.formFooterTemplate()}
      </form>
    `;
  }

  /** Generates the template for the chat footer. */
  protected chatFooterTemplate() {
    return html`
      <div class="footer" part="ai-chat-footer">${this.getSuggestionsTemplate()} ${this.inputTemplate()}</div>
    `;
  }

  /** Generates the template for the hidden response heading slot. */
  protected hiddenResponseHeadingIconSlotTemplate() {
    return html`
      <slot name="response-heading-icon" @slotchange=${this.handleResponseHeadingIconSlotChange} hidden></slot>
    `;
  }

  /** Generates the template for the chat window. */
  protected aiChatTemplate() {
    return html`
      <div class="window" part="ai-chat-window" role="region" aria-label="${this.label}">
        ${this.chatContentTemplate()} ${this.chatFooterTemplate()} ${this.hiddenResponseHeadingIconSlotTemplate()}
      </div>
    `;
  }

  protected override render() {
    return this.aiChatTemplate();
  }
}

export default FluentAiChat;
