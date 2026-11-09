// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import './index.js';
import '../avatar/index.js';
import '../icon/index.js';
import type { FluentTag } from './index.js';

const { args, argTypes, events, template } = getStorybookHelpers('fui-tag');

const meta: Meta<FluentTag> = {
  title: 'Components/Tag',
  component: 'fui-tag',
  args,
  argTypes,
  parameters: {
    actions: {
      handles: events,
    },
  },
};

export default meta;

type Story = StoryObj<FluentTag & typeof args>;

export const Default: Story = {
  render: args => template(args, html`primary`),
};

export const StartSlot: Story = {
  render: args =>
    html`<div style="display:flex; column-gap: 5px;">
      ${template(
        args,
        html`media<fui-avatar slot="start" shape="square" name="Lydia Bauer" status="busy"
            ><span slot="status-indicator" style="color: var(--color-danger-primary)">
              <svg
                fill="currentColor"
                aria-hidden="true"
                width="10"
                height="10"
                viewBox="0 0 10 10"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M10 5A5 5 0 1 1 0 5a5 5 0 0 1 10 0Z" fill="currentColor"></path>
              </svg>
            </span>
          </fui-avatar>`
      )}
      ${template(args, html`icon<fui-icon slot="start" name="person"></fui-icon>`)}
    </div>`,
};

export const Size: Story = {
  render: args =>
    html`<div style="display:flex; gap: 5px">
      ${template({ ...args, size: 'medium' }, html`Medium`)} ${template({ ...args, size: 'small' }, html`Small`)}
      ${template({ ...args, size: 'extra-small' }, html`Extra Small`)}
    </div>`,
};

export const Dismissible: Story = {
  render: args => html`
    <div style="display:flex; gap: 5px">
      ${template({ ...args, dismissible: true }, html`Dismissible`)}
      ${template({ ...args, dismissible: true }, html`Custom <fui-icon slot="dismiss-icon" name="dismiss"></fui-icon>`)}
    </div>
  `,
};

export const Shape: Story = {
  render: args => html`
    <div style="display:flex; gap: 5px">
      ${template({ ...args, shape: 'rounded' }, html`Rounded`)}
      ${template({ ...args, shape: 'circular' }, html`Circular`)}
    </div>
  `,
};

export const Appearance: Story = {
  render: args => html`
    <div style="display:flex; gap: 5px">
      ${template({ ...args, appearance: 'brand' }, html`Brand`)}
      ${template({ ...args, appearance: 'outline' }, html`Outline`)}
      ${template({ ...args, appearance: 'filled' }, html`Filled`)}
    </div>
  `,
};

export const Disabled: Story = {
  render: args => template(args, html`disabled`),
  args: {
    disabled: true,
  },
};
