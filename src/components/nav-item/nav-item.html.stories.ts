// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { StoryObj } from '@storybook/web-components-vite';
import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import './index.js';
import { html } from 'lit';
import type { FluentNavItem } from './index.js';
import '../side-nav/index.js';
import '../icon/index.js';
import '../badge/index.js';

const { args, argTypes, events, template } = getStorybookHelpers('fui-nav-item');

export default {
  title: 'Components/Nav Item',
  component: 'fui-nav-item',
  args,
  argTypes,
  parameters: {
    actions: {
      handles: events,
    },
  },
};

const boardRegular = `https://api.iconify.design/fluent:board-24-regular.svg`;
const boardFilled = `https://api.iconify.design/fluent:board-24-filled.svg`;

type Story = StoryObj<FluentNavItem & typeof args>;

export const Default: Story = {
  render: args => template(args),
  args: {
    'icon-slot': `<fui-icon url="${boardRegular}" selected-url="${boardFilled}"></fui-icon>`,
    label: 'Document',
  },
};

export const Selected: Story = {
  render: args => template(args),
  args: {
    'icon-slot': `<fui-icon url="${boardRegular}" selected-url="${boardFilled}"></fui-icon>`,
    label: 'Document',
    selected: true,
  },
};

export const WithChildItems: Story = {
  render: args => html`
    <fui-side-nav>
      ${template(
        args,
        html`
          <fui-nav-item label="Child Item 1"></fui-nav-item>
          <fui-nav-item label="Child Item 2"></fui-nav-item>
        `
      )}
    </fui-side-nav>
  `,
  args: {
    'icon-slot': `<fui-icon url="${boardRegular}" selected-url="${boardFilled}"></fui-icon>`,
    label: 'Document',
    expanded: true,
  },
};

export const LabelWrap: Story = {
  render: () => html`
    <style>
      .nav-item-wrapper {
        width: 160px;
      }
    </style>
    <div class="nav-item-wrapper">
      <fui-nav-item label="Nav Item with a long string">
        <fui-icon slot="icon" url="${boardRegular}" selected-url="${boardRegular}"></fui-icon>
      </fui-nav-item>
    </div>
  `,
};

export const LabelSlot: Story = {
  render: () => html`
    <style>
      .nav-item-wrapper {
        width: 240px;
      }
    </style>
    <div class="nav-item-wrapper">
      <fui-nav-item label="Document">
        <fui-icon slot="icon" url="${boardRegular}" selected-url="${boardRegular}"></fui-icon>
        <div slot="label" class="d-flex align-center space-between">
          Dashboard
          <fui-badge>New</fui-badge>
        </div>
      </fui-nav-item>
    </div>
  `,
};
