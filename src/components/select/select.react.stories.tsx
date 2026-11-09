// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import React from 'react';
import { Meta, StoryObj } from '@storybook/react-vite';
import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import { FluentSelect } from '../../../react/index.js';
import { FluentButton } from '../../../react/index.js';
import { FluentIcon } from '../../../react/index.js';

const { args, reactArgTypes, events } = getStorybookHelpers('fui-select');

const meta: Meta<typeof FluentSelect> = {
  title: 'Components/Select',
  component: FluentSelect,
  args,
  argTypes: reactArgTypes,
  parameters: {
    actions: {
      handles: events,
    },
  },
};

export default meta;

type Story = StoryObj<typeof FluentSelect | typeof args>;

export const Default: Story = {
  render: args => (
    <FluentSelect {...args} label="Default">
      <option value="1">Option One</option>
      <option value="2">Option Two</option>
      <option value="3">Option Three</option>
    </FluentSelect>
  ),
};

export const Placeholder: Story = {
  render: args => (
    <FluentSelect {...args} label="Placeholder" placeholder="Select an option">
      <option value="1">Option One</option>
      <option value="2">Option Two</option>
      <option value="3">Option Three</option>
    </FluentSelect>
  ),
};

export const Appearance: Story = {
  render: args => (
    <div>
      <FluentSelect {...args} label="Outline" appearance="outline">
        <option value="1">Option One</option>
        <option value="2">Option Two</option>
        <option value="3">Option Three</option>
      </FluentSelect>
      <FluentSelect {...args} label="Underline" appearance="underline">
        <option value="1">Option One</option>
        <option value="2">Option Two</option>
        <option value="3">Option Three</option>
      </FluentSelect>
      <FluentSelect {...args} label="Filled Lighter" appearance="filled-lighter">
        <option value="1">Option One</option>
        <option value="2">Option Two</option>
        <option value="3">Option Three</option>
      </FluentSelect>
      <FluentSelect {...args} label="Filled Darker" appearance="filled-darker">
        <option value="1">Option One</option>
        <option value="2">Option Two</option>
        <option value="3">Option Three</option>
      </FluentSelect>
    </div>
  ),
};

export const Disabled: Story = {
  render: args => (
    <FluentSelect {...args} disabled label="Disabled">
      <option value="1">Option One</option>
      <option value="2">Option Two</option>
      <option value="3">Option Three</option>
    </FluentSelect>
  ),
};

export const InitialValue: Story = {
  render: args => (
    <FluentSelect {...args} label="Initial Value">
      <option value="1">Option One</option>
      <option value="2" selected>
        Option Two
      </option>
      <option value="3">Option Three</option>
    </FluentSelect>
  ),
};

export const Controlled: Story = {
  render: () => {
    const [value, setValue] = React.useState('');

    return (
      <>
        <FluentSelect {...args} label="Controlled select" value={value}>
          <option value="1">Option One</option>
          <option value="2" selected>
            Option Two
          </option>
          <option value="3">Option Three</option>
        </FluentSelect>

        <br />
        <FluentButton
          onClick={() => {
            setValue('3');
          }}
        >
          Update selection to "Option Three"
        </FluentButton>
      </>
    );
  },
};

export const SelectSize: Story = {
  render: args => (
    <div>
      <FluentSelect {...args} label="Small" selectSize="small">
        <option value="1">Option One</option>
        <option value="2">Option Two</option>
        <option value="3">Option Three</option>
      </FluentSelect>
      <FluentSelect {...args} label="Medium" selectSize="medium">
        <option value="1">Option One</option>
        <option value="2">Option Two</option>
        <option value="3">Option Three</option>
      </FluentSelect>
      <FluentSelect {...args} label="Large" selectSize="large">
        <option value="1">Option One</option>
        <option value="2">Option Two</option>
        <option value="3">Option Three</option>
      </FluentSelect>
    </div>
  ),
};

export const Messages: Story = {
  render: args => (
    <FluentSelect {...args} disabled label="Disabled">
      <option value="1">Option One</option>
      <option value="2">Option Two</option>
      <option value="3">Option Three</option>
      <FluentIcon name="warning-shield" slot="error-message-icon"></FluentIcon>
    </FluentSelect>
  ),
  args: {
    label: 'Options',
    'error-message': 'This is an error message',
    'help-text': 'This is a help text',
  },
};
