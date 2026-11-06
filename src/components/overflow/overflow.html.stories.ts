// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { StoryObj } from '@storybook/web-components-vite';
import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import { html } from 'lit';
import './index.js';
import type { FluentOverflow } from './index.js';
import '../menu/index.js';
import '../menu-item/index.js';
import '../button/index.js';

const { args, argTypes, events, template } = getStorybookHelpers('fui-overflow');

export default {
  title: 'Components/Overflow',
  component: 'fui-overflow',
  args,
  argTypes,
  parameters: {
    actions: {
      handles: events,
    },
  },
};

const containerStyles = `
  #resizable-container {
    display: block;
    width: 780px;
    height: 400px;
    border: 2px solid var(--brand-background);
    resize: horizontal;
    overflow: hidden;
    padding: 30px 10px 10px;
    position: relative;
    max-width: 800px;
    min-width: 200px;
  }
  #resizable-container::before {
    content: 'Resizable Area';
    position: absolute;
    top: 0px;
    left: 0px;
    padding: 1px 4px;
    background-color: var(--brand-background);
    color: var(--neutral-foreground-on-brand);
    pointer-events: none;
    letter-spacing: 1px;
    line-height: 1;
    font-family: var(--font-family-base);
    font-weight: 900;
    font-size: 15px;
    font-family: monospace;
  }
`;

const buttonData = [
  { label: 'Item 1', id: '1' },
  { label: 'Item 2', id: '2' },
  { label: 'Item 3', id: '3' },
  { label: 'Item 4', id: '4' },
  { label: 'Item 5', id: '5' },
  { label: 'Item 6', id: '6' },
  { label: 'Item 7', id: '7' },
];

type Story = StoryObj<FluentOverflow & typeof args>;

export const Default: Story = {
  render: args => html`
    <style>
      ${containerStyles}
    </style>
    <div id="resizable-container">
      ${template(
        args,
        html` ${buttonData.map(item => html`<fui-button data-id="${item.id}">${item.label}</fui-button>`)} `
      )}
    </div>
  `,
};

export const ReverseDomOrder: Story = {
  render: args => html`
    <style>
      ${containerStyles}
    </style>
    <div id="resizable-container">
      ${template(
        args,
        html` ${buttonData.map(item => html`<fui-button data-id="${item.id}">${item.label}</fui-button>`)} `
      )}
    </div>
  `,
  args: {
    'overflow-direction': 'start',
    'menu-position': 'start',
  },
};

export const MinimumVisible: Story = {
  render: args => html`
    <style>
      ${containerStyles}
    </style>
    <div id="resizable-container">
      ${template(
        args,
        html` ${buttonData.map(item => html`<fui-button data-id="${item.id}">${item.label}</fui-button>`)} `
      )}
    </div>
  `,
  args: {
    min: 4,
  },
};

export const WithIconButtons: Story = {
  render: args => html`
    <style>
      ${containerStyles}
    </style>
    <div id="resizable-container">
      ${template(
        args,
        html`
          <fui-button>
            <fui-icon name="circle" slot="start"></fui-icon>
            Settings
          </fui-button>
          <fui-button>
            <fui-icon name="person" slot="start"></fui-icon>
            Profile
          </fui-button>
          <fui-button>
            <fui-icon name="checkmark" slot="start"></fui-icon>
            About
          </fui-button>
          <fui-button>
            <fui-icon name="question" slot="start"></fui-icon>
            Help
          </fui-button>
          <fui-button>
            <fui-icon name="warning-shield" slot="start"></fui-icon>
            Tasks
          </fui-button>
          <fui-button>
            <fui-icon name="checkmark-circle" slot="start"></fui-icon>
            Marketplace
          </fui-button>
          <fui-button>
            <fui-icon name="error-circle" slot="start"></fui-icon>
            Theme
          </fui-button>
        `
      )}
    </div>
    <style>
      fui-overflow {
        --overflow-item-gap: 4px;
      }
    </style>
  `,
};

export const CustomTriggerButton: Story = {
  render: args => html`
    <style>
      ${containerStyles}
    </style>
    <div id="resizable-container">
      ${template(
        args,
        html`
          ${buttonData.map(item => html`<fui-button data-id="${item.id}">${item.label}</fui-button>`)}
          <fui-button slot="trigger" appearance="primary" style="white-space: nowrap">
            Custom Trigger
            <fui-icon url="https://api.iconify.design/fluent:chevron-down-24-filled.svg"></fui-icon>
          </fui-button>
        `
      )}
    </div>
  `,
};

export const CustomTriggerContent: Story = {
  render: args => html`
    <style>
      ${containerStyles}
    </style>
    <div id="resizable-container">
      ${template(
        args,
        html`
          ${buttonData.map(item => html`<fui-button data-id="${item.id}">${item.label}</fui-button>`)}
          <span slot="trigger-content"></span>
        `
      )}
    </div>
    <script>
      (() => {
        const fuiOverflow = document.querySelector('[overflow]');
        const triggerText = fuiOverflow.querySelector('span[slot="trigger-content"]');

        const handleOverflow = event => {
          const overflowingItems = event.detail.overflowedElements;
          triggerText.innerText = '+ ' + overflowingItems.length + ' items';
        };

        fuiOverflow.addEventListener('overflow', handleOverflow);

        const cleanup = () => {
          fuiOverflow.removeEventListener('overflow', handleOverflow);
        };

        window.addEventListener('beforeunload', cleanup);
      })();
    </script>
    <style>
      span[slot='trigger-content'] {
        white-space: nowrap;
      }
    </style>
  `,
};
