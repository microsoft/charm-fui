// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import React from 'react';
import { Meta, StoryObj } from '@storybook/react-vite';
import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import {
  FluentBreadcrumb,
  FluentBreadcrumbItem,
  FluentButton,
  FluentIcon,
  FluentMenu,
  FluentMenuItem,
  FluentTooltip,
} from '../../../react/index.js';

const { reactArgs, reactArgTypes, events } = getStorybookHelpers('fui-breadcrumb');

const meta: Meta<typeof FluentBreadcrumb> = {
  title: 'Components/Breadcrumb',
  component: FluentBreadcrumb,
  args: reactArgs,
  argTypes: reactArgTypes,
  parameters: {
    actions: {
      handles: events,
    },
  },
};

export default meta;

type Story = StoryObj<typeof FluentBreadcrumb | typeof reactArgs>;

export const Default: Story = {
  render: args => (
    <FluentBreadcrumb {...args}>
      <FluentBreadcrumbItem>item 1</FluentBreadcrumbItem>
      <FluentBreadcrumbItem>
        item 2
        <span slot="start">
          <FluentIcon name="warning-shield"></FluentIcon>
        </span>
      </FluentBreadcrumbItem>
      <FluentBreadcrumbItem>
        item 3
        <span slot="end">
          <FluentIcon name="warning-shield"></FluentIcon>
        </span>
      </FluentBreadcrumbItem>
      <FluentBreadcrumbItem active>item 4</FluentBreadcrumbItem>
    </FluentBreadcrumb>
  ),
};

export const Link: Story = {
  render: args => (
    <FluentBreadcrumb {...args}>
      <FluentBreadcrumbItem href="#">item 1</FluentBreadcrumbItem>
      <FluentBreadcrumbItem href="#">
        item 2
        <span slot="start">
          <FluentIcon name="warning-shield"></FluentIcon>
        </span>
      </FluentBreadcrumbItem>
      <FluentBreadcrumbItem href="#">
        item 3
        <span slot="end">
          <FluentIcon name="warning-shield"></FluentIcon>
        </span>
      </FluentBreadcrumbItem>
      <FluentBreadcrumbItem active href="#">
        item 4
      </FluentBreadcrumbItem>
    </FluentBreadcrumb>
  ),
};

export const Size: Story = {
  render: args => (
    <FluentBreadcrumb {...args}>
      <FluentBreadcrumbItem>item 1</FluentBreadcrumbItem>
      <FluentBreadcrumbItem>
        item 2
        <span slot="start">
          <FluentIcon name="warning-shield"></FluentIcon>
        </span>
      </FluentBreadcrumbItem>
      <FluentBreadcrumbItem>
        item 3
        <span slot="end">
          <FluentIcon name="warning-shield"></FluentIcon>
        </span>
      </FluentBreadcrumbItem>
      <FluentBreadcrumbItem active>item 4</FluentBreadcrumbItem>
    </FluentBreadcrumb>
  ),
  args: {
    size: 'large',
  },
};

export const Tooltip: Story = {
  render: args => (
    <FluentBreadcrumb {...args}>
      <FluentBreadcrumbItem>
        <FluentTooltip arrow content="content">
          item 1
        </FluentTooltip>
      </FluentBreadcrumbItem>
      <FluentBreadcrumbItem>item 2</FluentBreadcrumbItem>
      <FluentBreadcrumbItem active>item 3</FluentBreadcrumbItem>
    </FluentBreadcrumb>
  ),
};

export const LongNames: Story = {
  render: args => (
    <FluentBreadcrumb {...args}>
      <FluentBreadcrumbItem style={{ '--breadcrumb-item-control-width': '200px' }}>
        <FluentTooltip arrow content="Item 1 is long. Don't think about what you want to be, but what you want to do.">
          Item 1 is long. Don't think about what you want to be, but what you want to do.
        </FluentTooltip>
      </FluentBreadcrumbItem>
      <FluentBreadcrumbItem>item 2</FluentBreadcrumbItem>
      <FluentBreadcrumbItem active>item 3</FluentBreadcrumbItem>
    </FluentBreadcrumb>
  ),
};

export const Overflow: Story = {
  render: args => (
    <FluentBreadcrumb {...args}>
      <FluentBreadcrumbItem>item 1</FluentBreadcrumbItem>
      <FluentBreadcrumbItem>item 2</FluentBreadcrumbItem>
      <FluentBreadcrumbItem>
        <FluentMenu>
          <FluentButton slot="trigger" appearance="subtle" icon-only>
            <FluentIcon name="more-horizontal" label="more options"></FluentIcon>
          </FluentButton>
          <FluentMenuItem>Item 3</FluentMenuItem>
          <FluentMenuItem>Item 4</FluentMenuItem>
          <FluentMenuItem>Item 5</FluentMenuItem>
        </FluentMenu>
      </FluentBreadcrumbItem>
      <FluentBreadcrumbItem>item 6</FluentBreadcrumbItem>
      <FluentBreadcrumbItem active>item 7</FluentBreadcrumbItem>
    </FluentBreadcrumb>
  ),
};
