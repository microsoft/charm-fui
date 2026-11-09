// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { html } from 'lit';
import { StoryObj } from '@storybook/web-components-vite';
import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import './index.js';
import type { FluentTextArea } from './index.js';

const { args, argTypes, events, template } = getStorybookHelpers('fui-text-area');

export default {
  title: 'Components/Text Area',
  component: 'fui-text-area',
  args,
  argTypes,
  parameters: {
    actions: {
      handles: events,
    },
  },
};

type Story = StoryObj<FluentTextArea & typeof args>;

export const Default: Story = {
  render: args => template(args),
  args: {
    label: 'Message',
  },
};

export const Appearance: Story = {
  render: args => html`
    <style>
      .bg {
        background-color: var(--neutral-background-inverted);
        padding: 10px;
      }
    </style>
    ${template({ ...args, appearance: 'outline', label: 'Outline' })}
    <br />
    <div class="bg">
      ${template({ ...args, appearance: 'filled-darker', label: 'Textarea with Filled Darker appearance' })}
    </div>
    <br />
    <div class="bg">
      ${template({ ...args, appearance: 'filled-lighter', label: 'Textarea with Filled Lighter appearance' })}
    </div>
  `,
};

export const Disabled: Story = {
  render: args => html` ${template({ ...args, disabled: true, label: 'Disabled Textarea' })} `,
};

export const Placeholder: Story = {
  render: args => html` ${template({ ...args, placeholder: 'type here...', label: 'Textarea with placeholder' })} `,
};

export const Resize: Story = {
  render: args => html`
    ${template({ ...args, resize: 'none', label: 'Textarea with resize set to "none"' })}
    <br />
    ${template({ ...args, resize: 'vertical', label: 'Textarea with resize set to "vertical"' })}
    <br />
    ${template({ ...args, resize: 'horizontal', label: 'Textarea with resize set to "horizontal"' })}
    <br />
    ${template({ ...args, resize: 'both', label: 'Textarea with resize set to "both"' })}
  `,
};

export const Size: Story = {
  render: args => html`
    ${template({ ...args, size: 'small', label: 'Small Textarea' })}
    <br />
    ${template({ ...args, size: 'medium', label: 'Medium Textarea' })}
    <br />
    ${template({ ...args, size: 'large', label: 'Large Textarea' })}
  `,
};
