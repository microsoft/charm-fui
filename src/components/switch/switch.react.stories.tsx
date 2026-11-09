// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import React from 'react';
import { Meta, StoryObj } from '@storybook/react-vite';
import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import { FluentSwitch } from '../../../react/index.js';

const { reactArgs, reactArgTypes, events } = getStorybookHelpers('fui-switch');

const meta: Meta<typeof FluentSwitch> = {
  title: 'Components/Switch',
  component: FluentSwitch,
  args: reactArgs,
  argTypes: reactArgTypes,
  parameters: {
    actions: {
      handles: events,
    },
  },
};

export default meta;

type Story = StoryObj<typeof FluentSwitch | typeof reactArgs>;

export const Default: Story = {
  render: args => <FluentSwitch {...args}></FluentSwitch>,
  args: {
    label: 'This is a switch',
    'label-position': 'after',
  },
};

export const Checked: Story = {
  render: args => (
    <FluentSwitch {...args}>
      <span slot="checked-message">Checked</span>
      <span slot="unchecked-message">Unchecked</span>
    </FluentSwitch>
  ),
};

export const Disabled: Story = {
  render: args => <FluentSwitch {...args}></FluentSwitch>,
  args: {
    label: 'This is a disabled switch',
    disabled: true,
  },
};

export const LabelPosition: Story = {
  render: args => <FluentSwitch {...args}></FluentSwitch>,
  args: {
    label: 'Label',
    'label-position': 'before',
  },
};

export const LabelWrapping: Story = {
  render: args => <FluentSwitch {...args}></FluentSwitch>,
  args: {
    label:
      'I am a really really long label I am a really really long label I am a really really long label I am a really really long label I am a really really long label',
    'label-position': 'after',
  },
};

export const Required: Story = {
  render: args => <FluentSwitch {...args}></FluentSwitch>,
  args: {
    label: 'Label',
    required: true,
    'label-position': 'after',
  },
};
