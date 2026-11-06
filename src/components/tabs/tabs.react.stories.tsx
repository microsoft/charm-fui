// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import React from 'react';
import { Meta, StoryObj } from '@storybook/react-vite';
import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import { FluentIcon, FluentTab, FluentTabPanel, FluentTabs } from '../../../react/index.js';

const { reactArgs, reactArgTypes, events } = getStorybookHelpers('fui-tabs');

const meta: Meta<typeof FluentTabs> = {
  title: 'Components/Tabs',
  component: FluentTabs,
  args: reactArgs,
  argTypes: reactArgTypes,
  parameters: {
    actions: {
      handles: events,
    },
  },
};

export default meta;

type Story = StoryObj<typeof FluentTabs | typeof reactArgs>;

export const Default: Story = {
  render: args => (
    <FluentTabs {...args}>
      <FluentTab>tab1</FluentTab>
      <FluentTab>tab2</FluentTab>
      <FluentTab>tab3</FluentTab>
      <FluentTab>tab4</FluentTab>
    </FluentTabs>
  ),
};

export const Appearance: Story = {
  render: args => (
    <FluentTabs {...args}>
      <FluentTab>tab1</FluentTab>
      <FluentTab>tab2</FluentTab>
      <FluentTab>tab3</FluentTab>
      <FluentTab>tab4</FluentTab>
    </FluentTabs>
  ),
  args: {
    appearance: 'subtle',
  },
};

export const Vertical: Story = {
  render: args => (
    <FluentTabs {...args}>
      <FluentTab>tab1</FluentTab>
      <FluentTab>tab2</FluentTab>
      <FluentTab>tab3</FluentTab>
      <FluentTab>tab4</FluentTab>
    </FluentTabs>
  ),
  args: {
    layout: 'vertical',
  },
};

export const Disabled: Story = {
  render: args => (
    <FluentTabs {...args}>
      <FluentTab id="tab-1">tab1</FluentTab>
      <FluentTab id="tab-2" disabled>
        tab2
      </FluentTab>
      <FluentTab id="tab-3">tab3</FluentTab>
      <FluentTab id="tab-4">tab4</FluentTab>
      <FluentTab id="tab-5">tab5</FluentTab>
    </FluentTabs>
  ),
};

export const Size: Story = {
  render: args => (
    <FluentTabs {...args}>
      <FluentTab>tab1</FluentTab>
      <FluentTab>tab2</FluentTab>
      <FluentTab>tab3</FluentTab>
      <FluentTab>tab4</FluentTab>

      <FluentTabPanel>panel one</FluentTabPanel>
      <FluentTabPanel>panel two</FluentTabPanel>
      <FluentTabPanel>panel three</FluentTabPanel>
      <FluentTabPanel>panel four</FluentTabPanel>
    </FluentTabs>
  ),
  args: {
    size: 'small',
  },
};

export const Icons: Story = {
  render: args => (
    <FluentTabs {...args}>
      <FluentTab>
        <FluentIcon slot="start" url="https://api.iconify.design/material-symbols:person.svg"></FluentIcon>tab1
      </FluentTab>
      <FluentTab>
        <FluentIcon slot="start" url="https://api.iconify.design/material-symbols:person.svg"></FluentIcon>tab2
      </FluentTab>
      <FluentTab>
        <FluentIcon slot="start" url="https://api.iconify.design/material-symbols:person.svg"></FluentIcon>tab3
      </FluentTab>
      <FluentTab>
        <FluentIcon slot="start" url="https://api.iconify.design/material-symbols:person.svg"></FluentIcon>tab4
      </FluentTab>

      <FluentTabPanel>panel one</FluentTabPanel>
      <FluentTabPanel>panel two</FluentTabPanel>
      <FluentTabPanel>panel three</FluentTabPanel>
      <FluentTabPanel>panel four</FluentTabPanel>
    </FluentTabs>
  ),
};

export const IconOnly: Story = {
  render: args => (
    <FluentTabs {...args}>
      <FluentTab>
        <FluentIcon slot="start" url="https://api.iconify.design/material-symbols:person.svg"></FluentIcon>
      </FluentTab>
      <FluentTab>
        <FluentIcon slot="start" url="https://api.iconify.design/material-symbols:person.svg"></FluentIcon>
      </FluentTab>
      <FluentTab>
        <FluentIcon slot="start" url="https://api.iconify.design/material-symbols:person.svg"></FluentIcon>
      </FluentTab>
      <FluentTab>
        <FluentIcon slot="start" url="https://api.iconify.design/material-symbols:person.svg"></FluentIcon>
      </FluentTab>
      <FluentTab>
        <FluentIcon slot="start" url="https://api.iconify.design/material-symbols:person.svg"></FluentIcon>
      </FluentTab>
    </FluentTabs>
  ),
};

export const Panel: Story = {
  render: args => (
    <FluentTabs {...args}>
      <FluentTab>tab1</FluentTab>
      <FluentTab disabled>tab2</FluentTab>
      <FluentTab>tab3</FluentTab>
      <FluentTab>tab4</FluentTab>

      <FluentTabPanel>panel one</FluentTabPanel>
      <FluentTabPanel>panel two</FluentTabPanel>
      <FluentTabPanel>panel three</FluentTabPanel>
      <FluentTabPanel>panel four</FluentTabPanel>
    </FluentTabs>
  ),
};
