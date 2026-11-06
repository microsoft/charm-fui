// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { StoryObj } from '@storybook/web-components-vite';
import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import { html } from 'lit';
import './index.js';
import '../button/index.js';
import type { FluentDialog } from './index.js';

const { args, argTypes, events, template } = getStorybookHelpers('fui-dialog');

export default {
  title: 'Components/Dialog',
  component: 'fui-dialog',
  args,
  argTypes,
  parameters: {
    actions: {
      handles: events,
    },
  },
};

type Story = StoryObj<FluentDialog & typeof args>;

export const Default: Story = {
  render: args =>
    html`${template(
        args,
        html`<span slot="heading">Dialog title</span>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam exercitationem cumque repellendus eaque est
          dolor eius expedita nulla ullam? Tenetur reprehenderit aut voluptatum impedit voluptates in natus iure cumque
          eaque?

          <fui-button hides="default-dialog" slot="footer">Close</fui-button>
          <fui-button appearance="primary" slot="footer">Do Something</fui-button> `
      )} <fui-button appearance="outline" shows="default-dialog">Open dialog</fui-button>`,
  args: {
    id: 'default-dialog',
  },
};

export const TrapFocus: Story = {
  render: args =>
    html`${template(
        args,
        html`<span slot="heading">Focus trap example</span>
          Dialog content
          <fui-button slot="actions">Back</fui-button>
          <fui-button slot="footer" hides="trap-focus-dialog">Cancel</fui-button>
          <fui-button slot="footer" appearance="primary">Save</fui-button>`
      )} <fui-button appearance="outline" shows="trap-focus-dialog">Open dialog</fui-button>`,
  args: {
    id: 'trap-focus-dialog',
    'trap-focus': true,
  },
};

export const Scroll: Story = {
  render: args =>
    html` ${template(
        args,
        html`<span slot="heading">Dialog title</span>
          <div>
            <p>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam exercitationem cumque repellendus eaque
              est dolor eius expedita nulla ullam? Tenetur reprehenderit aut voluptatum impedit voluptates in natus iure
              cumque eaque?
            </p>
            <p>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam exercitationem cumque repellendus eaque
              est dolor eius expedita nulla ullam? Tenetur reprehenderit aut voluptatum impedit voluptates in natus iure
              cumque eaque?
            </p>
            <p>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam exercitationem cumque repellendus eaque
              est dolor eius expedita nulla ullam? Tenetur reprehenderit aut voluptatum impedit voluptates in natus iure
              cumque eaque?
            </p>
            <p>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam exercitationem cumque repellendus eaque
              est dolor eius expedita nulla ullam? Tenetur reprehenderit aut voluptatum impedit voluptates in natus iure
              cumque eaque?
            </p>
            <p>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam exercitationem cumque repellendus eaque
              est dolor eius expedita nulla ullam? Tenetur reprehenderit aut voluptatum impedit voluptates in natus iure
              cumque eaque?
            </p>
            <p>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam exercitationem cumque repellendus eaque
              est dolor eius expedita nulla ullam? Tenetur reprehenderit aut voluptatum impedit voluptates in natus iure
              cumque eaque?
            </p>
            <p>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam exercitationem cumque repellendus eaque
              est dolor eius expedita nulla ullam? Tenetur reprehenderit aut voluptatum impedit voluptates in natus iure
              cumque eaque?
            </p>
            <p>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam exercitationem cumque repellendus eaque
              est dolor eius expedita nulla ullam? Tenetur reprehenderit aut voluptatum impedit voluptates in natus iure
              cumque eaque?
            </p>
            <p>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam exercitationem cumque repellendus eaque
              est dolor eius expedita nulla ullam? Tenetur reprehenderit aut voluptatum impedit voluptates in natus iure
              cumque eaque?
            </p>
          </div>

          <fui-button id="closeBtn" slot="footer" hides="scroll-dialog">Close</fui-button>
          <fui-button appearance="primary" slot="footer">Do Something</fui-button> `
      )}
      <fui-button appearance="outline" shows="scroll-dialog">Open dialog</fui-button>
      <style></style>`,
  args: {
    id: 'scroll-dialog',
  },
};

export const Position: Story = {
  render: args =>
    html` ${template(
        args,
        html`
          <span slot="heading">Drawer title</span>
          <p>Drawer Content</p>
        `
      )}
      <fui-button appearance="outline" shows="position-dialog">Open drawer</fui-button>
      <style></style>`,
  args: {
    position: 'end',
    id: 'position-dialog',
  },
};

export const Size: Story = {
  render: args =>
    html` ${template(
        args,
        html`
          <span slot="heading">Drawer title</span>
          <p>Drawer Content</p>
        `
      )}
      <fui-button appearance="outline" shows="size-dialog">Open drawer</fui-button>
      <style></style>`,
  args: {
    position: 'end',
    size: 'large',
    id: 'size-dialog',
  },
};

export const Actions: Story = {
  render: args =>
    html` ${template(
        args,
        html`
          <span slot="heading">Drawer title</span>
          <fui-button slot="actions" appearance="subtle" class="action-button">
            <fui-icon class="action-icon" name="warning-shield"></fui-icon
          ></fui-button>

          <p>
            Lorem ipsum dolor sit amet consectetur, adipisicing elit. Doloribus nam aut amet similique, iure vel
            voluptates cum cumque repellendus perferendis maiores officia unde in? Autem neque sequi maiores eum omnis.
          </p>
          <p>
            Lorem ipsum, dolor sit amet consectetur adipisicing elit. Perspiciatis ipsam explicabo tempora ipsum saepe
            nam. Eum aliquid aperiam, laborum labore excepturi nisi odio deserunt facilis error. Mollitia dolor quidem
            a.
          </p>
          <p>
            Lorem ipsum, dolor sit amet consectetur adipisicing elit. Eius soluta ea repellendus voluptatum provident ad
            aut unde accusantium sed. Officia qui praesentium repudiandae maxime molestias, non mollitia animi
            laboriosam quis.
          </p>
          <p>
            Lorem, ipsum dolor sit amet consectetur adipisicing elit. Inventore, architecto eligendi earum dolor
            voluptas hic minima nihil porro odio suscipit quaerat accusantium, aperiam, neque beatae ipsa explicabo
            consequatur
          </p>

          <fui-button hides="actions-dialog" slot="footer">Close</fui-button>
          <fui-button slot="footer">Do Something</fui-button>
        `
      )}

      <fui-button appearance="outline" shows="actions-dialog">Open drawer</fui-button>
      <style>
        .action-icon {
          width: 20px;
          height: 20px;
        }

        .action-button {
          --button-padding-x: 5px;
        }
      </style>`,
  args: {
    position: 'end',
    id: 'actions-dialog',
  },
};

export const Alert: Story = {
  render: args =>
    html`${template(
        args,
        html`<span slot="heading">dialog heading</span>
          dialog content `
      )} <fui-button shows="alert-dialog">open dialog</fui-button>`,
  args: {
    alert: true,
    id: 'alert-dialog',
  },
};
