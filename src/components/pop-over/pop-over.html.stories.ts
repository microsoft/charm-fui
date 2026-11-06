// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { StoryObj } from '@storybook/web-components-vite';
import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import './index.js';
import { html } from 'lit/static-html.js';
import type { FluentPopOver } from './index.js';
import '../button/index.js';

const { args, argTypes, events, template } = getStorybookHelpers('fui-pop-over');

export default {
  title: 'Components/Pop Over',
  component: 'fui-pop-over',
  args,
  argTypes,
  parameters: {
    actions: {
      handles: events,
    },
  },
};

type Story = StoryObj<FluentPopOver & typeof args>;

export const Default: Story = {
  render: args =>
    html` <div style="height: 100vh; display: flex; align-items: center; justify-content: center;">
      ${template(
        args,
        html`
          <fui-button slot="anchor">Click to show pop-over</fui-button>
          Pop-over content.
        `
      )}
    </div>`,
  args: {
    heading: 'Pop-over heading',
    placement: 'bottom',
  },
};

export const HideArrow: Story = {
  render: args => html`
    ${template(
      args,
      html`
        <fui-button slot="anchor">Click to show pop-over</fui-button>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla lectus lectus, facilisis laoreet justo in,
        hendrerit aliquam justo. Etiam tempus dolor vel orci condimentum.
      `
    )}
  `,
  args: {
    heading: 'Pop-over heading',
    'hide-arrow': 'true',
    placement: 'bottom',
  },
};

export const Appearance: Story = {
  render: args => html`
    ${template(
      args,
      html`
        <fui-button slot="anchor">Click to show pop-over</fui-button>
        This is a pop-over.
      `
    )}
  `,
  args: {
    heading: 'Pop-over heading',
    open: true,
    appearance: 'brand',
  },
};
export const Actions: Story = {
  render: args => html`
    ${template(
      args,
      html`
        <fui-button slot="anchor">Click to show pop-over</fui-button>
        This is a pop-over with actions.
        <div>
          <fui-button>Action 1</fui-button>
          <fui-button>Action 2</fui-button>
        </div>
      `
    )}
  `,
  args: {
    heading: 'Pop-over heading',
    placement: 'bottom',
  },
};

export const Open: Story = {
  render: args => html`
    ${template(
      args,
      html`
        <fui-button slot="anchor">Click to show pop-over</fui-button>
        This is a pop-over.
      `
    )}
  `,
  args: {
    heading: 'Pop-over heading',
    open: true,
    placement: 'bottom',
  },
};

export const Nested: Story = {
  render: args => html`
    ${template(
      args,
      html`
        <fui-button slot="anchor">Click to show pop-over</fui-button>
        This is a pop-over.
        ${template(
          args,
          html`
            <fui-button slot="anchor">Click to show pop-over</fui-button>
            This is a pop-over.
          `
        )}
      `
    )}
  `,
  args: {
    heading: 'Pop-over heading',
    'fixed-placement': true,
    open: true,
    placement: 'bottom',
  },
};

export const AnchorToCustomElement: Story = {
  render: () => html`
    <fui-button id="external-anchor">Click to show pop-over</fui-button>
    <fui-pop-over heading="Header" anchor="external-anchor" placement="bottom">This is a pop-over. </fui-pop-over>
  `,
};
