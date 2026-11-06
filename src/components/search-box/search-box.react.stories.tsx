// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import React from 'react';
import { Meta, StoryObj } from '@storybook/react-vite';
import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import { FluentButton, FluentIcon, FluentSearchBox } from '../../../react/index.js';

const { args, reactArgTypes, events } = getStorybookHelpers('fui-search-box');

const meta: Meta<typeof FluentSearchBox> = {
  title: 'Components/Search Box',
  component: FluentSearchBox,
  args,
  argTypes: reactArgTypes,
  parameters: {
    actions: {
      handles: events,
    },
  },
};

const commonStyles = `
  .container {
    display: flex;
    flex-direction: column;
    gap: 1rem;
    padding: 48px 24px;
    background-color: rgb(250, 250, 250);
  }
  fui-search-box {
    max-width: 468px;
    padding: 10px;
  }
`;

export default meta;

type Story = StoryObj<typeof FluentSearchBox | typeof args>;

export const Default: Story = {
  render: args => (
    <>
      <style>{commonStyles}</style>
      <div className="container">
        <FluentSearchBox {...args}>{args['default-slot']}</FluentSearchBox>
      </div>
    </>
  ),
  args: {
    label: 'Sample SearchBox',
  },
};

export const Appearance: Story = {
  render: args => (
    <>
      <style>{commonStyles}</style>
      <div className="container">
        <FluentSearchBox {...args}>{args['default-slot']}</FluentSearchBox>
      </div>
    </>
  ),
  args: {
    label: 'SearchBox Appearance',
    appearance: 'outline',
  },
};

export const ContentBeforeOrAfter: Story = {
  render: args => (
    <>
      <style>{commonStyles}</style>
      <div className="container">
        <FluentSearchBox {...args} label="Search by voice">
          <FluentIcon slot="start" name="person" />
          <FluentButton slot="end" appearance="subtle" iconOnly>
            <FluentIcon name="mic" />
          </FluentButton>
        </FluentSearchBox>
      </div>
    </>
  ),
};

export const Disabled: Story = {
  render: args => (
    <>
      <style>{commonStyles}</style>
      <div className="container">
        <FluentSearchBox {...args}>{args['default-slot']}</FluentSearchBox>
      </div>
    </>
  ),
  args: {
    label: 'Disabled SearchBox',
    disabled: true,
  },
};

export const Placeholder: Story = {
  render: args => (
    <>
      <style>{commonStyles}</style>
      <div className="container">
        <FluentSearchBox {...args}>{args['default-slot']}</FluentSearchBox>
      </div>
    </>
  ),
  args: {
    label: 'SearchBox with a placeholder',
    placeholder: 'This is a placeholder',
  },
};

export const Size: Story = {
  render: args => (
    <>
      <style>{commonStyles}</style>
      <div className="container">
        <FluentSearchBox {...args}>{args['default-slot']}</FluentSearchBox>
      </div>
    </>
  ),
  args: {
    label: 'SearchBox Size',
    size: 'small',
  },
};

export const Controlled: Story = {
  render: args => (
    <>
      <style>{commonStyles}</style>
      <div className="container">
        <FluentSearchBox {...args}>{args['default-slot']}</FluentSearchBox>
      </div>
    </>
  ),
  args: {
    label: 'Controlled SearchBox',
    value: 'initial value',
  },
};
