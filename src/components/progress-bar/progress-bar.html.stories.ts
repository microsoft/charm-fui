// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { StoryObj } from '@storybook/web-components-vite';
import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import './index.js';
import { html } from 'lit';
import type { FluentProgressBar } from './index.js';

const { args, argTypes, events, template } = getStorybookHelpers('fui-progress-bar');

export default {
  title: 'Components/Progress Bar',
  component: 'fui-progress-bar',
  args,
  argTypes,
  parameters: {
    actions: {
      handles: events,
    },
  },
};

type Story = StoryObj<FluentProgressBar & typeof args>;

export const Default: Story = {
  render: args => template(args),
  args: {
    label: 'Upload is 70% complete',
    value: 70,
  },
};

export const Indeterminate: Story = {
  render: args => template(args),
  args: {
    label: 'Indeterminate Progress Bar',
    indeterminate: true,
  },
};

export const Shape: Story = {
  render: args => template(args),
  args: {
    label: 'Upload is 70% complete',
    shape: 'square',
    value: 70,
  },
};

export const Thickness: Story = {
  render: args => template(args),
  args: {
    label: 'Upload is 70% complete',
    thickness: 'large',
    value: 70,
  },
};

export const Color: Story = {
  render: args => html` ${template(args)}`,
  args: {
    label: 'Upload is 70% complete',
    'default-slot': `<fui-icon name="warning-shield"></fui-icon> Error Progress Bar`,
    value: 70,
    color: 'error',
  },
};
