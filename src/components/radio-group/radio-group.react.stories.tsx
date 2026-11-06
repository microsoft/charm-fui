// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import React from 'react';
import { Meta, StoryObj } from '@storybook/react-vite';
import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import { FluentRadio, FluentRadioGroup } from '../../../react/index.js';

const { reactArgs, reactArgTypes, events } = getStorybookHelpers('fui-radio-group');

const meta: Meta<typeof FluentRadioGroup> = {
  title: 'Components/Radio Group',
  component: FluentRadioGroup,
  args: reactArgs,
  argTypes: reactArgTypes,
  parameters: {
    actions: {
      handles: events,
    },
  },
};

export default meta;

type Story = StoryObj<typeof FluentRadioGroup | typeof reactArgs>;

export const Default: Story = {
  render: args => (
    <FluentRadioGroup {...args}>
      <FluentRadio value="Apple">Apple</FluentRadio>
      <FluentRadio value="Pear">Pear</FluentRadio>
      <FluentRadio value="Orange">Orange</FluentRadio>
    </FluentRadioGroup>
  ),
  args: {
    label: 'Favorite Fruit',
  },
};

export const Layout: Story = {
  render: args => (
    <FluentRadioGroup {...args}>
      <FluentRadio value="Apple">Apple</FluentRadio>
      <FluentRadio value="Pear">Pear</FluentRadio>
      <FluentRadio value="Orange">Orange</FluentRadio>
    </FluentRadioGroup>
  ),
  args: {
    label: 'Favorite Fruit',
    layout: 'horizontal-stacked',
  },
};

export const SettingADefaultValue: Story = {
  render: args => (
    <FluentRadioGroup {...args}>
      <FluentRadio value="Apple">Apple</FluentRadio>
      <FluentRadio value="Pear">Pear</FluentRadio>
      <FluentRadio value="Orange">Orange</FluentRadio>
    </FluentRadioGroup>
  ),
  args: {
    label: 'Favorite Fruit',
    value: 'Pear',
  },
};

export const Required: Story = {
  render: args => (
    <FluentRadioGroup {...args}>
      <FluentRadio value="Apple">Apple</FluentRadio>
      <FluentRadio value="Pear">Pear</FluentRadio>
      <FluentRadio value="Orange">Orange</FluentRadio>
    </FluentRadioGroup>
  ),
  args: {
    label: 'Favorite Fruit',
    required: true,
  },
};

export const DisabledItems: Story = {
  render: args => (
    <FluentRadioGroup {...args}>
      <FluentRadio value="Apple" disabled>
        Apple
      </FluentRadio>
      <FluentRadio value="Pear">Pear</FluentRadio>
      <FluentRadio value="Orange">Orange</FluentRadio>
    </FluentRadioGroup>
  ),
  args: {
    label: 'Favorite Fruit',
    required: true,
  },
};

export const LabelSubtext: Story = {
  render: args => (
    <FluentRadioGroup {...args}>
      <FluentRadio value="birds">
        Banana
        <br />
        <span style={{ fontSize: '12px' }}>This is an example subtext of the first option</span>
      </FluentRadio>

      <FluentRadio value="cats">
        Cats <br />
        <span style={{ fontSize: '12px' }}>This is an example subtext of the second option</span>
      </FluentRadio>

      <FluentRadio value="dogs">
        Dogs <br />
        <span style={{ fontSize: '12px' }}>This is an example subtext of the third option</span>
      </FluentRadio>
    </FluentRadioGroup>
  ),
  args: {
    label: 'Favorite Fruit',
  },
};
