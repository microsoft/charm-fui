// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import React from 'react';
import { Meta, StoryObj } from '@storybook/react-vite';
import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import { FluentIcon, FluentNavItem } from '../../../react/index.js';

const { args, reactArgTypes, events } = getStorybookHelpers('fui-nav-item');

const meta: Meta<typeof FluentNavItem> = {
  title: 'Components/Nav Item',
  component: FluentNavItem,
  args,
  argTypes: reactArgTypes,
  parameters: {
    actions: {
      handles: events,
    },
  },
};

export default meta;

type Story = StoryObj<typeof FluentNavItem | typeof args>;

export const Default: Story = {
  render: args => (
    <FluentNavItem {...args} label="Document">
      <FluentIcon {...args} slot="icon" name="rocket" selected-name="rocket" />
    </FluentNavItem>
  ),
};

export const Selected: Story = {
  render: args => (
    <FluentNavItem {...args} label="Document" selected>
      <FluentIcon {...args} slot="icon" name="rocket" selected-name="rocket" />
    </FluentNavItem>
  ),
};

export const WithChildItems: Story = {
  render: args => (
    <FluentNavItem {...args} selected label="Document" expanded>
      <FluentIcon {...args} slot="icon" name="rocket" selected-name="rocket" />
      <FluentNavItem label="Child Item 1"></FluentNavItem>
      <FluentNavItem label="Child Item 2"></FluentNavItem>
    </FluentNavItem>
  ),
};
