// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import React from 'react';
import { Meta, StoryObj } from '@storybook/react-vite';
import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import { FluentAccordionItem } from '../../../react/index.js';

const { args, reactArgTypes, events } = getStorybookHelpers('fui-accordion-item');

const meta: Meta<typeof FluentAccordionItem> = {
  title: 'Components/Accordion Item',
  component: FluentAccordionItem,
  args,
  argTypes: reactArgTypes,
  parameters: {
    actions: {
      handles: events,
    },
  },
};

export default meta;

type Story = StoryObj<typeof FluentAccordionItem | typeof args>;

export const Default: Story = {
  render: () => (
    <FluentAccordionItem>
      <span slot="heading">Accordion Item</span>
      <p>This is the content of the accordion item</p>
    </FluentAccordionItem>
  ),
};

export const DefaultOpen: Story = {
  render: () => (
    <FluentAccordionItem open>
      <span slot="heading">Accordion Item</span>
      <p>This is the content of the accordion item</p>
    </FluentAccordionItem>
  ),
};
