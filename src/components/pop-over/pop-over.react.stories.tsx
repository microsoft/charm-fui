// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import React from 'react';
import { Meta, StoryObj } from '@storybook/react-vite';
import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import { FluentPopOver, FluentButton } from '../../../react/index.js';

const { reactArgs, reactArgTypes, events } = getStorybookHelpers('fui-pop-over');

const meta: Meta<typeof FluentPopOver> = {
  title: 'Components/Pop Over',
  component: FluentPopOver,
  args: reactArgs,
  argTypes: reactArgTypes,
  parameters: {
    actions: {
      handles: events,
    },
  },
};

export default meta;

type Story = StoryObj<typeof FluentPopOver | typeof reactArgs>;

export const Default: Story = {
  render: args => (
    <FluentPopOver {...args}>
      <FluentButton slot="anchor">Click to show pop-over</FluentButton>
      Pop-over content.
    </FluentPopOver>
  ),
  args: {
    heading: 'Pop-over heading',
    placement: 'bottom',
  },
};

export const HideArrow: Story = {
  render: args => (
    <FluentPopOver {...args}>
      <FluentButton slot="anchor">Click to show pop-over</FluentButton>
      Pop-over content.
    </FluentPopOver>
  ),
  args: {
    heading: 'Pop-over heading',
    'hide-arrow': 'true',
    placement: 'bottom',
  },
};

export const Appearance: Story = {
  render: args => (
    <div style={{ display: 'inline-flex', gap: '1em' }}>
      <FluentPopOver appearance="brand" {...args}>
        <FluentButton slot="anchor">Click to show pop-over</FluentButton>
        pop-over content.
      </FluentPopOver>
      <FluentPopOver appearance="inverted" {...args}>
        <FluentButton slot="anchor">Click to show pop-over</FluentButton>
        pop-over content.
      </FluentPopOver>
    </div>
  ),
  args: {
    heading: 'Pop-over heading',
    open: true,
  },
};

export const Actions: Story = {
  render: args => (
    <FluentPopOver {...args}>
      <FluentButton slot="anchor">Click to show pop-over</FluentButton>
      Pop-over content.
      <FluentButton>Action 1</FluentButton>
      <FluentButton>Action 2</FluentButton>
    </FluentPopOver>
  ),
  args: {
    heading: 'Pop-over heading',
    placement: 'bottom',
  },
};

export const Open: Story = {
  render: args => (
    <FluentPopOver {...args}>
      <FluentButton slot="anchor">Click to show pop-over</FluentButton>
      This is a pop-over.
    </FluentPopOver>
  ),
  args: {
    heading: 'Pop-over heading',
    open: true,
    placement: 'bottom',
  },
};

export const Nested: Story = {
  render: args => (
    <FluentPopOver {...args}>
      <FluentButton slot="anchor">Click to show pop-over</FluentButton>
      This is a pop-over.
      <FluentPopOver {...args}>
        <FluentButton slot="anchor">Click to show pop-over</FluentButton>
        This is a nested pop-over.
      </FluentPopOver>
    </FluentPopOver>
  ),
  args: {
    heading: 'Pop-over heading',
    placement: 'bottom',
  },
};

export const AnchorToCustomElement: Story = {
  render: args => (
    <>
      <FluentButton id="external-anchor">Click to show pop-over</FluentButton>
      <FluentPopOver {...args}>This is a pop-over.</FluentPopOver>
    </>
  ),
  args: {
    heading: 'Pop-over heading',
    open: true,
    placement: 'bottom',
    anchor: 'external-anchor',
  },
};
