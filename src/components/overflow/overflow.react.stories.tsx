// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import React, { useState } from 'react';
import { Meta, StoryObj } from '@storybook/react-vite';
import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import { FluentButton, FluentOverflow } from '../../../react/index.js';

const { args, reactArgTypes, events } = getStorybookHelpers('fui-overflow');

const meta: Meta<typeof FluentOverflow> = {
  title: 'Components/Overflow',
  component: FluentOverflow,
  args,
  argTypes: reactArgTypes,
  parameters: {
    actions: {
      handles: events,
    },
  },
};

const itemIds = new Array(8).fill(0).map((_, i) => i.toString());

export default meta;

type Story = StoryObj<typeof FluentOverflow | typeof args>;

export const Default: Story = {
  render: args => {
    return (
      <>
        <FluentOverflow {...args}>
          {itemIds.map(i => (
            <FluentButton key={i} id={i}>
              Item {i}
            </FluentButton>
          ))}
        </FluentOverflow>
      </>
    );
  },
};

export const ReverseDomOrder: Story = {
  render: args => {
    return (
      <>
        <FluentOverflow {...args}>
          {itemIds.map(i => (
            <FluentButton key={i} id={i}>
              Item {i}
            </FluentButton>
          ))}
        </FluentOverflow>
      </>
    );
  },
  args: {
    'overflow-direction': 'start',
    'menu-position': 'start',
  },
};

export const MinimumVisible: Story = {
  render: args => {
    return (
      <>
        <FluentOverflow {...args}>
          {itemIds.map(i => (
            <FluentButton key={i} id={i}>
              Item {i}
            </FluentButton>
          ))}
        </FluentOverflow>
      </>
    );
  },
  args: {
    min: 4,
  },
};

export const CustomTriggerContent: Story = {
  render: args => {
    const [triggerText, setTriggerText] = useState('');

    return (
      <>
        <FluentOverflow
          {...args}
          onOverflow={event => {
            const overflowingItems = event.detail.overflowedElements;
            setTriggerText('+ ' + overflowingItems.length + ' items');
          }}
        >
          {itemIds.map(i => (
            <FluentButton key={i} id={i}>
              Item {i}
            </FluentButton>
          ))}
          <span slot="trigger-content" style={{ whiteSpace: 'nowrap' }}>
            {triggerText}
          </span>
        </FluentOverflow>
      </>
    );
  },
};
