// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { elementUpdated, expect } from '@open-wc/testing';
import { CharmElementTests } from '@charm-ux/core/dist/base/charm-element/charm-element.test-harness.js';
import sinon from 'sinon';
import { sendKeys } from '@web/test-runner-commands';
import { transcript } from './sample-data.js';
import type { FluentAiChat } from './index.js';

export class FluentAiChatTests<T extends FluentAiChat> extends CharmElementTests<T> {
  public constructor() {
    super();
    this.updateTests({
      base: {
        description: `"Ai Chat" base`,
        tests: {},
      },

      aiChat: {
        description: 'ai-chat',
        tests: {
          input: {
            description: 'adding and resetting input',
            tests: {
              empty: {
                description: 'should not add prompts when input value is empty and form is submitted',
                test: async () => {
                  const el = this.component;
                  const submitButton = el.shadowRoot?.querySelector('.form-send-button') as HTMLButtonElement;

                  const handler = sinon.spy();
                  el.addEventListener('ai-chat-input', handler);

                  submitButton?.click();
                  await elementUpdated(el);

                  const prompts = [...(el.shadowRoot?.querySelectorAll('.message') as NodeListOf<HTMLDivElement>)];

                  expect(el.transcript.length).to.equal(0);
                  expect(prompts.length).to.equal(0);
                  expect(handler.called).to.be.false;
                },
              },
              submit: {
                description: 'should add 3 new prompts when input is submitted 3 times',
                test: async () => {
                  const el = this.component;
                  const input = el.shadowRoot?.querySelector('.form-input') as HTMLInputElement;
                  const submitButton = el.shadowRoot?.querySelector('.form-send-button') as HTMLButtonElement;

                  const handler = sinon.spy();
                  el.addEventListener('ai-chat-input', handler);

                  input.value = 'test 1';
                  submitButton?.click();
                  input.value = 'test 2';
                  submitButton?.click();
                  input.value = 'test 3';
                  submitButton?.click();
                  await elementUpdated(el);

                  const prompts = [...(el.shadowRoot?.querySelectorAll('.message') as NodeListOf<HTMLDivElement>)];

                  expect(el.transcript.length).to.equal(3);
                  expect(prompts.length).to.equal(3);
                  expect(el.transcript[2].id).to.equal('input-3');
                  expect(handler).to.be.calledThrice;
                },
              },

              disableInput: {
                description: 'should disable the input and submit button if `disable-input` is true.',
                test: async () => {
                  const el = this.component;
                  const handler = sinon.spy();
                  el.addEventListener('ai-chat-input', handler);
                  el.disableInput = true;
                  await elementUpdated(el);

                  const submitButton = el.shadowRoot?.querySelector('.form-send-button') as HTMLButtonElement;
                  const input = el.shadowRoot?.querySelector('.form-input') as HTMLInputElement;
                  expect(submitButton.getAttribute('aria-disabled')).to.equal('true');

                  input.focus();
                  await sendKeys({ press: 'A' });
                  await elementUpdated(el);
                  expect(input.value).to.equal('');

                  submitButton?.click();
                  await elementUpdated(el);
                  expect(el.transcript.length).to.equal(0);
                  expect(handler.called).to.be.false;
                },
              },

              addInput: {
                description: 'should programmatically set input by `addInput` method',
                test: async () => {
                  const el = this.component;
                  const handler = sinon.spy();
                  el.addEventListener('ai-chat-input', handler);
                  el.addInput({
                    value: 'test',
                  });
                  await elementUpdated(el);

                  const prompts = [...(el.shadowRoot?.querySelectorAll('.message') as NodeListOf<HTMLDivElement>)];

                  expect(el.transcript.length).to.equal(1);
                  expect(prompts.length).to.equal(1);
                  expect(handler).to.be.calledOnce;
                },
              },

              addText: {
                description:
                  'should programmatically add input text in the chat input without submitting it by `addText` method',
                test: async () => {
                  const el = this.component;
                  el.addText('Chat input');
                  await elementUpdated(el);

                  const input = el.shadowRoot?.querySelector('.form-input') as HTMLInputElement;
                  expect(input.value).to.equal('Chat input');

                  const prompts = [...(el.shadowRoot?.querySelectorAll('.message') as NodeListOf<HTMLDivElement>)];
                  expect(el.transcript.length).to.equal(0);
                  expect(prompts.length).to.equal(0);
                },
              },

              resetInput: {
                description: 'should clear the input when `resetInput()` is called',
                test: async () => {
                  const el = this.component;
                  const input = el.shadowRoot?.querySelector('.form-input') as HTMLInputElement;
                  input.value = 'test';
                  el.resetInput();
                  expect(input.value).to.equal('');
                },
              },

              maxlength: {
                description: 'should not allow input over the maxlength.',
                test: async () => {
                  const el = this.component;

                  el.maxlength = 1;
                  await elementUpdated(el);

                  const input = el.shadowRoot?.querySelector('.form-input') as HTMLInputElement;

                  input.focus();
                  await sendKeys({ press: 'A' });
                  await elementUpdated(el);

                  await sendKeys({ press: 'A' });
                  await elementUpdated(el);

                  expect(input.value).to.equal('A');
                },
              },

              allowInputOverMaxlength: {
                description:
                  'should disable the submit button and show error message if the input length is over the maxlength.',
                test: async () => {
                  const el = this.component;

                  el.maxlength = 1;
                  el.allowInputOverMaxlength = true;
                  await elementUpdated(el);

                  const input = el.shadowRoot?.querySelector('.form-input') as HTMLInputElement;

                  input.focus();
                  await sendKeys({ press: 'A' });
                  await elementUpdated(el);

                  await sendKeys({ press: 'A' });
                  await elementUpdated(el);

                  expect(input.value).to.equal('AA');

                  const submitButton = el.shadowRoot?.querySelector('.form-send-button') as HTMLButtonElement;
                  expect(submitButton.getAttribute('aria-disabled')).to.equal('true');
                  expect(el.errorMessage).to.not.equal('');
                },
              },
            },
          },

          updatingResponse: {
            description: 'updating response',
            tests: {
              bodyContent: {
                description: 'should update body content when value is updated',
                test: async () => {
                  const el = this.component;
                  el.addResponse({
                    value: 'test',
                  });
                  await elementUpdated(el);

                  el.updateResponse({
                    id: 'response-1',
                    response: {
                      value: 'new test',
                    },
                  });
                  await elementUpdated(el);

                  expect(el.transcript.length).to.equal(1);
                  expect(el.transcript[0].response.value).to.equal('new test');
                },
              },

              newResponse: {
                description: 'should add new suggestions to UI',
                test: async () => {
                  const el = this.component;
                  el.addResponse({
                    value: 'test',
                  });
                  await elementUpdated(el);

                  el.updateResponse({
                    id: 'response-1',
                    response: {
                      value: 'new test',
                      suggestions: ['This is a recommendation', 'This is another recommendation'],
                    },
                  });
                  await elementUpdated(el);

                  const suggestionButtons = el.shadowRoot?.querySelectorAll(
                    '.suggestion'
                  ) as NodeListOf<HTMLButtonElement>;

                  expect(suggestionButtons.length).to.equal(2);
                },
              },

              citationButton: {
                description: 'should convert the footnote notation (`[^1]`) to buttons',
                test: async () => {
                  const el = this.component;
                  el.addResponse({
                    value: 'test',
                  });
                  await elementUpdated(el);

                  el.updateResponse({
                    id: 'response-1',
                    response: {
                      value: 'This _is_ a [^1] test **response** [^2]',
                      references: [
                        {
                          title: 'Test reference',
                          excerpt: 'This is a test reference value',
                        },
                        {
                          title: 'Test reference 2',
                          excerpt: 'This is another test reference value',
                        },
                      ],
                    },
                  });

                  await elementUpdated(el);

                  const citations = [
                    ...(el.shadowRoot?.querySelectorAll('button.citation') as NodeListOf<HTMLButtonElement>),
                  ];

                  expect(citations.length).to.equal(2);
                },
              },
            },
          },

          addingResponse: {
            description: 'adding a response',
            tests: {
              newResponse: {
                description: 'should add response prompt when response is added',
                test: async () => {
                  const el = this.component;
                  el.addResponse({
                    value: 'test',
                  });
                  await elementUpdated(el);

                  const prompts = [...(el.shadowRoot?.querySelectorAll('.message') as NodeListOf<HTMLDivElement>)];

                  expect(el.transcript.length).to.equal(1);
                  expect(prompts.length).to.equal(1);
                },
              },

              many: {
                description: 'should add response prompt when response is added',
                test: async () => {
                  const el = this.component;
                  el.transcript = [];
                  el.addResponse({
                    value: 'test 1',
                  });

                  el.addResponse({
                    value: 'test 2',
                  });

                  el.addResponse({
                    value: 'test 3',
                  });
                  await elementUpdated(el);

                  const prompts = [...(el.shadowRoot?.querySelectorAll('.message') as NodeListOf<HTMLDivElement>)];

                  expect(el.transcript.length).to.equal(3);
                  expect(prompts.length).to.equal(3);
                  expect(el.transcript[2].id).to.equal('response-3');
                },
              },

              markdown: {
                description: 'should convert the response markdown to HTML',
                test: async () => {
                  const el = this.component;

                  el.addResponse({
                    value: 'test _1_',
                  });
                  await elementUpdated(el);

                  const message = el.shadowRoot?.querySelector('.message-response-content slot') as HTMLDivElement;

                  expect(message).lightDom.to.equal('<p>test <em>1</em></p>');
                },
              },

              citations: {
                description: 'should convert the footnote notation (`[^1]`) to buttons',
                test: async () => {
                  const el = this.component;
                  el.addResponse({
                    value: 'This _is_ a [^1] test **response** [^2]',
                    references: [
                      {
                        title: 'Test reference',
                        excerpt: 'This is a test reference value',
                      },
                      {
                        title: 'Test reference 2',
                        excerpt: 'This is another test reference value',
                      },
                    ],
                  });

                  await elementUpdated(el);

                  const citations = [
                    ...(el.shadowRoot?.querySelectorAll('button.citation') as NodeListOf<HTMLButtonElement>),
                  ];

                  expect(citations.length).to.equal(2);
                },
              },

              slot: {
                description: 'should have dynamic slots for the response matching the prompt id',
                test: async () => {
                  const el = this.component;
                  const promptId = `response-1`;

                  el.addResponse({
                    value: 'test',
                  });
                  await elementUpdated(el);

                  const message = el.shadowRoot?.querySelector(`#${promptId}`);
                  expect(message).to.exist;

                  expect(message?.querySelector(`slot[name="${promptId}-body"]`)).to.exist;
                  expect(message?.querySelector(`slot[name="${promptId}-feedback"]`)).to.exist;
                },
              },
            },
          },

          responseHeaderVisibility: {
            description: 'header visibility based on response hideHeader property',
            tests: {
              showHeader: {
                description: 'should display the header when hideHeader is false or undefined in response',
                test: async () => {
                  const el = this.component;

                  el.addResponse({ value: 'The project is set to go into the following year.' });
                  await elementUpdated(el);

                  let header = el.shadowRoot?.querySelector('.message-response-heading');
                  expect(header).to.exist;
                  expect(header).to.not.have.attribute('hidden');

                  el.addResponse({
                    value: 'Another response.',
                    hideHeader: false,
                  });
                  await elementUpdated(el);

                  header = el.shadowRoot?.querySelector('.message-response-heading');
                  expect(header).to.exist;
                  expect(header).to.not.have.attribute('hidden');
                },
              },
            },
          },

          conversationLimiter: {
            description: 'conversation limiter',
            tests: {
              notDisplay: {
                description:
                  'should not display response count if remainingResponse is not provided and [promptId]-response-count-message slot is not provided',
                test: async () => {
                  const el = this.component;
                  el.maxResponseCount = 2;

                  el.transcript = [];
                  el.addResponse({
                    value: 'test 1',
                  });
                  await elementUpdated(el);

                  const responses = [
                    ...(el.shadowRoot?.querySelectorAll('.message-response') as NodeListOf<HTMLDivElement>),
                  ];
                  expect(
                    responses[0].querySelector('.response-count-message')!.textContent!.replace(/\s+/g, ' ').trim()
                  ).to.equal('');
                },
              },

              display: {
                description: 'should display response count if `count` is provided',
                test: async () => {
                  const el = this.component;
                  el.maxResponseCount = 2;

                  el.transcript = [];
                  el.addResponse({
                    count: 2,
                    value: 'test 1',
                  });
                  await elementUpdated(el);

                  const responses = [
                    ...(el.shadowRoot?.querySelectorAll('.message-response') as NodeListOf<HTMLDivElement>),
                  ];

                  const responseCountMessage = responses[0].querySelector('.response-count-message');
                  expect(responseCountMessage!.textContent!.replace(/\s+/g, ' ').trim()).to.contains('0 requests left');
                },
              },

              padding: {
                description:
                  'should have extra padding when there is a conversation limiter present in the response message',
                test: async () => {
                  const el = this.component;
                  el.transcript = [];
                  el.addResponse({
                    count: 2,
                    value: 'test 1',
                    hideAiDisclaimer: true,
                    hideFeedback: true,
                  });
                  await elementUpdated(el);
                  expect(
                    el.shadowRoot?.querySelector('#response-1')?.querySelector('.response-count-message-has-content')
                  ).to.not.exist;

                  el.maxResponseCount = 2;
                  await elementUpdated(el);
                  expect(
                    el.shadowRoot?.querySelector('#response-1')?.querySelector('.response-count-message-has-content')
                  ).to.exist;
                },
              },
            },
          },

          transcript: {
            description: 'transcript',
            tests: {
              notEmitEvent: {
                description: 'should not emit `ai-chat-input` when loading from transcript',
                test: async () => {
                  const el = this.component;
                  const handler = sinon.spy();
                  el.addEventListener('ai-chat-input', handler);
                  el.transcript = transcript;

                  await elementUpdated(el);

                  expect(handler.called).to.be.false;
                },
              },

              displayPrompts: {
                description: 'should display prompts when transcript is loaded',
                test: async () => {
                  const el = this.component;
                  el.transcript = transcript;
                  await elementUpdated(el);

                  const prompts = [...(el.shadowRoot?.querySelectorAll('.message') as NodeListOf<HTMLDivElement>)];

                  expect(prompts.length).to.equal(4);
                },
              },

              displayReponse: {
                description: 'should not emit `ai-chat-input` when loading from transcript',
                test: async () => {
                  const el = this.component;
                  el.transcript = transcript;
                  await elementUpdated(el);

                  const responses = [
                    ...(el.shadowRoot?.querySelectorAll('.message-response') as NodeListOf<HTMLDivElement>),
                  ];

                  expect(responses.length).to.equal(2);
                },
              },

              updateSessionStorageNewInput: {
                description: 'should update session storage data when prompt is added if `save-transcript` is true',
                test: async () => {
                  const el = this.component;
                  const input = el.shadowRoot?.querySelector('.form-input') as HTMLInputElement;
                  const submitButton = el.shadowRoot?.querySelector('.form-send-button') as HTMLButtonElement;
                  el.saveTranscript = true;
                  await elementUpdated(el);

                  input.value = 'test 1';
                  submitButton?.click();
                  await elementUpdated(el);

                  const storageData = JSON.parse(sessionStorage.getItem('aiChatConversation') as string);

                  expect(storageData).to.have.lengthOf(1);
                  expect(storageData[0]).to.have.deep.property('id', 'input-1');
                  expect(storageData[0]).to.have.deep.property('response', { value: 'test 1' });
                },
              },

              updateSessionStorageNewResponse: {
                description: 'should not emit `ai-chat-input` when loading from transcript',
                test: async () => {
                  const el = this.component;
                  el.saveTranscript = true;
                  await elementUpdated(el);

                  el.addResponse({
                    value: 'test 1',
                  });
                  await elementUpdated(el);

                  const storageData = JSON.parse(sessionStorage.getItem('aiChatConversation') as string);

                  expect(storageData).to.have.lengthOf(1);
                  expect(storageData[0]).to.have.deep.property('id', 'response-1');
                  expect(storageData[0]).to.have.deep.property('response', { value: 'test 1' });
                },
              },

              updateSessionStorage: {
                description: 'should update session storage data when `transcript` is set if `save-transcript` is true',
                test: async () => {
                  const el = this.component;
                  function getStorageData() {
                    return JSON.parse(sessionStorage.getItem('aiChatConversation') as string);
                  }

                  el.saveTranscript = true;
                  el.transcript = [...transcript];
                  await elementUpdated(el);

                  expect(getStorageData()).to.eql(transcript);

                  // we need to wait for element to update for each object in the previous transcript array, otherwise the
                  // transcript will be changed before the element was finished updating from the previous transcript setting
                  // and the transcript will be partly overwritten with the previous transcript
                  await elementUpdated(el);
                  await elementUpdated(el);
                  await elementUpdated(el);

                  const newTranscript = [
                    {
                      id: 'response-1',
                      timestamp: '5/31/2023, 9:47:59 AM',
                      response: {
                        value: 'This is a new transcript!',
                      },
                    },
                  ];
                  el.transcript = [...newTranscript];
                  await elementUpdated(el);

                  expect(getStorageData()).to.eql(newTranscript);

                  el.transcript = [];
                  await elementUpdated(el);

                  expect(getStorageData()).to.eql([]);
                },
              },
            },
          },

          loading: {
            description: 'events',
            tests: {
              display: {
                description: 'should display loading state when `loading` is `true`',
                test: async () => {
                  const el = this.component;
                  el.loading = true;
                  await elementUpdated(el);

                  const loadingSection = el.shadowRoot?.querySelector('.loading') as HTMLElement;

                  expect(loadingSection.hidden).to.be.false;
                },
              },

              cancelEvent: {
                description: 'should emit "ai-chat-cancel" event when "stop generating" button is clicked',
                test: async () => {
                  const el = this.component;
                  el.loading = true;
                  await elementUpdated(el);
                  const button = el.shadowRoot?.querySelector('.stop-generation-button') as HTMLButtonElement;

                  const handler = sinon.spy();
                  el.addEventListener('ai-chat-cancel', handler);

                  button.click();
                  await elementUpdated(el);

                  expect(handler).to.be.calledOnce;
                },
              },

              regenerateEvent: {
                description: 'should emit "ai-chat-regenerate" event when "regenerate" button is clicked',
                test: async () => {
                  const el = this.component;
                  const handler = sinon.spy();
                  el.addEventListener('ai-chat-regenerate', handler);

                  el.loading = true;
                  await elementUpdated(el);
                  el.loading = false;
                  await elementUpdated(el);

                  const button = el.shadowRoot?.querySelector('.regenerate-button') as HTMLButtonElement;
                  button.click();
                  await elementUpdated(el);

                  expect(handler).to.be.calledOnce;
                },
              },
            },
          },

          feedback: {
            description: 'interactions',
            tests: {
              event: {
                description: 'should emit `ai-chat-feedback` when feedback buttons are clicked',
                test: async () => {
                  const el = this.component;
                  el.addResponse({
                    value: 'This _is_ a test **response**',
                  });
                  await elementUpdated(el);

                  const feedbackButtons = el.shadowRoot?.querySelector('.feedback-buttons') as HTMLElement;
                  const likeButton = feedbackButtons.shadowRoot?.querySelector('.like-button') as HTMLElement;
                  const dislikeButton = feedbackButtons.shadowRoot?.querySelector('.dislike-button') as HTMLElement;
                  const handler = sinon.spy();
                  el.addEventListener('ai-chat-feedback', handler);

                  likeButton.click();
                  await elementUpdated(el);
                  dislikeButton.click();
                  await elementUpdated(el);

                  expect(handler).to.be.calledTwice;
                },
              },
            },
          },

          // interaction tests
          interactions: {
            description: 'interactions',
            tests: {},
          },
        },
      },
    });
  }
}
