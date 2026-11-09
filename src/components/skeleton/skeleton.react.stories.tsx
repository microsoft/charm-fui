// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import React from 'react';
import { Meta, StoryObj } from '@storybook/react-vite';
import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import { FluentSkeleton } from '../../../react/index.js';

const { reactArgs, reactArgTypes, events } = getStorybookHelpers('fui-skeleton');

const meta: Meta<typeof FluentSkeleton> = {
  title: 'Components/Skeleton',
  component: FluentSkeleton,
  args: reactArgs,
  argTypes: reactArgTypes,
  parameters: {
    actions: {
      handles: events,
    },
  },
};

export default meta;

type Story = StoryObj<typeof FluentSkeleton | typeof reactArgs>;

export const Default: Story = {
  render: args => <FluentSkeleton {...args}></FluentSkeleton>,
};

export const Shape: Story = {
  render: args => (
    <FluentSkeleton
      {...args}
      animation="pulse"
      style={{
        width: '45px',
        height: '45px',
      }}
    ></FluentSkeleton>
  ),
  args: {
    shape: 'circle',
  },
};

export const Appearance: Story = {
  render: args => (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        rowGap: '5px',
      }}
    >
      <FluentSkeleton {...args} animation="pulse" appearance="opaque"></FluentSkeleton>
      <div style={{ paddingBlockEnd: '10px' }}>Opaque</div>
      <FluentSkeleton {...args} animation="pulse" appearance="translucent"></FluentSkeleton>
      Translucent
    </div>
  ),
};

export const Animation: Story = {
  render: args => (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        rowGap: '5px',
      }}
    >
      <FluentSkeleton {...args} animation="wave"></FluentSkeleton>
      <div style={{ paddingBlockEnd: '10px' }}>Wave</div>
      <FluentSkeleton {...args} animation="pulse"></FluentSkeleton>
      Pulse
    </div>
  ),
};

export const Row: Story = {
  render: args => (
    <div
      style={{
        display: 'flex',
        width: '100%',
        gap: '10px',
      }}
    >
      <FluentSkeleton
        {...args}
        animation="pulse"
        shape="circle"
        style={{
          width: '20px',
          height: '20px',
        }}
      ></FluentSkeleton>

      <FluentSkeleton
        {...args}
        animation="pulse"
        shape="rect"
        style={{
          width: '20%',
        }}
      ></FluentSkeleton>

      <FluentSkeleton
        {...args}
        animation="pulse"
        shape="rect"
        style={{
          width: '20%',
        }}
      ></FluentSkeleton>

      <FluentSkeleton
        {...args}
        animation="pulse"
        shape="rect"
        style={{
          width: '15%',
        }}
      ></FluentSkeleton>

      <FluentSkeleton
        {...args}
        animation="pulse"
        shape="rect"
        style={{
          width: '15%',
        }}
      ></FluentSkeleton>
    </div>
  ),
};
