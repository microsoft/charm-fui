// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import React from 'react';
import { Meta, StoryObj } from '@storybook/react-vite';
import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import { FluentButton, FluentDialog, FluentIcon } from '../../../react/index.js';

const { args, reactArgTypes, events } = getStorybookHelpers('fui-dialog');

const meta: Meta<typeof FluentDialog> = {
  title: 'Components/Dialog',
  component: FluentDialog,
  args,
  argTypes: reactArgTypes,
  parameters: {
    actions: {
      handles: events,
    },
  },
};

export default meta;

type Story = StoryObj<typeof FluentDialog | typeof args>;

export const Default: Story = {
  render: args => {
    return (
      <div>
        <FluentDialog {...args} id="default-dialog">
          <span slot="heading">Dialog title</span>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam exercitationem cumque repellendus eaque est
          dolor eius expedita nulla ullam? Tenetur reprehenderit aut voluptatum impedit voluptates in natus iure cumque
          eaque?
          <FluentButton slot="footer" appearance="outline" hides="default-dialog">
            Close
          </FluentButton>
          <FluentButton slot="footer" appearance="primary">
            Do Something
          </FluentButton>
        </FluentDialog>
        <FluentButton appearance="outline" shows="default-dialog">
          Open Dialog
        </FluentButton>
      </div>
    );
  },
};

export const TrapFocus: Story = {
  render: args => (
    <div>
      <FluentDialog {...args} id="trap-focus-dialog">
        <span slot="heading">Focus trap example</span>
        Dialog content
        <FluentButton slot="actions">Back</FluentButton>
        <FluentButton slot="footer" hides="trap-focus-dialog">
          Cancel
        </FluentButton>
        <FluentButton slot="footer" appearance="primary">
          Save
        </FluentButton>
      </FluentDialog>
      <FluentButton appearance="outline" shows="trap-focus-dialog">
        Open dialog
      </FluentButton>
    </div>
  ),
  args: {
    trapFocus: true,
  },
};

export const Scroll: Story = {
  render: args => {
    return (
      <div>
        <FluentDialog {...args} id="scroll-dialog">
          <span slot="heading">Dialog title</span>
          <div style={{ maxHeight: '300px', height: 'fit-content', marginBlockEnd: '18px' }}>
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

          <FluentButton slot="footer" appearance="outline" hides="scroll-dialog">
            Close
          </FluentButton>
          <FluentButton slot="footer" appearance="primary">
            Do Something
          </FluentButton>
        </FluentDialog>
        <FluentButton appearance="outline" shows="scroll-dialog">
          Open Dialog
        </FluentButton>
      </div>
    );
  },
};

export const Position: Story = {
  render: args => {
    return (
      <div>
        <FluentDialog {...args} position="end" id="position-dialog">
          <span slot="heading">Drawer title</span>
          <p>Drawer Content</p>
        </FluentDialog>
        <FluentButton appearance="outline" shows="position-dialog">
          Open drawer
        </FluentButton>
      </div>
    );
  },
};

export const Size: Story = {
  render: args => {
    return (
      <div>
        <FluentDialog {...args} size="large" position="end" id="size-dialog">
          <span slot="heading">Drawer title</span>
          <p>Drawer Content</p>
        </FluentDialog>
        <FluentButton appearance="outline" shows="size-dialog">
          Open drawer
        </FluentButton>
      </div>
    );
  },
};

export const Actions: Story = {
  render: args => {
    return (
      <div>
        <FluentDialog {...args} position="end" id="actions-dialog">
          <span slot="heading">Drawer title</span>
          <FluentButton slot="actions" className="action-button" appearance="subtle">
            <FluentIcon name="warning-shield" className="action-icon"></FluentIcon>
          </FluentButton>
          <p>
            Lorem ipsum dolor sit amet consectetur, adipisicing elit. Doloribus nam aut amet similique, iure vel
            voluptates cum cumque repellendus perferendis maiores officia unde in? Autem neque sequi maiores eum omnis.
          </p>
          <p>
            Lorem ipsum dolor sit amet consectetur, adipisicing elit. Doloribus nam aut amet similique, iure vel
            voluptates cum cumque repellendus perferendis maiores officia unde in? Autem neque sequi maiores eum omnis.
          </p>
          <p>
            Lorem ipsum dolor sit amet consectetur, adipisicing elit. Doloribus nam aut amet similique, iure vel
            voluptates cum cumque repellendus perferendis maiores officia unde in? Autem neque sequi maiores eum omnis.
          </p>
          <p>
            Lorem ipsum dolor sit amet consectetur, adipisicing elit. Doloribus nam aut amet similique, iure vel
            voluptates cum cumque repellendus perferendis maiores officia unde in? Autem neque sequi maiores eum omnis.
          </p>
          <p>
            Lorem ipsum dolor sit amet consectetur, adipisicing elit. Doloribus nam aut amet similique, iure vel
            voluptates cum cumque repellendus perferendis maiores officia unde in? Autem neque sequi maiores eum omnis.
          </p>
          <FluentButton slot="footer" hides="actions-dialog">
            Close
          </FluentButton>
          <FluentButton slot="footer" appearance="primary">
            Do Something
          </FluentButton>
          `
        </FluentDialog>
        <FluentButton appearance="outline" shows="actions-dialog">
          Open drawer
        </FluentButton>
        <style>
          {`
          .action-icon{
            width: 20px;
            height: 20px;
          }

          .action-button{
            --button-padding-x: 5px;
          }
        `}
        </style>
      </div>
    );
  },
};

export const Alert: Story = {
  render: args => {
    return (
      <div>
        <FluentDialog {...args} alert id="alert-dialog">
          <span slot="heading">Drawer title</span>
          <p>Drawer Content</p>
        </FluentDialog>
        <FluentButton appearance="outline" shows="alert-dialog">
          Open drawer
        </FluentButton>
      </div>
    );
  },
};
