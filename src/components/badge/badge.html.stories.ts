// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { html } from 'lit';
import { StoryObj } from '@storybook/web-components-vite';
import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import './index.js';
import type { FluentBadge } from './index.js';

const { args, argTypes, events, template } = getStorybookHelpers('fui-badge');

export default {
  title: 'Components/Badge',
  component: 'fui-badge',
  args,
  argTypes,
  parameters: {
    actions: {
      handles: events,
    },
  },
};

type Story = StoryObj<FluentBadge & typeof args>;

export const Default: Story = {
  render: args => template(args),
};

export const Appearance: Story = {
  render: args => html`
    <div class="d-flex gap-sm">
      ${template({ ...args, appearance: 'filled' }, html`999+`)}
      ${template({ ...args, appearance: 'ghost' }, html`999+`)}
      ${template({ ...args, appearance: 'outline' }, html`999+`)}
      ${template({ ...args, appearance: 'tint' }, html`999+`)}
    </div>
  `,
  args: {
    color: 'brand',
  },
};

export const Sizes: Story = {
  render: args => html`
    <div class="d-flex align-center gap-sm">
      ${template({ ...args, size: 'tiny' })} ${template({ ...args, size: 'extra-small' })}
      ${template({ ...args, size: 'small' })} ${template({ ...args, size: 'medium' })}
      ${template({ ...args, size: 'large' })} ${template({ ...args, size: 'extra-large' })}
    </div>
  `,
  args: {
    color: 'brand',
  },
};

export const Shapes: Story = {
  render: () => html`
    <div class="d-flex gap-sm">
      <fui-badge shape="circular"></fui-badge>
      <fui-badge shape="square"></fui-badge>
      <fui-badge shape="rounded"></fui-badge>
    </div>
  `,
};

export const Color: Story = {
  render: args => html`
    <div class="d-flex gap-sm">
      ${template({ ...args, color: 'brand' }, html`999+`)} ${template({ ...args, color: 'danger' }, html`999+`)}
      ${template({ ...args, color: 'important' }, html`999+`)}
      ${template({ ...args, color: 'informative' }, html`999+`)} ${template({ ...args, color: 'severe' }, html`999+`)}
      ${template({ ...args, color: 'subtle' }, html`999+`)} ${template({ ...args, color: 'success' }, html`999+`)}
      ${template({ ...args, color: 'warning' }, html`999+`)}
    </div>
  `,
};

export const Icons: Story = {
  render: args => html`
    <div class="d-flex align-center gap-sm">
      ${template({ ...args, size: 'tiny' }, html`<fui-icon name="person"></fui-icon>`)}
      ${template({ ...args, size: 'extra-small' }, html`<fui-icon name="person"></fui-icon>`)}
      ${template({ ...args, size: 'small' }, html`<fui-icon name="person"></fui-icon>`)}
      ${template({ ...args, size: 'medium' }, html`<fui-icon name="person"></fui-icon>`)}
      ${template({ ...args, size: 'large' }, html`<fui-icon name="person"></fui-icon>`)}
      ${template({ ...args, size: 'extra-large' }, html`<fui-icon name="person"></fui-icon>`)}
    </div>
  `,
  args: {
    color: 'brand',
  },
};

export const Icon: Story = {
  render: args => template(args, html`<fui-icon name="person"></fui-icon>`),
  args: {
    size: 'small',
  },
};

export const StatusInOffice: Story = {
  render: args => html`
    <div class="d-flex gap-sm">
      ${template({ ...args, size: 'small', status: 'available' })}
      ${template({ ...args, size: 'small', status: 'away' })} ${template({ ...args, size: 'small', status: 'busy' })}
      ${template({ ...args, size: 'small', status: 'do-not-disturb' })}
      ${template({ ...args, size: 'small', status: 'offline' })}
      ${template({ ...args, size: 'small', status: 'out-of-office' })}
      ${template({ ...args, size: 'small', status: 'blocked' })}
      ${template({ ...args, size: 'small', status: 'unknown' })}
    </div>
  `,
};

export const StatusOutOfOffice: Story = {
  render: args => html`
    <div class="d-flex gap-sm">
      ${template({ ...args, size: 'small', status: 'available' })}
      ${template({ ...args, size: 'small', status: 'away' })} ${template({ ...args, size: 'small', status: 'busy' })}
      ${template({ ...args, size: 'small', status: 'do-not-disturb' })}
      ${template({ ...args, size: 'small', status: 'offline' })}
      ${template({ ...args, size: 'small', status: 'out-of-office' })}
      ${template({ ...args, size: 'small', status: 'blocked' })}
      ${template({ ...args, size: 'small', status: 'unknown' })}
    </div>
  `,
  args: {
    'out-of-office': true,
  },
};
