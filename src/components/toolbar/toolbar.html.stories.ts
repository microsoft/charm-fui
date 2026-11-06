// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import './index.js';
import type { FluentToolbar } from './index.js';
import '../button/index.js';
import '../button-group-overflow/index.js';
import '../icon/index.js';
import '../divider/index.js';
import '../menu/index.js';
import '../menu-item/index.js';

const { args, argTypes, events, template } = getStorybookHelpers('fui-toolbar');

const meta: Meta<FluentToolbar> = {
  title: 'Components/Toolbar',
  component: 'fui-toolbar',
  args,
  argTypes,
  parameters: {
    actions: {
      handles: events,
    },
  },
};

export default meta;

type Story = StoryObj<FluentToolbar & typeof args>;

const containerStyles = `
  #resizable-container {
    --button-icon-padding-y: 4px;
    background-color: var(--neutral-background2);
    display: block;
    height: 400px;
    padding: 1rem;
    border: 2px solid var(--brand-background);
    resize: horizontal;
    overflow: hidden;
    position: relative;
    max-width: 1000px;
    min-width: 200px;
  } 
`;

const toolbarContents = html`<fui-button-group-overflow>
    <fui-button-group>
      <fui-button aria-label="square" icon-only appearance="subtle">
        <fui-icon name="square"></fui-icon>
      </fui-button>
      <fui-button aria-label="circle" icon-only appearance="subtle">
        <fui-icon name="circle"></fui-icon>
      </fui-button>
      <fui-button aria-label="checkmark" icon-only appearance="subtle">
        <fui-icon name="checkmark"></fui-icon>
      </fui-button>
      <fui-button aria-label="checkmark-circle" icon-only appearance="subtle">
        <fui-icon name="checkmark-circle"></fui-icon>
      </fui-button>
    </fui-button-group>
    <fui-divider orientation="vertical"></fui-divider>
    <fui-button-group>
      <fui-button aria-label="search" icon-only appearance="subtle">
        <fui-icon name="search"></fui-icon>
      </fui-button>
      <fui-button aria-label="like" icon-only appearance="subtle">
        <fui-icon name="like"></fui-icon>
      </fui-button>
      <fui-button aria-label="dislike" icon-only appearance="subtle">
        <fui-icon name="dislike"></fui-icon>
      </fui-button>
      <fui-menu>
        <fui-button slot="trigger">Menu</fui-button>
        <fui-menu-item>Item 1</fui-menu-item>
        <fui-menu-item>Item 2</fui-menu-item>
        <fui-menu-item>Item 3</fui-menu-item>
      </fui-menu>
      <fui-button aria-label="dismiss" icon-only appearance="subtle">
        <fui-icon name="dismiss"></fui-icon>
      </fui-button>
    </fui-button-group>
    <fui-divider orientation="vertical"></fui-divider>
    <fui-button-group>
      <fui-button aria-label="person" icon-only appearance="subtle">
        <fui-icon name="person"></fui-icon>
      </fui-button>
      <fui-button aria-label="rocket" icon-only appearance="subtle">
        <fui-icon name="rocket"></fui-icon>
      </fui-button>
      <fui-button aria-label="prompt" icon-only appearance="subtle">
        <fui-icon name="prompt"></fui-icon>
      </fui-button>
      <fui-button aria-label="info" icon-only appearance="subtle">
        <fui-icon name="info"></fui-icon>
      </fui-button>
    </fui-button-group>
    <fui-divider orientation="vertical"></fui-divider>
    <fui-button-group>
      <fui-button aria-label="error-circle" icon-only appearance="subtle">
        <fui-icon name="error-circle"></fui-icon>
      </fui-button>
      <fui-button aria-label="question" icon-only appearance="subtle">
        <fui-icon name="question"></fui-icon>
      </fui-button>
    </fui-button-group>
  </fui-button-group-overflow>
  <fui-button aria-label="sparkle" icon-only appearance="subtle" slot="content">
    <fui-icon name="sparkle"></fui-icon>
  </fui-button>`;

export const Default: Story = {
  render: args => html`
    <style>
      ${containerStyles}
    </style>
    <div id="resizable-container">${template(args, toolbarContents)}</div>
  `,
  args: {
    content: 'Tooltip contents',
  },
};
export const Small: Story = {
  render: args => html`
    <style>
      ${containerStyles}
    </style>
    <div id="resizable-container">${template(args, toolbarContents)}</div>
  `,
  args: {
    size: 'small',
  },
};
export const Large: Story = {
  render: args => html`
    <style>
      ${containerStyles}
    </style>
    <div id="resizable-container">${template(args, toolbarContents)}</div>
  `,
  args: {
    size: 'large',
  },
};
export const Vertical: Story = {
  render: args => html`
    <style>
      ${containerStyles}
    </style>
    <div style="background-color: var(--neutral-background2); padding: 1rem; height: 1200px;">
      ${template(
        args,
        html`<fui-button-group>
            <fui-button aria-label="square" icon-only appearance="subtle">
              <fui-icon name="square"></fui-icon>
            </fui-button>
            <fui-button aria-label="circle" icon-only appearance="subtle">
              <fui-icon name="circle"></fui-icon>
            </fui-button>
            <fui-button aria-label="checkmark" style="border: 1px solid black" icon-only appearance="subtle">
              <fui-icon name="checkmark"></fui-icon>
            </fui-button>
            <fui-button aria-label="checkmark-circle" style="border: 1px solid black" icon-only appearance="subtle">
              <fui-icon name="checkmark-circle"></fui-icon>
            </fui-button>
          </fui-button-group>
          <fui-divider></fui-divider>
          <fui-button-group>
            <fui-button aria-label="search" icon-only appearance="subtle">
              <fui-icon name="search"></fui-icon>
            </fui-button>
            <fui-button aria-label="like" icon-only appearance="subtle">
              <fui-icon name="like"></fui-icon>
            </fui-button>
            <fui-button aria-label="dislike" icon-only appearance="subtle">
              <fui-icon name="dislike"></fui-icon>
            </fui-button>
            <fui-button aria-label="dismiss" icon-only appearance="subtle">
              <fui-icon name="dismiss"></fui-icon>
            </fui-button>
          </fui-button-group>
          <fui-divider></fui-divider>
          <fui-button-group>
            <fui-button aria-label="person" icon-only appearance="subtle">
              <fui-icon name="person"></fui-icon>
            </fui-button>
            <fui-button aria-label="rocket" icon-only appearance="subtle">
              <fui-icon name="rocket"></fui-icon>
            </fui-button>
            <fui-button aria-label="prompt" icon-only appearance="subtle">
              <fui-icon name="prompt"></fui-icon>
            </fui-button>
            <fui-button aria-label="info" icon-only appearance="subtle">
              <fui-icon name="info"></fui-icon>
            </fui-button>
          </fui-button-group>
          <fui-divider></fui-divider>
          <fui-button-group>
            <fui-button aria-label="error-circle" icon-only appearance="subtle">
              <fui-icon name="error-circle"></fui-icon>
            </fui-button>
            <fui-button aria-label="question" icon-only appearance="subtle">
              <fui-icon name="question"></fui-icon>
            </fui-button>
          </fui-button-group>
          <fui-button aria-label="sparkle" icon-only appearance="subtle" slot="content">
            <fui-icon name="sparkle"></fui-icon>
          </fui-button>`
      )}
    </div>
  `,
  args: {
    vertical: true,
  },
};
export const Select: Story = {
  render: () => html`
    <style>
      ${containerStyles}
    </style>
    <div id="resizable-container">
      <fui-toolbar>
        <fui-button-group select="single">
          <fui-button icon-only appearance="subtle">
            <fui-icon name="square"></fui-icon>
          </fui-button>
          <fui-button icon-only appearance="subtle">
            <fui-icon name="circle"></fui-icon>
          </fui-button>
          <fui-button icon-only appearance="subtle">
            <fui-icon name="checkmark"></fui-icon>
          </fui-button>
          <fui-button icon-only appearance="subtle">
            <fui-icon name="checkmark-circle"></fui-icon>
          </fui-button>
        </fui-button-group>
        <fui-divider orientation="vertical"></fui-divider>
        <fui-button-group select="multiple">
          <fui-button icon-only appearance="subtle">
            <fui-icon name="search"></fui-icon>
          </fui-button>
          <fui-button icon-only appearance="subtle">
            <fui-icon name="like"></fui-icon>
          </fui-button>
          <fui-button icon-only appearance="subtle">
            <fui-icon name="dislike"></fui-icon>
          </fui-button>
          <fui-menu>
            <fui-menu-item>Option One</fui-menu-item>
            <fui-menu-item>Option Two</fui-menu-item>
            <fui-menu-item>Option Three</fui-menu-item>
          </fui-menu>
          <fui-button icon-only appearance="subtle">
            <fui-icon name="dismiss"></fui-icon>
          </fui-button>
        </fui-button-group>
        <fui-divider orientation="vertical"></fui-divider>
        <fui-button-group>
          <fui-button icon-only appearance="subtle">
            <fui-icon name="person"></fui-icon>
          </fui-button>
          <fui-button icon-only appearance="subtle">
            <fui-icon name="rocket"></fui-icon>
          </fui-button>
          <fui-button icon-only appearance="subtle">
            <fui-icon name="prompt"></fui-icon>
          </fui-button>
          <fui-button icon-only appearance="subtle">
            <fui-icon name="info"></fui-icon>
          </fui-button>
        </fui-button-group>
        <fui-divider orientation="vertical"></fui-divider>
        <fui-button-group>
          <fui-button icon-only appearance="subtle">
            <fui-icon name="error-circle"></fui-icon>
          </fui-button>
          <fui-button icon-only appearance="subtle">
            <fui-icon name="question"></fui-icon>
          </fui-button>
        </fui-button-group>
        <fui-button icon-only appearance="subtle" slot="content">
          <fui-icon name="sparkle"></fui-icon>
        </fui-button>
      </fui-toolbar>
    </div>
  `,
  args: {
    content: 'Tooltip contents',
  },
};
export const Floating: Story = {
  render: () => html`
    <div
      style=" background-color: var(--neutral-background2);
    padding: 1rem; height: 540px;"
    >
      <fui-toolbar floating>
        <fui-button slot="anchor">Click here</fui-button>
        <fui-button-group>
          <fui-button icon-only appearance="subtle">
            <fui-icon name="square"></fui-icon>
          </fui-button>
          <fui-button icon-only appearance="subtle">
            <fui-icon name="circle"></fui-icon>
          </fui-button>
          <fui-button icon-only appearance="subtle">
            <fui-icon name="checkmark"></fui-icon>
          </fui-button>
          <fui-button icon-only appearance="subtle">
            <fui-icon name="checkmark-circle"></fui-icon>
          </fui-button>
        </fui-button-group>
        <fui-divider orientation="vertical"></fui-divider>
        <fui-button-group>
          <fui-button icon-only appearance="subtle">
            <fui-icon name="search"></fui-icon>
          </fui-button>
          <fui-button icon-only appearance="subtle">
            <fui-icon name="like"></fui-icon>
          </fui-button>
          <fui-button icon-only appearance="subtle">
            <fui-icon name="dislike"></fui-icon>
          </fui-button>
          <fui-button icon-only appearance="subtle">
            <fui-icon name="dismiss"></fui-icon>
          </fui-button>
        </fui-button-group>
        <fui-divider orientation="vertical"></fui-divider>
        <fui-button-group>
          <fui-button icon-only appearance="subtle">
            <fui-icon name="person"></fui-icon>
          </fui-button>
          <fui-button icon-only appearance="subtle">
            <fui-icon name="rocket"></fui-icon>
          </fui-button>
          <fui-button icon-only appearance="subtle">
            <fui-icon name="prompt"></fui-icon>
          </fui-button>
          <fui-button icon-only appearance="subtle">
            <fui-icon name="info"></fui-icon>
          </fui-button>
        </fui-button-group>
        <fui-divider orientation="vertical"></fui-divider>
        <fui-button-group>
          <fui-button icon-only appearance="subtle">
            <fui-icon name="error-circle"></fui-icon>
          </fui-button>
          <fui-button icon-only appearance="subtle">
            <fui-icon name="question"></fui-icon>
          </fui-button>
        </fui-button-group>
        <fui-button icon-only appearance="subtle" slot="content">
          <fui-icon name="sparkle"></fui-icon>
        </fui-button>
      </fui-toolbar>
    </div>
  `,
  args: {
    floating: true,
  },
};
