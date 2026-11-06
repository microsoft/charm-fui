// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';

import './index.js';
import '../button/index.js';
import '../icon/index.js';
import type { FluentInput } from './index.js';

const { args, argTypes, events, template } = getStorybookHelpers('fui-input');

export default {
  title: 'Components/Input',
  component: 'fui-input',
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
    background-color: var(--body-bg-color);
  }
  [input] {
    max-width: 468px;
    padding: 10px;
  }
`;

type Story = StoryObj<FluentInput & typeof args>;

export const Default: Story = {
  render: args => html`
    <style>
      ${commonStyles}
    </style>
    <div class="container">${template({ ...args, label: 'Sample Input' })}</div>
  `,
};

export const Size: Story = {
  render: args => html`
    <style>
      ${commonStyles}
    </style>
    <div class="container">
      ${template({ ...args, label: 'Small input', size: 'small' })}
      ${template({ ...args, label: 'Medium input', size: 'medium' })}
      ${template({ ...args, label: 'Large input', size: 'large' })}
    </div>
  `,
};

export const Appearance: Story = {
  render: args => html`
    <style>
      ${commonStyles}
    </style>
    <style>
      .filled {
        background-color: var(--neutral-foreground1);
      }
    </style>
    <div class="container">
      ${template({ ...args, label: 'Outline appearance (default)' })}
      ${template({ ...args, label: 'Underline appearance', appearance: 'underline' })}
      <div class="filled">
        ${template({ ...args, label: 'Filled lighter appearance', appearance: 'filled-lighter' })}
        ${template({ ...args, label: 'Filled darker appearance', appearance: 'filled-darker' })}
      </div>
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
        label: 'Content Before',
        'start-slot': `<fui-icon slot="start"
            url="https://iconcloud.design/api/iconlibraryfont/downloadicons?masterFontName=Fluent%20System%20Library&iconKeys=7357cc442-3821b375b&fileExtension=svg&resizeTo=20"
          ></fui-icon>`,
      })}
      ${template({
        ...args,
        label: 'Content After',
        'end-slot': `<fui-icon slot="start"
            url="https://iconcloud.design/api/iconlibraryfont/downloadicons?masterFontName=Fluent%20System%20Library&iconKeys=7357cc442-3821b375b&fileExtension=svg&resizeTo=20"
          ></fui-icon>`,
      })}
      ${template({
        ...args,
        label: 'Amount to pay',
        'start-slot': `<fui-icon slot="start"
            url="https://iconcloud.design/api/iconlibraryfont/downloadicons?masterFontName=Fluent%20System%20Library&iconKeys=7357cc442-3821b375b&fileExtension=svg&resizeTo=20"
          ></fui-icon>`,
        'end-slot': `<span slot="end">.00</span>`,
      })}
    </div>
  `,
};

export const Disabled: Story = {
  render: args => html`
    <style>
      ${commonStyles}
    </style>
    <div class="container">${template({ ...args })}</div>
  `,
  args: {
    label: 'Disabled Input',
    disabled: true,
    value: 'disabled value',
  },
};

export const Placeholder: Story = {
  render: args => html`
    <style>
      ${commonStyles}
    </style>
    <div class="container">${template({ ...args })}</div>
  `,
  args: {
    label: 'Input with a placeholder',
    placeholder: 'This is a placeholder',
  },
};

export const Type: Story = {
  render: args => html`
    <style>
      ${commonStyles}
    </style>
    <div class="container">
      ${template({ ...args, label: 'Email input', type: 'email' })}
      ${template({ ...args, label: 'URL input', type: 'url' })}
      ${template({ ...args, label: 'Password input', type: 'password', value: 'password' })}
    </div>
  `,
};

export const Inline: Story = {
  render: args => html`
    <div class="container">
      <div class="example">This is a paragraph have ${template({ ...args })} sentences....</div>
    </div>
    <style>
      .example {
        display: flex;
        align-items: center;
        gap: var(--spacing-sm);
      }
      [input] {
        display: inline-block;
        width: 200px;
      }
      ${commonStyles}
    </style>
  `,
  args: {
    'hide-label': true,
  },
};

export const Events: Story = {
  render: args => html`
    <style>
      ${commonStyles}
    </style>
    <div class="container">${template({ ...args })}</div>
  `,
};
