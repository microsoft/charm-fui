// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import React from 'react';
import { Meta, StoryObj } from '@storybook/react-vite';
import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import { FluentButton, FluentIcon } from '../../../react/index.js';

const { reactArgs, reactArgTypes, events } = getStorybookHelpers('fui-button');

const meta: Meta<typeof FluentButton> = {
  title: 'Components/Button',
  component: FluentButton,
  args: reactArgs,
  argTypes: reactArgTypes,
  parameters: {
    actions: {
      handles: events,
    },
  },
};

export default meta;

type Story = StoryObj<typeof FluentButton | typeof reactArgs>;

export const Default: Story = {
  render: args => <FluentButton {...args}>{args['default-slot']}</FluentButton>,
  args: {
    'default-slot': 'Default Button',
  },
};

export const Appearance: Story = {
  render: () => (
    <div className="d-inline-flex gap-lg">
      <FluentButton>Default</FluentButton>
      <FluentButton appearance="primary">Primary</FluentButton>
      <FluentButton appearance="outline">Outline</FluentButton>
      <FluentButton appearance="subtle">Subtle</FluentButton>
      <FluentButton appearance="transparent">Transparent</FluentButton>
    </div>
  ),
};

export const Shape: Story = {
  render: () => (
    <div className="d-inline-flex gap-lg">
      <FluentButton>Rounded style button</FluentButton>
      <FluentButton shape="circular">Circular style button</FluentButton>
      <FluentButton shape="square">Square style button</FluentButton>
    </div>
  ),
};

export const Size: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1em' }}>
      <div className="d-inline-flex gap-lg">
        <FluentButton size="small">Small size button</FluentButton>
        <FluentButton size="small">
          Small size button
          <FluentIcon name="search" slot="end" />
        </FluentButton>
        <FluentButton size="small" iconOnly>
          <FluentIcon name="search" label="search" />
        </FluentButton>
        <FluentButton size="small">
          Compound button With icon
          <span slot="subtext">Secondary content</span>
          <FluentIcon slot="start" name="search"></FluentIcon>
        </FluentButton>
      </div>

      <div className="d-inline-flex gap-lg">
        <FluentButton size="medium">Medium size button</FluentButton>
        <FluentButton size="medium">
          Medium size button
          <FluentIcon name="search" slot="end" />
        </FluentButton>
        <FluentButton size="medium" iconOnly>
          <FluentIcon name="search" label="search" />
        </FluentButton>
        <FluentButton size="medium">
          Compound button With icon
          <span slot="subtext">Secondary content</span>
          <FluentIcon slot="start" name="search"></FluentIcon>
        </FluentButton>
      </div>

      <div className="d-inline-flex gap-lg">
        <FluentButton size="large">Large size button</FluentButton>
        <FluentButton size="large">
          Large size button
          <FluentIcon name="search" slot="end" />
        </FluentButton>
        <FluentButton size="large" iconOnly>
          <FluentIcon name="search" label="search" />
        </FluentButton>
        <FluentButton size="large">
          Compound button With icon
          <span slot="subtext">Secondary content</span>
          <FluentIcon slot="start" name="search"></FluentIcon>
        </FluentButton>
      </div>
    </div>
  ),
};

export const Disabled: Story = {
  render: args => <FluentButton {...args}>{args['default-slot']}</FluentButton>,
  args: {
    'default-slot': 'Disabled Button',
    disabled: true,
  },
};

export const IconOnly: Story = {
  render: args => (
    <FluentButton {...args}>
      <FluentIcon name="search" label="search"></FluentIcon>
    </FluentButton>
  ),
  args: {
    'icon-only': true,
    appearance: 'subtle',
  },
};

export const IconStart: Story = {
  render: args => (
    <FluentButton {...args}>
      <FluentIcon name="search" slot="start" />
      Icon Start
    </FluentButton>
  ),
};

export const IconEnd: Story = {
  render: args => (
    <FluentButton {...args}>
      Icon End
      <FluentIcon name="search" slot="end" />
    </FluentButton>
  ),
};

export const Link: Story = {
  render: args => <FluentButton {...args}>{args['default-slot']}</FluentButton>,
  args: {
    'default-slot': 'Link',
    href: 'https://www.microsoft.com',
  },
};

export const LinkInContext: Story = {
  render: args => (
    <p>
      Lorem ipsum dolor sit amet, <FluentButton {...args}>{args['default-slot']}</FluentButton> consectetur adipiscing
      elit. Duis consectetur ultricies accumsan.
    </p>
  ),
  args: {
    'default-slot': 'a link to Microsoft',
    href: 'https://www.microsoft.com',
    inline: true,
  },
};

export const LongText: Story = {
  render: args => (
    <div style={{ width: '280px' }}>
      <FluentButton {...args}>{args['default-slot']}</FluentButton>
    </div>
  ),
  args: {
    'default-slot': 'Long text wraps after it hits the max width of the component',
    'allow-wrap': true,
  },
};

export const CompoundButtons: Story = {
  render: args => (
    <div className="d-flex flex-wrap gap-lg">
      <FluentButton {...args}>
        Default Text<span slot="subtext">Secondary content</span>
      </FluentButton>

      <FluentButton {...args}>
        With icon<span slot="subtext">Secondary content</span>
        <FluentIcon slot="start" name="search"></FluentIcon>
      </FluentButton>

      <FluentButton {...args} appearance="primary">
        Primary<span slot="subtext">Secondary content</span>
      </FluentButton>

      <FluentButton {...args} appearance="primary">
        Primary<span slot="subtext">Secondary content</span>
        <FluentIcon slot="start" name="search"></FluentIcon>
      </FluentButton>
      <FluentButton {...args} appearance="outline">
        Outline<span slot="subtext">Secondary content</span>
      </FluentButton>

      <FluentButton {...args} appearance="subtle">
        Suble<span slot="subtext">Secondary content</span>
      </FluentButton>
      <FluentButton {...args} appearance="transparent">
        Transparent<span slot="subtext">Secondary content</span>
      </FluentButton>
      <FluentButton {...args} appearance="primary" disabled>
        Primary<span slot="subtext">Secondary content</span>
      </FluentButton>
    </div>
  ),
};
