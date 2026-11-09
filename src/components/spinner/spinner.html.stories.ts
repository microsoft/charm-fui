// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { StoryObj } from '@storybook/web-components-vite';
import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import './index.js';
import { html } from 'lit';
import type { FluentSpinner } from './index.js';

const { args, argTypes, events, template } = getStorybookHelpers('fui-spinner');

export default {
  title: 'Components/Spinner',
  component: 'fui-spinner',
  args,
  argTypes,
  parameters: {
    actions: {
      handles: events,
    },
  },
};

type Story = StoryObj<FluentSpinner & typeof args>;

export const Default: Story = {
  render: args => template(args),
};

export const LabelPosition: Story = {
  render: args => template(args),
  args: {
    label: 'Loading',
    'label-position': 'above',
  },
};

export const Size: Story = {
  render: args => template(args),
  args: {
    label: 'Loading',
    size: 'extra-large',
  },
};

export const Appearance: Story = {
  render: args => html`
    <div class="example">${template(args)}</div>
    <style>
      .example {
        background-color: var(--brand-background-static);
      }
    </style>
  `,
  args: {
    label: 'Loading',
    appearance: 'inverted',
  },
};
