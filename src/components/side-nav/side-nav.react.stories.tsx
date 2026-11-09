// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import React from 'react';
import { Meta, StoryObj } from '@storybook/react-vite';
import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import { FluentIcon, FluentSideNav, FluentNavHeading, FluentNavItem } from '../../../react/index.js';

const { args, reactArgTypes, events } = getStorybookHelpers('fui-side-nav');

const meta: Meta<typeof FluentSideNav> = {
  title: 'Components/Side Nav',
  component: FluentSideNav,
  args,
  argTypes: reactArgTypes,
  parameters: {
    actions: {
      handles: events,
    },
  },
};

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

export default meta;

type Story = StoryObj<typeof FluentSideNav | typeof args>;

export const Default: Story = {
  render: args => (
    <>
      <style>{`
        .navWrapper {
          max-width: 260px;
        }
      `}</style>
      <div className="navWrapper">
        <FluentSideNav {...args}>
          <FluentNavHeading>Home</FluentNavHeading>
          <FluentNavItem {...args} label="Dashboard" href="javascript:;">
            <FluentIcon {...args} slot="icon" url={boardRegular} selected-url={boardFilled} />
          </FluentNavItem>
          <FluentNavItem {...args} label="Announcements" href="javascript:;" selected>
            <FluentIcon {...args} slot="icon" url={megaphoneRegular} selected-url={megaphoneFilled} />
          </FluentNavItem>
          <FluentNavItem {...args} label="Job Postings" expanded>
            <FluentIcon {...args} slot="icon" url={personLightbulbRegular} selected-url={personLightbulbFilled} />
            <FluentNavItem label="Openings" href="javascript:;"></FluentNavItem>
            <FluentNavItem label="Submissions" href="javascript:;"></FluentNavItem>
          </FluentNavItem>
          <FluentNavItem {...args} label="Career Development">
            <FluentIcon {...args} slot="icon" url={personSearchRegular} selected-url={personSearchFilled} />
            <FluentNavItem label="Career Paths" href="javascript:;"></FluentNavItem>
            <FluentNavItem label="Planning" href="javascript:;"></FluentNavItem>
          </FluentNavItem>
          <FluentNavItem {...args} label="Profile Search" href="javascript:;">
            <FluentIcon {...args} slot="icon" url={previewLinkRegular} selected-url={previewLinkFilled} />
          </FluentNavItem>
        </FluentSideNav>
      </div>
    </>
  ),
};

export const SplitControl: Story = {
  render: args => (
    <>
      <style>{`
        .navWrapper {
          max-width: 260px;
          height: calc(100vh - 80px);
          box-shadow: 0px 6.4px 14.4px 0px #00000022;
          padding: 6px 0;
          overflow: auto;
          background-color: var(--neutral-background4);
        }
      `}</style>
      <div className="navWrapper">
        <FluentSideNav {...args}>
          <FluentNavHeading>Home</FluentNavHeading>
          <FluentNavItem {...args} label="Dashboard">
            <FluentIcon {...args} slot="icon" url={boardRegular} selected-url={boardFilled} />
          </FluentNavItem>
          <FluentNavItem {...args} label="Announcements" selected>
            <FluentIcon {...args} slot="icon" url={megaphoneRegular} selected-url={megaphoneFilled} />
          </FluentNavItem>
          <FluentNavItem {...args} label="Job Postings" split expanded>
            <FluentIcon {...args} slot="icon" url={personLightbulbRegular} selected-url={personLightbulbFilled} />
            <FluentNavItem label="Openings"></FluentNavItem>
            <FluentNavItem label="Submissions"></FluentNavItem>
          </FluentNavItem>
          <FluentNavItem {...args} label="Career Development" split>
            <FluentIcon {...args} slot="icon" url={personSearchRegular} selected-url={personSearchFilled} />
            <FluentNavItem label="Career Paths"></FluentNavItem>
            <FluentNavItem label="Planning"></FluentNavItem>
          </FluentNavItem>
          <FluentNavItem {...args} label="Profile Search">
            <FluentIcon {...args} slot="icon" url={previewLinkRegular} selected-url={previewLinkFilled} />
          </FluentNavItem>
        </FluentSideNav>
      </div>
    </>
  ),
};

export const Size: Story = {
  render: args => (
    <>
      <style>{`
        .navWrapper {
          max-width: 260px;
        }
      `}</style>
      <div className="navWrapper">
        <FluentSideNav {...args} size="small">
          <FluentNavHeading>Home</FluentNavHeading>
          <FluentNavItem {...args} label="Dashboard">
            <FluentIcon {...args} slot="icon" url={boardRegular} selected-url={boardFilled} />
          </FluentNavItem>
          <FluentNavItem {...args} label="Announcements" selected>
            <FluentIcon {...args} slot="icon" url={megaphoneRegular} selected-url={megaphoneFilled} />
          </FluentNavItem>
          <FluentNavItem {...args} label="Job Postings" expanded>
            <FluentIcon {...args} slot="icon" url={personLightbulbRegular} selected-url={personLightbulbFilled} />
            <FluentNavItem label="Openings"></FluentNavItem>
            <FluentNavItem label="Submissions"></FluentNavItem>
          </FluentNavItem>
          <FluentNavItem {...args} label="Career Development">
            <FluentIcon {...args} slot="icon" url={personSearchRegular} selected-url={personSearchFilled} />
            <FluentNavItem label="Career Paths"></FluentNavItem>
            <FluentNavItem label="Planning"></FluentNavItem>
          </FluentNavItem>
          <FluentNavItem {...args} label="Profile Search">
            <FluentIcon {...args} slot="icon" url={previewLinkRegular} selected-url={previewLinkFilled} />
          </FluentNavItem>
        </FluentSideNav>
      </div>
    </>
  ),
};
