// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { Meta, StoryObj } from '@storybook/web-components-vite';
import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import { html } from 'lit';
import './index.js';
import type { FluentPersona } from './index.js';
import '../avatar/index.js';
import '../badge/index.js';

const { args, argTypes, events, template } = getStorybookHelpers('fui-persona');

const meta: Meta<FluentPersona> = {
  title: 'Components/Persona',
  component: 'fui-persona',
  args,
  argTypes,
  parameters: {
    actions: {
      handles: events,
    },
  },
};

export default meta;

type Story = StoryObj<FluentPersona & typeof args>;

const avatarSnippet =
  "<fui-avatar name='Kevin Sturgis' image='https://res-1.cdn.office.net/files/fabric-cdn-prod_20230815.002/office-ui-fabric-react-assets/persona-male.png'><span slot='status-indicator'><fui-badge size='extra-small' status='available'></fui-badge></span></fui-avatar>";

export const Default: Story = {
  render: args => html`${template({ ...args, 'default-slot': avatarSnippet })}`,
  args: {
    'primary-slot': 'Kevin Sturgis',
    'secondary-slot': 'Available',
  },
};

export const TextAlignment: Story = {
  render: args => html`
    <div class="d-flex gap-lg">
      ${template({ ...args, 'default-slot': avatarSnippet })}
      ${template({ ...args, 'default-slot': avatarSnippet, 'text-alignment': 'center' })}
    </div>
  `,
  args: {
    'primary-slot': 'Kevin Sturgis',
    'secondary-slot': 'Available',
    'tertiary-slot': 'Software Engineer',
    'quaternary-slot': 'Microsoft',
    size: 'medium',
  },
};

export const TextPosition: Story = {
  render: args => html`
    <div class="d-flex gap-lg">
      ${template({ ...args, 'default-slot': avatarSnippet })}
      ${template({ ...args, 'default-slot': avatarSnippet, 'text-position': 'before' })}
      ${template({ ...args, 'default-slot': avatarSnippet, 'text-position': 'below' })}
    </div>
  `,
  args: {
    'primary-slot': 'Kevin Sturgis',
    'secondary-slot': 'Available',
  },
};

export const PresenceSize: Story = {
  render: () => {
    return html`
      <div class="d-flex flex-column gap-lg">
        <fui-persona>
          <fui-badge size="extra-small" status="available"></fui-badge>
          <span slot="primary">Kevin Sturgis</span>
          <span slot="secondary">Available</span>
        </fui-persona>
        <fui-persona>
          <fui-badge size="small" status="available"></fui-badge>
          <span slot="primary">Kevin Sturgis</span>
          <span slot="secondary">Available</span>
        </fui-persona>
        <fui-persona>
          <fui-badge size="medium" status="available"></fui-badge>
          <span slot="primary">Kevin Sturgis</span>
          <span slot="secondary">Available</span>
        </fui-persona>
        <fui-persona>
          <fui-badge size="large" status="available"></fui-badge>
          <span slot="primary">Kevin Sturgis</span>
          <span slot="secondary">Available</span>
        </fui-persona>
        <fui-persona>
          <fui-badge size="extra-large" status="available"></fui-badge>
          <span slot="primary">Kevin Sturgis</span>
          <span slot="secondary">Available</span>
        </fui-persona>
      </div>
    `;
  },
};

export const AvatarSize: Story = {
  render: () => {
    const primaryText = html`<span slot="primary">Kevin Sturgis</span>`;
    const secondaryText = html`<span slot="secondary">Available</span>`;
    const presenceIndicator = html`
      <fui-avatar
        class="avatar"
        name="Lydia Bauer"
        image="https://res-1.cdn.office.net/files/fabric-cdn-prod_20230815.002/office-ui-fabric-react-assets/persona-male.png"
        status="available"
      >
        <span
          slot="status-indicator"
          style="color: var(--success-background1); background-color: var(--neutral-background1); border-radius: var(--border-radius-circular);"
        >
          <svg
            fill="currentColor"
            aria-hidden="true"
            width="1em"
            height="1em"
            viewBox="0 0 10 10"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M5 10A5 5 0 1 0 5 0a5 5 0 0 0 0 10Zm2.1-5.9L4.85 6.35a.5.5 0 0 1-.7 0l-1-1a.5.5 0 0 1 .7-.7l.65.64 1.9-1.9a.5.5 0 0 1 .7.71Z"
              fill="currentColor"
            ></path>
          </svg>
        </span>
      </fui-avatar>
    `;

    return html`
      <div style="display: flex; flex-direction: column; gap: 40px">
        <fui-persona size="extra-small"> ${primaryText} ${secondaryText} ${presenceIndicator} </fui-persona>
        <fui-persona size="small"> ${primaryText} ${secondaryText} ${presenceIndicator} </fui-persona>
        <fui-persona size="medium"> ${primaryText} ${secondaryText} ${presenceIndicator} </fui-persona>
        <fui-persona size="large"> ${primaryText} ${secondaryText} ${presenceIndicator} </fui-persona>
        <fui-persona size="extra-large"> ${primaryText} ${secondaryText} ${presenceIndicator} </fui-persona>
        <fui-persona size="huge"> ${primaryText} ${secondaryText} ${presenceIndicator} </fui-persona>
      </div>
    `;
  },
};
