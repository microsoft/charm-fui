// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { StoryObj } from '@storybook/web-components-vite';
import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import './index.js';
import { html } from 'lit';
import { contactUrl, errorBadgeUrl, filledSuccessIcon, successIcon, successUrl } from './mock-assets/mock-assets.js';
import type { FluentIcon } from './index.js';

const { args, argTypes, events, template } = getStorybookHelpers('fui-icon');

export default {
  title: 'Components/Icon',
  component: 'fui-icon',
  args,
  argTypes,
  parameters: {
    actions: {
      handles: events,
    },
  },
};

type Story = StoryObj<FluentIcon & typeof args>;

export const Default: Story = {
  render: args => template(args),
};

export const WithLabel: Story = {
  render: args => template(args),
  args: {
    name: 'close',
    label: 'Close this window',
  },
};

export const WithNameAndLabel: Story = {
  render: args => template(args),
  args: {
    name: 'error',
    label: 'error',
  },
};

export const FromURL: Story = {
  render: args => template(args),
  args: {
    url: contactUrl,
  },
};

export const WithSelectedName: Story = {
  render: args => template(args),
  args: {
    name: 'error',
    'selected-name': 'success',
    selected: true,
  },
};

export const SelectedSlotted: Story = {
  render: args => html`${template(args, html`${successIcon} ${filledSuccessIcon}`)}`,
  args: {
    selected: true,
  },
};

export const SelectedURL: Story = {
  render: args => template(args),
  args: {
    selected: true,
    url: errorBadgeUrl,
    'selected-url': successUrl,
  },
};

export const SelectedWithMissingSelectedName: Story = {
  render: args => template(args),
  args: {
    selected: true,
    url: errorBadgeUrl,
  },
};

export const SelectedWithMissingSelectedSlot: Story = {
  render: args => html`${template(args, html`${successIcon}`)}`,
  args: {
    selected: true,
  },
};

export const SelectedWithMissingSelectedURL: Story = {
  render: args => template(args),
  args: {
    selected: true,
    url: errorBadgeUrl,
  },
};

export const ToggleSelected: Story = {
  render: () => html`
    <script type="module">
      const myButton = document.getElementById('myButton');
      const nameIcon = document.getElementById('myNameIcon');
      const urlIcon = document.getElementById('myUrlIcon');
      const slottedIcon = document.getElementById('mySlottedIcon');
      let selected = false;

      function handleToggle() {
        if (nameIcon) nameIcon.selected = !nameIcon.selected;
        if (urlIcon) urlIcon.selected = !urlIcon.selected;
        if (slottedIcon) slottedIcon.selected = !slottedIcon.selected;
        selected = !selected;
        if (myButton) myButton.textContent = selected ? 'Selected' : 'Not Selected';
      }

      if (myButton) myButton.addEventListener('click', handleToggle);
    </script>
    <style>
      th,
      td {
        min-width: 60px;
        text-align: center;
      }
    </style>
    <button id="myButton" style="min-width: 120px">Not Selected</button>
    <table>
      <tr>
        <th>Name</th>
        <th>Url</th>
        <th>Slotted</th>
      </tr>
      <tr>
        <td>
          <fui-icon id="myNameIcon" name="error" selected-name="success"></fui-icon>
        </td>
        <td>
          <fui-icon id="myUrlIcon" url=${errorBadgeUrl} selected-url=${successUrl}></fui-icon>
        </td>
        <td>
          <fui-icon id="mySlottedIcon"> ${successIcon} ${filledSuccessIcon} </fui-icon>
        </td>
      </tr>
    </table>
  `,
};
