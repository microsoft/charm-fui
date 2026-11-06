// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { StoryObj } from '@storybook/web-components-vite';
import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import { html } from 'lit';
import '../accordion-item/index.js';
import '../icon/index.js';
import './index.js';
import type { FluentAccordion } from './index.js';

const { args, argTypes, events, template } = getStorybookHelpers('fui-accordion');

export default {
  title: 'Components/Accordion',
  component: 'fui-accordion',
  args,
  argTypes,
  parameters: {
    actions: {
      handles: events,
    },
  },
};

type Story = StoryObj<FluentAccordion & typeof args>;

export const Default: Story = {
  render: args =>
    template(
      args,
      html`
        <fui-accordion-item>
          <span slot="heading">Panel One</span>
          Content One
        </fui-accordion-item>
        <fui-accordion-item>
          <span slot="heading">Panel Two</span>
          Content Two
        </fui-accordion-item>
        <fui-accordion-item>
          <span slot="heading">Panel Three</span>
          Content Three
        </fui-accordion-item>
        <fui-accordion-item>
          <span slot="heading">Panel Four</span>
          Content Four
        </fui-accordion-item>
      `
    ),
};

export const DefaultOpen: Story = {
  render: args =>
    template(
      args,
      html`
        <fui-accordion-item>
          <span slot="heading">Panel One</span>
          Content One
        </fui-accordion-item>
        <fui-accordion-item>
          <span slot="heading">Panel Two</span>
          Content Two
        </fui-accordion-item>
        <fui-accordion-item open>
          <span slot="heading">Panel Three</span>
          Content Three
        </fui-accordion-item>
        <fui-accordion-item>
          <span slot="heading">Panel Four</span>
          Content Four
        </fui-accordion-item>
      `
    ),
};

export const Single: Story = {
  render: args =>
    template(
      args,
      html`
        <fui-accordion-item>
          <span slot="heading">Panel One</span>
          Content One
        </fui-accordion-item>
        <fui-accordion-item>
          <span slot="heading">Panel Two</span>
          Content Two
        </fui-accordion-item>
        <fui-accordion-item>
          <span slot="heading">Panel Three</span>
          Content Three
        </fui-accordion-item>
        <fui-accordion-item>
          <span slot="heading">Panel Four</span>
          Content Four
        </fui-accordion-item>
      `
    ),
  args: {
    'open-single': true,
  },
};

export const WithStartAndEndSlot: Story = {
  render: args => {
    return template(
      args,
      html`
        <fui-accordion-item>
          <span slot="heading">With Start slot</span>
          Accordion Content One
          <span slot="start" style="font-size: 20px;">😀</span>
        </fui-accordion-item>
        <fui-accordion-item>
          <span slot="heading">With End slot</span>
          <span slot="end" style="font-size: 20px;">😀</span>
          Accordion Content Two
        </fui-accordion-item>
        <fui-accordion-item>
          <span slot="heading">With both Start and End slot</span>
          <span slot="start" style="font-size: 20px;">😀</span>
          <span slot="end" style="font-size: 20px;">😀</span>
          Accordion Content Three
        </fui-accordion-item>
      `
    );
  },
};

export const Disabled: Story = {
  render: args =>
    template(
      args,
      html`
        <fui-accordion-item disabled>
          <span slot="heading">Panel One</span>
          Content One
        </fui-accordion-item>
        <fui-accordion-item>
          <span slot="heading">Panel Two</span>
          Content Two
        </fui-accordion-item>
        <fui-accordion-item disabled>
          <span slot="heading">Panel Three</span>
          Content Three
        </fui-accordion-item>
        <fui-accordion-item>
          <span slot="heading">Panel Four</span>
          Content Four
        </fui-accordion-item>
        <fui-accordion-item>
          <span slot="heading">Panel Five</span>
          Content Five
        </fui-accordion-item>
        <fui-accordion-item disabled>
          <span slot="heading">Panel Six</span>
          Content Six
        </fui-accordion-item>
      `
    ),
};

export const Size: Story = {
  render: () => html`
    <h3>Size small</h3>
    <fui-accordion size="small">
      <fui-accordion-item>
        <span slot="heading">Accordion Header 1</span>
        <div>Accordion Panel 1</div>
        <fui-icon slot="start" name="apps" label="apps"></fui-icon>
      </fui-accordion-item>
      <fui-accordion-item>
        <span slot="heading">Accordion Header 2</span>
        <div>Accordion Panel 2</div>
        <fui-icon slot="end" name="apps" label="apps"></fui-icon>
      </fui-accordion-item>
      <fui-accordion-item>
        <span slot="heading">Accordion Header 3</span>
        <div>Accordion Panel 3</div>
        <fui-icon slot="start" name="apps" label="apps"></fui-icon>
        <fui-icon slot="end" name="apps" label="apps"></fui-icon>
      </fui-accordion-item>
    </fui-accordion>
    <h3>Size medium</h3>
    <fui-accordion size="medium">
      <fui-accordion-item>
        <span slot="heading">Accordion Header 1</span>
        <div>Accordion Panel 1</div>
        <fui-icon slot="start" name="apps" label="apps"></fui-icon>
      </fui-accordion-item>
      <fui-accordion-item>
        <span slot="heading">Accordion Header 2</span>
        <div>Accordion Panel 2</div>
        <fui-icon slot="end" name="apps" label="apps"></fui-icon>
      </fui-accordion-item>
      <fui-accordion-item>
        <span slot="heading">Accordion Header 3</span>
        <div>Accordion Panel 3</div>
        <fui-icon slot="start" name="apps" label="apps"></fui-icon>
        <fui-icon slot="end" name="apps" label="apps"></fui-icon>
      </fui-accordion-item>
    </fui-accordion>
    <h3>Size large</h3>
    <fui-accordion size="large">
      <fui-accordion-item>
        <span slot="heading">Accordion Header 1</span>
        <div>Accordion Panel 1</div>
        <fui-icon slot="start" name="apps" label="apps"></fui-icon>
      </fui-accordion-item>
      <fui-accordion-item>
        <span slot="heading">Accordion Header 2</span>
        <div>Accordion Panel 2</div>
        <fui-icon slot="end" name="apps" label="apps"></fui-icon>
      </fui-accordion-item>
      <fui-accordion-item>
        <span slot="heading">Accordion Header 3</span>
        <div>Accordion Panel 3</div>
        <fui-icon slot="start" name="apps" label="apps"></fui-icon>
        <fui-icon slot="end" name="apps" label="apps"></fui-icon>
      </fui-accordion-item>
    </fui-accordion>
  `,
};
