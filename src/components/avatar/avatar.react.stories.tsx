// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import React from 'react';
import { Meta, StoryObj } from '@storybook/react-vite';
import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import { FluentAvatar, FluentBadge, FluentIcon } from '../../../react/index.js';

const { reactArgs, reactArgTypes, events } = getStorybookHelpers('fui-avatar');

const meta: Meta<typeof FluentAvatar> = {
  title: 'Components/Avatar',
  component: FluentAvatar,
  args: reactArgs,
  argTypes: reactArgTypes,
  parameters: {
    actions: {
      handles: events,
    },
  },
};

export default meta;

type Story = StoryObj<typeof FluentAvatar | typeof reactArgs>;

export const Default: Story = {
  render: args => (
    <FluentAvatar {...args}>
      <FluentIcon name="person" />
    </FluentAvatar>
  ),
  args: {
    label: 'Sample profile image',
  },
};

export const Name: Story = {
  render: args => (
    <FluentAvatar {...args}>
      <FluentIcon name="person" />
    </FluentAvatar>
  ),
  args: {
    label: 'Abbey Benson profile image',
    name: 'Abbey Benson',
  },
};

export const Image: Story = {
  render: args => (
    <FluentAvatar {...args}>
      <FluentIcon name="person" />
    </FluentAvatar>
  ),
  args: {
    label: 'Katri Athokas profile image',
    image: 'https://fabricweb.azureedge.net/fabric-website/assets/images/avatar/KatriAthokas.jpg',
  },
};

export const Icon: Story = {
  render: args => (
    <FluentAvatar {...args}>
      <FluentIcon name="person" />
    </FluentAvatar>
  ),
  args: {
    label: 'Sample profile image',
  },
};

export const Badge: Story = {
  render: args => (
    <div className="d-flex gap-lg flex-column">
      <div className="d-flex gap-lg">
        <FluentAvatar {...args} name="Lydia Bauer" label="Lydia Bauer">
          <FluentBadge size="extra-small" slot="status-indicator" status="available" />
        </FluentAvatar>
        <FluentAvatar {...args} name="Amanda Bullock" label="Amanda Bullock">
          <FluentBadge size="extra-small" slot="status-indicator" status="busy" />
        </FluentAvatar>
        <FluentAvatar {...args} name="Henry Borden" label="Henry Borden">
          <FluentBadge size="extra-small" slot="status-indicator" status="out-of-office" />
        </FluentAvatar>
        <FluentAvatar {...args} name="Robin Caruso" label="Robin Caruso">
          <FluentBadge size="extra-small" slot="status-indicator" status="away" />
        </FluentAvatar>
        <FluentAvatar {...args} name="Tim Duncan" label="Tim Duncan">
          <FluentBadge size="extra-small" slot="status-indicator" status="offline" />
        </FluentAvatar>
        <FluentAvatar {...args} name="Cameron Everheart" label="Cameron Everheart">
          <FluentBadge size="extra-small" slot="status-indicator" status="do-not-disturb" />
        </FluentAvatar>
        <FluentAvatar {...args} name="Wanda Howard" label="Wanda Howard">
          <FluentBadge size="extra-small" slot="status-indicator" status="blocked" />
        </FluentAvatar>
      </div>

      <div className="d-flex gap-lg">
        <FluentAvatar {...args} name="Mona Knight" label="Mona Knight">
          <FluentBadge size="extra-small" slot="status-indicator" outOfOffice status="available" />
        </FluentAvatar>
        <FluentAvatar {...args} name="Allan Munger" label="Allan Munger">
          <FluentBadge size="extra-small" slot="status-indicator" outOfOffice status="busy" />
        </FluentAvatar>
        <FluentAvatar {...args} name="Erik Nash" label="Erik Nash">
          <FluentBadge size="extra-small" slot="status-indicator" outOfOffice status="out-of-office" />
        </FluentAvatar>
        <FluentAvatar {...args} name="Daisy Patterson" label="Daisy Patterson">
          <FluentBadge size="extra-small" slot="status-indicator" outOfOffice status="away" />
        </FluentAvatar>
        <FluentAvatar {...args} name="Kevin Smith" label="Kevin Smith">
          <FluentBadge size="extra-small" slot="status-indicator" outOfOffice status="offline" />
        </FluentAvatar>
        <FluentAvatar {...args} name="Elliot Williams" label="Elliot Williams">
          <FluentBadge size="extra-small" slot="status-indicator" outOfOffice status="do-not-disturb" />
        </FluentAvatar>
        <FluentAvatar {...args} name="Wanda Howard" label="Wanda Howard">
          <FluentBadge size="extra-small" slot="status-indicator" outOfOffice status="blocked" />
        </FluentAvatar>
      </div>
    </div>
  ),
};

export const BadgeIcon: Story = {
  render: args => (
    <FluentAvatar {...args}>
      <FluentIcon slot="status-indicator" name="person" label="person" />
    </FluentAvatar>
  ),
  args: {
    name: 'John Doe',
    label: 'John Doe profile image',
  },
};

export const Shape: Story = {
  render: args => (
    <FluentAvatar {...args}>
      <FluentIcon slot="status-indicator" name="person" label="person" />
    </FluentAvatar>
  ),
  args: {
    shape: 'square',
    label: 'Sample profile image',
  },
};

export const ColorBrand: Story = {
  render: args => <FluentAvatar {...args}></FluentAvatar>,
  args: {
    color: 'brand',
    name: 'Brad Richie',
    label: 'Brad Richie profile image',
  },
};

export const ColorColorful: Story = {
  render: args => <FluentAvatar {...args}></FluentAvatar>,
  args: {
    color: 'colorful',
    name: 'Brad Richie',
    label: 'Brad Richie profile image',
  },
};

export const ColorNamedColor: Story = {
  render: args => <FluentAvatar {...args}></FluentAvatar>,
  args: {
    color: 'dark-red',
    name: 'Brad Richie',
    label: 'dark red avatar',
  },
};

export const Active: Story = {
  render: args => <FluentAvatar {...args}></FluentAvatar>,
  args: {
    active: 'active',
    'active-appearance': 'ring',
    name: 'Anna Mericana',
    label: 'Sample profile image',
  },
};

export const ActiveAppearance: Story = {
  render: args => (
    <div className="d-flex gap-lg">
      <FluentAvatar {...args} active="active" activeAppearance="ring" name="Ring"></FluentAvatar>
      <FluentAvatar {...args} active="active" activeAppearance="shadow" name="Shadow"></FluentAvatar>
      <FluentAvatar {...args} active="active" activeAppearance="ring-shadow" name="Ring Shadow"></FluentAvatar>
    </div>
  ),
  args: {
    label: 'Sample profile image',
  },
};

export const CustomInitials: Story = {
  render: args => <FluentAvatar {...args} initials="CRF"></FluentAvatar>,
  args: {
    label: 'Sample profile image',
  },
};

export const Size: Story = {
  render: args => (
    <div className="d-flex gap-lg">
      <FluentAvatar {...args} size="16">
        16
      </FluentAvatar>
      <FluentAvatar {...args} size="20">
        20
      </FluentAvatar>
      <FluentAvatar {...args} size="24">
        24
      </FluentAvatar>
      <FluentAvatar {...args} size="28">
        28
      </FluentAvatar>
      <FluentAvatar {...args} size="32">
        32
      </FluentAvatar>
      <FluentAvatar {...args} size="36">
        36
      </FluentAvatar>
      <FluentAvatar {...args} size="40">
        40
      </FluentAvatar>
      <FluentAvatar {...args} size="48">
        48
      </FluentAvatar>
      <FluentAvatar {...args} size="56">
        56
      </FluentAvatar>
      <FluentAvatar {...args} size="64">
        64
      </FluentAvatar>
      <FluentAvatar {...args} size="72">
        72
      </FluentAvatar>
      <FluentAvatar {...args} size="96">
        96
      </FluentAvatar>
      <FluentAvatar {...args} size="120">
        120
      </FluentAvatar>
      <FluentAvatar {...args} size="128">
        128
      </FluentAvatar>
    </div>
  ),
  args: {
    label: 'Sample profile image',
  },
};
export const DefaultBadgeSize: Story = {
  render: args => (
    <div className="d-flex gap-lg">
      <FluentAvatar {...args} size="16">
        16
        <FluentBadge slot="status-indicator" status="available" />
      </FluentAvatar>
      <FluentAvatar {...args} size="20">
        20
        <FluentBadge slot="status-indicator" status="available" />
      </FluentAvatar>
      <FluentAvatar {...args} size="24">
        24
        <FluentBadge slot="status-indicator" status="available" />
      </FluentAvatar>
      <FluentAvatar {...args} size="28">
        28
        <FluentBadge slot="status-indicator" status="available" />
      </FluentAvatar>
      <FluentAvatar {...args} size="32">
        32
        <FluentBadge slot="status-indicator" status="available" />
      </FluentAvatar>
      <FluentAvatar {...args} size="36">
        36
        <FluentBadge slot="status-indicator" status="available" />
      </FluentAvatar>
      <FluentAvatar {...args} size="40">
        40
        <FluentBadge slot="status-indicator" status="available" />
      </FluentAvatar>
      <FluentAvatar {...args} size="48">
        48
        <FluentBadge slot="status-indicator" status="available" />
      </FluentAvatar>
      <FluentAvatar {...args} size="56">
        56
        <FluentBadge slot="status-indicator" status="available" />
      </FluentAvatar>
      <FluentAvatar {...args} size="64">
        64
        <FluentBadge slot="status-indicator" status="available" />
      </FluentAvatar>
      <FluentAvatar {...args} size="72">
        72
        <FluentBadge slot="status-indicator" status="available" />
      </FluentAvatar>
      <FluentAvatar {...args} size="96">
        96
        <FluentBadge slot="status-indicator" status="available" />
      </FluentAvatar>
      <FluentAvatar {...args} size="120">
        120
        <FluentBadge slot="status-indicator" status="available" />
      </FluentAvatar>
      <FluentAvatar {...args} size="128">
        128
        <FluentBadge slot="status-indicator" status="available" />
      </FluentAvatar>
    </div>
  ),
  args: {
    label: 'Sample profile image',
  },
};
