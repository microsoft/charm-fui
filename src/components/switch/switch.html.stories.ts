// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { Meta, StoryObj } from '@storybook/web-components-vite';
import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import './index.js';
import type { FluentSwitch } from './index.js';

const { args, argTypes, events, template } = getStorybookHelpers('fui-switch');

const meta: Meta<FluentSwitch> = {
  title: 'Components/Switch',
  component: 'fui-switch',
  args,
  argTypes,
  parameters: {
    actions: {
      handles: events,
    },
  },
};

export default meta;
type Story = StoryObj<FluentSwitch & typeof args>;

export const Default: Story = {
  render: args => template(args),
  args: {
    'label-slot': 'This is a switch',
    'checked-message-slot': 'On',
    'unchecked-message-slot': 'Off',
  },
};

export const Checked: Story = {
  render: args => template(args),
  args: {
    checked: true,
    'checked-message-slot': 'On',
    'unchecked-message-slot': 'Off',
  },
};

export const Disabled: Story = {
  render: args => template(args),
  args: {
    'label-slot': 'Label',
    disabled: true,
  },
};

export const LabelPosition: Story = {
  render: args => template(args),
  args: {
    'label-slot': 'Label',
    'label-position': 'end',
  },
};

export const LabelWrapping: Story = {
  render: args => template(args),
  args: {
    'label-slot':
      'I am a really really long label I am a really really long label I am a really really long label I am a really really long label I am a really really long label',
    'label-position': 'end',
  },
};

export const Required: Story = {
  render: args => template(args),
  args: {
    'label-slot': 'Label',
    required: true,
    'label-position': 'end',
  },
};
