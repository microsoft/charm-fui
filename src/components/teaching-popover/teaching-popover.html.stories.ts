// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { StoryObj } from '@storybook/web-components-vite';
import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import './index.js';
import { html } from 'lit/static-html.js';
import type { FluentTeachingPopover } from './index.js';
import '../button/index.js';
import '../icon/index.js';

const { args, argTypes, events, template } = getStorybookHelpers('fui-teaching-popover');

export default {
  title: 'Components/Teaching Popover',
  component: 'fui-teaching-popover',
  args,
  argTypes,
  parameters: {
    actions: {
      handles: events,
    },
  },
};

type Story = StoryObj<FluentTeachingPopover & typeof args>;

export const Default: Story = {
  render: () => html`
    <fui-teaching-popover header-text="Tips">
      <fui-button slot="anchor">Click for tips</fui-button>
      <div slot="heading">Teaching popover header</div>
      Teaching popover body text.
      <a href="#" @click=${(e: Event) => e.preventDefault()}>Learn more</a>
      <div slot="footer">
        <fui-button appearance="primary" size="large">Try it now</fui-button>
        <fui-button size="large">Got it</fui-button>
      </div>
    </fui-teaching-popover>
  `,
};

export const WithImagery: Story = {
  render: () =>
    html`<div style="display: flex; justify-content: center;">
      <fui-teaching-popover header-text="Feature Guide" placement="bottom">
        <fui-button slot="anchor">Show feature guide</fui-button>
        <div slot="imagery">
          <div
            style="width: 288px; height: 176px; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); border-radius: 8px; display: flex; align-items: center; justify-content: center; color: white; font-weight: 600; font-size: 16px;"
          >
            Feature Preview
          </div>
        </div>
        <div slot="heading">Feature guide heading</div>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore
        magna aliqua.
        <div slot="footer">
          <fui-button appearance="primary" size="large">Primary</fui-button>
          <fui-button size="large">Secondary</fui-button>
        </div>
      </fui-teaching-popover>
    </div>`,
};

export const Minimal: Story = {
  render: () =>
    html`<div style="display: flex; justify-content: center;">
      <fui-teaching-popover placement="bottom">
        <fui-button slot="anchor">Quick tip</fui-button>
        <div slot="heading">Quick tip</div>
        You can use keyboard shortcuts to navigate faster. Press Ctrl+K to open the command palette.
        <div slot="footer">
          <fui-button appearance="primary" size="large">Got it</fui-button>
        </div>
      </fui-teaching-popover>
    </div>`,
};

export const Open: Story = {
  render: () =>
    html`<div style="display: flex; justify-content: center;">
      <fui-teaching-popover
        header-text="Open by default"
        heading="This popover is open by default"
        placement="bottom"
        open
      >
        <fui-button slot="anchor">Open by default</fui-button>
        This story demonstrates the teaching popover in its open state.
        <div slot="footer">
          <fui-button appearance="primary" size="large">Primary</fui-button>
          <fui-button size="large">Secondary</fui-button>
        </div>
      </fui-teaching-popover>
    </div>`,
};

export const WithHeaderIcon: Story = {
  render: () => html`
    <div style="display: flex; justify-content: center;">
      <fui-teaching-popover header-text="Feature Tip" placement="bottom" open>
        <fui-button slot="anchor">Icon tip</fui-button>
        <svg
          slot="header-icon"
          width="16"
          height="17"
          viewBox="0 0 16 17"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M4.5 7C4.5 5.067 6.067 3.5 8 3.5C9.933 3.5 11.5 5.067 11.5 7C11.5 7.97709 11.1003 8.85991 10.4542 9.49541C10.2612 9.68524 10.0912 9.93189 10.0095 10.2314L9.66356 11.5H6.33644L5.99046 10.2314C5.90878 9.93189 5.73883 9.68524 5.54584 9.49541C4.89973 8.85991 4.5 7.97709 4.5 7ZM6.60917 12.5H9.39083L9.21859 13.1316C9.15926 13.3491 8.96168 13.5 8.7362 13.5H7.2638C7.03832 13.5 6.84074 13.3491 6.78141 13.1316L6.60917 12.5ZM8 2.5C5.51472 2.5 3.5 4.51472 3.5 7C3.5 8.25601 4.01523 9.39258 4.8446 10.2083C4.94136 10.3035 5.00044 10.4019 5.02569 10.4945L5.81665 13.3947C5.99463 14.0473 6.58737 14.5 7.2638 14.5H8.7362C9.41263 14.5 10.0054 14.0473 10.1834 13.3947L10.9743 10.4945C10.9996 10.4019 11.0586 10.3035 11.1554 10.2083C11.9848 9.39258 12.5 8.25601 12.5 7C12.5 4.51472 10.4853 2.5 8 2.5Z"
            fill="#616161"
          />
        </svg>
        <div slot="heading">Custom header icon</div>
        This teaching popover uses a custom icon in the header.
        <div slot="footer">
          <fui-button appearance="primary" size="large">Got it</fui-button>
        </div>
      </fui-teaching-popover>
    </div>
  `,
};

export const RTL: Story = {
  render: () =>
    html`<div style="display: flex; justify-content: center;" dir="rtl">
      <fui-teaching-popover header-text="نصائح مفيدة" placement="bottom">
        <fui-button slot="anchor">نصائح مفيدة</fui-button>
        <div slot="heading">نصائح البرنامج</div>
        يمكنك استخدام هذه الميزة الجديدة لتحسين تجربة العمل.
        <a href="#" @click=${(e: Event) => e.preventDefault()}>اعرف المزيد</a>
        <div slot="footer">
          <fui-button appearance="primary" size="large">جربها الآن</fui-button>
          <fui-button size="large">فهمت</fui-button>
        </div>
      </fui-teaching-popover>
    </div>`,
};

export const Appearance: Story = {
  render: args =>
    html`<div style="display: flex; flex-direction: column; justify-content: space-between; gap: 12rem; width: 320px;">
      ${template(
        { ...args, appearance: 'default' },
        html`
          <fui-button slot="anchor">Default appearance</fui-button>
          <span slot="header-text">Tips</span>
          <div slot="heading">Default appearance</div>
          This teaching popover uses the default appearance.
        `
      )}
      ${template(
        { ...args, appearance: 'brand' },
        html`
          <fui-button slot="anchor">Brand appearance</fui-button>
          <span slot="header-text">Tips</span>
          <div slot="heading">Brand appearance</div>
          This teaching popover uses the brand appearance.
        `
      )}
      ${template(
        { ...args, appearance: 'inverted' },
        html`
          <fui-button slot="anchor">Inverted appearance</fui-button>
          <span slot="header-text">Tips</span>
          <div slot="heading">Inverted appearance</div>
          This teaching popover uses the inverted appearance.
        `
      )}
    </div>`,
  args: {
    open: true,
  },
};

export const AnchorToCustomElement: Story = {
  render: () => html`
    <div style="display: flex; justify-content: center;">
      <fui-button id="external-anchor">External anchor</fui-button>
      <fui-teaching-popover header-text="External Anchor" anchor="external-anchor" placement="bottom" open>
        <div slot="heading">Anchored to external element</div>
        This teaching popover is anchored to an external element using the anchor attribute.
        <div slot="footer">
          <fui-button appearance="primary" size="large">Primary</fui-button>
        </div>
      </fui-teaching-popover>
    </div>
  `,
};
