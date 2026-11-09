// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import React from 'react';
import { Meta, StoryObj } from '@storybook/react-vite';
import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import {
  FluentButton,
  FluentButtonGroup,
  FluentDivider,
  FluentIcon,
  FluentMenu,
  FluentMenuItem,
  FluentTooltip,
} from '../../../react/index.js';

const { reactArgs, reactArgTypes, events } = getStorybookHelpers('fui-button-group');

const meta: Meta<typeof FluentButtonGroup> = {
  title: 'Components/Button Group',
  component: FluentButtonGroup,
  args: reactArgs,
  argTypes: reactArgTypes,
  parameters: {
    actions: {
      handles: events,
    },
  },
};

export default meta;

type Story = StoryObj<typeof FluentButtonGroup | typeof reactArgs>;

export const Default: Story = {
  render: () => (
    <FluentButtonGroup>
      <FluentButton>First</FluentButton>
      <FluentButton>Inner</FluentButton>
      <FluentButton>Inner</FluentButton>
      <FluentButton>Last</FluentButton>
    </FluentButtonGroup>
  ),
};

export const Styles: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <FluentButtonGroup>
        <FluentButton appearance="primary">Left</FluentButton>
        <FluentButton appearance="primary">Center</FluentButton>
        <FluentButton appearance="primary">Right</FluentButton>
      </FluentButtonGroup>

      <FluentButtonGroup>
        <FluentButton appearance="outline">Left</FluentButton>
        <FluentButton appearance="outline">Center</FluentButton>
        <FluentButton appearance="outline">Right</FluentButton>
      </FluentButtonGroup>

      <FluentButtonGroup>
        <FluentButton appearance="subtle">
          <FluentIcon slot="start" name="warning-shield"></FluentIcon>
          Left
        </FluentButton>
        <FluentButton appearance="subtle">
          <FluentIcon slot="start" name="warning-shield"></FluentIcon>
          Center
        </FluentButton>
        <FluentButton appearance="subtle">
          <FluentIcon slot="start" name="warning-shield"></FluentIcon>
          Right
        </FluentButton>
      </FluentButtonGroup>

      <FluentButtonGroup>
        <FluentButton appearance="transparent">Left</FluentButton>
        <FluentButton appearance="transparent">Center</FluentButton>
        <FluentButton appearance="transparent">Right</FluentButton>
      </FluentButtonGroup>

      <FluentButtonGroup>
        <FluentButton href="https://fluent2.microsoft.design/components/web/react/button/code" target="_blank">
          Left
        </FluentButton>
        <FluentButton href="https://fluent2.microsoft.design/components/web/react/button/code" target="_blank">
          Center
        </FluentButton>
        <FluentButton href="https://fluent2.microsoft.design/components/web/react/button/code" target="_blank">
          Right
        </FluentButton>
      </FluentButtonGroup>

      <FluentButtonGroup>
        <FluentButton>
          <FluentIcon name="warning-shield" label="Left"></FluentIcon>
        </FluentButton>
        <FluentButton>
          <FluentIcon name="warning-shield" label="Center"></FluentIcon>
        </FluentButton>
        <FluentButton>
          <FluentIcon name="warning-shield" label="Right"></FluentIcon>
        </FluentButton>
      </FluentButtonGroup>
    </div>
  ),
};

export const Vertical: Story = {
  render: () => (
    <FluentButtonGroup vertical>
      <FluentButton>First</FluentButton>
      <FluentButton>Inner</FluentButton>
      <FluentButton>Inner</FluentButton>
      <FluentButton>Last</FluentButton>
    </FluentButtonGroup>
  ),
};

export const Link: Story = {
  render: () => (
    <FluentButtonGroup>
      <FluentButton href="https://fluent2.microsoft.design/components/web/react/button/code" target="_blank">
        First
      </FluentButton>
      <FluentButton href="https://fluent2.microsoft.design/components/web/react/button/code" target="_blank">
        Center
      </FluentButton>
      <FluentButton href="https://fluent2.microsoft.design/components/web/react/button/code" target="_blank">
        Last
      </FluentButton>
    </FluentButtonGroup>
  ),
};

export const LinkVertical: Story = {
  render: () => (
    <FluentButtonGroup vertical>
      <FluentButton href="https://fluent2.microsoft.design/components/web/react/button/code" target="_blank">
        First
      </FluentButton>
      <FluentButton href="https://fluent2.microsoft.design/components/web/react/button/code" target="_blank">
        Center
      </FluentButton>
      <FluentButton href="https://fluent2.microsoft.design/components/web/react/button/code" target="_blank">
        Last
      </FluentButton>
    </FluentButtonGroup>
  ),
};

export const IconOnly: Story = {
  render: () => (
    <FluentButtonGroup>
      <FluentButton>
        <FluentIcon name="person" label="First"></FluentIcon>
      </FluentButton>
      <FluentButton>
        <FluentIcon name="more" label="Inner"></FluentIcon>
      </FluentButton>
      <FluentButton>
        <FluentIcon name="dismiss" label="Last"></FluentIcon>
      </FluentButton>
    </FluentButtonGroup>
  ),
};

export const Menu: Story = {
  render: () => (
    <FluentButtonGroup>
      <FluentButton>Button</FluentButton>
      <FluentButton>Button</FluentButton>
      <FluentMenu>
        <FluentButton slot="trigger">Menu</FluentButton>
        <FluentMenuItem>Item 1</FluentMenuItem>
        <FluentMenuItem>Item 2</FluentMenuItem>
        <FluentMenuItem>Item 3</FluentMenuItem>
      </FluentMenu>
    </FluentButtonGroup>
  ),
};

export const SplitMenuAndTooltips: Story = {
  render: () => (
    <FluentButtonGroup split>
      <FluentTooltip anchor="first-button" content="This is a tooltip"></FluentTooltip>
      <FluentButton id="first-button">First</FluentButton>
      <FluentButton>Inner</FluentButton>
      <FluentButton id="middle-button">Inner</FluentButton>
      <FluentTooltip anchor="middle-button" content="This is also a tooltip"></FluentTooltip>
      <FluentButton>Last</FluentButton>
      <FluentMenu>
        <FluentButton id="menu-button" slot="trigger">
          Menu
        </FluentButton>
        <FluentMenuItem>Item 1</FluentMenuItem>
        <FluentMenuItem>Item 2</FluentMenuItem>
        <FluentMenuItem>Item 3</FluentMenuItem>
      </FluentMenu>
      <FluentTooltip anchor="menu-button" content="Menu tooltip"></FluentTooltip>
    </FluentButtonGroup>
  ),
};

export const Gap: Story = {
  args: {
    '--button-group-gap': '10px',
  },
  render: () => (
    <FluentButtonGroup style={{ '--button-group-gap': '10px' } as React.CSSProperties}>
      <FluentButton>First</FluentButton>
      <FluentButton>Inner</FluentButton>
      <FluentButton>Inner</FluentButton>
      <FluentButton>Last</FluentButton>
    </FluentButtonGroup>
  ),
};

export const SplitButton: Story = {
  render: () => (
    <FluentButtonGroup split>
      <FluentButton>First</FluentButton>
      <FluentButton>Accept</FluentButton>
      <FluentMenu>
        <FluentButton slot="trigger">
          <FluentIcon name="chevron-down" label="First" slot="start"></FluentIcon>Dropdown
        </FluentButton>
        <FluentMenuItem>Item 1</FluentMenuItem>
        <FluentMenuItem>Item 2</FluentMenuItem>
        <FluentMenuItem>Item 3</FluentMenuItem>
      </FluentMenu>
    </FluentButtonGroup>
  ),
};

export const SplitButtonVertical: Story = {
  render: () => (
    <FluentButtonGroup split vertical>
      <FluentButton>First</FluentButton>
      <FluentButton>Accept</FluentButton>
      <FluentMenu>
        <FluentButton slot="trigger">
          <FluentIcon name="chevron-down" label="First"></FluentIcon>
        </FluentButton>
        <FluentMenuItem>Item 1</FluentMenuItem>
        <FluentMenuItem>Item 2</FluentMenuItem>
        <FluentMenuItem>Item 3</FluentMenuItem>
      </FluentMenu>
    </FluentButtonGroup>
  ),
};

export const SelectSingle: Story = {
  render: () => (
    <FluentButtonGroup
      select="single"
      style={{ '--button-pressed-bg-color': 'var(--button-active-bg-color)' } as React.CSSProperties}
    >
      <FluentButton>First</FluentButton>
      <FluentButton>Inner</FluentButton>
      <FluentButton>Last</FluentButton>
    </FluentButtonGroup>
  ),
};

export const SelectMultiple: Story = {
  render: () => (
    <FluentButtonGroup
      select="multiple"
      style={{ '--button-pressed-bg-color': 'var(--button-active-bg-color)' } as React.CSSProperties}
    >
      <FluentButton>First</FluentButton>
      <FluentButton>Inner</FluentButton>
      <FluentButton>Last</FluentButton>
      <FluentButton>First</FluentButton>
      <FluentButton>Inner</FluentButton>
      <FluentButton>Last</FluentButton>
    </FluentButtonGroup>
  ),
};

export const Toolbar: Story = {
  render: () => (
    <FluentButtonGroup toolbar>
      <FluentButton>First</FluentButton>
      <FluentButton id="toolbar-button">Inner</FluentButton>
      <FluentButton>Last</FluentButton>
    </FluentButtonGroup>
  ),
};

export const ToolbarWithTooltip: Story = {
  render: () => (
    <FluentButtonGroup toolbar>
      <FluentButton>First</FluentButton>
      <FluentTooltip anchor="toolbar-button" content="This is a tooltip"></FluentTooltip>
      <FluentButton id="toolbar-button">Inner</FluentButton>
      <FluentButton>Last</FluentButton>
    </FluentButtonGroup>
  ),
};

export const NestedToolbar: Story = {
  render: () => (
    <FluentButtonGroup style={{ width: 'fit-content' }} toolbar>
      <FluentButtonGroup>
        <FluentButton>First</FluentButton>
        <FluentButton>Inner</FluentButton>
        <FluentButton>Last</FluentButton>
      </FluentButtonGroup>
      <FluentButtonGroup>
        <FluentButton>First</FluentButton>
        <FluentButton>Inner</FluentButton>
        <FluentButton>Last</FluentButton>
      </FluentButtonGroup>
    </FluentButtonGroup>
  ),
};

export const ToolbarSplitButton: Story = {
  render: () => (
    <FluentButtonGroup
      toolbar
      split
      style={{ '--button-group-divider-height': '60%', '--button-group-divider-color': 'white' } as React.CSSProperties}
    >
      <FluentButton appearance="primary">First</FluentButton>
      <FluentButton appearance="primary">Inner</FluentButton>
      <FluentButton appearance="primary">Last</FluentButton>
    </FluentButtonGroup>
  ),
};

export const ToolbarSplitButtonSelect: Story = {
  render: () => (
    <FluentButtonGroup
      toolbar
      split
      select="multiple"
      style={
        {
          '--button-group-divider-height': '60%',
          '--button-group-divider-color': 'white',
          '--button-pressed-bg-color': 'var(--button-active-bg-color)',
          '--button-pressed-border':
            'var(--button-pressed-bg-color) var(--default-border-size) var(--default-border-style)',
        } as React.CSSProperties
      }
    >
      <FluentButton appearance="primary">First</FluentButton>
      <FluentButton appearance="primary">Inner</FluentButton>
      <FluentButton appearance="primary">Inner</FluentButton>
      <FluentButton appearance="primary">Last</FluentButton>
    </FluentButtonGroup>
  ),
};

export const NestedToolbarSplitButtonSelect: Story = {
  render: () => (
    <FluentButtonGroup
      toolbar
      style={
        {
          '--button-group-divider-height': '60%',
          '--button-group-divider-color': 'white',
          '--button-pressed-bg-color': 'var(--button-active-bg-color)',
          '--button-pressed-border':
            'var(--button-pressed-bg-color) var(--default-border-size) var(--default-border-style)',
          '--divider-vertical-min-height': '20px',
        } as React.CSSProperties
      }
    >
      <FluentButtonGroup split select="single">
        <FluentButton appearance="primary">First</FluentButton>
        <FluentButton appearance="primary">Inner</FluentButton>
        <FluentButton appearance="primary">Last</FluentButton>
      </FluentButtonGroup>
      <FluentDivider orientation="vertical"></FluentDivider>
      <FluentButtonGroup split select="multiple">
        <FluentButton appearance="primary">First</FluentButton>
        <FluentButton appearance="primary">Inner</FluentButton>
        <FluentButton appearance="primary">Last</FluentButton>
      </FluentButtonGroup>
    </FluentButtonGroup>
  ),
};
export const LongText: Story = {
  render: () => (
    <FluentButtonGroup>
      <FluentButton>First Button text will wrap when it reaches the maximum width of its parent context.</FluentButton>
      <FluentButton>Inner Button text will wrap when it reaches the maximum width of its parent context.</FluentButton>
      <FluentButton>Inner Button text will wrap when it reaches the maximum width of its parent context.</FluentButton>
      <FluentButton>Last Button text will wrap when it reaches the maximum width of its parent context.</FluentButton>
    </FluentButtonGroup>
  ),
};

export const LongTextVertical: Story = {
  render: () => (
    <FluentButtonGroup vertical>
      <FluentButton>First Button text will wrap when it reaches the maximum width of its parent context.</FluentButton>
      <FluentButton>Inner Button text will wrap when it reaches the maximum width of its parent context.</FluentButton>
      <FluentButton>Inner Button text will wrap when it reaches the maximum width of its parent context.</FluentButton>
      <FluentButton>Last Button text will wrap when it reaches the maximum width of its parent context.</FluentButton>
    </FluentButtonGroup>
  ),
};
