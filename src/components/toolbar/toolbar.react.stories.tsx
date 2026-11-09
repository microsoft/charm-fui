// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import React from 'react';
import { Meta, StoryObj } from '@storybook/react-vite';
import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import {
  FluentButton,
  FluentButtonGroup,
  FluentButtonGroupOverflow,
  FluentDivider,
  FluentIcon,
  FluentMenu,
  FluentMenuItem,
  FluentToolbar,
} from '../../../react/index.js';

const { reactArgs, reactArgTypes, events } = getStorybookHelpers('fui-toolbar');

const meta: Meta<typeof FluentToolbar> = {
  title: 'Components/Toolbar',
  component: FluentToolbar,
  args: reactArgs,
  argTypes: reactArgTypes,
  globals: {
    // 👇 Set background value for all component stories
    backgrounds: { value: 'lightgray' },
  },
  parameters: {
    actions: {
      handles: events,
    },
  },
};

export default meta;

type Story = StoryObj<typeof FluentToolbar | typeof reactArgs>;

const toolbarContents = (
  <>
    <FluentButtonGroupOverflow>
      <FluentButtonGroup>
        <FluentButton icon-only appearance="subtle" aria-label="square">
          <FluentIcon name="square"></FluentIcon>
        </FluentButton>
        <FluentButton icon-only appearance="subtle" aria-label="circle">
          <FluentIcon name="circle"></FluentIcon>
        </FluentButton>
        <FluentButton icon-only appearance="subtle" aria-label="checkmark">
          <FluentIcon name="checkmark"></FluentIcon>
        </FluentButton>
        <FluentButton icon-only appearance="subtle" aria-label="checkmark-circle">
          <FluentIcon name="checkmark-circle"></FluentIcon>
        </FluentButton>
      </FluentButtonGroup>
      <FluentDivider orientation="vertical"></FluentDivider>
      <FluentButtonGroup>
        <FluentButton icon-only appearance="subtle" aria-label="search">
          <FluentIcon name="search"></FluentIcon>
        </FluentButton>
        <FluentButton icon-only appearance="subtle" aria-label="like">
          <FluentIcon name="like"></FluentIcon>
        </FluentButton>
        <FluentButton icon-only appearance="subtle" aria-label="dislike">
          <FluentIcon name="dislike"></FluentIcon>
        </FluentButton>
        <FluentMenu>
          <FluentButton slot="trigger">Menu</FluentButton>
          <FluentMenuItem>Item 1</FluentMenuItem>
          <FluentMenuItem>Item 2</FluentMenuItem>
          <FluentMenuItem>Item 3</FluentMenuItem>
        </FluentMenu>
        <FluentButton icon-only appearance="subtle" aria-label="dismiss">
          <FluentIcon name="dismiss"></FluentIcon>
        </FluentButton>
      </FluentButtonGroup>
      <FluentDivider orientation="vertical"></FluentDivider>
      <FluentButtonGroup>
        <FluentButton icon-only appearance="subtle" aria-label="person">
          <FluentIcon name="person"></FluentIcon>
        </FluentButton>
        <FluentButton icon-only appearance="subtle" aria-label="rocket">
          <FluentIcon name="rocket"></FluentIcon>
        </FluentButton>
        <FluentButton icon-only appearance="subtle" aria-label="prompt">
          <FluentIcon name="prompt"></FluentIcon>
        </FluentButton>
        <FluentButton icon-only appearance="subtle" aria-label="info">
          <FluentIcon name="info"></FluentIcon>
        </FluentButton>
      </FluentButtonGroup>
      <FluentDivider orientation="vertical"></FluentDivider>
      <FluentButtonGroup>
        <FluentButton icon-only appearance="subtle" aria-label="error-circle">
          <FluentIcon name="error-circle"></FluentIcon>
        </FluentButton>
        <FluentButton icon-only appearance="subtle" aria-label="question">
          <FluentIcon name="question"></FluentIcon>
        </FluentButton>
      </FluentButtonGroup>
    </FluentButtonGroupOverflow>
    <FluentButton icon-only appearance="subtle" slot="content" aria-label="sparkle">
      <FluentIcon name="sparkle"></FluentIcon>
    </FluentButton>
  </>
);

export const Default: Story = {
  render: () => <FluentToolbar>{toolbarContents}</FluentToolbar>,
};

export const Small: Story = {
  render: () => <FluentToolbar size="small">{toolbarContents}</FluentToolbar>,
};

export const Large: Story = {
  render: () => <FluentToolbar size="large">{toolbarContents}</FluentToolbar>,
};

export const Vertical: Story = {
  render: () => (
    <FluentToolbar vertical>
      <FluentButtonGroup>
        <FluentButton iconOnly appearance="subtle" aria-label="square">
          <FluentIcon name="square"></FluentIcon>
        </FluentButton>
        <FluentButton iconOnly appearance="subtle" aria-label="circle">
          <FluentIcon name="circle"></FluentIcon>
        </FluentButton>
        <FluentButton iconOnly appearance="subtle" aria-label="checkmark">
          <FluentIcon name="checkmark"></FluentIcon>
        </FluentButton>
        <FluentButton iconOnly appearance="subtle" aria-label="checkmark-circle">
          <FluentIcon name="checkmark-circle"></FluentIcon>
        </FluentButton>
      </FluentButtonGroup>
      <FluentDivider></FluentDivider>
      <FluentButtonGroup>
        <FluentButton iconOnly appearance="subtle" aria-label="search">
          <FluentIcon name="search"></FluentIcon>
        </FluentButton>
        <FluentButton iconOnly appearance="subtle" aria-label="like">
          <FluentIcon name="like"></FluentIcon>
        </FluentButton>
        <FluentButton iconOnly appearance="subtle" aria-label="dislike">
          <FluentIcon name="dislike"></FluentIcon>
        </FluentButton>
        <FluentButton iconOnly appearance="subtle" aria-label="dismiss">
          <FluentIcon name="dismiss"></FluentIcon>
        </FluentButton>
      </FluentButtonGroup>
      <FluentDivider></FluentDivider>
      <FluentButtonGroup>
        <FluentButton iconOnly appearance="subtle" aria-label="person">
          <FluentIcon name="person"></FluentIcon>
        </FluentButton>
        <FluentButton iconOnly appearance="subtle" aria-label="rocket">
          <FluentIcon name="rocket"></FluentIcon>
        </FluentButton>
        <FluentButton iconOnly appearance="subtle" aria-label="prompt">
          <FluentIcon name="prompt"></FluentIcon>
        </FluentButton>
        <FluentButton iconOnly appearance="subtle" aria-label="info">
          <FluentIcon name="info"></FluentIcon>
        </FluentButton>
      </FluentButtonGroup>
      <FluentDivider></FluentDivider>
      <FluentButtonGroup>
        <FluentButton iconOnly appearance="subtle" aria-label="error-circle">
          <FluentIcon name="error-circle"></FluentIcon>
        </FluentButton>
        <FluentButton iconOnly appearance="subtle" aria-label="question">
          <FluentIcon name="question"></FluentIcon>
        </FluentButton>
      </FluentButtonGroup>
      <FluentButton iconOnly appearance="subtle" slot="content" aria-label="sparkle">
        <FluentIcon name="sparkle"></FluentIcon>
      </FluentButton>
    </FluentToolbar>
  ),
};

export const Select: Story = {
  render: () => (
    <FluentToolbar>
      <FluentButtonGroup select="single">
        <FluentButton iconOnly appearance="subtle" aria-label="square">
          <FluentIcon name="square"></FluentIcon>
        </FluentButton>
        <FluentButton iconOnly appearance="subtle" aria-label="circle">
          <FluentIcon name="circle"></FluentIcon>
        </FluentButton>
        <FluentButton iconOnly appearance="subtle" aria-label="checkmark">
          <FluentIcon name="checkmark"></FluentIcon>
        </FluentButton>
        <FluentButton iconOnly appearance="subtle" aria-label="checkmark-circle">
          <FluentIcon name="checkmark-circle"></FluentIcon>
        </FluentButton>
      </FluentButtonGroup>
      <FluentDivider orientation="vertical"></FluentDivider>
      <FluentButtonGroup select="single">
        <FluentButton iconOnly appearance="subtle" aria-label="square">
          <FluentIcon name="square"></FluentIcon>
        </FluentButton>
        <FluentButton iconOnly appearance="subtle" aria-label="circle">
          <FluentIcon name="circle"></FluentIcon>
        </FluentButton>
        <FluentButton iconOnly appearance="subtle" aria-label="checkmark">
          <FluentIcon name="checkmark"></FluentIcon>
        </FluentButton>
        <FluentButton iconOnly appearance="subtle" aria-label="checkmark-circle">
          <FluentIcon name="checkmark-circle"></FluentIcon>
        </FluentButton>
      </FluentButtonGroup>
      <FluentDivider orientation="vertical"></FluentDivider>
      <FluentButtonGroup select="multiple">
        <FluentButton iconOnly appearance="subtle" aria-label="search">
          <FluentIcon name="search"></FluentIcon>
        </FluentButton>
        <FluentButton iconOnly appearance="subtle" aria-label="like">
          <FluentIcon name="like"></FluentIcon>
        </FluentButton>
        <FluentButton iconOnly appearance="subtle" aria-label="dislike">
          <FluentIcon name="dislike"></FluentIcon>
        </FluentButton>
        <FluentMenu>
          <FluentButton slot="trigger">Menu</FluentButton>
          <FluentMenuItem>Item 1</FluentMenuItem>
          <FluentMenuItem>Item 2</FluentMenuItem>
          <FluentMenuItem>Item 3</FluentMenuItem>
        </FluentMenu>
        <FluentButton iconOnly appearance="subtle" aria-label="dismiss">
          <FluentIcon name="dismiss"></FluentIcon>
        </FluentButton>
      </FluentButtonGroup>
      <FluentDivider orientation="vertical"></FluentDivider>
      <FluentButtonGroup>
        <FluentButton iconOnly appearance="subtle" aria-label="person">
          <FluentIcon name="person"></FluentIcon>
        </FluentButton>
        <FluentButton iconOnly appearance="subtle" aria-label="rocket">
          <FluentIcon name="rocket"></FluentIcon>
        </FluentButton>
        <FluentButton iconOnly appearance="subtle" aria-label="prompt">
          <FluentIcon name="prompt"></FluentIcon>
        </FluentButton>
        <FluentButton iconOnly appearance="subtle" aria-label="info">
          <FluentIcon name="info"></FluentIcon>
        </FluentButton>
      </FluentButtonGroup>
      <FluentDivider orientation="vertical"></FluentDivider>
      <FluentButtonGroup>
        <FluentButton iconOnly appearance="subtle" aria-label="error-circle">
          <FluentIcon name="error-circle"></FluentIcon>
        </FluentButton>
        <FluentButton iconOnly appearance="subtle" aria-label="question">
          <FluentIcon name="question"></FluentIcon>
        </FluentButton>
      </FluentButtonGroup>
      <FluentButton iconOnly appearance="subtle" slot="content" aria-label="sparkle">
        <FluentIcon name="sparkle"></FluentIcon>
      </FluentButton>
    </FluentToolbar>
  ),
};

export const Floating: Story = {
  render: () => (
    <FluentToolbar floating>
      <FluentButton slot="anchor">Click here</FluentButton>
      {toolbarContents}
    </FluentToolbar>
  ),
};
