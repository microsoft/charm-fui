// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { StoryObj } from '@storybook/web-components-vite';
import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import '../breadcrumb-item/index.js';
import '../button/index.js';
import '../icon/index.js';
import '../tooltip/index.js';
import '../menu/index.js';
import '../menu-item/index.js';
import './index.js';
import { html } from 'lit';
import type { FluentBreadcrumb } from './index.js';

const { args, argTypes, events, template } = getStorybookHelpers('fui-breadcrumb');

export default {
  title: 'Components/Breadcrumb',
  component: 'fui-breadcrumb',
  args,
  argTypes,
  parameters: {
    actions: {
      handles: events,
    },
  },
};

type Story = StoryObj<FluentBreadcrumb & typeof args>;

export const Default: Story = {
  render: args =>
    template(
      args,
      html`
        <fui-breadcrumb-item href="https://www.bing.com">item 1</fui-breadcrumb-item>
        <fui-breadcrumb-item href="https://www.bing.com">
          item 2
          <span slot="start"><fui-icon name="warning-shield"></fui-icon></span>
        </fui-breadcrumb-item>
        <fui-breadcrumb-item href="https://www.bing.com">
          item 3
          <span slot="end"><fui-icon name="warning-shield"></fui-icon></span>
        </fui-breadcrumb-item>
        <fui-breadcrumb-item active>item 4</fui-breadcrumb-item>
      `
    ),
};

export const Size: Story = {
  render: args =>
    template(
      args,
      html`
        <fui-breadcrumb-item href="https://www.bing.com">item 1</fui-breadcrumb-item>
        <fui-breadcrumb-item href="https://www.bing.com">
          item 2
          <span slot="start"><fui-icon name="warning-shield"></fui-icon></span>
        </fui-breadcrumb-item>
        <fui-breadcrumb-item href="https://www.bing.com">
          item 3
          <span slot="end"><fui-icon name="warning-shield"></fui-icon></span>
        </fui-breadcrumb-item>
        <fui-breadcrumb-item active>item 4</fui-breadcrumb-item>
      `
    ),
  args: {
    size: 'small',
  },
};

export const Tooltip: Story = {
  render: args =>
    template(
      args,
      html`<fui-tooltip arrow content="Item 1 details">
          <fui-breadcrumb-item href="https://www.bing.com">item 1</fui-breadcrumb-item>
        </fui-tooltip>
        <fui-breadcrumb-item href="https://www.bing.com">item 2</fui-breadcrumb-item>
        <fui-breadcrumb-item active>item 3</fui-breadcrumb-item>`
    ),
};

export const LongNames: Story = {
  render: args =>
    template(
      args,
      html` <fui-breadcrumb-item href="https://www.bing.com">item 1</fui-breadcrumb-item>
        <fui-tooltip arrow content="Item 2 is long. Don't think about what you want to be, but what you want to do.">
          <fui-breadcrumb-item href="https://www.bing.com" style="--breadcrumb-item-control-width: 200px;"
            >Item 2 is long. Don't think about what you want to be, but what you want to do.
          </fui-breadcrumb-item>
        </fui-tooltip>
        <fui-breadcrumb-item href="https://www.bing.com">item 3</fui-breadcrumb-item>
        <fui-breadcrumb-item active>item 4</fui-breadcrumb-item>`
    ),
};

export const Overflow: Story = {
  render: args => {
    const menuItems = [{ content: 'Item 3' }, { content: 'Item 4' }, { content: 'Item 5' }];

    return html`
      <style>
        .container {
          margin-top: 40px;
        }
      </style>
      <div class="container">
        ${template(
          args,
          html`
            <fui-breadcrumb-item href="https://www.bing.com">item 1</fui-breadcrumb-item>
            <fui-breadcrumb-item href="https://www.bing.com">item 2</fui-breadcrumb-item>
            <fui-breadcrumb-item>
              <fui-menu>
                <fui-button slot="trigger" appearance="subtle" icon-only>
                  <fui-icon name="more-horizontal" label="more options"></fui-icon>
                </fui-button>
                ${menuItems.map(item => html`<fui-menu-item>${item.content}</fui-menu-item>`)}
              </fui-menu>
            </fui-breadcrumb-item>
            <fui-breadcrumb-item href="https://www.bing.com">item 6</fui-breadcrumb-item>
            <fui-breadcrumb-item active>item 7</fui-breadcrumb-item>
          `
        )}
      </div>
    `;
  },
};
