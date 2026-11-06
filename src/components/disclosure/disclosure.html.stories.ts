// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { StoryObj } from '@storybook/web-components-vite';
import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import { html } from 'lit';
import '../button/index.js';
import '../index.js';
import './index.js';
import type { FluentDisclosure } from './index.js';

const { args, argTypes, events, template } = getStorybookHelpers('fui-disclosure');

export default {
  title: 'Components/Disclosure',
  component: 'fui-disclosure',
  args,
  argTypes,
  parameters: {
    actions: {
      handles: events,
    },
  },
};

type Story = StoryObj<FluentDisclosure & typeof args>;

export const Default: Story = {
  render: () => html`
    <fui-disclosure>
      <h3 slot="trigger"><button>Heading</button></h3>
      Content expand region
    </fui-disclosure>
  `,
};

export const ExpandDownwards: Story = {
  render: args =>
    template(
      args,
      html`
        <h3 slot="trigger"><button>Heading</button></h3>
        Content expand region
      `
    ),
  args: {
    'content-below': true,
  },
};

export const WithPreview: Story = {
  render: () => html`
    <style>
      :root {
        --disclosure-closed-max-height: 4rem;
        --disclosure-gap: 8px;
      }
      .disclosure-button::part(button-control),
      .disclosure-button::part(button-control):hover,
      .disclosure-button::part(button-control):focus {
        color: var(--body-fg-color);
        background-color: transparent;
        border: none;
        box-shadow: none;
      }
      fui-disclosure[open] .chevron {
        transform: rotate(-180deg);
      }
    </style>
    <div style="max-width: 600px;">
      <fui-disclosure
        @disclosure-show=${() => {
          const buttonText = document.querySelector('.button-text');
          if (buttonText) buttonText.textContent = 'Show Less';
        }}
        @disclosure-hide=${() => {
          const buttonText = document.querySelector('.button-text');
          if (buttonText) buttonText.textContent = 'Show More';
        }}
      >
        <h3 slot="trigger">
          <fui-button class="disclosure-button"
            ><fui-icon slot="start" class="chevron" name="chevron-down"></fui-icon
            ><span class="button-text">Show More</span></fui-button
          >
        </h3>
        This is a disclosure with --disclosure-closed-max-height set to a non-zero value. When closed, only a few lines
        of this text will be shown due to the max-height constraint. When open, all of the content will become visible.
        You can use this to create collapsible previews for long sections of content without hiding them entirely. Lorem
        ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna
        aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo
        consequat.
      </fui-disclosure>
    </div>
  `,
  args: {},
};

export const WithPreviewAndAnimation: Story = {
  render: () => html`
    <style>
      :root {
        --disclosure-closed-max-height: 4rem;
        --disclosure-opened-max-height: 16rem;
        --disclosure-gap: 8px;
        --disclosure-show-transition: max-height 0.5s ease-in-out;
        --disclosure-hide-transition: max-height 0.5s ease-in-out;
      }
      .disclosure-button::part(button-control),
      .disclosure-button::part(button-control):hover,
      .disclosure-button::part(button-control):focus {
        color: var(--body-fg-color);
        background-color: transparent;
        border: none;
        box-shadow: none;
      }
      fui-disclosure[open] .chevron {
        transform: rotate(-180deg);
      }
    </style>
    <div style="max-width: 600px;">
      <fui-disclosure
        @disclosure-show=${() => {
          const buttonText = document.querySelector('.button-text');
          if (buttonText) buttonText.textContent = 'Show Less';
        }}
        @disclosure-hide=${() => {
          const buttonText = document.querySelector('.button-text');
          if (buttonText) buttonText.textContent = 'Show More';
        }}
      >
        <h3 slot="trigger">
          <fui-button class="disclosure-button"
            ><fui-icon slot="start" class="chevron" name="chevron-down"></fui-icon
            ><span class="button-text">Show More</span></fui-button
          >
        </h3>
        This is a disclosure with --disclosure-closed-max-height set to a non-zero value. When closed, only a few lines
        of this text will be shown due to the max-height constraint. When open, all of the content will become visible.
        You can use this to create collapsible previews for long sections of content without hiding them entirely. Lorem
        ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna
        aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo
        consequat.
      </fui-disclosure>
    </div>
  `,
  args: {},
};
