// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import './index.js';
import type { FluentTooltip } from './index.js';
import '../checkbox/index.js';
import '../button/index.js';
import '../icon/index.js';

const { args, argTypes, events, template } = getStorybookHelpers('fui-tooltip');

const meta: Meta<FluentTooltip> = {
  title: 'Components/Tooltip',
  component: 'fui-tooltip',
  args,
  argTypes,
  parameters: {
    actions: {
      handles: events,
    },
  },
};

export default meta;

type Story = StoryObj<FluentTooltip & typeof args>;

export const Default: Story = {
  render: args => html` ${template(args, html` <fui-button style="display: inline-block">Button</fui-button> `)} `,
  args: {
    content: 'Tooltip contents',
  },
};

export const AppearanceInverted: Story = {
  render: args => html` ${template(args, html` <fui-button style="display: inline-block">Button</fui-button> `)} `,
  args: {
    content: 'Inverted Tooltip',
    appearance: 'inverted',
  },
};

export const WithArrow: Story = {
  render: args => html` ${template(args, html` <fui-button style="display: inline-block">Button</fui-button> `)} `,
  args: {
    content: 'With Arrow',
    arrow: true,
  },
};

export const StyledTooltip: Story = {
  render: () =>
    html` <style>
        fui-tooltip {
          --tooltip-bg-color: var(--brand-background);
          color: var(--neutral-foreground-inverted);
        }
      </style>
      <fui-tooltip content="Styled"><fui-button style="display: inline-block">Button</fui-button></fui-tooltip>`,
};

export const ControlledTooltip: Story = {
  render: () =>
    html`<div id="wrapper">
        <fui-tooltip trigger="manual" content="Controlled"
          ><fui-button style="display: inline-block">Button</fui-button></fui-tooltip
        >
      </div>
      <script>
        const tooltip = document.querySelector('fui-tooltip');
        const button = document.querySelector('fui-button');

        const show = () => tooltip.show();
        const hide = () => tooltip.hide();

        button.removeEventListener('focusin', show);
        button.removeEventListener('mouseover', show);
        button.removeEventListener('focusout', hide);
        button.removeEventListener('mouseout', hide);

        button.addEventListener('focusin', show);
        button.addEventListener('mouseover', show);
        button.addEventListener('focusout', hide);
        button.addEventListener('mouseout', hide);
      </script>`,
};

export const IconTooltip: Story = {
  render: () =>
    html` <div class="d-flex gap-sm align-center font-base">
      <label>This is an icon with a Tooltip to show extra information</label>
      <fui-tooltip arrow content="Tooltip content must never contain focusable elements." placement="top-start">
        <fui-button icon-only appearance="subtle" size="small">
          <fui-icon name="warning-shield"></fui-icon>
        </fui-button>
      </fui-tooltip>
    </div>`,
};
