// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import { ifDefined } from 'lit/directives/if-defined.js';
import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import '../tab-panel/index.js';
import '../tab/index.js';
import type { FluentTabs } from './index.js';
import './index.js';
import '../icon/index.js';

const { args, argTypes, events, template } = getStorybookHelpers('fui-tabs');

const meta: Meta<FluentTabs> = {
  title: 'Components/Tabs',
  component: 'fui-tabs',
  args,
  argTypes,
  parameters: {
    actions: {
      handles: [...events, 'tab-show', 'tab-hide', 'tab-after-show', 'tab-after-hide'],
    },
  },
};

export default meta;
type Story = StoryObj<FluentTabs & typeof args>;

const tabGenerator = () => {
  return [1, 2, 3, 4, 5, 6].map(
    tab => html`<fui-tab disabled=${ifDefined(tab === 2 ? true : undefined)}>tab ${tab}</fui-tab>`
  );
};

const panelGenerator = () => {
  return [1, 2, 3, 4, 5, 6].map(panel => html`<fui-tab-panel>panel ${panel}</fui-tab-panel>`);
};

export const Default: Story = {
  render: args => template(args, html`${tabGenerator()} ${panelGenerator()}`),
};

export const Appearance: Story = {
  render: args => template(args, html`${tabGenerator()} ${panelGenerator()}`),
  args: {
    appearance: 'subtle',
  },
};

export const Vertical: Story = {
  render: args => template(args, html`${tabGenerator()} ${panelGenerator()}`),
  args: {
    layout: 'vertical',
  },
};

export const Size: Story = {
  render: args => template(args, html`${tabGenerator()} ${panelGenerator()}`),
  args: {
    size: 'small',
  },
};

const iconTabGenerator = () => {
  return [1, 2, 3, 4, 5, 6].map(
    tab =>
      html`<fui-tab
        ><fui-icon slot="start" url="https://api.iconify.design/material-symbols:person.svg"></fui-icon>tab
        ${tab}</fui-tab
      >`
  );
};

const iconOnlyTabGenerator = () => {
  return [1, 2, 3, 4, 5, 6].map(
    tab =>
      html`<fui-tab disabled=${ifDefined(tab === 2 ? true : undefined)}
        ><fui-icon
          label=${'tab ' + tab}
          slot="start"
          url="https://api.iconify.design/material-symbols:person.svg"
        ></fui-icon
      ></fui-tab>`
  );
};

export const Icons: Story = {
  render: args => template(args, html`${iconTabGenerator()} ${panelGenerator()}`),
};

export const IconOnly: Story = {
  render: args => template(args, html`${iconOnlyTabGenerator()} ${panelGenerator()}`),
};
