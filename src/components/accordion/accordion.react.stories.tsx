// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import React from 'react';
import { Meta, StoryObj } from '@storybook/react-vite';
import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import { FluentAccordion, FluentAccordionItem, FluentIcon } from '../../../react/index.js';

const { reactArgs, reactArgTypes, events } = getStorybookHelpers('fui-accordion');

const meta: Meta<typeof FluentAccordion> = {
  title: 'Components/Accordion',
  component: FluentAccordion,
  args: reactArgs,
  argTypes: reactArgTypes,
  parameters: {
    actions: {
      handles: events,
    },
  },
};

export default meta;

type Story = StoryObj<typeof FluentAccordion | typeof reactArgs>;

export const Default: Story = {
  render: args => (
    <FluentAccordion {...args}>
      <FluentAccordionItem>
        <span slot="heading">Accordion Header 1</span>First Item Content
      </FluentAccordionItem>
      <FluentAccordionItem>
        <span slot="heading">Accordion Header 2</span>Second Item Content
      </FluentAccordionItem>
      <FluentAccordionItem>
        <span slot="heading">Accordion Header 3</span>Third Item Content
      </FluentAccordionItem>
    </FluentAccordion>
  ),
};

export const DefaultOpen: Story = {
  render: args => (
    <FluentAccordion {...args}>
      <FluentAccordionItem>
        <span slot="heading">Accordion Header 1</span>First Item Content
      </FluentAccordionItem>
      <FluentAccordionItem open>
        <span slot="heading">Accordion Header 2</span>Second Item Content
      </FluentAccordionItem>
      <FluentAccordionItem>
        <span slot="heading">Accordion Header 3</span>Third Item Content
      </FluentAccordionItem>
    </FluentAccordion>
  ),
};

export const Collapsible: Story = {
  render: args => (
    <FluentAccordion {...args}>
      <FluentAccordionItem>
        <span slot="heading">Accordion Header 1</span>First Item Content
      </FluentAccordionItem>
      <FluentAccordionItem>
        <span slot="heading">Accordion Header 2</span>Second Item Content
      </FluentAccordionItem>
      <FluentAccordionItem>
        <span slot="heading">Accordion Header 3</span>Third Item Content
      </FluentAccordionItem>
    </FluentAccordion>
  ),
  args: {
    collapsible: true,
  },
};

export const Multiple: Story = {
  render: args => (
    <FluentAccordion {...args}>
      <FluentAccordionItem>
        <span slot="heading">Accordion Header 1</span>First Item Content
      </FluentAccordionItem>
      <FluentAccordionItem>
        <span slot="heading">Accordion Header 2</span>Second Item Content
      </FluentAccordionItem>
      <FluentAccordionItem>
        <span slot="heading">Accordion Header 3</span>Third Item Content
      </FluentAccordionItem>
    </FluentAccordion>
  ),
  args: {
    'expand-mode': 'multiple',
  },
};

export const Navigation: Story = {
  render: args => (
    <FluentAccordion {...args}>
      <FluentAccordionItem>
        <span slot="heading">Accordion Header 1</span>First Item Content
      </FluentAccordionItem>
      <FluentAccordionItem>
        <span slot="heading">Accordion Header 2</span>Second Item Content
      </FluentAccordionItem>
      <FluentAccordionItem>
        <span slot="heading">Accordion Header 3</span>Third Item Content
      </FluentAccordionItem>
    </FluentAccordion>
  ),
  args: {
    navigation: 'linear',
  },
};

export const DefaultOpenItems: Story = {
  render: args => (
    <FluentAccordion {...args}>
      <FluentAccordionItem>
        <span slot="heading">Accordion Header 1</span>First Item Content
      </FluentAccordionItem>
      <FluentAccordionItem expanded>
        <span slot="heading">Accordion Header 2</span>Second Item Content
      </FluentAccordionItem>
      <FluentAccordionItem>
        <span slot="heading">Accordion Header 3</span>Third Item Content
      </FluentAccordionItem>
    </FluentAccordion>
  ),
};

export const Size: Story = {
  render: args => (
    <>
      <h3>Size small</h3>
      <FluentAccordion {...args} size="small">
        <FluentAccordionItem>
          <span slot="heading">Accordion Header 1</span>First Item Content
        </FluentAccordionItem>
        <FluentAccordionItem>
          <span slot="heading">Accordion Header 2</span>Second Item Content
        </FluentAccordionItem>
        <FluentAccordionItem>
          <span slot="heading">Accordion Header 3</span>Third Item Content
        </FluentAccordionItem>
      </FluentAccordion>
      <h3>Size medium</h3>
      <FluentAccordion {...args} size="medium">
        <FluentAccordionItem>
          <span slot="heading">Accordion Header 1</span>First Item Content
        </FluentAccordionItem>
        <FluentAccordionItem>
          <span slot="heading">Accordion Header 2</span>Second Item Content
        </FluentAccordionItem>
        <FluentAccordionItem>
          <span slot="heading">Accordion Header 3</span>Third Item Content
        </FluentAccordionItem>
      </FluentAccordion>
      <h3>Size large</h3>
      <FluentAccordion {...args} size="large">
        <FluentAccordionItem>
          <span slot="heading">Accordion Header 1</span>First Item Content
        </FluentAccordionItem>
        <FluentAccordionItem>
          <span slot="heading">Accordion Header 2</span>Second Item Content
        </FluentAccordionItem>
        <FluentAccordionItem>
          <span slot="heading">Accordion Header 3</span>Third Item Content
        </FluentAccordionItem>
      </FluentAccordion>
    </>
  ),
};

export const HeadingLevels: Story = {
  render: args => (
    <FluentAccordion {...args}>
      <FluentAccordionItem heading-level="1">
        <span slot="heading">Accordion Header 1</span>First Item Content
      </FluentAccordionItem>
      <FluentAccordionItem heading-level="2">
        <span slot="heading">Accordion Header 2</span>Second Item Content
      </FluentAccordionItem>
      <FluentAccordionItem heading-level="3">
        <span slot="heading">Accordion Header 3</span>Third Item Content
      </FluentAccordionItem>
      <FluentAccordionItem heading-level="4">
        <span slot="heading">Accordion Header 4</span>Fourth Item Content
      </FluentAccordionItem>
    </FluentAccordion>
  ),
};

export const Disabled: Story = {
  render: args => (
    <FluentAccordion {...args}>
      <FluentAccordionItem disabled>
        <span slot="heading">Accordion Header 1</span>First Item Content
      </FluentAccordionItem>
      <FluentAccordionItem disabled>
        <span slot="heading">Accordion Header 2</span>Second Item Content
      </FluentAccordionItem>
      <FluentAccordionItem disabled>
        <span slot="heading">Accordion Header 3</span>Third Item Content
      </FluentAccordionItem>
      <FluentAccordionItem disabled>
        <span slot="heading">Accordion Header 4</span>Fourth Item Content
      </FluentAccordionItem>
    </FluentAccordion>
  ),
};

export const ExpandIcon: Story = {
  render: args => (
    <FluentAccordion {...args}>
      <FluentAccordionItem>
        <span slot="heading">Accordion Header 1</span>
        <div>Accordion Panel 1</div>
        <FluentIcon slot="expand-icon" name="add"></FluentIcon>
        <FluentIcon slot="collapse-icon" name="subtract"></FluentIcon>
      </FluentAccordionItem>
    </FluentAccordion>
  ),
};

export const ExpandIconPosition: Story = {
  render: args => (
    <FluentAccordion {...args}>
      <FluentAccordionItem expand-icon-position="end">
        <span slot="heading">Accordion Header 1</span>
        <div>Accordion Panel 1</div>
      </FluentAccordionItem>
    </FluentAccordion>
  ),
};

export const WithIcon: Story = {
  render: args => (
    <FluentAccordion {...args}>
      <FluentAccordionItem>
        <span slot="heading">Accordion Header 1</span>
        <div>Accordion Panel 1</div>
        <FluentIcon name="rocket"></FluentIcon>
      </FluentAccordionItem>
      <FluentAccordionItem>
        <span slot="heading">Accordion Header 2</span>
        <div>Accordion Panel 2</div>
        <FluentIcon name="rocket" slot="end"></FluentIcon>
      </FluentAccordionItem>
    </FluentAccordion>
  ),
};
