// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import React, { useEffect, useRef, useState } from 'react';
import { Meta, StoryObj } from '@storybook/react-vite';
import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import { FluentButton, FluentDivider, FluentMenu, FluentMenuItem, FluentMenuGroup } from '../../../react/index.js';

const { reactArgs, reactArgTypes, events } = getStorybookHelpers('fui-menu');

const meta: Meta<typeof FluentMenu> = {
  title: 'Components/Menu',
  component: FluentMenu,
  args: reactArgs,
  argTypes: reactArgTypes,
  parameters: {
    actions: {
      handles: events,
    },
  },
};

export default meta;

type Story = StoryObj<typeof FluentMenu | typeof reactArgs>;

export const Default: Story = {
  render: () => (
    <FluentMenu>
      <FluentButton slot="trigger">Open Menu</FluentButton>
      <FluentMenuItem>New</FluentMenuItem>
      <FluentMenuItem>New Window</FluentMenuItem>
      <FluentMenuItem>Open File</FluentMenuItem>
    </FluentMenu>
  ),
};

export const Interaction: Story = {
  render: () => {
    const handleCutClick = () => alert('Cut clicked');
    const handleCopyClick = () => alert('Copy clicked');
    const handlePasteClick = () => alert('Paste clicked');
    return (
      <FluentMenu>
        <FluentButton slot="trigger">Open Menu</FluentButton>
        <FluentMenuItem onClick={handleCutClick}>Cut</FluentMenuItem>
        <FluentMenuItem onClick={handleCopyClick}>Copy</FluentMenuItem>
        <FluentMenuItem onClick={handlePasteClick}>Paste</FluentMenuItem>
      </FluentMenu>
    );
  },
};

export const SecondaryContent: Story = {
  render: () => {
    return (
      <FluentMenu>
        <FluentButton slot="trigger">Open Menu</FluentButton>
        <FluentMenuItem className="hint">
          New
          <div slot="end">Ctrl+N</div>
        </FluentMenuItem>
        <FluentMenuItem className="hint">
          New Window
          <div slot="end">Ctrl+Shift+N</div>
        </FluentMenuItem>
        <FluentMenuItem className="hint">
          Open File
          <div slot="end">Ctrl+O</div>
        </FluentMenuItem>
      </FluentMenu>
    );
  },
};

export const GroupingItems: Story = {
  render: () => (
    <FluentMenu>
      <FluentButton slot="trigger">Open Menu</FluentButton>
      <FluentMenuGroup heading="Section Header" />
      <FluentMenuItem>New</FluentMenuItem>
      <FluentMenuItem>New Window</FluentMenuItem>
      <FluentMenuItem>Open File</FluentMenuItem>
      <FluentDivider />
      <FluentMenuGroup heading="Section Header" />
      <FluentMenuItem>Cut</FluentMenuItem>
      <FluentMenuItem>Copy Window</FluentMenuItem>
      <FluentMenuItem>Paste File</FluentMenuItem>
    </FluentMenu>
  ),
};

export const Responsive = {
  render: () => {
    const resizableContainerRef = useRef<HTMLDivElement>(null);
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const toggleDropdown = () => setIsDropdownOpen(!isDropdownOpen);

    useEffect(() => {
      const resizableContainer = resizableContainerRef.current;
      if (!resizableContainer) return;

      const handleResizeContainerClick = event => {
        if (isDropdownOpen) {
          event.stopPropagation();
          toggleDropdown();
        }
      };

      resizableContainer.addEventListener('click', handleResizeContainerClick, true);

      return () => {
        resizableContainer.removeEventListener('click', handleResizeContainerClick, true);
      };
    }, [isDropdownOpen]);

    return (
      <>
        <style>{`
          #resizable-container {
            display: block;
            width: 474px;
            height: 406px;
            border: 2px solid var(--brand-background);
            resize: both;
            overflow: hidden;
            padding: 20px 10px 10px;
            position: relative;
          }
          #resizable-container::before {
            content: 'Resizable Area';
            position: absolute;
            top: 0px;
            left: 0px;
            padding: 1px 4px;
            background-color: var(--brand-background);
            color: var(--neutral-foreground-on-brand);
            pointer-events: none;
            letter-spacing: 1px;
            line-height: 1;
            font-family: var(--font-family-base), monospace;
            font-weight: 900;
            font-size: 15px;
          }
          #dropdown {
            position: absolute;
            left: 40%;
            top: 10%;
          }
        `}</style>
        <div id="resizable-container" ref={resizableContainerRef}>
          <FluentMenu id="dropdown">
            <FluentButton slot="trigger" onClick={toggleDropdown}>
              Open Menu
            </FluentButton>
            <FluentMenuItem>New</FluentMenuItem>
            <FluentMenuItem>New Window</FluentMenuItem>
            <FluentMenuItem>Open File</FluentMenuItem>
            <FluentMenuItem>
              Toggle Menu
              <FluentMenuItem>General</FluentMenuItem>
              <FluentMenuItem>Advanced</FluentMenuItem>
            </FluentMenuItem>
          </FluentMenu>
        </div>
      </>
    );
  },
};
