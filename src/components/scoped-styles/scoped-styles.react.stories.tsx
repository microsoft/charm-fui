// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import React from 'react';
import { Meta, StoryObj } from '@storybook/react-vite';
import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import { FluentScopedStyles, FluentScopedStylesProps } from '../../../react/index.js';

const { args, reactArgTypes, events } = getStorybookHelpers('fui-scoped-styles');

const meta: Meta<typeof FluentScopedStyles> = {
  title: 'Components/Scoped Styles',
  component: FluentScopedStyles,
  args,
  argTypes: reactArgTypes,
  parameters: {
    actions: {
      handles: events,
    },
  },
};

export default meta;

type Story = StoryObj<typeof FluentScopedStyles | typeof args>;

export const Default: Story = {
  render: (args: React.JSX.IntrinsicAttributes & FluentScopedStylesProps) => (
    <FluentScopedStyles {...args}>{args['default-slot']}</FluentScopedStyles>
  ),
  args: {
    css: `
      :root {
        --custom-color: magenta;
      }
    `,
    'default-slot': <div style={{ background: 'var(--custom-color)' }}>Test</div>,
  },
};
