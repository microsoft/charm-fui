// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { html } from 'lit';
import { StoryObj } from '@storybook/web-components-vite';
import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import './index.js';
import type { FluentAvatar } from './index.js';

const { args, argTypes, events, template } = getStorybookHelpers('fui-avatar');

export default {
  title: 'Components/Avatar',
  component: 'fui-avatar',
  args,
  argTypes,
  parameters: {
    actions: {
      handles: events,
    },
  },
};

type Story = StoryObj<FluentAvatar & typeof args>;

export const Default: Story = {
  render: args => template(args),
  args: {
    label: 'Sample profile image',
    'default-slot': `<fui-icon name="person"></fui-icon>`,
  },
};

export const Name: Story = {
  render: args => template(args),
  args: {
    label: 'Abbey Benson profile image',
    name: 'Abbey Benson',
    'default-slot': `<fui-icon name="person"></fui-icon>`,
  },
};

export const Image: Story = {
  render: args => template(args),
  args: {
    label: 'Katri Athokas profile image',
    image: 'https://fabricweb.azureedge.net/fabric-website/assets/images/avatar/KatriAthokas.jpg',
    'default-slot': `<fui-icon name="person"></fui-icon>`,
  },
};

export const Icon: Story = {
  render: args => html` ${template(args, html`<fui-icon name="person"></fui-icon>`)} `,
  args: {
    label: 'Sample profile image',
  },
};

export const Badge: Story = {
  render: () => html`
    <div class="d-flex gap-lg flex-column">
      <div class="d-flex gap-lg">
        <fui-avatar name="Lydia Bauer" label="Lydia Bauer profile image">
          <fui-badge slot="status-indicator" status="available"></fui-badge>
        </fui-avatar>
        <fui-avatar name="Amanda Brady" label="Lydia Bauer profile image">
          <fui-badge slot="status-indicator" status="busy"></fui-badge>
        </fui-avatar>
        <fui-avatar name="Henry Brill" label="Henry Brill profile image">
          <fui-badge slot="status-indicator" status="out-of-office"></fui-badge>
        </fui-avatar>
        <fui-avatar name="Robin Constance" label="Robin Constance profile image">
          <fui-badge slot="status-indicator" status="away"></fui-badge>
        </fui-avatar>
        <fui-avatar name="Todd Dupont" label="Todd Dupont profile image">
          <fui-badge slot="status-indicator" status="offline"></fui-badge>
        </fui-avatar>
        <fui-avatar name="Chad Everett" label="Chad Everett profile image">
          <fui-badge slot="status-indicator" status="do-not-disturb"></fui-badge>
        </fui-avatar>
        <fui-avatar name="William Hays" label="William Hays profile image">
          <fui-badge slot="status-indicator" status="blocked"></fui-badge>
        </fui-avatar>
      </div>

      <div class="d-flex gap-lg">
        <fui-avatar name="Martin King" label="Martin King profile image">
          <fui-badge slot="status-indicator" status="available" out-of-office></fui-badge>
        </fui-avatar>
        <fui-avatar name="Austin McDonald" label="Austin McDonald profile image">
          <fui-badge slot="status-indicator" status="busy" out-of-office></fui-badge>
        </fui-avatar>
        <fui-avatar name="Edward Newton" label="Edward Newton profile image">
          <fui-badge slot="status-indicator" status="out-of-office" out-of-office></fui-badge>
        </fui-avatar>
        <fui-avatar name="David Perry" label="David Perry profile image">
          <fui-badge slot="status-indicator" status="away" out-of-office></fui-badge>
        </fui-avatar>
        <fui-avatar name="Kate Smith" label="Kate Smith profile image">
          <fui-badge slot="status-indicator" status="offline" out-of-office></fui-badge>
        </fui-avatar>
        <fui-avatar name="Eli Whitney" label="Eli Whitney profile image">
          <fui-badge slot="status-indicator" status="do-not-disturb" out-of-office></fui-badge>
        </fui-avatar>
        <fui-avatar name="Walter Helmet" label="Walter Helmet profile image">
          <fui-badge slot="status-indicator" status="blocked" out-of-office></fui-badge>
        </fui-avatar>
      </div>
    </div>
  `,
};

export const BadgeIcon: Story = {
  render: args => html`
    ${template(
      args,
      html` <fui-badge slot="status-indicator"><fui-icon name="person" label="person"></fui-icon></fui-badge>`
    )}
  `,
  args: {
    name: 'John Doe',
    label: 'John Doe profile image',
  },
};

export const Shape: Story = {
  render: args => template(args),
  args: {
    shape: 'square',
    'default-slot': `<fui-icon name="person"></fui-icon>`,
    label: 'Sample profile image',
  },
};

export const ColorBrand: Story = {
  render: args => template(args),
  args: {
    color: 'brand',
    name: 'Brad Richie',
    label: 'Brad Richie profile image',
  },
};

export const ColorColorful: Story = {
  render: () => html`
    <div class="d-flex gap-md">
      <fui-avatar color="colorful" name="Kate Anderson" label="Sample profile image"></fui-avatar>
      <fui-avatar color="colorful" name="Evan Albright" label="Sample profile image"></fui-avatar>
      <fui-avatar color="colorful" name="Charles Edsel" label="Sample profile image"></fui-avatar>
      <fui-avatar color="colorful" name="Will Helm" label="Sample profile image"></fui-avatar>
      <fui-avatar color="colorful" name="Matthew Knight" label="Sample profile image"></fui-avatar>
      <fui-avatar color="colorful" name="Amber Miller" label="Sample profile image"></fui-avatar>
      <fui-avatar color="colorful" name="Dylan Phipps" label="Sample profile image"></fui-avatar>
      <fui-avatar color="colorful" name="Robert Tyler" label="Sample profile image"></fui-avatar>
      <fui-avatar color="colorful" name="Kim Stark" label="Sample profile image"></fui-avatar>
      <fui-avatar color="colorful" name="Eli Whitney" label="Sample profile image"></fui-avatar>
      <fui-avatar color="colorful" id-for-color="98" label="Sample profile image"
        ><fui-icon name="person"></fui-icon
      ></fui-avatar>
      <fui-avatar color="colorful" id-for-color="Guest" label="Sample profile image"
        ><fui-icon name="person"></fui-icon
      ></fui-avatar>
    </div>
  `,
};

export const ColorNamedColor: Story = {
  render: () => html`
    <div class="d-flex gap-sm flex-wrap">
      <fui-avatar initials="DR" name="dark-red" color="dark-red" label="dark red avatar"></fui-avatar>
      <fui-avatar initials="CR" name="cranberry" color="cranberry" label="cranberry avatar"></fui-avatar>
      <fui-avatar initials="RE" name="red" color="red" label="red avatar"></fui-avatar>
      <fui-avatar initials="PU" name="pumpkin" color="pumpkin" label="pumpkin avatar"></fui-avatar>
      <fui-avatar initials="PE" name="peach" color="peach" label="peach avatar"></fui-avatar>
      <fui-avatar initials="MA" name="marigold" color="marigold" label="marigold avatar"></fui-avatar>
      <fui-avatar initials="GO" name="gold" color="gold" label="gold avatar"></fui-avatar>
      <fui-avatar initials="BS" name="brass" color="brass" label="brass avatar"></fui-avatar>
      <fui-avatar initials="BR" name="brown" color="brown" label="brown avatar"></fui-avatar>
      <fui-avatar initials="FO" name="forest" color="forest" label="forest avatar"></fui-avatar>
      <fui-avatar initials="SE" name="seafoam" color="seafoam" label="seafoam avatar"></fui-avatar>
      <fui-avatar initials="DG" name="dark-green" color="dark-green" label="dark green avatar"></fui-avatar>
      <fui-avatar initials="LT" name="light-teal" color="light-teal" label="light teal avatar"></fui-avatar>
      <fui-avatar initials="TE" name="teal" color="teal" label="teal avatar"></fui-avatar>
      <fui-avatar initials="ST" name="steel" color="steel" label="steel avatar"></fui-avatar>
      <fui-avatar initials="BL" name="blue" color="blue" label="blue avatar"></fui-avatar>
      <fui-avatar initials="RB" name="royal-blue" color="royal-blue" label="royal blue avatar"></fui-avatar>
      <fui-avatar initials="CO" name="cornflower" color="cornflower" label="cornflower avatar"></fui-avatar>
      <fui-avatar initials="NA" name="navy" color="navy" label="navy avatar"></fui-avatar>
      <fui-avatar initials="LA" name="lavender" color="lavender" label="lavender avatar"></fui-avatar>
      <fui-avatar initials="PU" name="purple" color="purple" label="purple avatar"></fui-avatar>
      <fui-avatar initials="GR" name="grape" color="grape" label="grape avatar"></fui-avatar>
      <fui-avatar initials="LI" name="lilac" color="lilac" label="lilac avatar"></fui-avatar>
      <fui-avatar initials="PI" name="pink" color="pink" label="pink avatar"></fui-avatar>
      <fui-avatar initials="MA" name="magenta" color="magenta" label="magenta avatar"></fui-avatar>
      <fui-avatar initials="PL" name="plum" color="plum" label="plum avatar"></fui-avatar>
      <fui-avatar initials="BE" name="beige" color="beige" label="beige avatar"></fui-avatar>
      <fui-avatar initials="MI" name="mink" color="mink" label="mink avatar"></fui-avatar>
      <fui-avatar initials="PL" name="platinum" color="platinum" label="platinum avatar"></fui-avatar>
      <fui-avatar initials="AN" name="anchor" color="anchor" label="anchor avatar"></fui-avatar>
    </div>
  `,
};

export const Active: Story = {
  render: args => template(args),
  args: {
    active: 'active',
    'active-appearance': 'ring',
    name: 'Anna Mericana',
    label: 'Sample profile image',
  },
};

export const ActiveAppearance: Story = {
  render: () => html`
    <div class="d-flex gap-lg">
      <fui-avatar active="active" active-appearance="ring" name="Ring" label="Sample profile image"></fui-avatar>
      <fui-avatar active="active" active-appearance="shadow" name="Shadow" label="Sample profile image"></fui-avatar>
      <fui-avatar
        active="active"
        active-appearance="ring-shadow"
        name="Ring Shadow"
        label="Sample profile image"
      ></fui-avatar>
    </div>
  `,
};

export const CustomInitials: Story = {
  render: () => html` <fui-avatar initials="CRF" label="Sample profile image"></fui-avatar> `,
};

export const Size: Story = {
  render: () => html`
    <div class="d-flex gap-lg">
      <fui-avatar size="16" label="Sample profile image"> 16 </fui-avatar>
      <fui-avatar size="20" label="Sample profile image"> 20 </fui-avatar>
      <fui-avatar size="24" label="Sample profile image"> 24 </fui-avatar>
      <fui-avatar size="28" label="Sample profile image"> 28 </fui-avatar>
      <fui-avatar size="32" label="Sample profile image"> 32 </fui-avatar>
      <fui-avatar size="36" label="Sample profile image"> 36 </fui-avatar>
      <fui-avatar size="40" label="Sample profile image"> 40 </fui-avatar>
      <fui-avatar size="48" label="Sample profile image"> 48 </fui-avatar>
      <fui-avatar size="56" label="Sample profile image"> 56 </fui-avatar>
      <fui-avatar size="64" label="Sample profile image"> 64 </fui-avatar>
      <fui-avatar size="72" label="Sample profile image"> 72 </fui-avatar>
      <fui-avatar size="96" label="Sample profile image"> 96 </fui-avatar>
      <fui-avatar size="120" label="Sample profile image"> 120 </fui-avatar>
      <fui-avatar size="128" label="Sample profile image"> 128 </fui-avatar>
    </div>
  `,
};

export const DefaultBadgeSize: Story = {
  render: () => html`
    <div class="d-flex gap-lg">
      ${[16, 20, 24, 28, 32, 36, 40, 48, 56, 64, 72, 96, 120, 128].map(
        size =>
          html`<fui-avatar size="${size}" label="Sample profile image" active="active" active-appearance="ring">
            ${size}
            <fui-badge slot="status-indicator" status="available"></fui-badge
          ></fui-avatar>`
      )}
    </div>
  `,
};
