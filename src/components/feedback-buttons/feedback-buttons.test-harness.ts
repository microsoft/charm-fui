// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { CharmElementTests } from '@charm-ux/core/dist/base/charm-element/charm-element.test-harness.js';
import { elementUpdated, expect } from '@open-wc/testing';
import sinon from 'sinon';
import FluentButton from '../button/button.js';
import type { FluentFeedbackButtons } from './index.js';

export class FluentFeedbackButtonsTests<T extends FluentFeedbackButtons> extends CharmElementTests<T> {
  public constructor() {
    super();
    this.updateTests({
      feedbackButtons: {
        description: 'feedback-buttons',
        tests: {
          // attribute and property tests
          properties: {
            description: 'properties',
            tests: {
              accessibleWithValue: {
                description: 'should be accessible when `value` is set',
                test: async () => {
                  const el = this.component;
                  el.value = 'like';
                  await elementUpdated(el);
                  expect(el).to.be.accessible();
                },
              },

              buttonsDislike: {
                description: 'should have only a dislike button if `buttons` is set to "dislike"',
                test: async () => {
                  const el = this.component;
                  el.buttons = 'dislike';
                  await elementUpdated(el);

                  const likeButton = el.shadowRoot!.querySelector('.like-button') as HTMLElement;
                  const dislikeButton = el.shadowRoot!.querySelector('.dislike-button') as HTMLElement;

                  expect(likeButton).to.be.null;
                  expect(dislikeButton).to.not.be.null;
                },
              },

              buttonsBoth: {
                description: 'should have both a like and a dislike button if `buttons` is set to "both"',
                test: async () => {
                  const el = this.component;
                  el.buttons = 'both';
                  await elementUpdated(el);

                  const likeButton = el.shadowRoot!.querySelector('.like-button') as HTMLElement;
                  const dislikeButton = el.shadowRoot!.querySelector('.dislike-button') as HTMLElement;

                  expect(likeButton).to.be.not.null;
                  expect(dislikeButton).to.not.be.null;
                },
              },
            },
          },

          // method tests
          methods: {
            description: 'methods',
            tests: {},
          },

          // slot tests
          slots: {
            description: 'slots',
            tests: {
              iconInStart: {
                description:
                  'should put the icon slot in the `start` slot of the button if a label is provided in label slot, and in the default slot if no label is slotted',
                test: async () => {
                  const el = this.component;
                  const content = Object.assign(document.createElement('span'), {
                    slot: 'like-label',
                  }) as HTMLElement;
                  content.textContent = 'Like';
                  el.appendChild(content);
                  await elementUpdated(el);

                  const likeSlot = el.shadowRoot?.querySelector('slot[name="like-icon"]');
                  const dislikeSlot = el.shadowRoot?.querySelector('slot[name="dislike-icon"]');

                  expect(likeSlot?.getAttribute('slot')).to.equal('start');
                  expect(dislikeSlot?.getAttribute('slot')).to.be.null;
                },
              },

              noLabelIconOnly: {
                description: 'should only have the class "he-icon-only" on button if no label is slotted',
                test: async () => {
                  const el = this.component;
                  const content = Object.assign(document.createElement('span'), {
                    slot: 'like-label',
                  }) as HTMLElement;
                  content.textContent = 'Like';
                  el.appendChild(content);
                  await elementUpdated(el);

                  const likeButton = el.shadowRoot?.querySelector('.like-button');
                  const dislikeButton = el.shadowRoot?.querySelector('.dislike-button');

                  expect(likeButton?.getAttribute('icon-only')).to.be.null;
                  expect(dislikeButton?.getAttribute('icon-only')).to.not.be.null;
                },
              },
            },
          },

          // event tests
          events: {
            description: 'events - `feedback-buttons-change`',
            tests: {
              clickOnLikeButton: {
                description:
                  'should emit `feedback-buttons-change`, set value, and set `pressed="true"` on button when "like" button is clicked',
                test: async () => {
                  const el = this.component;
                  const button: FluentButton = el.shadowRoot!.querySelector('.like-button')!;
                  const handler = sinon.spy();
                  el.addEventListener('feedback-buttons-change', handler);

                  button.click();
                  await elementUpdated(el);

                  expect(handler).to.have.been.calledOnce;
                  expect(button.pressed).to.be.true;
                  expect(el.value).to.equal('like');
                },
              },

              clickOnDislikeButton: {
                description:
                  'should emit `feedback-buttons-change`, set value, and set `pressed="true"` on button when "dislike" button is clicked',
                test: async () => {
                  const el = this.component;
                  const button: FluentButton = el.shadowRoot!.querySelector('.dislike-button')!;
                  const handler = sinon.spy();
                  el.addEventListener('feedback-buttons-change', handler);

                  button.click();
                  await elementUpdated(el);

                  expect(handler).to.have.been.calledOnce;
                  expect(button.pressed).to.be.true;
                  expect(el.value).to.equal('dislike');
                },
              },

              valueChanged: {
                description: 'should emit `feedback-buttons-change` when `value` is changed',
                test: async () => {
                  const el = this.component;
                  const handler = sinon.spy();
                  el.addEventListener('feedback-buttons-change', handler);

                  el.value = 'like';
                  await elementUpdated(el);

                  expect(handler).to.have.been.calledOnce;
                },
              },
            },
          },

          // interaction tests
          interactions: {
            description: 'interactions',
            tests: {
              pressed: {
                description: 'should only have one button with `pressed="true"` at a time',
                test: async () => {
                  const el = this.component;
                  const like = el.shadowRoot!.querySelector<FluentButton>('.like-button')!;
                  const dislike = el.shadowRoot!.querySelector<FluentButton>('.dislike-button')!;

                  expect(like.pressed).to.be.undefined;
                  expect(dislike.pressed).to.be.undefined;

                  el.value = 'like';
                  await elementUpdated(el);
                  expect(like.pressed).to.be.true;
                  expect(dislike.pressed).to.be.undefined;

                  el.value = 'dislike';
                  await elementUpdated(el);
                  expect(like.pressed).to.be.false;
                  expect(dislike.pressed).to.be.true;
                },
              },

              unselect: {
                description: 'should unset the value if selected button is clicked',
                test: async () => {
                  const el = this.component;
                  el.value = 'like';
                  await elementUpdated(el);

                  const likeButton = el.shadowRoot!.querySelector('.like-button') as HTMLElement;
                  expect(el.value).to.equal('like');
                  likeButton.click();
                  await elementUpdated(el);
                  expect(el.value).to.be.undefined;
                },
              },
            },
          },
        },
      },
    });
  }
}
