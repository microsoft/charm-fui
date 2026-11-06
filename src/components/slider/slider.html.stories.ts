// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { Meta, StoryObj } from '@storybook/web-components-vite';
import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import './index.js';
import { html } from 'lit';
import type { FluentSlider } from './index.js';

const { args, argTypes, events, template } = getStorybookHelpers('fui-slider');

const meta: Meta<FluentSlider> = {
  title: 'Components/Slider',
  component: 'fui-slider',
  args,
  argTypes,
  parameters: {
    actions: {
      handles: events,
    },
  },
};

export default meta;

type Story = StoryObj<FluentSlider & typeof args>;

export const Default: Story = {
  render: args => template(args),
  args: {
    label: 'Basic Example',
  },
};

export const Vertical: Story = {
  render: args => template(args),
  args: {
    orientation: 'vertical',
    label: 'Vertical Example',
  },
};

export const Controlled: Story = {
  render: args => html`
    ${template(args)}
    <br />
    <fui-button class="controlled">Update value to "8"</fui-button>

    <script>
      document.querySelector('.controlled').addEventListener('click', e => {
        document.querySelector('fui-slider').value = 8;
      });
    </script>
  `,
  args: {
    value: '5',
    label: 'Controlled Example',
  },
};

export const Datalist: Story = {
  render: args =>
    template(
      args,
      html`
        <option value="0"></option>
        <option value="3"></option>
        <option value="6"></option>
        <option value="9"></option>
        <option value="12"></option>
      `
    ),
  args: {
    min: 0,
    max: 12,
    label: 'Step Example',
  },
};

export const Step: Story = {
  render: args => template(args),
  args: {
    min: 0,
    max: 12,
    step: 3,
    label: 'Step Example',
  },
};

export const Range: Story = {
  render: args =>
    template(
      args,
      html` <span slot="start">0</span>
        <span slot="end">100</span>`
    ),
  args: {
    label: 'Range Example',
    min: 0,
    max: 100,
  },
};

export const Size: Story = {
  render: args => template(args),
  args: {
    size: 'small',
    label: 'Small Example',
  },
};

export const Disabled: Story = {
  render: args => template(args),
  args: {
    disabled: true,
    value: '2',
    label: 'Disabled Example',
  },
};
