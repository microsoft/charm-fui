// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import './index.js';
import type { FluentSelect } from './select.ts';
import '../icon/index.js';

const { args, argTypes, events, template } = getStorybookHelpers('fui-select');

export default {
  title: 'Components/Select',
  component: 'fui-select',
  args,
  argTypes,
  parameters: {
    actions: {
      handles: events,
    },
  },
};

type Story = StoryObj<FluentSelect & typeof args>;

export const Default: Story = {
  render: args =>
    template(
      args,
      html` <option value="1">Option One</option>
        <option value="2">Option Two</option>
        <option value="3">Option Three</option>`
    ),
  args: {
    label: 'Options',
    id: 'option-select',
    name: 'Options',
  },
};

export const Placeholder: Story = {
  render: args =>
    template(
      args,
      html` <option value="1">Option One</option>
        <option value="2">Option Two</option>
        <option value="3">Option Three</option>`
    ),
  args: {
    label: 'Options with placeholder',
    name: 'Options',
    placeholder: 'Select an option',
  },
};

export const Appearance: Story = {
  render: args =>
    html`<div>
      ${template(
        { ...args, appearance: 'outline', label: 'Outline' },
        html`<option value="1">Option One</option>
          <option value="2">Option Two</option>
          <option value="3">Option Three</option>`
      )}
      ${template(
        { ...args, appearance: 'underline', label: 'Underline' },
        html`<option value="1">Option One</option>
          <option value="2">Option Two</option>
          <option value="3">Option Three</option>`
      )}
      ${template(
        { ...args, appearance: 'filled-lighter', label: 'Filled Lighter' },
        html`<option value="1">Option One</option>
          <option value="2">Option Two</option>
          <option value="3">Option Three</option>`
      )}
      ${template(
        { ...args, appearance: 'filled-darker', label: 'Filled Darker' },
        html`<option value="1">Option One</option>
          <option value="2">Option Two</option>
          <option value="3">Option Three</option>`
      )}
    </div>`,
};

export const Disabled: Story = {
  render: args =>
    template(
      args,
      html` <option value="1">Option One</option>
        <option value="2">Option Two</option>
        <option value="3">Option Three</option>`
    ),
  args: {
    disabled: true,
    label: 'Options',
    id: 'option-select',
    name: 'Options',
  },
};

export const InitialValue: Story = {
  render: args =>
    template(
      args,
      html` <option value="1">Option One</option>
        <option value="2" selected>Option Two</option>
        <option value="3">Option Three</option>`
    ),
  args: {
    label: 'Options',
    id: 'option-select',
    name: 'Options',
  },
};

export const Controlled: Story = {
  render: args =>
    html`<div>
      ${template(
        { ...args },
        html`<option value="1">Option One</option>
          <option value="2" selected>Option Two</option>
          <option value="3">Option Three</option>`
      )}

      <br />

      <fui-button class="controlled-button">Update selection to "Option Three"</fui-button>

      <script>
        select = document.querySelector('fui-select');
        button = document.querySelector('.controlled-button');
        button.addEventListener('click', e => {
          select.value = '3';
        });
      </script>
    </div>`,
  args: {
    label: 'Controlled select',
  },
};

export const Size: Story = {
  render: args =>
    html`<div>
      ${template(
        { ...args, 'select-size': 'small', label: 'Small' },
        html`<option value="1">Option One</option>
          <option value="2">Option Two</option>
          <option value="3">Option Three</option>`
      )}
      ${template(
        { ...args, 'select-size': 'medium', label: 'Medium' },
        html`<option value="1">Option One</option>
          <option value="2">Option Two</option>
          <option value="3">Option Three</option>`
      )}
      ${template(
        { ...args, 'select-size': 'large', label: 'Large' },
        html`<option value="1">Option One</option>
          <option value="2">Option Two</option>
          <option value="3">Option Three</option>`
      )}
    </div>`,
};

export const Messages: Story = {
  render: args =>
    template(
      args,
      html`
        <option value="1">Option One</option>
        <option value="2">Option Two</option>
        <option value="3">Option Three</option>
        <fui-icon name="warning-shield" slot="error-message-icon"></fui-icon>
      `
    ),
  args: {
    label: 'Options',
    'error-message': 'This is an error message',
    'help-text': 'This is a help text',
  },
};
