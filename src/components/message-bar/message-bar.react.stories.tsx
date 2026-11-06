// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import React from 'react';
import { Meta, StoryObj } from '@storybook/react-vite';
import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import { FluentButton, FluentIcon, FluentMessageBar } from '../../../react/index.js';

const { reactArgs, reactArgTypes, events } = getStorybookHelpers('fui-message-bar');

const meta: Meta<typeof FluentMessageBar> = {
  title: 'Components/Message Bar',
  component: FluentMessageBar,
  args: reactArgs,
  argTypes: reactArgTypes,
  parameters: {
    actions: {
      handles: events,
    },
  },
};

export default meta;

type Story = StoryObj<typeof FluentMessageBar | typeof reactArgs>;

export const Default: Story = {
  render: () => (
    <FluentMessageBar heading="Descriptive title" dismissible open>
      Message providing information to the user with actionable insights.
      <FluentButton appearance="link" href="#">
        Link
      </FluentButton>
      <FluentIcon slot="icon" name="info-filled" label="info" />
      <FluentButton className="action" slot="action">
        Action
      </FluentButton>
      <FluentButton className="action" slot="action">
        Action
      </FluentButton>
    </FluentMessageBar>
  ),
};

export const Intent: Story = {
  render: () => (
    <div className="d-flex flex-column gap-lg">
      <FluentMessageBar heading="Intent info" intent="info" open>
        <FluentIcon slot="icon" name="info-filled" label="info" />
        Message providing information to the user with actionable insights.
        <FluentButton appearance="link" href="#">
          Link
        </FluentButton>
      </FluentMessageBar>
      <FluentMessageBar heading="Intent warning" intent="warning" open>
        <FluentIcon slot="icon" name="warning-filled" label="warning" />
        Message providing information to the user with actionable insights.
        <FluentButton appearance="link" href="#">
          Link
        </FluentButton>
      </FluentMessageBar>
      <FluentMessageBar heading="Intent error" intent="error" open>
        <FluentIcon slot="icon" name="dismiss-circle-filled" label="error" />
        Message providing information to the user with actionable insights.
        <FluentButton appearance="link" href="#">
          Link
        </FluentButton>
      </FluentMessageBar>
      <FluentMessageBar heading="Intent success" intent="success" open>
        <FluentIcon slot="icon" name="checkmark-circle-filled" label="success" />
        Message providing information to the user with actionable insights.
        <FluentButton appearance="link" href="#">
          Link
        </FluentButton>
      </FluentMessageBar>
    </div>
  ),
};

export const Shape: Story = {
  render: args => (
    <FluentMessageBar {...args} heading="Shape variation" shape="square" open>
      The message bar has rounded and square shape.
      <FluentIcon slot="icon" name="info-filled" label="info" />
    </FluentMessageBar>
  ),
};

export const Actions: Story = {
  render: args => (
    <FluentMessageBar {...args} heading="Descriptive title" open>
      Message providing information to the user with actionable insights.
      <FluentButton appearance="link" href="#">
        Link
      </FluentButton>
      <FluentIcon slot="icon" name="info-filled" label="info" />
      <FluentButton slot="action">Action</FluentButton>
      <FluentButton slot="action">Action</FluentButton>
    </FluentMessageBar>
  ),
};

export const Dismissible: Story = {
  render: args => (
    <div>
      <FluentButton appearance="primary" className="mb-md" shows="messageBar">
        Add message
      </FluentButton>
      <FluentMessageBar
        {...args}
        id="messageBar"
        heading="Descriptive title"
        dismissible
        open
        style={{ '--message-bar-transition': 'opacity 0.4s ease' } as React.CSSProperties}
      >
        <FluentIcon slot="icon" name="info-filled" label="info" />
        Message providing information to the user with actionable insights.
      </FluentMessageBar>
    </div>
  ),
};

export const Animation: Story = {
  render: args => (
    <div>
      <FluentButton id="btn" appearance="primary" className="mb-md" shows="mBar">
        Add message
      </FluentButton>
      <FluentMessageBar
        {...args}
        id="mBar"
        heading="Descriptive title"
        dismissible
        style={
          {
            '--message-bar-transition': 'opacity 0.4s ease, transform 0.3s ease',
            '--message-bar-translate-y-start': 'translateY(-20px)',
            '--message-bar-translate-y-end': 'translateY(0)',
          } as React.CSSProperties
        }
      >
        Message providing information to the user with actionable insights.
        <FluentButton slot="action">Action</FluentButton>
        <FluentButton slot="action">Action</FluentButton>
      </FluentMessageBar>
    </div>
  ),
};

export const Layout: Story = {
  render: args => (
    <FluentMessageBar {...args} heading="Descriptive title" open dismissible layout="multi">
      Message providing information to the user with actionable insights.
      <FluentIcon slot="icon" name="info-filled" label="info" />
      <FluentButton slot="action">Action</FluentButton>
    </FluentMessageBar>
  ),
};

export const LongContent: Story = {
  render: args => (
    <FluentMessageBar {...args} heading="Privacy Policy Update" open intent="info" dismissible>
      <FluentIcon slot="icon" name="info-filled" label="info" />
      Our privacy policy has been updated to comply with new regulations and to provide more transparency about how we
      collect, use, and share your information. Please take a moment to review the updated policy. Your continued use of
      our service after this date signifies your agreement to the updated terms. For more details, see our{' '}
      <FluentButton appearance="link" href="#" aria-label="Read our Privacy Policy">
        Privacy Policy
      </FluentButton>
      .
    </FluentMessageBar>
  ),
};
