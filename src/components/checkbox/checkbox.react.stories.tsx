// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import React from 'react';
import { Meta, StoryObj } from '@storybook/react-vite';
import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import { FluentCheckbox } from '../../../react/index.js';

const { reactArgs, reactArgTypes, events } = getStorybookHelpers('fui-checkbox');

const meta: Meta<typeof FluentCheckbox> = {
  title: 'Components/Checkbox',
  component: FluentCheckbox,
  args: reactArgs,
  argTypes: reactArgTypes,
  parameters: {
    actions: {
      handles: events,
    },
  },
};

export default meta;

type Story = StoryObj<typeof FluentCheckbox | typeof reactArgs>;

export const Default: Story = {
  render: args => <FluentCheckbox {...args}>{args['default-slot']}</FluentCheckbox>,
  args: {
    'default-slot': 'Checkbox',
  },
};

export const Mixed: Story = {
  render: args => <FluentCheckbox {...args}>{args['default-slot']}</FluentCheckbox>,
  args: {
    'default-slot': 'Mixed',
    indeterminate: true,
  },
};

export const Disabled: Story = {
  render: args => <FluentCheckbox {...args}>{args['default-slot']}</FluentCheckbox>,
  args: {
    'default-slot': 'Disabled',
    disabled: true,
  },
};

export const Large: Story = {
  render: args => <FluentCheckbox {...args}>{args['default-slot']}</FluentCheckbox>,
  args: {
    'default-slot': 'Large',
    size: 'large',
  },
};

export const LabelBefore: Story = {
  render: args => <FluentCheckbox {...args}>{args['default-slot']}</FluentCheckbox>,
  args: {
    'default-slot': 'Label before',
    'label-position': 'before',
  },
};

export const Required: Story = {
  render: args => <FluentCheckbox {...args}>{args['default-slot']}</FluentCheckbox>,
  args: {
    'default-slot': 'Required',
    required: true,
  },
};

export const Circular: Story = {
  render: args => <FluentCheckbox {...args}>{args['default-slot']}</FluentCheckbox>,
  args: {
    'default-slot': 'Circular',
    shape: 'circular',
  },
};
