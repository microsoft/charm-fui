// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { StoryObj } from '@storybook/web-components-vite';
import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import { html } from 'lit';
import './index.js';
import type { FluentScopedStyles } from './index.js';

const { args, argTypes, events, template } = getStorybookHelpers('fui-scoped-styles');

export default {
  title: 'Components/Scoped Styles',
  component: 'fui-scoped-styles',
  args,
  argTypes,
  parameters: {
    actions: {
      handles: events,
    },
  },
};

type Story = StoryObj<FluentScopedStyles & typeof args>;

const css = `
  :root {
    --brand-background: teal;
    --brand-background-hover: teal;
  }

  fui-button {
    --button-fg-color: white;
  }
`;

export const Default: Story = {
  render: args => html`
    ${template(args, html`<fui-button appearance="primary">Test button</fui-button>`)}

    <br /><br />
    <fui-button appearance="primary">Outside of theme component</fui-button>
  `,
  args: {
    css,
  },
};

export const WithStylesheet: Story = {
  render: args => html`
    ${template(
      args,
      html`
        <link
          disabled
          slot="stylesheets"
          href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap-reboot.min.css"
          rel="stylesheet"
          crossorigin="anonymous"
        />
        <div style="background: var(--bs-blue)">Test</div>
      `
    )}

    <div style="background: var(--bs-blue)">Outside of theme component</div>
  `,
  args: {},
};

export const WithMultipleStylesheets: Story = {
  render: args => html`
    ${template(
      args,
      html`
        <link
          disabled
          slot="stylesheets"
          href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap-reboot.min.css"
          rel="stylesheet"
          crossorigin="anonymous"
        />
        <link
          disabled
          slot="stylesheets"
          href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap-grid.min.css"
          rel="stylesheet"
          crossorigin="anonymous"
        />
        <div style="border:1px solid var(--bs-blue); width: var(--bs-breakpoint-sm)">Should be 576px</div>
      `
    )}

    <div style="background: var(--bs-blue)">Outside of theme component</div>
  `,
  args: {},
};
