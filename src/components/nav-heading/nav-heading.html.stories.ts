// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { StoryObj } from '@storybook/web-components-vite';
import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import './index.js';
import type { FluentNavHeading } from './index.js';

const { args, argTypes, events, template } = getStorybookHelpers('fui-nav-heading');

export default {
  title: 'Components/Nav Heading',
  component: 'fui-nav-heading',
  args,
  argTypes,
  parameters: {
    actions: {
      handles: events,
    },
  },
};

type Story = StoryObj<FluentNavHeading & typeof args>;

export const Default: Story = {
  render: args => template(args),
  args: {
    'default-slot': 'Nav Heading',
  },
};
