// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import React from 'react';
import { Meta, StoryObj } from '@storybook/react-vite';
import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import { FluentRadio, FluentIcon } from '../../../react/index.js';

const { args, reactArgTypes, events } = getStorybookHelpers('fui-radio');

const meta: Meta<typeof FluentRadio> = {
  title: 'Components/Radio',
  component: FluentRadio,
  args,
  argTypes: reactArgTypes,
  parameters: {
    actions: {
      handles: events,
    },
  },
};

export default meta;

type Story = StoryObj<typeof FluentRadio | typeof args>;

export const Default: Story = {
  render: args => <FluentRadio {...args}>Radio</FluentRadio>,
};

export const LabelSlot: Story = {
  render: () => (
    <FluentRadio>
      Banana
      <br />
      <div>
        <FluentIcon name="warning-shield"></FluentIcon>
        This is an example subtext of the first option
      </div>
    </FluentRadio>
  ),
};

export const Checked: Story = {
  render: args => <FluentRadio {...args}>Text</FluentRadio>,
  args: {
    checked: true,
  },
};

export const Disabled: Story = {
  render: args => <FluentRadio {...args}>Text</FluentRadio>,
  args: {
    disabled: true,
  },
};
