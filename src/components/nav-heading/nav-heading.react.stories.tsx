// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import React from 'react';
import { Meta, StoryObj } from '@storybook/react-vite';
import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import { FluentNavHeading } from '../../../react/index.js';

const { args, reactArgTypes, events } = getStorybookHelpers('fui-nav-heading');

const meta: Meta<typeof FluentNavHeading> = {
  title: 'Components/Nav Heading',
  component: FluentNavHeading,
  args,
  argTypes: reactArgTypes,
  parameters: {
    actions: {
      handles: events,
    },
  },
};

export default meta;

type Story = StoryObj<typeof FluentNavHeading | typeof args>;

export const Default: Story = {
  render: args => <FluentNavHeading {...args}>{args['default-slot']}</FluentNavHeading>,
  args: {
    'default-slot': 'Nav Section Heading',
  },
};
