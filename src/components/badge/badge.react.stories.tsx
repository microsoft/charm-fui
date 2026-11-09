// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import React from 'react';
import { Meta, StoryObj } from '@storybook/react-vite';
import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import { FluentBadge } from '../../../react/index.js';

const { reactArgs, reactArgTypes, events } = getStorybookHelpers('fui-badge');

const meta: Meta<typeof FluentBadge> = {
  title: 'Components/Badge',
  component: FluentBadge,
  args: reactArgs,
  argTypes: reactArgTypes,
  parameters: {
    actions: {
      handles: events,
    },
  },
};

export default meta;

type Story = StoryObj<typeof FluentBadge | typeof reactArgs>;

export const Default: Story = {
  render: args => <FluentBadge {...args}>{args['default-slot']}</FluentBadge>,
  args: {
    'default-slot': 'Badge',
  },
};
