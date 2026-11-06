// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { StoryObj } from '@storybook/web-components-vite';
import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import './index.js';
import { html } from 'lit/static-html.js';
import type { FluentSkeleton } from './index.js';

const { args, argTypes, events, template } = getStorybookHelpers('fui-skeleton');

export default {
  title: 'Components/Skeleton',
  component: 'fui-skeleton',
  args,
  argTypes,
  parameters: {
    actions: {
      handles: events,
    },
  },
};

type Story = StoryObj<FluentSkeleton & typeof args>;

export const Default: Story = {
  render: args => template(args),
};

export const Shape: Story = {
  render: args =>
    html`${template(args)}
      <style>
        fui-skeleton {
          width: 45px;
          height: 45px;
        }
      </style> `,
  args: {
    shape: 'circle',
  },
};

export const Appearance: Story = {
  render: args => html`
    <div>
      ${template({ ...args, appearance: 'opaque' })}
      <p>Opaque Appearance</p>
      ${template({ ...args, appearance: 'translucent' })}
      <p>Translucent Appearance</p>
    </div>
  `,
  args: {
    animation: 'pulse',
  },
};

export const Animation: Story = {
  render: args => html`
    <div>
      ${template({ ...args, animation: 'wave' })}
      <p>Wave</p>
      ${template({ ...args, animation: 'pulse' })}
      <p>Pulse</p>
    </div>
  `,
};

export const Row: Story = {
  render: () => html`
    <div style="display: grid; grid-template-columns: 20px 20% 20% 15% 15%; grid-template-rows: 20px; gap: 10px;">
      <fui-skeleton shape="circle" animation="pulse"></fui-skeleton>
      <fui-skeleton
        style="grid-column: 2 / -1; border-radius: 4px; height: 20px;"
        shape="rect"
        animation="pulse"
      ></fui-skeleton>

      <fui-skeleton shape="circle" animation="pulse"></fui-skeleton>
      <fui-skeleton style="border-radius: 4px; height: 20px;" shape="rect" animation="pulse"></fui-skeleton>
      <fui-skeleton style="border-radius: 4px; height: 20px;" shape="rect" animation="pulse"></fui-skeleton>
      <fui-skeleton style="border-radius: 4px; height: 20px;" shape="rect" animation="pulse"></fui-skeleton>
      <fui-skeleton style="border-radius: 4px; height: 20px;" shape="rect" animation="pulse"></fui-skeleton>

      <fui-skeleton shape="rect" animation="pulse"></fui-skeleton>
      <fui-skeleton style="border-radius: 4px; height: 20px;" shape="rect" animation="pulse"></fui-skeleton>
      <fui-skeleton style="border-radius: 4px; height: 20px;" shape="rect" animation="pulse"></fui-skeleton>
      <fui-skeleton style="border-radius: 4px; height: 20px;" shape="rect" animation="pulse"></fui-skeleton>
      <fui-skeleton style="border-radius: 4px; height: 20px;" shape="rect" animation="pulse"></fui-skeleton>
    </div>
  `,
};
