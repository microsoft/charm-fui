// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import React from 'react';
import { Meta, StoryObj } from '@storybook/react-vite';
import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import { FluentSpinner } from '../../../react/index.js';

const { args, reactArgTypes, events } = getStorybookHelpers('fui-spinner');

const meta: Meta<typeof FluentSpinner> = {
  title: 'Components/Spinner',
  component: FluentSpinner,
  args,
  argTypes: reactArgTypes,
  parameters: {
    actions: {
      handles: events,
    },
  },
};

export default meta;

type Story = StoryObj<typeof FluentSpinner | typeof args>;

export const Default: Story = {
  render: args => <FluentSpinner {...args}>{args['default-slot']}</FluentSpinner>,
};

export const LabelPosition: Story = {
  render: args => <FluentSpinner {...args}></FluentSpinner>,
  args: {
    label: 'Loading',
    'label-position': 'above',
  },
};

export const Size: Story = {
  render: args => <FluentSpinner {...args}></FluentSpinner>,
  args: {
    label: 'Loading',
    size: 'extra-large',
  },
};

export const Appearance: Story = {
  render: args => (
    <div className="example">
      <FluentSpinner {...args} />
      <style>
        {`
            .example {
              background-color: var(--brand-background-static);
            }
          `}
      </style>
    </div>
  ),
  args: {
    label: 'Loading',
    appearance: 'inverted',
  },
};
