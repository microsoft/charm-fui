// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { StoryObj } from '@storybook/web-components-vite';
import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import './index.js';
import { html } from 'lit/static-html.js';
import type { FluentAiChat } from './index.js';
import '../button/index.js';
import '../icon/index.js';
import '../progress-bar/index.js';
import '../feedback-buttons/index.js';
import '../dialog/index.js';
import '../drawer/index.js';
import '../divider/index.js';
import '../card/index.js';

const { args, argTypes, events, template } = getStorybookHelpers('fui-ai-chat');

export default {
  title: 'Components/AI Chat',
  component: 'fui-ai-chat',
  args,
  argTypes,
  parameters: {
    actions: {
      handles: events,
    },
  },
};

type Story = StoryObj<FluentAiChat & typeof args>;

export const Default: Story = {
  render: args => html` ${template(args)} `,
};

export const InputFooterSlot: Story = {
  render: args => html`
    ${template(
      args,
      html`
        <fui-button slot="input-footer-actions" icon-only
          ><fui-icon class="action-icon" name="apps" label="apps"></fui-icon
        ></fui-button>
      `
    )}
  `,
};

export const InputHandleUserInput: Story = {
  render: args =>
    html`${template(args)}
      <script type="module">
        const component = document.querySelector('fui-ai-chat');
        component.addEventListener('ai-chat-input', e => {
          alert(JSON.stringify(e.detail, null, 2));
        });
      </script>`,
  args: {
    label: 'user input example chat window',
  },
};

export const InputAddText: Story = {
  render: args =>
    html`${template(args)}
      <br />
      <fui-divider> </fui-divider>
      <br />
      <fui-button appearance="outline" id="add-text-button">Add text</fui-button>
      <script type="module">
        const component = document.querySelector('fui-ai-chat');
        const button = document.getElementById('add-text-button');
        button.addEventListener('click', () => component.addText('Hello world!'));
      </script>`,
  args: {
    label: 'user input example chat window',
  },
};

export const InputMaxlength: Story = {
  render: args => html`${template(args)}`,
  args: {
    label: 'maxlength example chat window',
    maxlength: 10,
  },
};

export const InputAllowInputOverMaxlength: Story = {
  render: args =>
    html`${template(args)}
      <script type="module">
        const component = document.querySelector('fui-ai-chat');
        component.addEventListener('input', e => {
          if (e.target.input.value.length > component.maxlength) {
            e.target.errorMessage = 'You have exceeded the maximum character limit.';
          } else {
            e.target.errorMessage = '';
          }
        });
      </script> `,
  args: {
    label: 'maxlength example chat window',
    maxlength: 10,
    'allow-input-over-maxlength': true,
  },
};

export const InputErrorMessage: Story = {
  render: args =>
    html`${template(args)}

      <script type="module">
        const component = document.querySelector('fui-ai-chat');
        component.addEventListener('input', e => {
          if (e.target.input.value.length > 0) {
            e.target.errorMessage = undefined;
          } else {
            e.target.errorMessage = 'Please enter a message';
          }
        });
      </script> `,
  args: {
    label: 'error message example chat window',
    'error-message': 'Please enter a message',
  },
};

export const InputDisabled: Story = {
  render: args => html` ${template(args)} `,
  args: {
    label: 'disable input example chat window',
    'disable-input': true,
  },
};

export const ResponseContent: Story = {
  render: args => html`
    ${template(args)}

    <script type="module">
      const component = document.querySelector('fui-ai-chat');
      component.addResponse({
        value:
          'Mona said that Summit Center project is set to start pre-construction planning and site preparation for the new arena in Atlanta April 2023. The project is set to go into the following year.',
      });
    </script>
  `,
  args: {
    label: 'response content example chat window',
  },
};

export const ResponseFeedback: Story = {
  render: args => html`
    ${template(args)}

    <script type="module">
      const component = document.querySelector('fui-ai-chat');
      component.addResponse({
        value:
          'Mona said that Summit Center project is set to start pre-construction planning and site preparation for the new arena in Atlanta April 2023. The project is set to go into the following year.',
      });

      component.addEventListener('ai-chat-feedback', e => {
        if (e.detail.value === undefined) {
          alert('No feedback provided');
        } else {
          alert(JSON.stringify(e.detail, null, 2));
        }
      });
    </script>
  `,
  args: {
    label: 'feedback example chat window',
  },
};

export const ResponseContentHideElements: Story = {
  render: args => html`
    ${template(args)}

    <script type="module">
      const component = document.querySelector('fui-ai-chat');
      component.addResponse({
        value:
          'Mona said that Summit Center project is set to start pre-construction planning and site preparation for the new arena in Atlanta April 2023. The project is set to go into the following year.',
        hideAiDisclaimer: true,
        hideFeedback: true,
        hideHeader: true,
      });
    </script>
  `,
  args: {
    label: 'hide elements example chat window',
  },
};

export const ResponseAction: Story = {
  render: args => html`
    ${template(args)}

    <script type="module">
      const component = document.querySelector('fui-ai-chat');
      component.addResponse({
        value:
          'Mona said that Summit Center project is set to start pre-construction planning and site preparation for the new arena in Atlanta April 2023. The project is set to go into the following year.',
        actions: [
          {
            type: 0,
            data: 'This provides context for Thing 1',
            content: 'Do Thing 1',
          },
          {
            type: 1,
            data: 'This provides context for Thing 2',
            content: 'Do Thing 2',
          },
        ],
      });

      component.addEventListener('ai-chat-action', e => {
        alert(JSON.stringify(e.detail, null, 2));
      });
    </script>
  `,
  args: {
    label: 'insights example chat window',
  },
};

export const ResponseSlottingAction: Story = {
  render: args => html`
    ${template(
      args,
      html`
        <fui-button slot="response-1-actions">
          <fui-icon name="copy" slot="start"></fui-icon>
          Copy
        </fui-button>
      `
    )}

    <script type="module">
      const component = document.querySelector('fui-ai-chat');
      component.addResponse({
        value:
          'Mona said that Summit Center project is set to start pre-construction planning and site preparation for the new arena in Atlanta April 2023. The project is set to go into the following year.',
      });

      component.addEventListener('ai-chat-action', e => {
        alert(JSON.stringify(e.detail, null, 2));
      });
    </script>
  `,
  args: {
    label: 'slotted insights example chat window',
  },
};

export const ResponseSlottingIcon: Story = {
  render: args => html`
    ${template(
      args,
      html`
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 2048 2048" width="18" slot="response-heading-icon">
          <path
            d="M743 569q-45 53-102 128T525 861t-117 184-102 189-72 180-28 156q0 38 10 71l-1 5q-4 0-6-2-51-64-90-138t-65-154-40-163-14-165q0-100 20-200t59-195 96-180 130-154q4-4 15-5t15-2q31 0 67 15t76 39 78 54 74 60 64 59 49 47l1 4-1 3zM305 295h1-1zm1437 0h1-1zm-30-7q5 0 15 1t16 6q73 69 130 154t96 179 59 195 20 201q0 82-13 165t-40 162-66 154-90 139q-2 2-6 2l-1-5q10-33 10-71 0-69-27-155t-72-180-102-190-117-184-117-164-102-129l-1-3 1-1 1-2q19-19 48-47t65-58 73-61 77-54 75-39 68-15zM487 156l2-5Q614 76 746 38t278-38q146 0 277 37t256 113l2 5-5 1q-31-7-68-7-56 0-116 13t-121 36-117 49-106 55l-2 1-2-1q-48-27-105-54t-117-49-120-36-116-14q-18 0-36 1t-36 7l-5-1zM350 1795v-1 1zm677-972q37 28 86 70t106 96 115 114 116 126 107 131 89 128 60 120 22 106q0 23-7 43t-23 38q-21 21-48 41t-52 37q-128 86-274 130t-300 45q-154 0-300-44t-274-131q-25-17-52-37t-48-41q-16-17-23-37t-7-44q0-48 22-105t60-120 88-129 107-131 116-126 116-114 105-95 87-71l3-2 3 2z"
          />
        </svg>
      `
    )}

    <script type="module">
      const component = document.querySelector('fui-ai-chat');
      component.addResponse({
        value: 'First response!',
      });
      component.addResponse({
        value: 'Second response!',
      });
    </script>
  `,
};

export const ResponseSlottingBody: Story = {
  render: args => html`
    ${template(
      args,
      html`
        <div slot="response-1-body">
          <p>
            Mona said that Summit Center project is set to start pre-construction planning and site preparation for the
            new arena in Atlanta April 2023. The project is set to go into the following year.
          </p>

          <p>Summit Center Estimated Timeline:</p>
          <ul>
            <li>April-June: Pre-construction planning and site preparation</li>
            <li>July-September: Construction begins</li>
            <li>October-December: structural work</li>
            <li>January - April (Next Year): Completion of finishes and fixtures</li>
            <li>
              May - August (Next Year): Commissioning and testing of systems, final site work, and obtaining final
              approvals for the arena.
            </li>
          </ul>
        </div>
      `
    )}

    <script type="module">
      const component = document.querySelector('fui-ai-chat');
      component.addResponse({});
    </script>
  `,
  args: {
    label: 'slotted insights example chat window',
  },
};

export const AddInputResponseSuggestion: Story = {
  render: args => html`
    ${template(args)}

    <br />
    <button class="add-response">Add response</button>
    <button class="add-input">Add input</button>

    <script type="module">
      let component = document.querySelector('fui-ai-chat');
      const button = document.querySelector('.add-response');
      button.addEventListener('click', () => {
        component.addResponse({
          value:
            'Mona said that Summit Center project is set to start pre-construction planning and site preparation for the new arena in Atlanta April 2023. The project is set to go into the following year.',
          suggestions: [
            'Catch me up on the meeting I missed this morning',
            'How do I write a Contoso project brief?',
            'What are the OKRs this quarter?',
          ],
        });
      });

      const buttonInput = document.querySelector('.add-input');
      buttonInput.addEventListener('click', () => {
        component.addInput({
          value: 'Catch me up on the meeting I missed this morning.',
        });
      });
    </script>
  `,
};

export const PromptGuide: Story = {
  render: args => html`
    ${template(args)}

    <fui-dialog heading="More prompts to try" class="prompt-guide-dialog">
      <div class="cards">
        <fui-card appearance="filled">
          <div slot="media" class="d-flex align-center gap-sm font-base400">
            <fui-icon
              class="card-icon"
              url="https://api.iconify.design/fluent:edit-line-horizontal-3-24-regular.svg"
            ></fui-icon>
            <span class="font-semi-bold">Multi-step example</span>
          </div>
          <p class="font-base300">
            I need to write a proposal about X, can you create an outline? Now, please draft the first section and...
          </p>
        </fui-card>

        <fui-card appearance="filled">
          <div slot="media" class="d-flex align-center gap-sm font-base400">
            <fui-icon
              class="card-icon"
              url="https://api.iconify.design/fluent:edit-line-horizontal-3-24-regular.svg"
            ></fui-icon>
            <span class="font-semi-bold">Understand the document</span>
          </div>
          <p class="font-base300">
            Please summarize the key takeaways from the document, with the following points in mind:
          </p>
        </fui-card>

        <fui-card appearance="filled">
          <div slot="media" class="d-flex align-center gap-sm font-base400">
            <fui-icon
              class="card-icon"
              url="https://api.iconify.design/fluent:edit-line-horizontal-3-24-regular.svg"
            ></fui-icon>
            <span class="font-semi-bold">Generate 5 ideas</span>
          </div>
          <p class="font-base300">Write an article for my team on the importance of showing up to meetings on time.</p>
        </fui-card>

        <fui-card appearance="filled">
          <div slot="media" class="d-flex align-center gap-sm font-base400">
            <fui-icon
              class="card-icon"
              url="https://api.iconify.design/fluent:edit-line-horizontal-3-24-regular.svg"
            ></fui-icon>
            <span class="font-semi-bold">Brainstorm ideas for a topic</span>
          </div>
          <p class="font-base300">
            Write a 2 page article about the importance of wellbeing in English, word limit 200 characters.
          </p>
        </fui-card>
      </div>

      <fui-button slot="footer" appearance="link" href="https://example.com/" target="_blank">
        Explore example prompts
        <fui-icon name="open-in-new-window" slot="end"></fui-icon>
      </fui-button>
    </fui-dialog>

    <style>
      .cards {
        display: grid;
        grid-template-columns: repeat(2, 1fr);
        grid-auto-rows: 1fr;
        gap: var(--spacing-md);
        place-items: center;
        align-items: stretch;
      }
    </style>

    <script type="module">
      const component = document.querySelector('fui-ai-chat');
      const dialog = document.querySelector('.prompt-guide-dialog');
      component.addEventListener('ai-chat-prompt-guide', () => dialog.show());
    </script>
  `,
  args: {
    label: 'prompt guide example chat window',
    'prompt-guide': true,
  },
};

export const PromptGuideWithSuggestion: Story = {
  render: args => html`
    ${template(args)}

    <br />
    <button class="add-response">Add response</button>
    <button class="add-input">Add input</button>

    <fui-dialog heading="More prompts to try" class="prompt-guide-dialog">
      <div class="cards">
        <fui-card appearance="filled">
          <div slot="media" class="d-flex align-center gap-sm font-base400">
            <fui-icon
              class="card-icon"
              url="https://api.iconify.design/fluent:edit-line-horizontal-3-24-regular.svg"
            ></fui-icon>
            <span class="font-semi-bold">Multi-step example</span>
          </div>
          <p class="font-base300">
            I need to write a proposal about X, can you create an outline? Now, please draft the first section and...
          </p>
        </fui-card>

        <fui-card appearance="filled">
          <div slot="media" class="d-flex align-center gap-sm font-base400">
            <fui-icon
              class="card-icon"
              url="https://api.iconify.design/fluent:edit-line-horizontal-3-24-regular.svg"
            ></fui-icon>
            <span class="font-semi-bold">Understand the document</span>
          </div>
          <p class="font-base300">
            Please summarize the key takeaways from the document, with the following points in mind:
          </p>
        </fui-card>

        <fui-card appearance="filled">
          <div slot="media" class="d-flex align-center gap-sm font-base400">
            <fui-icon
              class="card-icon"
              url="https://api.iconify.design/fluent:edit-line-horizontal-3-24-regular.svg"
            ></fui-icon>
            <span class="font-semi-bold">Generate 5 ideas</span>
          </div>
          <p class="font-base300">Write an article for my team on the importance of showing up to meetings on time.</p>
        </fui-card>

        <fui-card appearance="filled">
          <div slot="media" class="d-flex align-center gap-sm font-base400">
            <fui-icon
              class="card-icon"
              url="https://api.iconify.design/fluent:edit-line-horizontal-3-24-regular.svg"
            ></fui-icon>
            <span class="font-semi-bold">Brainstorm ideas for a topic</span>
          </div>
          <p class="font-base300">
            Write a 2 page article about the importance of wellbeing in English, word limit 200 characters.
          </p>
        </fui-card>
      </div>

      <fui-button slot="footer" appearance="link" href="https://example.com/" target="_blank">
        Explore example prompts
        <fui-icon name="open-in-new-window" slot="end"></fui-icon>
      </fui-button>
    </fui-dialog>

    <style>
      .cards {
        display: grid;
        grid-template-columns: repeat(2, 1fr);
        grid-auto-rows: 1fr;
        gap: var(--spacing-md);
        place-items: center;
        align-items: stretch;
      }
    </style>

    <script type="module">
      const component = document.querySelector('fui-ai-chat');
      const dialog = document.querySelector('.prompt-guide-dialog');
      component.addEventListener('ai-chat-prompt-guide', () => dialog.show());

      const button = document.querySelector('.add-response');
      button.addEventListener('click', () => {
        component.addResponse({
          value:
            'Mona said that Summit Center project is set to start pre-construction planning and site preparation for the new arena in Atlanta April 2023. The project is set to go into the following year.',
          suggestions: [
            'Catch me up on the meeting I missed this morning',
            'How do I write a Contoso project brief?',
            'What are the OKRs this quarter?',
          ],
        });
      });

      const buttonInput = document.querySelector('.add-input');
      buttonInput.addEventListener('click', () => {
        component.addInput({
          value: 'Catch me up on the meeting I missed this morning.',
        });
      });
    </script>
  `,
  args: {
    label: 'prompt guide example chat window',
    'prompt-guide': true,
  },
};

export const PromptStarter: Story = {
  render: args => html`
    ${template(
      args,
      html`
        <div slot="response-1-body">
          <p>
            Hi Kat, <br />
            Ready to explore? Select one of the suggestions below to get started...
          </p>

          <div class="prompt-buttons">
            <fui-button class="prompt">
              Summarize
              <span slot="subtext">Review key points in file</span>
              <fui-icon slot="start" name="person"></fui-icon>
            </fui-button>

            <fui-button class="prompt">
              Create
              <span slot="subtext">Write more about...</span>
              <fui-icon slot="start" name="person"></fui-icon>
            </fui-button>

            <fui-button class="prompt">
              Ask
              <span slot="subtext">Tell me about my day</span>
              <fui-icon slot="start" name="person"></fui-icon>
            </fui-button>
          </div>
        </div>

        <style>
          .prompt-buttons {
            display: flex;
            gap: var(--spacing-sm);
            flex-wrap: wrap;
          }

          .prompt-buttons fui-button::part(button-control) {
            justify-content: flex-start;
            padding: var(--button-padding-y, 4px) var(--spacing-sm, 4px);
          }

          .prompt {
            flex-grow: 1;
            --button-icon-size: var(--font-size-base500);
            --button-subtext-font-size: var(--font-size-base300);
          }
        </style>
      `
    )}

    <script type="module">
      const component = document.querySelector('fui-ai-chat');
      const buttons = document.querySelectorAll('.prompt');
      buttons.forEach(button => {
        button.addEventListener('click', () => {
          component.addText(button.querySelector('[slot="subtext"]').innerText);
        });
      });
      component.addResponse({
        hideAiDisclaimer: true,
        hideFeedback: true,
      });
    </script>
  `,
  args: {
    label: 'prompt starter example chat window',
  },
};

export const ResponseConversationLimiter: Story = {
  render: args => html`
    ${template(args)}

    <script type="module">
      const component = document.querySelector('fui-ai-chat');
      component.addEventListener('ai-chat-input', e => {
        if (component.responseCount > component.maxResponseCount - 1) {
          return;
        }
        component.addResponse({
          count: component.responseCount + 1,
          value: 'Sample response with response count limiter.',
        });
      });
    </script>
  `,
  args: {
    'max-response-count': 7,
    'hide-response-count-until-remaining': 5,
    label: 'conversation limiter example chat window',
  },
};

export const ResponseCitation: Story = {
  render: args => html`
    ${template(args)}

    <script type="module">
      const copilot = document.querySelector('fui-ai-chat');
      copilot.addResponse({
        value:
          'Lorem ipsum dolor sit amet, consectetur [^1] adipiscing elit, sed do eiusmod tempor incididunt [^2] ut labore et dolore magna aliqua.',
        references: [
          {
            title: '2023 project planning',
            primaryText: 'primary',
            secondaryText: 'secondary',
            tertiaryText: 'tertiary',
            excerpt:
              '“...Summit Center is set to start pre-construction planning and site preparation for the new arena in Atlanta April 2023…”',
            graphicURL:
              'data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%3E%3Crect%20x%3D%225%22%20y%3D%222%22%20width%3D%2214%22%20height%3D%2220%22%20rx%3D%222%22%20fill%3D%22%23eef2f6%22%20stroke%3D%22%23334155%22%2F%3E%3Cpath%20d%3D%22M8%208h8M8%2012h8M8%2016h5%22%20fill%3D%22none%22%20stroke%3D%22%23334155%22%20stroke-width%3D%222%22%2F%3E%3C%2Fsvg%3E',
            name: 'DOCX file type',
          },
          {
            title: '2024 project planning',
            primaryText: 'primary',
            secondaryText: 'secondary',
            excerpt:
              '“...Summit Center is set to start pre-construction planning and site preparation for the new arena in Atlanta April 2023…”',
            graphicURL:
              'data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%3E%3Crect%20x%3D%223%22%20y%3D%223%22%20width%3D%2218%22%20height%3D%2218%22%20rx%3D%222%22%20fill%3D%22%23eef2f6%22%20stroke%3D%22%23334155%22%2F%3E%3Cpath%20d%3D%22M3%209h18M3%2015h18M9%203v18M15%203v18%22%20stroke%3D%22%23334155%22%2F%3E%3C%2Fsvg%3E',
            name: 'XLSX file type',
          },
          {
            title: 'Example external URL',
            graphicURL: 'https://api.iconify.design/fluent:document-24-regular.svg',
            name: 'Documentation',
            linkURL: 'http://www.microsoft.com/',
            linkText: 'Microsoft',
          },
        ],
      });
    </script>
  `,
};

export const Loading: Story = {
  render: args => html`
    ${template(args)}

    <script type="module">
      const component = document.querySelector('fui-ai-chat');

      component.addEventListener('ai-chat-input', e => {
        component.loadingLabel = 'OK...';
        component.loading = true;

        // Label updates in sequence
        const labels = [
          { time: 0, text: 'OK...' },
          { time: 3000, text: 'OK... I’ll summarize what you missed this morning...' },
          { time: 6000, text: 'Generating the summary...' },
        ];

        labels.forEach(label => {
          setTimeout(() => (component.loadingLabel = label.text), label.time);
        });

        setTimeout(() => (component.loading = false), 8000);
      });

      component.addEventListener('ai-chat-cancel', e => {
        component.loading = false;
      });

      component.addEventListener('ai-chat-regenerate', e => {
        component.loading = true;
        setTimeout(() => (component.loading = false), 8_000);
      });
    </script>
  `,
};

export const Transcript: Story = {
  render: args => html`
    <!-- A height is set on the copilot's wrapper to demonstrate the overflow scrolling feature. The copilot stretch over 100% height of its wrapper by design.  -->
    <div style="height:600px;">${template(args)}</div>

    <div style="margin-top: 16px; text-align: center;">
      <fui-button id="show-transcript">Show Transcript</fui-button>
    </div>

    <script type="module">
      const component = document.querySelector('fui-ai-chat');
      component.transcript = [
        {
          id: 'response-1',
          timestamp: '5/31/2023, 9:47:59 AM',
          response: {
            value: 'How Can I help you today?',
          },
        },
        {
          id: 'input-1',
          timestamp: '5/31/2023, 9:48:03 AM',
          response: {
            value:
              'Stop. Who would cross the Bridge of Death must answer me these questions three, ere the other side he see.',
          },
        },
        {
          id: 'response-2',
          timestamp: '5/31/2023, 9:48:04 AM',
          response: {
            value: 'Ask me the questions, bridge keeper. I am not afraid.',
          },
        },
        {
          id: 'input-2',
          timestamp: '5/31/2023, 9:48:09 AM',
          response: { value: 'What… is your name?' },
        },
        {
          id: 'response-3',
          timestamp: '5/31/2023, 9:48:10 AM',
          response: {
            value: 'My name is Sir Lancelot of Camelot.',
          },
        },
        {
          id: 'input-3',
          timestamp: '5/31/2023, 9:48:13 AM',
          response: { value: 'What… is your quest?' },
        },
        {
          id: 'response-4',
          timestamp: '5/31/2023, 9:48:15 AM',
          response: {
            value: 'To seek the Holy Grail.',
          },
        },
        {
          id: 'input-4',
          timestamp: '5/31/2023, 9:48:18 AM',
          response: { value: 'What… is your favourite colour?' },
        },
        {
          id: 'response-5',
          timestamp: '5/31/2023, 9:48:15 AM',
          response: {
            value: 'Blue.',
          },
        },
        {
          id: 'input-5',
          timestamp: '5/31/2023, 9:48:18 AM',
          response: { value: 'Go on. Off you go.' },
        },
        {
          id: 'response-6',
          timestamp: '5/31/2023, 9:48:15 AM',
          response: {
            value: 'Oh, thank you. Thank you very much.',
          },
        },
      ];

      document
        .getElementById('show-transcript')
        .addEventListener('click', () => alert(JSON.stringify(component.transcript, null, 2)));
    </script>
  `,
  args: {
    'save-transcript': true,
    label: 'transcript example chat window',
  },
};

export const Markdown: Story = {
  render: args => html`
    ${template(
      args,
      html`
        <script type="module">
          const component = document.querySelector('fui-ai-chat');
          component.addResponse({
            value:
              'Lorem ipsum dolor sit amet, [consectetur adipiscing](#/enablers/components/copilot?id=setting-the-body-content) elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.\\n### Lists\\n- Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.\\n- Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.\\n### Tables\\n| Item | Price | # In stock \\n|--------------|-----------|------------|\\n| Juicy Apples | 1.99 | *7* |\\n| Bananas | **1.89** | 5234 |',
          });
        </script>
      `
    )}
  `,
};
export const Sidecar: Story = {
  render: args => html`
    <div class="sidecar-example">
      <fui-drawer inline no-header size="medium" class="chat-pane">
        ${template(
          args,
          html`
            <div slot="response-1-body">
              <p>Hi Kat, <br />Ready to explore? Select one of the suggestions below to get started...</p>
              <div class="prompt-buttons">
                ${['Summarize', 'Create', 'Ask'].map(
                  (text, i) => html`
                    <fui-button class="prompt">
                      ${text}
                      <span slot="subtext"
                        >${['Review key points in file', 'Write more about...', 'Tell me about my day'][i]}</span
                      >
                      <fui-icon slot="start" name="person"></fui-icon>
                    </fui-button>
                  `
                )}
              </div>
            </div>
          `
        )}
      </fui-drawer>

      <div class="page-content">
        <fui-button appearance="outline" class="openBtn">Toggle AI Chat</fui-button>
        <article>
          <p>
            Integer nec nulla vitae lacus ultricies euismod. Integer libero nulla, ultricies ut rhoncus vestibulum,
            pulvinar vitae metus. Ut rhoncus felis id condimentum pretium. Curabitur ipsum mi, venenatis a quam ut,
            auctor dapibus sem.
          </p>
          <p>
            Fusce euismod massa at nisi congue, id tempor libero congue. Sed congue elit ac magna efficitur, at placerat
            libero suscipit. Nunc ullamcorper sed ligula sed rutrum. Lorem ipsum dolor sit amet, consectetur adipiscing
            elit.
          </p>
          <p>
            Sed congue mauris vel dui viverra maximus. Praesent quis aliquam velit, at scelerisque metus. Nam fringilla
            placerat velit quis egestas.
          </p>
        </article>
      </div>
    </div>

    <script type="module">
      const container = document.querySelector('.sidecar-example');
      const pane = container.querySelector('.chat-pane');
      const openBtn = container.querySelector('.openBtn');
      const component = container.querySelector('fui-ai-chat');
      const buttons = container.querySelectorAll('.prompt');

      openBtn.addEventListener('click', () => pane.toggle());

      // Set up the prompt starter
      buttons.forEach(button => {
        button.addEventListener('click', () => {
          const subtext = button.querySelector('[slot="subtext"]').innerText;
          component.addText(subtext);
        });
      });

      component.addResponse({
        hideAiDisclaimer: true,
        hideFeedback: true,
      });

      const addResponse = (value, loading = false) => {
        component.loading = loading;
        setTimeout(() => {
          component.loading = false;
          component.addResponse({
            count: component.responseCount,
            value,
          });
        }, 1000);
      };

      component.addEventListener('ai-chat-input', () => {
        if (component.responseCount <= component.maxResponseCount) {
          // wait for loading if the response count is odd
          const isOdd = component.responseCount % 2 === 1;
          addResponse(isOdd ? 'Sample response after loading.' : 'Sample response.', isOdd);
        }
      });

      component.addEventListener('ai-chat-regenerate', () => {
        if (component.responseCount < component.maxResponseCount) {
          addResponse('Sample regenerated response.', true);
        }
      });

      component.addEventListener('input', e => {
        const input = e.target.input.value;
        e.target.errorMessage = input.length > component.maxlength ? 'Exceed limit' : '';
      });
    </script>

    <style>
      .sidecar-example {
        display: grid;
        grid-template-columns: auto 1fr;
        border: 1px solid var(--default-border-color);
      }

      .sidecar-example .page-content {
        margin: var(--spacing-md);
      }

      .sidecar-example [ai-chat] {
        height: 600px;
      }

      .sidecar-example [drawer]::part(drawer-inline) {
        --push-pane-body-padding-x: 0;
        --push-pane-divider-color: var(--default-border-color);
        --push-pane-transition:
          opacity var(--duration-ultra-slow) var(--timing-function-decelerate-mid),
          padding var(--duration-ultra-slow) var(--timing-function-decelerate-mid);
        --push-pane-body-padding-y: var(--spacing-xxl) var(--spacing-none);
      }

      .sidecar-example [ai-chat]::part(ai-chat-content) {
        padding-left: var(--spacing-lg);
        padding-right: var(--spacing-sm);
        scrollbar-gutter: stable;
      }

      .sidecar-example [ai-chat]::part(ai-chat-footer) {
        padding-inline: var(--spacing-lg);
      }

      .prompt-buttons {
        display: flex;
        flex-direction: column;
        gap: var(--spacing-sm);
      }

      .prompt {
        flex-grow: 1;
        --button-icon-size: var(--font-size-base500);
        --button-subtext-font-size: var(--font-size-base300);
      }
    </style>
  `,
  args: {
    label: 'Full example chat window',
    'max-response-count': 10,
    maxlength: 25,
    'allow-input-over-maxlength': true,
  },
};
