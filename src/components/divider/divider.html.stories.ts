// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { StoryObj } from '@storybook/web-components-vite';
import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import { html } from 'lit';
import './index.js';
import type { FluentDivider } from './index.js';

const { args, argTypes, events, template } = getStorybookHelpers('fui-divider');

export default {
  title: 'Components/Divider',
  component: 'fui-divider',
  args,
  argTypes,
  parameters: {
    actions: {
      handles: events,
    },
  },
};

type Story = StoryObj<FluentDivider & typeof args>;

export const Default: Story = {
  render: args => template(args),
};

export const Text: Story = {
  render: args => template(args, html` Text`),
};

export const Vertical: Story = {
  render: args => template(args, html` Text`),
  args: {
    orientation: 'vertical',
  },
};

export const Inset: Story = {
  render: args => template(args, html` Text`),
  args: {
    inset: true,
  },
};

export const AlignContent: Story = {
  render: args => template(args, html` Text`),
  args: {
    'align-content': 'end',
  },
};
