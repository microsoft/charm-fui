// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import React from 'react';
import { Meta, StoryObj } from '@storybook/react-vite';
import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import {
  FluentAvatar,
  FluentBadge,
  FluentCheckbox,
  FluentButton,
  FluentCard,
  FluentPersona,
  FluentIcon,
} from '../../../react/index.js';

const { args, reactArgTypes, events } = getStorybookHelpers('fui-card');

const meta: Meta<typeof FluentCard> = {
  title: 'Components/Card',
  component: FluentCard,
  args,
  argTypes: reactArgTypes,
  parameters: {
    actions: {
      handles: events,
    },
  },
};

export default meta;

type Story = StoryObj<typeof FluentCard | typeof args>;

export const Default: Story = {
  render: args => (
    <FluentCard {...args}>
      <div slot="media-start">
        <FluentPersona>
          <span slot="primary">
            <b>Kevin Sturgis</b> mentioned you
          </span>
          <span slot="secondary">5h ago · About us - Overview</span>
          <FluentAvatar
            {...args}
            name="Lydia Bauer"
            image="https://res-1.cdn.office.net/files/fabric-cdn-prod_20230815.002/office-ui-fabric-react-assets/persona-male.png"
          ></FluentAvatar>
        </FluentPersona>
      </div>
      <img
        slot="media"
        style={{ margin: '0 -12px' }}
        src="https://raw.githubusercontent.com/microsoft/fluentui/master/packages/react-components/react-card/stories/src/assets/doc_template.png"
        alt="About Us Chapter 1"
      />
      <div slot="footer" className="d-flex align-center gap-md">
        <FluentButton>
          <FluentIcon slot="start" {...args} name="send" label="reply" />
          Reply
        </FluentButton>
        <FluentButton>
          <FluentIcon slot="start" {...args} name="rocket" label="share" />
          Share
        </FluentButton>
      </div>
    </FluentCard>
  ),
};

export const Size: Story = {
  render: args => (
    <>
      <style>
        {`
          fui-card {
            width: 300px;
          }
        `}
      </style>
      <FluentCard {...args} size="small">
        <div slot="media" className="d-flex align-center gap-sm">
          <img
            className="br-md"
            width="32"
            height="32"
            src="data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%3E%3Crect%20width%3D%2224%22%20height%3D%2224%22%20rx%3D%224%22%20fill%3D%22%23334155%22%2F%3E%3Ccircle%20cx%3D%2212%22%20cy%3D%229%22%20r%3D%224%22%20fill%3D%22%23fff%22%2F%3E%3Cpath%20d%3D%22M6%2018h12%22%20stroke%3D%22%23fff%22%20stroke-width%3D%222%22%2F%3E%3C%2Fsvg%3E"
            alt="Application one logo"
          />
          <img
            className="br-md"
            width="32"
            height="32"
            src="data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%3E%3Crect%20width%3D%2224%22%20height%3D%2224%22%20rx%3D%224%22%20fill%3D%22%2364748b%22%2F%3E%3Cpath%20d%3D%22M6%206h12v12H6z%22%20fill%3D%22none%22%20stroke%3D%22%23fff%22%20stroke-width%3D%222%22%2F%3E%3C%2Fsvg%3E"
            alt="Application two logo"
          />
        </div>
        <div slot="heading">Notify the team when a document is uploaded</div>
        <div slot="subheading">By Example Developer</div>
        <div slot="footer" className="d-flex align-center space-between">
          <div>Automated</div>
          <div>3290</div>
        </div>
      </FluentCard>
    </>
  ),
};

export const Appearance: Story = {
  render: args => (
    <>
      <style>
        {`
          fui-card {
            width: 360px;
          }
      `}
      </style>
      <FluentCard {...args} appearance="filled">
        <div slot="media-start">
          <div className="d-flex align-center space-between">
            <div className="d-flex align-center">
              <img
                className="br-md me-md"
                width="44"
                height="44"
                src="data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2024%2024%22%3E%3Crect%20width%3D%2224%22%20height%3D%2224%22%20rx%3D%224%22%20fill%3D%22%23475569%22%2F%3E%3Cpath%20d%3D%22m12%205%207%2012H5z%22%20fill%3D%22%23fff%22%2F%3E%3C%2Fsvg%3E"
                alt="About us Chapter 1"
              />
              <div>
                <div className="font-base300 font-semi-bold">App Name</div>
                <div className="font-base200 fg-neutral-38">Developer</div>
              </div>
            </div>
            <FluentButton appearance="transparent">
              <FluentIcon slot="start" {...args} name="more-horizontal" label="more" />
            </FluentButton>
          </div>
        </div>
        <div>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Perferendis animi quis, accusamus neque ut eaque.
        </div>
      </FluentCard>
    </>
  ),
};

export const Templates: Story = {
  render: args => (
    <>
      <style>
        {`
          fui-card {
            width: 280px;
          }
        `}
      </style>
      <FluentCard {...args}>
        <div slot="media">
          <FluentBadge shape="rounded" appearance="tint" color="danger">
            Red
          </FluentBadge>
          <FluentBadge shape="rounded" appearance="tint" color="success">
            Green
          </FluentBadge>
          <FluentBadge shape="rounded" appearance="tint" color="brand">
            Blue
          </FluentBadge>
        </div>
        <div>
          <FluentCheckbox>
            <div className="fg-neutral-0 mb-xs font-base300 font-semi-bold">Task title</div>
            <div className="font-base200 fg-neutral-2">
              Donut chocolate bar oat cake. Dragée tiramisu lollipop bear claw. Marshmallow pastry jujubes toffee sugar
              plum.
            </div>
          </FluentCheckbox>
        </div>
        <div>
          <FluentCheckbox>
            <div className="fg-neutral-0 mb-xs font-base300 font-semi-bold">Task title</div>
            <div className="font-base200 fg-neutral-2">
              Donut chocolate bar oat cake. Dragée tiramisu lollipop bear claw. Marshmallow pastry jujubes toffee sugar
              plum.
            </div>
          </FluentCheckbox>
        </div>
        <div slot="footer" className="d-flex align-center gap-md">
          <svg
            fill="#C4314B"
            aria-hidden="true"
            width="16"
            height="16"
            viewBox="0 0 16 16"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M10.04 1.3a.5.5 0 0 1 .66-.26A7.8 7.8 0 0 1 15 8.48v.03a.5.5 0 0 1-1-.01v-.05c.02-.34.1-2.16-.93-3.86a7.21 7.21 0 0 0-2.77-2.63.5.5 0 0 1-.26-.66Zm.05 2.41a.5.5 0 0 1 .7-.11s.24.15.52.4a4.51 4.51 0 0 1 1.46 3.19v.06a.5.5 0 0 1-1 0 3.48 3.48 0 0 0-1.56-2.84.5.5 0 0 1-.12-.7Zm-7.55 7a4 4 0 0 1 6.92-4l.82 1.42L12.2 9.5a.5.5 0 0 1-.04.84l-2.53 1.46-2.74 1.58-2.53 1.46a.5.5 0 0 1-.75-.38l-.24-2.34-.82-1.42Zm7.71 1.9-3 1.73a1.75 1.75 0 0 0 3-1.73Z"
              fill="#C4314B"
            ></path>
          </svg>
          <svg
            fill="#0078DB"
            aria-hidden="true"
            width="16"
            height="16"
            viewBox="0 0 16 16"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path d="M14 8A6 6 0 1 1 2 8a6 6 0 0 1 12 0ZM3 8h10A5 5 0 0 0 3 8Z" fill="#0078DB"></path>
          </svg>
          <div>
            <svg
              fill="currentColor"
              aria-hidden="true"
              width="16"
              height="16"
              viewBox="0 0 16 16"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M2.28 7.97a.5.5 0 0 0 .86.36l4.6-4.6A2.5 2.5 0 0 1 12 5.5a2.5 2.5 0 0 1-.73 1.77l-5.3 5.3a1 1 0 0 1-1.71-.7 1 1 0 0 1 .3-.71l5.3-5.3a.5.5 0 0 0-.7-.7l-5.32 5.29a2 2 0 1 0 2.83 2.83l5.3-5.3A3.49 3.49 0 0 0 9.5 2c-.9 0-1.8.34-2.48 1.02l-4.6 4.6a.5.5 0 0 0-.14.35Z"
                fill="currentColor"
              ></path>
            </svg>
            <span>4</span>
          </div>
          <div>
            <svg
              fill="currentColor"
              aria-hidden="true"
              width="16"
              height="16"
              viewBox="0 0 16 16"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M8 2a6 6 0 1 1 0 12A6 6 0 0 1 8 2Zm0 1a5 5 0 1 0 0 10A5 5 0 0 0 8 3Zm-.75 6.04 2.87-2.88a.5.5 0 0 1 .77.64l-.06.07L7.6 10.1a.5.5 0 0 1-.63.06l-.07-.06-1.75-1.75a.5.5 0 0 1 .63-.76l.07.06 1.4 1.4 2.87-2.89-2.87 2.88Z"
                fill="currentColor"
              ></path>
            </svg>
            <span>2/12</span>
          </div>
          <svg
            fill="currentColor"
            aria-hidden="true"
            width="16"
            height="16"
            viewBox="0 0 16 16"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M1 4.5A2.5 2.5 0 0 1 3.5 2h9A2.5 2.5 0 0 1 15 4.5v5a2.5 2.5 0 0 1-2.5 2.5H8.69l-3.06 2.68A.98.98 0 0 1 4 13.94V12h-.5A2.5 2.5 0 0 1 1 9.5v-5ZM3.5 3C2.67 3 2 3.67 2 4.5v5c0 .83.67 1.5 1.5 1.5H5v2.9L8.31 11h4.19c.83 0 1.5-.67 1.5-1.5v-5c0-.83-.67-1.5-1.5-1.5h-9Z"
              fill="currentColor"
            ></path>
          </svg>
        </div>
      </FluentCard>
    </>
  ),
};
