// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { StoryObj } from '@storybook/web-components-vite';
import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import { html } from 'lit';
import './index.js';
import type { FluentRadioGroup } from './index.js';

const { args, argTypes, events, template } = getStorybookHelpers('fui-radio-group');

export default {
  title: 'Components/Radio Group',
  component: 'fui-radio-group',
  args,
  argTypes,
  parameters: {
    actions: {
      handles: events,
    },
  },
};

type Story = StoryObj<FluentRadioGroup & typeof args>;

export const Default: Story = {
  render: args =>
    template(
      args,
      html`
        <fui-radio value="apple">Apple</fui-radio>
        <fui-radio value="pear">Pear</fui-radio>
        <fui-radio value="orange">Orange</fui-radio>
      `
    ),
  args: {
    label: 'Favorite Fruit',
  },
};

export const Layout: Story = {
  render: args =>
    template(
      args,
      html`
        <fui-radio value="apple">Apple</fui-radio>
        <fui-radio value="pear">Pear</fui-radio>
        <fui-radio value="orange">Orange</fui-radio>
      `
    ),
  args: {
    label: 'Layout',
    layout: 'horizontal-stacked',
  },
};

export const SettingADefaultValue: Story = {
  render: args =>
    template(
      args,
      html`
        <fui-radio value="ice-man">Ice Man</fui-radio>
        <fui-radio value="maverick">Maverick</fui-radio>
        <fui-radio value="viper">Viper</fui-radio>
        <fui-radio value="jester">Jester</fui-radio>
      `
    ),
  args: {
    label: 'Setting a default value',
    value: 'maverick',
  },
};

export const Required: Story = {
  render: args =>
    template(
      args,
      html`
        <fui-radio value="birds">Birds</fui-radio>
        <fui-radio value="cats">Cats</fui-radio>
        <fui-radio value="dogs">Dogs</fui-radio>
      `
    ),
  args: {
    label: 'Favorite Pet',
    required: true,
  },
};

export const DisabledItems: Story = {
  render: args =>
    template(
      args,
      html`
        <fui-radio value="birds">Birds</fui-radio>
        <fui-radio value="cats" disabled>Cats</fui-radio>
        <fui-radio value="dogs">Dogs</fui-radio>
      `
    ),
  args: {
    label: 'Favorite Pet',
  },
};

export const LabelSubtext: Story = {
  render: args =>
    template(
      args,
      html`
        <fui-radio value="birds"
          >Banana
          <br />
          <span style="font-size: 12px;"> This is an example subtext of the first option </span>
        </fui-radio>
        <fui-radio value="cats"
          >Cats<br /><span style="font-size: 12px;"> This is an example subtext of the first option </span>
        </fui-radio>
        <fui-radio value="dogs"
          >Dogs<br /><span style="font-size: 12px;"> This is an example subtext of the first option </span>
        </fui-radio>
      `
    ),
  args: {
    label: 'Favorite Pet',
  },
};
