// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { StoryObj } from '@storybook/web-components-vite';
import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import './index.js';
import { html } from 'lit';
import type { FluentCheckbox } from './index.js';

const { args, argTypes, events, template } = getStorybookHelpers('fui-checkbox');

export default {
  title: 'Components/Checkbox',
  component: 'fui-checkbox',
  args,
  argTypes,
  parameters: {
    actions: {
      handles: events,
    },
  },
};

type Story = StoryObj<FluentCheckbox & typeof args>;

export const Default: Story = {
  render: args => template(args),
  args: {
    'default-slot': 'Checkbox',
  },
};

export const Checked: Story = {
  render: args => template(args),
  args: {
    'default-slot': 'Checked',
    checked: true,
  },
};

export const Mixed: Story = {
  render: args => template(args),
  args: {
    'default-slot': 'Mixed',
    indeterminate: true,
  },
};

export const Disabled: Story = {
  render: args => template(args),
  args: {
    'default-slot': 'Disabled',
    disabled: true,
  },
};

export const Large: Story = {
  render: args => template(args),
  args: {
    'default-slot': 'Large',
    size: 'large',
  },
};

export const LabelBefore: Story = {
  render: args => template(args),
  args: {
    'default-slot': 'Label before',
    'label-position': 'before',
  },
};

export const LabelWrapping: Story = {
  render: args =>
    html` ${template(args)}
      <style>
        fui-checkbox {
          max-width: 400px;
        }
      </style>`,
  args: {
    'default-slot': 'Here is an example of a checkbox with a long label and it starts to wrap to a second line',
  },
};
export const Required: Story = {
  render: args => template(args),
  args: {
    'default-slot': 'Required',
    required: true,
  },
};

export const Circular: Story = {
  render: args => template(args),
  args: {
    'default-slot': 'Circular',
    shape: 'circular',
  },
};
