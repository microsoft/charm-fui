// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import React, { useEffect, useRef, useState } from 'react';
import { Meta, StoryObj } from '@storybook/react-vite';
import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import {
  FluentAiChat,
  FluentButton,
  FluentIcon,
  FluentDialog,
  FluentDivider,
  FluentCard,
  FluentAiChatElement,
} from '../../../react/index.js';

const { args, reactArgTypes, events } = getStorybookHelpers('fui-accordion-item');

const meta: Meta<typeof FluentAiChat> = {
  title: 'Components/AI Chat',
  component: FluentAiChat,
  args,
  argTypes: reactArgTypes,
  parameters: {
    actions: {
      handles: events,
    },
  },
};

export default meta;

type Story = StoryObj<typeof FluentAiChat | typeof args>;

export const Default: Story = {
  render: args => <FluentAiChat {...args}></FluentAiChat>,
};

export const InputFooterSlot: Story = {
  render: args => (
    <>
      <FluentAiChat {...args}>
        <FluentButton iconOnly slot="input-footer-actions">
          <FluentIcon name="apps" label="apps" />
        </FluentButton>
      </FluentAiChat>
    </>
  ),
};

export const InputHandleUserInput: Story = {
  render: () => {
    const handleInput = e => {
      alert(JSON.stringify(e.detail, null, 2));
    };
    return <FluentAiChat {...args} onAiChatInput={handleInput} label="user input example chat window" />;
  },
};

export const InputAddText: Story = {
  render: () => {
    const aiChatRef = useRef<FluentAiChatElement>(null);

    const handleClick = () => {
      aiChatRef.current!.addText('Hello world!');
    };

    return (
      <>
        <FluentAiChat {...args} ref={aiChatRef} label="Add text in input chat window" />
        <br />
        <FluentDivider />
        <br />
        <FluentButton onClick={handleClick}>Add text</FluentButton>
      </>
    );
  },
};

export const InputMaxlength: Story = {
  render: args => <FluentAiChat {...args}></FluentAiChat>,
  args: {
    label: 'maxlength example chat window',
    maxlength: 10,
  },
};

export const InputAllowInputOverMaxlength: Story = {
  render: args => {
    const [errorMessage, setErrorMessage] = useState('');

    const handleInput = (e: Event) => {
      const target = e.target! as FluentAiChatElement;
      if (target.input!.value.length > target.maxlength) {
        setErrorMessage('You have exceeded the maximum character limit.');
      } else {
        setErrorMessage('');
      }
    };

    return (
      <>
        <FluentAiChat
          {...args}
          onInput={handleInput}
          errorMessage={errorMessage}
          maxlength={10}
          allowInputOverMaxlength
        />
      </>
    );
  },
  args: {
    label: 'allow input over max length example chat window',
  },
};

export const InputErrorMessage: Story = {
  render: args => {
    const [errorMessage, setErrorMessage] = useState('Please enter a message');

    const handleInput = (e: Event) => {
      const target = e.target;
      if (target!.input!.value.length > 0) {
        setErrorMessage('');
      } else {
        setErrorMessage('Please enter a message');
      }
    };

    return (
      <>
        <FluentAiChat {...args} onInput={handleInput} errorMessage={errorMessage} />
      </>
    );
  },
  args: {
    label: 'error message example chat window',
  },
};

export const InputDisabled: Story = {
  render: args => <FluentAiChat {...args}></FluentAiChat>,
  args: {
    label: 'disable input example chat window',
    'disable-input': true,
  },
};

export const ResponseContent: Story = {
  render: () => {
    const aiChatRef = useRef<FluentAiChatElement>(null);
    const sampletResponse = {
      value:
        'Mona said that Summit Center project is set to start pre-construction planning and site preparation for the new arena in Atlanta April 2023. The project is set to go into the following year.',
    };

    useEffect(() => {
      aiChatRef.current!.addResponse(sampletResponse);
    }, [aiChatRef]);

    return (
      <>
        <FluentAiChat {...args} ref={aiChatRef} label="value example chat window" />
      </>
    );
  },
};

export const ResponseFeedback: Story = {
  render: () => {
    const aiChatRef = useRef<FluentAiChatElement>(null);
    const sampletResponse = {
      value:
        'Mona said that Summit Center project is set to start pre-construction planning and site preparation for the new arena in Atlanta April 2023. The project is set to go into the following year.',
    };

    useEffect(() => {
      aiChatRef.current!.addResponse(sampletResponse);
    }, [aiChatRef]);

    const handleFeedback = e => {
      if (e.detail.value === undefined) {
        alert('No feedback provided');
      } else {
        alert(JSON.stringify(e.detail, null, 2));
      }
    };

    return (
      <>
        <FluentAiChat
          {...args}
          ref={aiChatRef}
          label="feedback example chat window"
          onAiChatFeedback={handleFeedback}
        />
      </>
    );
  },
};

export const ResponseContentHideElements: Story = {
  render: () => {
    const aiChatRef = useRef<FluentAiChatElement>(null);
    const sampletResponse = {
      value:
        'Mona said that Summit Center project is set to start pre-construction planning and site preparation for the new arena in Atlanta April 2023. The project is set to go into the following year.',
      hideAiDisclaimer: true,
      hideFeedback: true,
    };

    useEffect(() => {
      aiChatRef.current!.addResponse(sampletResponse);
    }, [aiChatRef]);

    return (
      <>
        <FluentAiChat {...args} ref={aiChatRef} />
      </>
    );
  },
  args: {
    'hide-elements': ['timestamp', 'response-actions'],
    label: 'hide elements example chat window',
  },
};

export const ResponseAction: Story = {
  render: () => {
    const aiChatRef = useRef<FluentAiChatElement>(null);
    const sampletResponse = {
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
    };

    useEffect(() => {
      aiChatRef.current!.addResponse(sampletResponse);
    }, [aiChatRef]);

    const handleAction = e => {
      alert(`You clicked "${e.detail.content}" from "${e.detail.promptId}"!`);
    };

    return (
      <>
        <FluentAiChat {...args} ref={aiChatRef} label="insights example chat window" onAiChatAction={handleAction} />
      </>
    );
  },
};

export const ResponseSlottedAction: Story = {
  render: () => {
    const aiChatRef = useRef<FluentAiChatElement>(null);
    const sampletResponse = {
      value:
        'Mona said that Summit Center project is set to start pre-construction planning and site preparation for the new arena in Atlanta April 2023. The project is set to go into the following year.',
    };

    useEffect(() => {
      aiChatRef.current!.addResponse(sampletResponse);
    }, [aiChatRef]);

    const handleAction = e => {
      alert(`You clicked "${e.detail.content}" from "${e.detail.promptId}"!`);
    };

    return (
      <>
        <FluentAiChat {...args} ref={aiChatRef} label="insights example chat window" onAiChatAction={handleAction}>
          <FluentButton slot="response-1-actions">
            <FluentIcon name="copy" slot="start" />
            Copy
          </FluentButton>
        </FluentAiChat>
      </>
    );
  },
};

export const ResponseSlottingIcon: Story = {
  render: () => {
    const aiChatRef = useRef<FluentAiChatElement>(null);

    useEffect(() => {
      aiChatRef.current!.addResponse({
        value: 'First response!',
      });
      aiChatRef.current!.addResponse({
        value: 'Second response!',
      });
    }, [aiChatRef]);

    return (
      <>
        <>
          <FluentAiChat ref={aiChatRef} label="response icon example chat window">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 2048 2048" width="18" slot="response-heading-icon">
              <path d="M743 569q-45 53-102 128T525 861t-117 184-102 189-72 180-28 156q0 38 10 71l-1 5q-4 0-6-2-51-64-90-138t-65-154-40-163-14-165q0-100 20-200t59-195 96-180 130-154q4-4 15-5t15-2q31 0 67 15t76 39 78 54 74 60 64 59 49 47l1 4-1 3zM305 295h1-1zm1437 0h1-1zm-30-7q5 0 15 1t16 6q73 69 130 154t96 179 59 195 20 201q0 82-13 165t-40 162-66 154-90 139q-2 2-6 2l-1-5q10-33 10-71 0-69-27-155t-72-180-102-190-117-184-117-164-102-129l-1-3 1-1 1-2q19-19 48-47t65-58 73-61 77-54 75-39 68-15zM487 156l2-5Q614 76 746 38t278-38q146 0 277 37t256 113l2 5-5 1q-31-7-68-7-56 0-116 13t-121 36-117 49-106 55l-2 1-2-1q-48-27-105-54t-117-49-120-36-116-14q-18 0-36 1t-36 7l-5-1zM350 1795v-1 1zm677-972q37 28 86 70t106 96 115 114 116 126 107 131 89 128 60 120 22 106q0 23-7 43t-23 38q-21 21-48 41t-52 37q-128 86-274 130t-300 45q-154 0-300-44t-274-131q-25-17-52-37t-48-41q-16-17-23-37t-7-44q0-48 22-105t60-120 88-129 107-131 116-126 116-114 105-95 87-71l3-2 3 2z" />
            </svg>
          </FluentAiChat>
        </>
      </>
    );
  },
};

export const ResponseSlottingBody: Story = {
  render: () => {
    const aiChatRef = useRef<FluentAiChatElement>(null);

    useEffect(() => {
      aiChatRef.current!.addResponse({});
    }, [aiChatRef]);

    return (
      <>
        <>
          <FluentAiChat ref={aiChatRef} label="response content example chat window">
            <div slot="response-1-body">
              <p>
                Mona said that Summit Center project is set to start pre-construction planning and site preparation for
                the new arena in Atlanta April 2023. The project is set to go into the following year.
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
          </FluentAiChat>
        </>
      </>
    );
  },
};

export const AddInputResponseSuggestion: Story = {
  render: () => {
    const aiChatRef = useRef<FluentAiChatElement>(null);

    const handleAddResponseClick = () => {
      aiChatRef.current!.addResponse({
        value:
          'Mona said that Summit Center project is set to start pre-construction planning and site preparation for the new arena in Atlanta April 2023. The project is set to go into the following year.',
        suggestions: [
          'Catch me up on the meeting I missed this morning',
          'How do I write a Contoso project brief?',
          'What are the OKRs this quarter?',
        ],
      });
    };

    const handleAddInputClick = () => {
      aiChatRef.current!.addInput({
        value: 'Catch me up on the meeting I missed this morning.',
      });
    };
    return (
      <>
        <FluentAiChat {...args} ref={aiChatRef} label="Add text in input chat window" />
        <br />
        <FluentButton onClick={handleAddResponseClick}>Add response</FluentButton>
        <FluentButton onClick={handleAddInputClick}>Add input</FluentButton>
      </>
    );
  },
};

export const PromptGuide: Story = {
  render: () => {
    const [promptLibraryOpen, setPromptLibraryOpen] = useState(false);
    const styles = `
    #prompt-guide-example .cards{
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      grid-auto-rows: 1fr;
      gap: var(--spacing-md);
      place-items: center;
      align-items: stretch;
    }
  `;

    // Define card titles and content
    const cardsData = [
      {
        title: 'Multi-step example',
        content:
          'I need to write a proposal about X, can you create an outline? Now, please draft the first section and...',
      },
      {
        title: 'Understand the document',
        content: 'Please summarize the key takeaways from the document, with the following points in mind:',
      },
      {
        title: 'Generate 5 ideas',
        content: 'Write an article for my team on the importance of showing up to meetings on time.',
      },
      {
        title: 'Brainstorm ideas',
        content: 'Write a 2-page article about the importance of wellbeing in English, word limit 200 characters.',
      },
    ];

    return (
      <>
        <FluentAiChat
          {...args}
          label="prompt guide example chat window"
          promptGuide
          onAiChatPromptGuide={() => setPromptLibraryOpen(true)}
        />
        <FluentDialog
          heading="More prompts to try"
          open={promptLibraryOpen}
          onDialogHide={() => setPromptLibraryOpen(false)}
        >
          <div className="cards">
            {cardsData.map((card, index) => (
              <FluentCard key={index} appearance="filled">
                <div slot="media" className="d-flex align-center gap-sm font-base400">
                  <FluentIcon
                    className="card-icon"
                    url="https://api.iconify.design/fluent:edit-line-horizontal-3-24-regular.svg"
                  ></FluentIcon>
                  <span className="font-semi-bold">{card.title}</span>
                </div>
                <p className="font-base300">{card.content}</p>
              </FluentCard>
            ))}
          </div>
          <FluentButton slot="footer" appearance="subtle" href="https://example.com/" target="_blank">
            Explore example prompts
          </FluentButton>
        </FluentDialog>
        <style>{styles}</style>
      </>
    );
  },
};

export const PromptStarter: Story = {
  render: () => {
    const styles = `
    .prompt-buttons {
      display: flex;
      gap: var(--spacing-sm);
      flex-wrap: wrap;
    }

    .prompt {
      flex-grow: 1;
      --button-icon-size: var(--font-size-base500);
      --button-subtext-font-size: var(--font-size-base300);
    }
  `;

    const aiChatRef = useRef<FluentAiChatElement>(null);

    const sampletResponse = {
      hideAiDisclaimer: true,
      hideFeedback: true,
    };

    const handlePromptClick = e => {
      aiChatRef.current!.addText(e.target.querySelector('[slot="subtext"]').innerText);
    };

    useEffect(() => {
      aiChatRef.current!.addResponse(sampletResponse);
    }, [aiChatRef]);

    return (
      <>
        <FluentAiChat {...args} ref={aiChatRef} label="prompt starter example chat window">
          <div slot="response-1-body">
            <p>
              Hi Kat, <br /> Ready to explore? Select one of the suggestions below to get started...
            </p>

            <div className="prompt-buttons">
              <FluentButton className="prompt" onClick={e => handlePromptClick(e)}>
                Summarize
                <span slot="subtext">Review key points in file</span>
                <FluentIcon slot="start" name="person" />
              </FluentButton>

              <FluentButton className="prompt" onClick={e => handlePromptClick(e)}>
                Create
                <span slot="subtext">Write more about...</span>
                <FluentIcon slot="start" name="person" />
              </FluentButton>

              <FluentButton className="prompt" onClick={e => handlePromptClick(e)}>
                Ask
                <span slot="subtext">Tell me about my day</span>
                <FluentIcon slot="start" name="person" />
              </FluentButton>
            </div>
          </div>
        </FluentAiChat>
        <style>{styles}</style>
      </>
    );
  },
};

export const ResponseConversationLimiter: Story = {
  render: () => {
    const aiChatRef = useRef<FluentAiChatElement>(null);
    const handleInput = () => {
      if (
        aiChatRef.current!.maxResponseCount === undefined ||
        aiChatRef.current!.responseCount > aiChatRef.current!.maxResponseCount - 1
      ) {
        return;
      }
      aiChatRef.current!.addResponse({
        count: aiChatRef.responseCount + 1,
        value: 'Sample response with response count limiter.',
      });
    };

    return (
      <>
        <FluentAiChat
          {...args}
          ref={aiChatRef}
          label="conversation limiter example chat window"
          onAiChatInput={handleInput}
          maxResponseCount={5}
        />
      </>
    );
  },
};

export const ResponseCitation: Story = {
  render: () => {
    const aiChatRef = useRef<FluentAiChatElement>(null);

    const handleAddResponseClick = () => {
      aiChatRef.current!.addResponse({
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
            tertiaryText: 'tertiary',
            excerpt:
              '“...Summit Center is set to start pre-construction planning and site preparation for the new arena in Atlanta April 2023…”',
            graphicURL:
              'data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%3E%3Crect%20x%3D%223%22%20y%3D%223%22%20width%3D%2218%22%20height%3D%2218%22%20rx%3D%222%22%20fill%3D%22%23eef2f6%22%20stroke%3D%22%23334155%22%2F%3E%3Cpath%20d%3D%22M3%209h18M3%2015h18M9%203v18M15%203v18%22%20stroke%3D%22%23334155%22%2F%3E%3C%2Fsvg%3E',
            name: 'XLSX file type',
          },
        ],
      });
    };

    return (
      <>
        <FluentAiChat {...args} ref={aiChatRef} label="Add text in input chat window" />
        <br />
        <FluentButton onClick={handleAddResponseClick}>Add response</FluentButton>
      </>
    );
  },
};

export const Loading: Story = {
  render: () => {
    const [loading, setLoading] = React.useState(false);
    const [loadingLabel, setLoadingLabel] = React.useState('OK...');

    const handleInput = () => {
      setLoading(true);

      // Label updates in sequence
      const labels = [
        { time: 0, text: 'OK...' },
        {
          time: 3000,
          text: 'OK... I’ll summarize what you missed this morning...',
        },
        { time: 6000, text: 'Generating the summary...' },
      ];

      labels.forEach(label => {
        setTimeout(() => setLoadingLabel(label.text), label.time);
      });

      setTimeout(() => setLoading(false), 8_000);
    };

    const handleCancel = () => {
      setLoading(false);
    };

    return (
      <FluentAiChat
        {...args}
        label="Loading input chat window"
        loading={loading}
        loadingLabel={loadingLabel}
        onAiChatInput={handleInput}
        onAiChatCancel={handleCancel}
        onAiChatRegenerate={handleInput}
      />
    );
  },
};

export const Transcript: Story = {
  render: () => {
    const transcript = [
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

    const aiChatRef = useRef<FluentAiChatElement>(null);

    const handleTranscriptClick = () => {
      alert(JSON.stringify(aiChatRef.current!.transcript, null, 2));
    };

    return (
      <>
        {/* A height is set on the copilot's wrapper to demonstrate the overflow scrolling feature. The
            copilot stretch over 100% height of its wrapper by design. */}
        <div style={{ height: '600px' }}>
          <FluentAiChat
            {...args}
            transcript={transcript}
            ref={aiChatRef}
            label="transcript example chat window"
            saveTranscript
          />
        </div>
        <div style={{ marginTop: '16px', textAlign: 'center' }}>
          <FluentButton onClick={handleTranscriptClick}>Show Transcript</FluentButton>
        </div>
      </>
    );
  },
};
