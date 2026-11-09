// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import React, { useState } from 'react';
import { Meta, StoryObj } from '@storybook/react-vite';
import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import {
  FluentChainOfThought,
  FluentChainOfThoughtItem,
  FluentButton,
  FluentButtonGroup,
} from '../../../react/index.js';

const { reactArgs, reactArgTypes, events } = getStorybookHelpers('fui-chain-of-thought');

const meta: Meta<typeof FluentChainOfThought> = {
  title: 'Components/Chain of Thought',
  component: FluentChainOfThought,
  args: reactArgs,
  argTypes: reactArgTypes,
  parameters: {
    actions: {
      handles: events,
    },
  },
};

export default meta;

type Story = StoryObj<typeof FluentChainOfThought | typeof reactArgs>;

export const Default: Story = {
  render: args => {
    const [activityIndex, setActivityIndex] = useState(0);
    const [expanded, setExpanded] = useState(false);
    const [progressState, setProgressState] = useState<'loading' | 'finished'>('loading');
    const [headerText, setHeaderText] = useState('Beginning research');
    const [currentStep, setCurrentStep] = useState('Starting to pull together relevant sources');
    const [items, setItems] = useState([
      { headerText: 'Beginning research', content: 'Starting to pull together relevant sources', active: true },
    ]);

    const activities = [
      {
        headerText: 'Investigating the "Researcher agent" role and its potential applications in Microsoft 365 Copilot',
        content:
          'It seems like "Researcher agent" is a new position in M365 Copilot, potentially acting as a virtual employee with advanced reasoning skills related to data and analytics.',
      },
      {
        headerText: 'Looking for "Researcher agent" details',
        content:
          'It looks like the "Researcher agent" could indeed be a tool specific to research tasks within the M365 Copilot. I\'ll investigate further using targeted keywords.',
      },
      {
        headerText: 'Exploring promising article',
        content:
          'Looking into a web search result about Microsoft 365 Copilot, which might be an article discussing new additions to its features, including Researcher and Analyst bots.',
      },
      {
        headerText: 'Trying alternative search methods',
        content:
          'Exploring options to search on Google or Bing directly, or looking for another way to gather the information needed.',
      },
      {
        headerText: 'Exploring new reasoning agents',
        content:
          'Describing "Researcher" and "Analyst" agents in M365 Copilot, including their roles in multi-step research tasks and advanced data analysis, with potential connections to OpenAI\'s models.',
      },
      {
        headerText: 'Planning report structure',
        content:
          'Outlining how to structure a report on the "Researcher" agent, incorporating capabilities, use cases, integration with M365, and productivity impact, while aligning with clear formatting guidelines.',
      },
    ];

    const addActivity = () => {
      if (activityIndex < activities.length) {
        const activity = activities[activityIndex];
        const newIndex = activityIndex + 1;
        const isLast = newIndex === activities.length;
        setActivityIndex(newIndex);
        setItems(prev => {
          const updated = prev.map(item => ({ ...item, active: false }));
          updated.push({ ...activity, active: !isLast });
          return updated;
        });
        setHeaderText(activity.headerText);
        setCurrentStep(activity.content);

        if (isLast) {
          setProgressState('finished');
          setExpanded(true);
          setHeaderText('Reasoned for 12 minutes');
        }
      }
    };

    const addAllActivities = () => {
      const newItems = items.map(item => ({ ...item, active: false }));
      for (let i = activityIndex; i < activities.length; i++) {
        newItems.push({ ...activities[i], active: false });
      }
      setActivityIndex(activities.length);
      setItems(newItems);
      setProgressState('finished');
      setExpanded(true);
      setHeaderText('Reasoned for 12 minutes');
    };

    const reset = () => {
      setActivityIndex(0);
      setItems([
        { headerText: 'Beginning research', content: 'Starting to pull together relevant sources', active: true },
      ]);
      setProgressState('loading');
      setExpanded(false);
      setHeaderText('Beginning research');
      setCurrentStep('Starting to pull together relevant sources');
    };

    return (
      <>
        <FluentButtonGroup>
          <FluentButton onClick={addActivity} disabled={activityIndex >= activities.length}>
            Add Activity
          </FluentButton>
          <FluentButton onClick={addAllActivities} disabled={activityIndex >= activities.length}>
            Add All (switch to completed view)
          </FluentButton>
          <FluentButton onClick={reset} disabled={activityIndex === 0}>
            Reset
          </FluentButton>
        </FluentButtonGroup>
        <br />
        <br />
        <FluentChainOfThought
          {...args}
          headerText={headerText}
          currentStep={currentStep}
          expanded={expanded}
          progressState={progressState}
        >
          {items.map((item, idx) => (
            <FluentChainOfThoughtItem key={idx} headerText={item.headerText} active={item.active}>
              {item.content}
            </FluentChainOfThoughtItem>
          ))}
        </FluentChainOfThought>
      </>
    );
  },
  args: {
    headerText: 'Beginning research',
    currentStep: 'Starting to pull together relevant sources',
  },
};
