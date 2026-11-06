// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import React from 'react';
import { Meta, StoryObj } from '@storybook/react-vite';
import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import { FluentProgressBar } from '../../../react/index.js';

const { args, reactArgTypes, events } = getStorybookHelpers('fui-progress-bar');

const meta: Meta<typeof FluentProgressBar> = {
  title: 'Components/Progress Bar',
  component: FluentProgressBar,
  args,
  argTypes: reactArgTypes,
  parameters: {
    actions: {
      handles: events,
    },
  },
};

export default meta;

type Story = StoryObj<typeof FluentProgressBar | typeof args>;

export const Default: Story = {
  render: args => <FluentProgressBar {...args}>{args['default-slot']}</FluentProgressBar>,
  args: {
    label: 'Upload is 70% complete',
    value: 70,
  },
};

export const Indeterminate: Story = {
  render: args => <FluentProgressBar {...args}>{args['default-slot']}</FluentProgressBar>,
  args: {
    label: 'Upload is 70% complete',
    indeterminate: true,
    value: 70,
  },
};

export const Shape: Story = {
  render: args => <FluentProgressBar {...args}>{args['default-slot']}</FluentProgressBar>,
  args: {
    label: 'Upload is 70% complete',
    shape: 'square',
    value: 70,
  },
};

export const Thickness: Story = {
  render: args => <FluentProgressBar {...args}>{args['default-slot']}</FluentProgressBar>,
  args: {
    label: 'Upload is 70% complete',
    thickness: 'large',
    value: 70,
  },
};

export const Color: Story = {
  render: args => <FluentProgressBar {...args}>{args['default-slot']}</FluentProgressBar>,
  args: {
    label: 'Upload is 70% complete',
    'default-slot': `<fui-icon name="warning-shield"></fui-icon> Error Progress Bar`,
    value: 70,
    color: 'error',
  },
};
