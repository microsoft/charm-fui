// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { StoryObj } from '@storybook/web-components-vite';
import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import { html } from 'lit';
import './index.js';
import type { FluentSideNav } from './index.js';
import '../nav-item/index.js';
import '../nav-heading/index.js';
import '../icon/index.js';
import '../divider/index.js';

const { args, argTypes, template } = getStorybookHelpers('fui-side-nav');

export default {
  title: 'Components/Side Nav',
  component: 'fui-side-nav',
  args,
  argTypes,
  parameters: {
    actions: {
      handles: ['nav-item-select'],
    },
  },
};

const navContainerStyle = `
  .nav-container {
    max-width: 260px;
  }
`;

const boardRegular = `https://api.iconify.design/fluent:board-24-regular.svg`;
const boardFilled = `https://api.iconify.design/fluent:board-24-filled.svg`;
const megaphoneRegular = `https://api.iconify.design/fluent:megaphone-24-regular.svg`;
const megaphoneFilled = `https://api.iconify.design/fluent:megaphone-24-filled.svg`;
const personLightbulbRegular = `https://api.iconify.design/fluent:person-lightbulb-24-regular.svg`;
const personLightbulbFilled = `https://api.iconify.design/fluent:person-lightbulb-24-filled.svg`;
const personSearchRegular = `https://api.iconify.design/fluent:person-search-24-regular.svg`;
const personSearchFilled = `https://api.iconify.design/fluent:person-search-24-filled.svg`;
const previewLinkRegular = `https://api.iconify.design/fluent:preview-link-24-regular.svg`;
const previewLinkFilled = `https://api.iconify.design/fluent:preview-link-24-filled.svg`;
const notePinRegular = `https://api.iconify.design/fluent:note-24-regular.svg`;
const notePinFilled = `https://api.iconify.design/fluent:note-24-filled.svg`;
const peopleRegular = `https://api.iconify.design/fluent:people-24-regular.svg`;
const peopleFilled = `https://api.iconify.design/fluent:people-24-filled.svg`;
const healthPulseRegular = `https://api.iconify.design/fluent:clipboard-pulse-24-regular.svg`;
const healthPulseFilled = `https://api.iconify.design/fluent:clipboard-pulse-24-filled.svg`;
const personRegular = `https://api.iconify.design/fluent:person-24-regular.svg`;
const personFilled = `https://api.iconify.design/fluent:person-24-filled.svg`;
const boxMultipleRegular = `https://api.iconify.design/fluent:box-multiple-24-regular.svg`;
const boxMultipleFilled = `https://api.iconify.design/fluent:box-multiple-24-filled.svg`;
const peopleStarRegular = `https://api.iconify.design/fluent:people-star-24-regular.svg`;
const peopleStarFilled = `https://api.iconify.design/fluent:people-star-24-filled.svg`;
const dataAreaRegular = `https://api.iconify.design/fluent:data-area-24-regular.svg`;
const dataAreaFilled = `https://api.iconify.design/fluent:data-area-24-filled.svg`;
const documentBulletListMultipleRegular = `https://api.iconify.design/fluent:document-bullet-list-multiple-24-regular.svg`;
const documentBulletListMultipleFilled = `https://api.iconify.design/fluent:document-bullet-list-multiple-24-filled.svg`;

type Story = StoryObj<FluentSideNav & typeof args>;

export const Default: Story = {
  render: args => html`
    <style>
      ${navContainerStyle}
    </style>
    <div class="nav-container">
      ${template(
        args,
        html`
          <fui-nav-heading>Home</fui-nav-heading>
          <fui-nav-item label="Dashboard" href="javascript:;">
            <fui-icon slot="icon" url="${boardRegular}" selected-url="${boardFilled}"></fui-icon>
          </fui-nav-item>
          <fui-nav-item label="Announcements" href="javascript:;">
            <fui-icon slot="icon" url="${megaphoneRegular}" selected-url="${megaphoneFilled}"></fui-icon>
          </fui-nav-item>
          <fui-nav-item label="Employee Spotlight" href="javascript:;">
            <fui-icon slot="icon" url="${personLightbulbRegular}" selected-url="${personLightbulbFilled}"></fui-icon>
          </fui-nav-item>
          <fui-nav-item label="Profile Search" href="javascript:;">
            <fui-icon slot="icon" url="${personSearchRegular}" selected-url="${personSearchFilled}"></fui-icon>
          </fui-nav-item>
          <fui-nav-item label="Performance Reviews" href="javascript:;">
            <fui-icon slot="icon" url="${previewLinkRegular}" selected-url="${previewLinkFilled}"></fui-icon>
          </fui-nav-item>
          <fui-nav-heading>Employment Management</fui-nav-heading>
          <fui-nav-item label="Job Postings">
            <fui-icon slot="icon" url="${notePinRegular}" selected-url="${notePinFilled}"></fui-icon>
            <fui-nav-item label="Openings" href="javascript:;"></fui-nav-item>
            <fui-nav-item label="Submissions" href="javascript:;"></fui-nav-item>
          </fui-nav-item>
          <fui-nav-item label="Interviews" href="javascript:;">
            <fui-icon slot="icon" url="${peopleRegular}" selected-url="${peopleFilled}"></fui-icon>
          </fui-nav-item>
          <fui-nav-heading>Benefits</fui-nav-heading>
          <fui-nav-item label="Health Plans" href="javascript:;">
            <fui-icon slot="icon" url="${healthPulseRegular}" selected-url="${healthPulseFilled}"></fui-icon>
          </fui-nav-item>
          <fui-nav-item label="Retirement">
            <fui-icon slot="icon" url="${personRegular}" selected-url="${personFilled}"></fui-icon>
            <fui-nav-item label="Plan Information" href="javascript:;"></fui-nav-item>
            <fui-nav-item label="Fund Performance" href="javascript:;"></span></fui-nav-item>
          </fui-nav-item>
          <fui-nav-heading>Learning</fui-nav-heading>
          <fui-nav-item label="Training Programs" href="javascript:;">
            <fui-icon slot="icon" url="${boxMultipleRegular}" selected-url="${boxMultipleFilled}"></fui-icon>
          </fui-nav-item>
          <fui-nav-item label="">
            <fui-icon slot="icon" url="${peopleStarRegular}" selected-url="${peopleStarFilled}"></fui-icon>
            <span slot="label">Career Development</span>
            <fui-nav-item label="Career Paths" href="javascript:;"></fui-nav-item>
            <fui-nav-item label="Planning" href="javascript:;"></fui-nav-item>
          </fui-nav-item>
          <fui-nav-heading>Analytics</fui-nav-heading>
          <fui-nav-item label="Work Data" href="javascript:;">
            <fui-icon slot="icon" url="${dataAreaRegular}" selected-url="${dataAreaFilled}"></fui-icon>
          </fui-nav-item>
          <fui-nav-item label="Reports" href="javascript:;">
            <fui-icon
              slot="icon"
              url="${documentBulletListMultipleRegular}"
              selected-url="${documentBulletListMultipleFilled}"
            ></fui-icon>
          </fui-nav-item>
        `
      )}
    </div>
  `,
};

export const SplitControl: Story = {
  render: args => html`
    <style>
      ${navContainerStyle}
    </style>
    <div class="nav-container">
      ${template(
        args,
        html`
          <fui-nav-heading>Home</fui-nav-heading>
          <fui-nav-item>
            <fui-icon slot="icon" url="${boardRegular}" selected-url="${boardFilled}"></fui-icon>
            <span slot="label">Dashboard</span>
          </fui-nav-item>
          <fui-nav-item>
            <fui-icon slot="icon" url="${megaphoneRegular}" selected-url="${megaphoneFilled}"></fui-icon>
            <span slot="label">Announcements</span>
          </fui-nav-item>
          <fui-nav-item>
            <fui-icon slot="icon" url="${personLightbulbRegular}" selected-url="${personLightbulbFilled}"></fui-icon>
            <span slot="label">Employee Spotlight</span>
          </fui-nav-item>
          <fui-nav-item>
            <fui-icon slot="icon" url="${personSearchRegular}" selected-url="${personSearchFilled}"></fui-icon>
            <span slot="label">Profile Search</span>
          </fui-nav-item>
          <fui-nav-item>
            <fui-icon slot="icon" url="${previewLinkRegular}" selected-url="${previewLinkFilled}"></fui-icon>
            <span slot="label">Performance Reviews</span>
          </fui-nav-item>
          <fui-nav-heading>Employment Management</fui-nav-heading>
          <fui-nav-item expanded split toggle-label="Toggle job post listing items">
            <fui-icon slot="icon" url="${notePinRegular}" selected-url="${notePinFilled}"></fui-icon>
            <span slot="label">Job Postings</span>
            <fui-nav-item><span slot="label">Openings</span></fui-nav-item>
            <fui-nav-item><span slot="label">Submissions</span></fui-nav-item>
          </fui-nav-item>
          <fui-nav-item>
            <fui-icon slot="icon" url="${peopleRegular}" selected-url="${peopleFilled}"></fui-icon>
            <span slot="label">Interviews</span>
          </fui-nav-item>
          <fui-nav-heading>Benefits</fui-nav-heading>
          <fui-nav-item>
            <fui-icon slot="icon" url="${healthPulseRegular}" selected-url="${healthPulseFilled}"></fui-icon>
            <span slot="label">Health Plans</span>
          </fui-nav-item>
          <fui-nav-item split toggle-label="Toggle retirement items">
            <fui-icon slot="icon" url="${personRegular}" selected-url="${personFilled}"></fui-icon>
            <span slot="label">Retirement</span>
            <fui-nav-item><span slot="label">Plan Information</span></fui-nav-item>
            <fui-nav-item><span slot="label">Fund Performance</span></fui-nav-item>
          </fui-nav-item>
          <fui-nav-heading>Learning</fui-nav-heading>
          <fui-nav-item>
            <fui-icon slot="icon" url="${boxMultipleRegular}" selected-url="${boxMultipleFilled}"></fui-icon>
            <span slot="label">Training Programs</span>
          </fui-nav-item>
          <fui-nav-item split toggle-label="Toggle career development items">
            <fui-icon slot="icon" url="${peopleStarRegular}" selected-url="${peopleStarFilled}"></fui-icon>
            <span slot="label">Career Development</span>
            <fui-nav-item><span slot="label">Career Paths</span></fui-nav-item>
            <fui-nav-item><span slot="label">Planning</span></fui-nav-item>
          </fui-nav-item>
          <fui-nav-heading>Analytics</fui-nav-heading>
          <fui-nav-item>
            <fui-icon slot="icon" url="${dataAreaRegular}" selected-url="${dataAreaFilled}"></fui-icon>
            <span slot="label">Work Data</span>
          </fui-nav-item>
          <fui-nav-item>
            <fui-icon
              slot="icon"
              url="${documentBulletListMultipleRegular}"
              selected-url="${documentBulletListMultipleFilled}"
            ></fui-icon>
            <span slot="label">Reports</span>
          </fui-nav-item>
          <fui-divider></fui-divider>
          <fui-nav-item label="Profile">
            <fui-icon slot="icon" name="rocket" selected-name="rocket"></fui-icon>
          </fui-nav-item>
          <fui-nav-item label="App Settings">
            <fui-icon slot="icon" name="like" selected-name="like"></fui-icon>
          </fui-nav-item>
        `
      )}
    </div>
  `,
};

export const SingleExpandMode: Story = {
  render: Default.render,
  args: {
    ...Default.args,
    'expand-mode': 'single',
  },
};

export const HeaderAndFooterSlots: Story = {
  render: Default.render,
  args: {
    ...Default.args,
    'heading-slot': `<div slot="heading">
        <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="2.66699" y="2.66666" width="12.6667" height="12.6667" fill="#F25022" />
          <rect x="16.667" y="2.66666" width="12.6667" height="12.6667" fill="#80BA01" />
          <rect x="16.667" y="16.6667" width="12.6667" height="12.6667" fill="#FFB902" />
          <rect x="2.66699" y="16.6667" width="12.6667" height="12.6667" fill="#02A4EF" />
        </svg>
        <h2 class="m-none font-base500">App item name</h2>
      </div>`,
    'footer-slot': `<div>
        <fui-divider></fui-divider>
        <fui-button appearance="subtle">Footer</fui-button>
      </div>`,
  },
};

export const Size: Story = {
  render: Default.render,
  args: {
    ...Default.args,
    size: 'small',
  },
};
