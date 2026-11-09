// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import React from 'react';
import { Meta, StoryObj } from '@storybook/react-vite';
import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import { FluentDivider } from '../../../react/index.js';

const { reactArgs, reactArgTypes, events } = getStorybookHelpers('fui-divider');

const meta: Meta<typeof FluentDivider> = {
  title: 'Components/Divider',
  component: FluentDivider,
  args: reactArgs,
  argTypes: reactArgTypes,
  parameters: {
    actions: {
      handles: events,
    },
  },
};

export default meta;

type Story = StoryObj<typeof FluentDivider | typeof reactArgs>;

export const Default: Story = {
  render: args => <FluentDivider {...args}>{args['default-slot']}</FluentDivider>,
};

export const Text: Story = {
  render: args => <FluentDivider {...args}>Text</FluentDivider>,
};

export const Vertical: Story = {
  render: args => <FluentDivider {...args}>Text</FluentDivider>,
  args: {
    orientation: 'vertical',
  },
};

export const Inset: Story = {
  render: args => <FluentDivider {...args}>Text</FluentDivider>,
  args: {
    inset: true,
  },
};

export const AlignContent: Story = {
  render: args => <FluentDivider {...args}>Text</FluentDivider>,
  args: {
    alignContent: 'end',
  },
};

export const Appearance: Story = {
  render: args => <FluentDivider {...args}>Text</FluentDivider>,
  args: {
    appearance: 'brand',
  },
};
