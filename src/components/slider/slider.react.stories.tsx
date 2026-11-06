// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import React from 'react';
import { Meta, StoryObj } from '@storybook/react-vite';
import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import { FluentSlider } from '../../../react/index.js';

const { args, reactArgTypes, events } = getStorybookHelpers('fui-slider');

const meta: Meta<typeof FluentSlider> = {
  title: 'Components/Slider',
  component: FluentSlider,
  args,
  argTypes: reactArgTypes,
  parameters: {
    actions: {
      handles: events,
    },
  },
};

export default meta;

type Story = StoryObj<typeof FluentSlider | typeof args>;

export const Default: Story = {
  render: args => <FluentSlider {...args}>{args['default-slot']}</FluentSlider>,
  args: {
    label: 'Basic Example',
  },
};

export const Vertical: Story = {
  render: args => <FluentSlider {...args}>{args['default-slot']}</FluentSlider>,
  args: {
    orientation: 'vertical',
    label: 'Vertical Example',
  },
};

export const Controlled: Story = {
  render: args => <FluentSlider {...args}>{args['default-slot']}</FluentSlider>,
  args: {
    value: '5',
    label: 'Controlled Example',
  },
};

export const Datalist: Story = {
  render: args => (
    <FluentSlider {...args}>
      <option value="0"></option>
      <option value="3"></option>
      <option value="6"></option>
      <option value="9"></option>
      <option value="12"></option>
    </FluentSlider>
  ),
  args: {
    min: 0,
    max: 12,
    label: 'Step Example',
  },
};

export const Step: Story = {
  render: args => <FluentSlider {...args}>{args['default-slot']}</FluentSlider>,
  args: {
    min: 0,
    max: 12,
    step: 3,
    label: 'Step Example',
  },
};

export const Range: Story = {
  render: args => (
    <FluentSlider {...args}>
      <span slot="start">0</span>
      <span slot="end">100</span>
    </FluentSlider>
  ),
  args: {
    min: 5,
    max: 100,
    label: 'Range Example',
  },
};

export const Size: Story = {
  render: args => <FluentSlider {...args}>{args['default-slot']}</FluentSlider>,
  args: {
    size: 'small',
    label: 'Small Example',
  },
};

export const Disabled: Story = {
  render: args => <FluentSlider {...args}>{args['default-slot']}</FluentSlider>,
  args: {
    disabled: true,
    value: '2',
    label: 'Disabled Example',
  },
};
