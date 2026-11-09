// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { StoryObj } from '@storybook/web-components-vite';
import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import './index.js';
import '../button/index.js';
import '../divider/index.js';
import '../icon/index.js';
import '../menu/index.js';
import '../menu-item/index.js';
import '../tooltip/index.js';
import { html } from 'lit';
import type { FluentButtonGroup } from './index.js';

const { args, argTypes, events, template } = getStorybookHelpers('fui-button-group');

export default {
  title: 'Components/Button Group',
  component: 'fui-button-group',
  args,
  argTypes,
  parameters: {
    actions: {
      handles: events,
    },
  },
};

type Story = StoryObj<FluentButtonGroup & typeof args>;

export const Default: Story = {
  args: {},
  render: args =>
    template(
      args,
      html`
        <fui-button>First</fui-button>
        <fui-button>Inner</fui-button>
        <fui-button>Inner</fui-button>
        <fui-button>Last</fui-button>
      `
    ),
};

export const Styles: Story = {
  render: args =>
    template(
      args,
      html`
        <div style="display: flex; flex-direction: column; gap: 16px">
          <fui-button-group>
            <fui-button>Left</fui-button>
            <fui-button>Center</fui-button>
            <fui-button>Right</fui-button>
          </fui-button-group>

          <fui-button-group>
            <fui-button appearance="outline">Left</fui-button>
            <fui-button appearance="outline">Center</fui-button>
            <fui-button appearance="outline">Right</fui-button>
          </fui-button-group>

          <fui-button-group>
            <fui-button appearance="subtle">
              <fui-icon slot="start" name="warning-shield"></fui-icon>
              Left
            </fui-button>
            <fui-button appearance="subtle">
              <fui-icon slot="start" name="warning-shield"></fui-icon>
              Center
            </fui-button>
            <fui-button appearance="subtle">
              <fui-icon slot="start" name="warning-shield"></fui-icon>
              Right
            </fui-button>
          </fui-button-group>

          <fui-button-group>
            <fui-button appearance="transparent">Left</fui-button>
            <fui-button appearance="transparent">Center</fui-button>
            <fui-button appearance="transparent">Right</fui-button>
          </fui-button-group>

          <fui-button-group>
            <fui-button href="https://fluent2.microsoft.design/components/web/react/button/code" target="_blank"
              >Left</fui-button
            >
            <fui-button href="https://fluent2.microsoft.design/components/web/react/button/code" target="_blank"
              >Center</fui-button
            >
            <fui-button href="https://fluent2.microsoft.design/components/web/react/button/code" target="_blank"
              >Right</fui-button
            >
          </fui-button-group>

          <fui-button-group>
            <fui-button>
              <fui-icon name="warning-shield" label="Left"></fui-icon>
            </fui-button>
            <fui-button>
              <fui-icon name="warning-shield" label="Center"></fui-icon>
            </fui-button>
            <fui-button>
              <fui-icon name="warning-shield" label="Right"></fui-icon>
            </fui-button>
          </fui-button-group>
        </div>
      `
    ),
};

export const Vertical: Story = {
  args: {
    vertical: true,
  },
  render: args =>
    template(
      args,
      html`
        <fui-button>First</fui-button>
        <fui-button>Inner</fui-button>
        <fui-button>Inner</fui-button>
        <fui-button>Last</fui-button>
      `
    ),
};

export const Link: Story = {
  render: args =>
    template(
      args,
      html`
        <fui-button href="https://fluent2.microsoft.design/components/web/react/button/code" target="_blank"
          >First</fui-button
        >
        <fui-button href="https://fluent2.microsoft.design/components/web/react/button/code" target="_blank"
          >Center</fui-button
        >
        <fui-button href="https://fluent2.microsoft.design/components/web/react/button/code" target="_blank"
          >Last</fui-button
        >
      `
    ),
};

export const LinkVertical: Story = {
  args: {
    vertical: true,
  },
  render: args =>
    template(
      args,
      html`
        <fui-button href="https://fluent2.microsoft.design/components/web/react/button/code" target="_blank"
          >First</fui-button
        >
        <fui-button href="https://fluent2.microsoft.design/components/web/react/button/code" target="_blank"
          >Center</fui-button
        >
        <fui-button href="https://fluent2.microsoft.design/components/web/react/button/code" target="_blank"
          >Last</fui-button
        >
      `
    ),
};

export const IconOnly: Story = {
  render: args =>
    template(
      args,
      html`
        <fui-button>
          <fui-icon name="person" label="First"></fui-icon>
        </fui-button>
        <fui-button>
          <fui-icon name="more" label="Inner"></fui-icon>
        </fui-button>
        <fui-button>
          <fui-icon name="dismiss" label="Last"></fui-icon>
        </fui-button>
      `
    ),
};

export const Menu: Story = {
  render: args =>
    template(
      args,
      html`
        <fui-button>Button</fui-button>
        <fui-button>Button</fui-button>
        <fui-menu>
          <fui-button slot="trigger">Menu</fui-button>
          <fui-menu-item>Item 1</fui-menu-item>
          <fui-menu-item>Item 2</fui-menu-item>
          <fui-menu-item>Item 3</fui-menu-item>
        </fui-menu>
      `
    ),
};

export const SplitMenuAndTooltips: Story = {
  args: {},
  render: () => html`
    <fui-button-group split>
      <fui-tooltip anchor="first-button" content="This is a tooltip"></fui-tooltip>
      <fui-button id="first-button">First</fui-button>
      <fui-button>Inner</fui-button>
      <fui-button id="middle-button">Inner</fui-button>
      <fui-tooltip anchor="middle-button" content="This is also a tooltip"></fui-tooltip>
      <fui-button>Last</fui-button>
      <fui-menu>
        <fui-button id="menu-button" slot="trigger">Menu</fui-button>
        <fui-menu-item>Item 1</fui-menu-item>
        <fui-menu-item>Item 2</fui-menu-item>
        <fui-menu-item>Item 3</fui-menu-item>
      </fui-menu>
      <fui-tooltip anchor="menu-button" content="Menu tooltip"></fui-tooltip>
    </fui-button-group>
  `,
};

export const Gap: Story = {
  args: {
    '--button-group-gap': '10px',
  },
  render: args =>
    template(
      args,
      html`
        <fui-button>First</fui-button>
        <fui-button>Inner</fui-button>
        <fui-button>Inner</fui-button>
        <fui-button>Last</fui-button>
      `
    ),
};

export const SplitButton: Story = {
  args: { split: true },
  render: args =>
    template(
      args,
      html`
        <fui-button>First</fui-button>
        <fui-button>Accept</fui-button>
        <fui-menu>
          <fui-button slot="trigger"
            ><fui-icon name="chevron-down" label="First" slot="start"></fui-icon>Dropdown</fui-button
          >
          <fui-menu-item>Item 1</fui-menu-item>
          <fui-menu-item>Item 2</fui-menu-item>
          <fui-menu-item>Item 3</fui-menu-item>
        </fui-menu>
      `
    ),
};

export const SplitButtonVertical: Story = {
  args: {
    split: true,
    vertical: true,
  },
  render: args =>
    template(
      args,
      html`
        <fui-button>First</fui-button>
        <fui-button>Accept</fui-button>
        <fui-menu>
          <fui-button slot="trigger"><fui-icon name="chevron-down" label="First"></fui-icon></fui-button>
          <fui-menu-item>Item 1</fui-menu-item>
          <fui-menu-item>Item 2</fui-menu-item>
          <fui-menu-item>Item 3</fui-menu-item>
        </fui-menu>
      `
    ),
};

export const SelectSingle: Story = {
  args: {
    select: 'single',
    '--button-pressed-bg-color': 'var(--button-active-bg-color)',
  },
  render: args =>
    template(
      args,
      html`
        <fui-button>First</fui-button>
        <fui-button>Inner</fui-button>
        <fui-button>Last</fui-button>
      `
    ),
};

export const SelectMultiple: Story = {
  args: {
    select: 'multiple',
    '--button-pressed-bg-color': 'var(--button-active-bg-color)',
  },
  render: args =>
    template(
      args,
      html`
        <fui-button>First</fui-button>
        <fui-button>Inner</fui-button>
        <fui-button>Last</fui-button>
      `
    ),
};

export const Toolbar: Story = {
  args: {
    toolbar: true,
  },
  render: args =>
    template(
      args,
      html`
        <fui-button>First</fui-button>
        <fui-button id="toolbar-button">Inner</fui-button>
        <fui-button>Last</fui-button>
      `
    ),
};

export const ToolbarWithTooltip: Story = {
  args: {
    toolbar: true,
  },
  render: args =>
    template(
      args,
      html`
        <fui-button>First</fui-button>
        <fui-tooltip anchor="toolbar-button" content="This is a tooltip"></fui-tooltip>
        <fui-button id="toolbar-button">Inner</fui-button>
        <fui-button>Last</fui-button>
      `
    ),
};

export const NestedToolbar: Story = {
  render: () =>
    html` <fui-button-group toolbar style="width: fit-content;">
      <fui-button-group>
        <fui-button>First</fui-button>
        <fui-button>Inner</fui-button>
        <fui-button>Last</fui-button>
      </fui-button-group>
      <fui-button-group>
        <fui-button>First</fui-button>
        <fui-button>Inner</fui-button>
        <fui-button>Last</fui-button>
      </fui-button-group>
    </fui-button-group>`,
};

export const ToolbarSplitButton: Story = {
  args: {
    toolbar: true,
    split: true,
    '--button-group-divider-height': '60%',
  },
  render: args =>
    template(
      args,
      html`
        <fui-button>First</fui-button>
        <fui-button>Inner</fui-button>
        <fui-button>Last</fui-button>
      `
    ),
};

export const ToolbarSplitButtonSelect: Story = {
  args: {
    toolbar: true,
    split: true,
    select: 'multiple',
    '--button-group-divider-height': '60%',
    '--button-pressed-bg-color': 'var(--button-active-bg-color)',
    '--button-pressed-border': 'var(--button-pressed-bg-color) var(--default-border-size) var(--default-border-style)',
  },
  render: args =>
    template(
      args,
      html`
        <fui-button>First</fui-button>
        <fui-button>Inner</fui-button>
        <fui-button>Inner</fui-button>
        <fui-button>Last</fui-button>
      `
    ),
};

export const NestedToolbarSplitButtonSelect: Story = {
  render: () =>
    html` <style>
        fui-button-group {
          --button-group-divider-height: 60%;
          --button-pressed-bg-color: var(--button-active-bg-color);
          --button-pressed-border: var(--button-pressed-bg-color) var(--default-border-size) var(--default-border-style);
        }
        fui-divider {
          --divider-vertical-min-height: 20px;
        }
      </style>
      <fui-button-group toolbar style="width: fit-content; --button-group-gap: 4px">
        <fui-button-group split select="single">
          <fui-button>First</fui-button>
          <fui-button>Inner</fui-button>
          <fui-button>Last</fui-button>
        </fui-button-group>
        <fui-divider orientation="vertical"></fui-divider>
        <fui-button-group split select="multiple">
          <fui-button>First</fui-button>
          <fui-button>Inner</fui-button>
          <fui-button>Last</fui-button>
        </fui-button-group>
      </fui-button-group>`,
};
export const LongText: Story = {
  args: {},
  render: args =>
    template(
      args,
      html`
        <fui-button>First Button text will wrap when it reaches the maximum width of its parent context.</fui-button>
        <fui-button>Inner Button text will wrap when it reaches the maximum width of its parent context.</fui-button>
        <fui-button>Inner Button text will wrap when it reaches the maximum width of its parent context.</fui-button>
        <fui-button>Last Button text will wrap when it reaches the maximum width of its parent context.</fui-button>
      `
    ),
};
