// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import React from 'react';
import { Meta, StoryObj } from '@storybook/react-vite';
import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import { FluentFeedbackButtons, FluentDialog } from '../../../react/index.js';

const { reactArgs, reactArgTypes, events } = getStorybookHelpers('fui-feedback-buttons');

const meta: Meta<typeof FluentFeedbackButtons> = {
  title: 'Components/Feedback Buttons',
  component: FluentFeedbackButtons,
  args: reactArgs,
  argTypes: reactArgTypes,
  parameters: {
    actions: {
      handles: events,
    },
  },
};

export default meta;

type Story = StoryObj<typeof FluentFeedbackButtons | typeof reactArgs>;

export const Default: Story = {
  render: args => <FluentFeedbackButtons {...args}>{args['default-slot']}</FluentFeedbackButtons>,
};

export const Value: Story = {
  render: args => <FluentFeedbackButtons {...args}>{args['default-slot']}</FluentFeedbackButtons>,
  args: {
    value: 'like',
  },
};

export const Disabled: Story = {
  render: args => <FluentFeedbackButtons {...args}>{args['default-slot']}</FluentFeedbackButtons>,
  args: {
    disabled: true,
    value: 'like',
  },
};

export const TooltipContent: Story = {
  render: args => (
    <FluentFeedbackButtons {...args}>
      <span slot="dislike-tooltip-content">Dislike, Feedback already provided</span>
    </FluentFeedbackButtons>
  ),
};

export const WithDialog: Story = {
  render: args => {
    const [positiveOpen, setPositiveOpen] = React.useState(false);
    const [negativeOpen, setNegativeOpen] = React.useState(false);

    const handleChange = e => {
      if (!e.target.value) return;
      if (e.target.value === 'like') {
        setPositiveOpen(true);
      } else {
        setNegativeOpen(true);
      }
    };

    return (
      <div>
        <FluentFeedbackButtons {...args} onFeedbackButtonsChange={e => handleChange(e)}>
          {args['default-slot']}
        </FluentFeedbackButtons>
        <FluentDialog open={positiveOpen} onDialogHide={() => setPositiveOpen(false)}>
          <span slot="heading">Hey thanks for the feedback</span>
          You gave a positive feedback.
        </FluentDialog>

        <FluentDialog open={negativeOpen} onDialogHide={() => setNegativeOpen(false)}>
          <span slot="heading">Hey thanks for the feedback</span>
          You gave a negative feedback.
        </FluentDialog>
      </div>
    );
  },
};
