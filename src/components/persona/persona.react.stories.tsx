// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import React from 'react';
import { Meta, StoryObj } from '@storybook/react-vite';
import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import { FluentAvatar, FluentPersona } from '../../../react/index.js';

const { args, reactArgTypes, events } = getStorybookHelpers('fui-persona');

const meta: Meta<typeof FluentPersona> = {
  title: 'Components/Persona',
  component: FluentPersona,
  args,
  argTypes: reactArgTypes,
  parameters: {
    actions: {
      handles: events,
    },
  },
};

export default meta;

type Story = StoryObj<typeof FluentPersona | typeof args>;

export const Default: Story = {
  render: args => (
    <FluentPersona {...args}>
      <FluentAvatar image="https://res-1.cdn.office.net/files/fabric-cdn-prod_20230815.002/office-ui-fabric-react-assets/persona-male.png">
        <span slot="status-indicator" style={{ color: `${`var(--colorPaletteLightGreenForeground3)`}` }}>
          <svg
            fill="currentColor"
            aria-hidden="true"
            width="10"
            height="10"
            viewBox="0 0 10 10"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M5 10A5 5 0 1 0 5 0a5 5 0 0 0 0 10Zm2.1-5.9L4.85 6.35a.5.5 0 0 1-.7 0l-1-1a.5.5 0 0 1 .7-.7l.65.64 1.9-1.9a.5.5 0 0 1 .7.71Z"
              fill="currentColor"
            ></path>
          </svg>
        </span>
      </FluentAvatar>
      <span slot="primary">Jane Doe</span>
      <span slot="secondary">Software Engineer</span>
    </FluentPersona>
  ),
};
