// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { StoryObj } from '@storybook/web-components-vite';
import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import { html } from 'lit/static-html.js';
import './index.js';
import '../icon/index.js';
import '../button/index.js';
import type { FluentSearchBox } from './index.js';

const { args, argTypes, events, template } = getStorybookHelpers('fui-search-box');

export default {
  title: 'Components/Search Box',
  component: 'fui-search-box',
  args,
  argTypes,
  parameters: {
    actions: {
      handles: events,
    },
  },
};

const commonStyles = `
  .container {
    display: flex;
    flex-direction: column;
    gap: 1rem;
    padding: 48px 24px;
    background-color: rgb(250, 250, 250);
  }
  fui-search-box {
    max-width: 468px;
    padding: 10px;
  }
`;

type Story = StoryObj<FluentSearchBox & typeof args>;

export const Default: Story = {
  render: args => html`
    <style>
      ${commonStyles}
    </style>
    <div class="container">${template({ ...args, label: 'Sample SearchBox' })}</div>
  `,
};

export const Appearance: Story = {
  render: args => html`
    <style>
      ${commonStyles}
    </style>
    <div class="container">
      ${template({ ...args, appearance: 'outline', label: 'Outline appearance (default)' })}
      ${template({ ...args, appearance: 'underline', label: 'Underline appearance' })}
      ${template({ ...args, appearance: 'filled-lighter', label: 'Filled lighter appearance' })}
      ${template({ ...args, appearance: 'filled-darker', label: 'Filled darker appearance' })}
    </div>
  `,
};

export const ContentBeforeOrAfter: Story = {
  render: args => html`
    <style>
      ${commonStyles}
    </style>
    <div class="container">
      ${template({
        ...args,
        label: 'Search by name',
        'start-slot': `<fui-icon slot="start" name="person"></fui-icon>`,
      })}
      ${template({
        ...args,
        label: 'Search by voice',
        'end-slot': `<fui-button slot="end" icon-only appearance="subtle"><fui-icon name="mic"></fui-icon></fui-button>
      `,
      })}
      ${template({
        ...args,
        label: 'Search with filter',
        'start-slot': 'Search:',
        'end-slot': 'Filter',
      })}
    </div>
  `,
};

export const Disabled: Story = {
  render: args => html`
    <style>
      ${commonStyles}
    </style>
    <div class="container">
      ${template({ ...args, disabled: true, label: 'Disabled SearchBox', value: 'disabled value' })}
    </div>
  `,
};

export const Placeholder: Story = {
  render: args => html`
    <style>
      ${commonStyles}
    </style>
    <div class="container">
      ${template({
        ...args,
        label: 'SearchBox with a placeholder',
        placeholder: 'This is a placeholder',
      })}
    </div>
  `,
};

export const Size: Story = {
  render: args => html`
    <style>
      ${commonStyles}
    </style>
    <div class="container">
      ${template({
        ...args,
        label: 'Small SearchBox',
        size: 'small',
      })}
      ${template({
        ...args,
        label: 'Medium SearchBox',
        size: 'medium',
      })}
      ${template({
        ...args,
        label: 'Large SearchBox',
        size: 'large',
      })}
    </div>
  `,
};

export const Controlled: Story = {
  render: args => html`
    <style>
      ${commonStyles}
    </style>
    <div class="container">
      ${template({
        ...args,
        label: 'Controlled SearchBox',
        value: 'initial value',
      })}
    </div>
  `,
};
