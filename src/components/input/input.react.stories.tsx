// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import React from 'react';
import { Meta, StoryObj } from '@storybook/react-vite';
import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import { FluentInput } from '../../../react/index.js';
import { FluentButton } from '../../../react/index.js';

const { reactArgs, reactArgTypes, events } = getStorybookHelpers('fui-input');

console.log('reactArgs', reactArgs);
const meta: Meta<typeof FluentInput> = {
  title: 'Components/Input',
  component: FluentInput,
  args: reactArgs,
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
    background-color: var(--body-bg-color);
  }
  [input] {
    max-width: 300px;
    padding: 10px;
  }
`;

export default meta;

type Story = StoryObj<typeof FluentInput | typeof reactArgs>;

export const Default: Story = {
  render: args => (
    <>
      <style>{commonStyles}</style>
      <div className="container">
        <FluentInput {...args}>{args['default-slot']}</FluentInput>
      </div>
    </>
  ),
  args: {
    label: 'Sample input',
  },
};

export const Size: Story = {
  render: args => (
    <>
      <style>{commonStyles}</style>
      <div className="container">
        <FluentInput {...args}>{args['default-slot']}</FluentInput>
      </div>
    </>
  ),
  args: {
    label: 'Size input',
    size: 'small',
  },
};

export const Appearance: Story = {
  render: args => (
    <>
      <style>{commonStyles}</style>
      <div className="container">
        <FluentInput {...args}>{args['default-slot']}</FluentInput>
      </div>
    </>
  ),
  args: {
    label: 'Appearance input',
    appearance: 'filled-lighter',
  },
};

export const ContentBeforeOrAfter: Story = {
  render: () => (
    <>
      <style>{commonStyles}</style>
      <div className="container">
        <FluentInput label="Content Before">
          <FluentButton slot="end" appearance="subtle" icon-only>
            <svg
              fill="currentColor"
              aria-hidden="true"
              width="1em"
              height="1em"
              viewBox="0 0 20 20"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M4.5 4h1.59c.2.58.76 1 1.41 1h3c.65 0 1.2-.42 1.41-1h1.59c.28 0 .5.22.5.5v1a.5.5 0 0 0 1 0v-1c0-.83-.67-1.5-1.5-1.5h-1.59c-.2-.58-.76-1-1.41-1h-3c-.65 0-1.2.42-1.41 1H4.5C3.67 3 3 3.67 3 4.5v12c0 .83.67 1.5 1.5 1.5h3a.5.5 0 0 0 0-1h-3a.5.5 0 0 1-.5-.5v-12c0-.28.22-.5.5-.5Zm3 0a.5.5 0 0 1 0-1h3a.5.5 0 0 1 0 1h-3Zm3 3C9.67 7 9 7.67 9 8.5v8c0 .83.67 1.5 1.5 1.5h5c.83 0 1.5-.67 1.5-1.5v-8c0-.83-.67-1.5-1.5-1.5h-5ZM10 8.5c0-.28.22-.5.5-.5h5c.28 0 .5.22.5.5v8a.5.5 0 0 1-.5.5h-5a.5.5 0 0 1-.5-.5v-8Z"
                fill="currentColor"
              ></path>
            </svg>
          </FluentButton>
        </FluentInput>
        <br />
        <FluentInput label="Content After">
          <span slot="end">
            <svg
              fill="currentColor"
              aria-hidden="true"
              width="1em"
              height="1em"
              viewBox="0 0 20 20"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M4.5 4h1.59c.2.58.76 1 1.41 1h3c.65 0 1.2-.42 1.41-1h1.59c.28 0 .5.22.5.5v1a.5.5 0 0 0 1 0v-1c0-.83-.67-1.5-1.5-1.5h-1.59c-.2-.58-.76-1-1.41-1h-3c-.65 0-1.2.42-1.41 1H4.5C3.67 3 3 3.67 3 4.5v12c0 .83.67 1.5 1.5 1.5h3a.5.5 0 0 0 0-1h-3a.5.5 0 0 1-.5-.5v-12c0-.28.22-.5.5-.5Zm3 0a.5.5 0 0 1 0-1h3a.5.5 0 0 1 0 1h-3Zm3 3C9.67 7 9 7.67 9 8.5v8c0 .83.67 1.5 1.5 1.5h5c.83 0 1.5-.67 1.5-1.5v-8c0-.83-.67-1.5-1.5-1.5h-5ZM10 8.5c0-.28.22-.5.5-.5h5c.28 0 .5.22.5.5v8a.5.5 0 0 1-.5.5h-5a.5.5 0 0 1-.5-.5v-8Z"
                fill="currentColor"
              ></path>
            </svg>
          </span>
        </FluentInput>
        <br />
        <FluentInput label="Amount to pay">
          <span slot="start">
            <svg
              fill="currentColor"
              aria-hidden="true"
              width="1em"
              height="1em"
              viewBox="0 0 20 20"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M4.5 4h1.59c.2.58.76 1 1.41 1h3c.65 0 1.2-.42 1.41-1h1.59c.28 0 .5.22.5.5v1a.5.5 0 0 0 1 0v-1c0-.83-.67-1.5-1.5-1.5h-1.59c-.2-.58-.76-1-1.41-1h-3c-.65 0-1.2.42-1.41 1H4.5C3.67 3 3 3.67 3 4.5v12c0 .83.67 1.5 1.5 1.5h3a.5.5 0 0 0 0-1h-3a.5.5 0 0 1-.5-.5v-12c0-.28.22-.5.5-.5Zm3 0a.5.5 0 0 1 0-1h3a.5.5 0 0 1 0 1h-3Zm3 3C9.67 7 9 7.67 9 8.5v8c0 .83.67 1.5 1.5 1.5h5c.83 0 1.5-.67 1.5-1.5v-8c0-.83-.67-1.5-1.5-1.5h-5ZM10 8.5c0-.28.22-.5.5-.5h5c.28 0 .5.22.5.5v8a.5.5 0 0 1-.5.5h-5a.5.5 0 0 1-.5-.5v-8Z"
                fill="currentColor"
              ></path>
            </svg>
          </span>
          <span slot="end">.00</span>
        </FluentInput>
      </div>
    </>
  ),
};

export const Disabled: Story = {
  render: args => (
    <>
      <style>{commonStyles}</style>
      <div className="container">
        <FluentInput {...args}>{args['default-slot']}</FluentInput>
      </div>
    </>
  ),
  args: {
    label: 'Disabled input',
    disabled: true,
    value: 'disabled value',
  },
};

export const Placeholder: Story = {
  render: args => (
    <>
      <style>{commonStyles}</style>
      <div className="container">
        <FluentInput {...args}>{args['default-slot']}</FluentInput>
      </div>
    </>
  ),
  args: {
    label: 'Input with a placeholder',
    placeholder: 'This is a placeholder',
  },
};

export const Type: Story = {
  render: args => (
    <>
      <style>{commonStyles}</style>
      <div className="container">
        <FluentInput {...args}>{args['default-slot']}</FluentInput>
      </div>
    </>
  ),
  args: {
    label: 'Input type',
    type: 'email',
  },
};

export const Inline: Story = {
  render: args => (
    <>
      <style>
        {`
          .example {
            display: flex;
            align-items: center;
            gap: var(--spacing-sm);
          }
          [input] {
            display: flex;
          }
          ${commonStyles}
        `}
      </style>
      <div className="container">
        <div className="example">
          This is a paragraph with <FluentInput {...args}>{args['default-slot']}</FluentInput>
          sentences....
        </div>
      </div>
    </>
  ),
  args: {
    'hide-label': true,
  },
};
