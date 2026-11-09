// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { StoryObj } from '@storybook/web-components-vite';
import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import { html } from 'lit';
import './index.js';
import '../icon/index.js';
import type { FluentButton } from './index.js';

const { args, argTypes, events, template } = getStorybookHelpers('fui-button');

export default {
  title: 'Components/Button',
  component: 'fui-button',
  args,
  argTypes,
  parameters: {
    actions: {
      handles: events,
    },
  },
};

type Story = StoryObj<FluentButton & typeof args>;

export const Default: Story = {
  render: args => template(args),
  args: {
    'default-slot': 'Charm button',
  },
};

export const Appearance: Story = {
  render: () => html`
    <div class="d-inline-flex gap-lg">
      <fui-button>Default</fui-button>
      <fui-button appearance="primary">Primary</fui-button>
      <fui-button appearance="outline">Outline</fui-button>
      <fui-button appearance="subtle">Subtle</fui-button>
      <fui-button appearance="transparent">Transparent</fui-button>
      <fui-button appearance="link">Link</fui-button>
      <fui-button appearance="subtle-link">Subtle Link</fui-button>
    </div>
  `,
};

export const Shape: Story = {
  render: () => html`
    <div class="d-inline-flex gap-lg">
      <fui-button shape="rounded">Rounded style button</fui-button>
      <fui-button shape="circular">Circular style button</fui-button>
      <fui-button shape="square">Square style button</fui-button>
    </div>
  `,
};

export const Size: Story = {
  render: () => html`
    <div style="display: flex; flex-direction: column; gap: 1.25em;">
      <div class="d-inline-flex gap-lg">
        <fui-button size="small">Small size button</fui-button>
        <fui-button size="small">Small size button <fui-icon name="search" slot="end"></fui-icon></fui-button>
        <fui-button size="small" icon-only><fui-icon name="search" label="search"></fui-icon></fui-button>
        <fui-button size="small">
          Compound button With icon
          <span slot="subtext">Secondary content</span>
          <fui-icon slot="start" name="search"></fui-icon
        ></fui-button>
      </div>

      <div class="d-inline-flex gap-lg">
        <fui-button size="medium">Medium size button</fui-button>
        <fui-button size="medium">Medium size button <fui-icon name="search" slot="end"></fui-icon></fui-button>
        <fui-button size="medium" icon-only><fui-icon name="search" label="search"></fui-icon></fui-button>
        <fui-button size="medium">
          Compound button With icon
          <span slot="subtext">Secondary content</span>
          <fui-icon slot="start" name="search"></fui-icon
        ></fui-button>
      </div>

      <div class="d-inline-flex gap-lg">
        <fui-button size="large">Large size button</fui-button>
        <fui-button size="large">Large size button<fui-icon name="search" slot="end"></fui-icon></fui-button>
        <fui-button size="large" icon-only><fui-icon name="search" label="search"></fui-icon></fui-button>
        <fui-button size="large">
          Compound button With icon
          <span slot="subtext">Secondary content</span>
          <fui-icon slot="start" name="search"></fui-icon
        ></fui-button>
      </div>
    </div>
  `,
};

export const Disabled: Story = {
  render: () => html`<fui-button disabled>Disabled button</fui-button>`,
};

export const IconOnly: Story = {
  render: args => template(args),
  args: {
    'icon-only': true,
    'default-slot': `<fui-icon name="more-horizontal" label="more horizontal"></fui-icon>`,
    appearance: 'subtle',
  },
};

export const IconStart: Story = {
  render: args => template(args),
  args: {
    'default-slot': 'Charm Icon Start',
    'start-slot': `<fui-icon name="search"></fui-icon>`,
  },
};

export const IconEnd: Story = {
  render: args => template(args),
  args: {
    'default-slot': 'Charm Icon End',
    'end-slot': `<fui-icon name="search"></fui-icon>`,
  },
};

export const ButtonLink: Story = {
  render: args => template(args),
  args: {
    'default-slot': 'Charm link',
    href: 'https://www.microsoft.com',
    appearance: 'primary',
  },
};

export const Link: Story = {
  render: args => template(args),
  args: {
    'default-slot': 'Charm link',
    href: 'https://www.microsoft.com',
    appearance: 'link',
  },
};

export const SubtleLink: Story = {
  render: args => template(args),
  args: {
    'default-slot': 'Charm subtle link',
    href: 'https://www.microsoft.com',
    appearance: 'subtle-link',
  },
};

export const LinkInContext: Story = {
  render: () => html`
    <p>
      Lorem ipsum dolor sit amet,
      <fui-button href="https://microsoft.com" appearance="link">a link to Microsoft</fui-button> consectetur adipiscing
      elit. Duis consectetur ultricies accumsan.
    </p>
  `,
};

export const LongText: Story = {
  render: () => html`
    <div style="width: 280px;">
      <fui-button>Charm button text wraps after it hits max width of its parent context.</fui-button>
    </div>
  `,
};

export const ToggleButton: Story = {
  render: () => html`
    <div class="d-inline-flex gap-lg">
      <fui-button toggle>Default</fui-button>
      <fui-button toggle appearance="primary">Primary</fui-button>
      <fui-button toggle appearance="outline">Outline</fui-button>
      <fui-button toggle appearance="subtle">Subtle</fui-button>
      <fui-button toggle appearance="transparent">Transparent</fui-button>
    </div>
  `,
};

export const CompoundButtons: Story = {
  render: () => html`
    <div class="d-flex flex-wrap gap-lg">
      <fui-button>Default Text <span slot="subtext">Secondary content</span></fui-button>
      <fui-button>
        With icon
        <span slot="subtext">Secondary content</span>
        <fui-icon slot="start" name="search"></fui-icon
      ></fui-button>
      <fui-button appearance="primary">Primary <span slot="subtext">Secondary content</span></fui-button>
      <fui-button appearance="primary"
        >Primary <span slot="subtext">Secondary content</span> <fui-icon slot="start" name="search"></fui-icon
      ></fui-button>

      <fui-button appearance="outline">Outline <span slot="subtext">Secondary content</span></fui-button>
      <fui-button appearance="subtle">Subtle <span slot="subtext">Secondary content</span></fui-button>
      <fui-button appearance="transparent">Transparent <span slot="subtext">Secondary content</span></fui-button>

      <fui-button appearance="primary" disabled>Primary <span slot="subtext">Secondary content</span></fui-button>
    </div>
  `,
};
