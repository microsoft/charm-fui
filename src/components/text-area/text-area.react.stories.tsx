// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import React from 'react';
import { Meta, StoryObj } from '@storybook/react-vite';
import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import { FluentTextArea } from '../../../react/index.js';

const { args, reactArgTypes, events } = getStorybookHelpers('fui-text-area');

const meta: Meta<typeof FluentTextArea> = {
  title: 'Components/Text Area',
  component: FluentTextArea,
  args,
  argTypes: reactArgTypes,
  parameters: {
    actions: {
      handles: events,
    },
  },
};

export default meta;

type Story = StoryObj<typeof FluentTextArea | typeof args>;

export const Default: Story = {
  render: args => <FluentTextArea {...args} label="Message"></FluentTextArea>,
};

export const Appearance: Story = {
  render: args => (
    <div style={{ display: 'inline-flex', flexDirection: 'column', gap: '8px' }}>
      <FluentTextArea {...args} label="Outline" appearance="outline"></FluentTextArea>
      <FluentTextArea {...args} label="Underline" appearance="underline"></FluentTextArea>
      <div style={{ backgroundColor: 'var(--neutral-background-inverted)', padding: '10px' }}>
        <FluentTextArea {...args} label="Filled Lighter" appearance="filled-lighter"></FluentTextArea>
      </div>
      <div style={{ backgroundColor: 'var(--neutral-background-inverted)', padding: '10px' }}>
        <FluentTextArea {...args} label="Filled Darker" appearance="filled-darker"></FluentTextArea>
      </div>
    </div>
  ),
};

export const Disabled: Story = {
  render: args => <FluentTextArea {...args} disabled label="Disabled Textarea"></FluentTextArea>,
};

export const Placeholder: Story = {
  render: args => (
    <FluentTextArea {...args} label="Textarea with placeholder" placeholder="type here..."></FluentTextArea>
  ),
};

export const Resize: Story = {
  render: args => (
    <div>
      <FluentTextArea {...args} label='Textarea with resize set to "none"' resize="none"></FluentTextArea>
      <FluentTextArea {...args} label='Textarea with resize set to "vertical"' resize="vertical"></FluentTextArea>
      <FluentTextArea {...args} label='Textarea with resize set to "horizontal"' resize="horizontal"></FluentTextArea>
      <FluentTextArea {...args} label='Textarea with resize set to "both"' resize="both"></FluentTextArea>
    </div>
  ),
};

export const Size: Story = {
  render: args => (
    <div>
      <FluentTextArea {...args} label='Small Textarea with resize set to "none"' size="small"></FluentTextArea>
      <FluentTextArea {...args} label='Medium Textarea with resize set to "vertical"' size="medium"></FluentTextArea>
      <FluentTextArea {...args} label='Large Textarea with resize set to "horizontal"' size="large"></FluentTextArea>
    </div>
  ),
};
