// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { StoryObj } from '@storybook/web-components-vite';
import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import './index.js';
import '../button/index.js';
import '../button-group/index.js';
import { html } from 'lit';
import type { FluentButtonGroupOverflow } from './index.js';

const { args, argTypes, events } = getStorybookHelpers('fui-button-group-overflow');

export default {
  title: 'Components/Button Group Overflow',
  component: 'fui-button-group-overflow',
  args,
  argTypes,
  parameters: {
    actions: {
      handles: events,
    },
  },
};

type Story = StoryObj<FluentButtonGroupOverflow & typeof args>;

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

export const Default: Story = {
  render: () => html`
    <style>
      ${containerStyles}
    </style>
    <div id="resizable-container">
      <fui-button-group>
        <fui-button-group-overflow>
          <fui-button-group>
            <fui-button>Home</fui-button>
            <fui-button>About</fui-button>
            <fui-button>Contact</fui-button>
          </fui-button-group>
          <fui-button-group>
            <fui-button>Account</fui-button>
            <fui-button>Settings</fui-button>
            <fui-button>Help</fui-button>
          </fui-button-group>
        </fui-button-group-overflow>
      </fui-button-group>
    </div>
  `,
};
