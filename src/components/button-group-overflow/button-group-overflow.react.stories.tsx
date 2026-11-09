// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import React from 'react';
import { Meta, StoryObj } from '@storybook/react-vite';
import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import { FluentButton, FluentButtonGroup, FluentButtonGroupOverflow } from '../../../react/index.js';

const { reactArgs, reactArgTypes, events } = getStorybookHelpers('FluentButtonGroupOverflow');

const meta: Meta<typeof FluentButtonGroupOverflow> = {
  title: 'Components/Button Group Overflow',
  component: FluentButtonGroupOverflow,
  args: reactArgs,
  argTypes: reactArgTypes,
  parameters: {
    actions: {
      handles: events,
    },
  },
};

export default meta;

type Story = StoryObj<typeof FluentButtonGroupOverflow | typeof reactArgs>;

export const Default: Story = {
  render: () => (
    <FluentButtonGroup>
      <FluentButtonGroupOverflow>
        <FluentButtonGroup>
          <FluentButton>Home</FluentButton>
          <FluentButton>About</FluentButton>
          <FluentButton>Contact</FluentButton>
        </FluentButtonGroup>
        <FluentButtonGroup>
          <FluentButton>Account</FluentButton>
          <FluentButton>Settings</FluentButton>
          <FluentButton>Help</FluentButton>
        </FluentButtonGroup>
      </FluentButtonGroupOverflow>
    </FluentButtonGroup>
  ),
};
