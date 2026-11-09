// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import React, { useState } from 'react';
import { Meta, StoryObj } from '@storybook/react-vite';
import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import { FluentButton, FluentDisclosure, FluentIcon } from '../../../react/index.js';

const { reactArgs, reactArgTypes, events } = getStorybookHelpers('FluentDisclosure');

const meta: Meta<typeof FluentDisclosure> = {
  title: 'Components/Disclosure',
  component: FluentDisclosure,
  args: reactArgs,
  argTypes: reactArgTypes,
  parameters: {
    actions: {
      handles: events,
    },
  },
};

export default meta;

type Story = StoryObj<typeof FluentDisclosure | typeof reactArgs>;

export const Default: Story = {
  render: () => (
    <div>
      <FluentDisclosure>
        <h3 slot="trigger">
          <FluentButton>Heading</FluentButton>
        </h3>
        Content region
      </FluentDisclosure>
    </div>
  ),
};

export const ExpandDownwards: Story = {
  render: () => (
    <FluentDisclosure contentBelow>
      <h3 slot="trigger">
        <FluentButton>Heading</FluentButton>
      </h3>
      Content region
    </FluentDisclosure>
  ),
};

export const WithPreview: Story = {
  render: () => {
    const [isOpen, setIsOpen] = useState(false);

    return (
      <>
        <style>{`
      :root {
        --disclosure-closed-max-height: 4rem;
        --disclosure-gap: 8px;
      }

      .disclosure-button::part(button-control),
      .disclosure-button::part(button-control):hover,
      .disclosure-button::part(button-control):focus {
        color: var(--body-fg-color);
        background-color: transparent;
        border: none;
        box-shadow: none;
      }
      fui-disclosure[open] .chevron {
        transform: rotate(-180deg);
      }
      `}</style>
        <div style={{ maxWidth: '600px' }}>
          <FluentDisclosure onDisclosureHide={() => setIsOpen(false)} onDisclosureShow={() => setIsOpen(true)}>
            <h3 slot="trigger">
              <FluentButton className="disclosure-button">
                <FluentIcon slot="start" className="chevron" name="chevron-down" />
                <span>{isOpen ? 'Show Less' : 'Show More'}</span>
              </FluentButton>
            </h3>
            This is a disclosure with --disclosure-closed-max-height set to a non-zero value. When closed, only a few
            lines of this text will be shown due to the max-height constraint. When open, all of the content will become
            visible. You can use this to create collapsible previews for long sections of content without hiding them
            entirely. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut
            labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut
            aliquip ex ea commodo consequat.
          </FluentDisclosure>
        </div>
      </>
    );
  },
};

export const Animated: Story = {
  render: () => {
    const [isOpen, setIsOpen] = useState(false);

    return (
      <>
        <style>{`
      :root {
        --disclosure-closed-max-height: 4rem;
        --disclosure-opened-max-height: 16rem;
        --disclosure-gap: 8px;
        --disclosure-show-transition: max-height 0.5s ease-in-out;
        --disclosure-hide-transition: max-height 0.5s ease-in-out;
      }

      .disclosure-button::part(button-control),
      .disclosure-button::part(button-control):hover,
      .disclosure-button::part(button-control):focus {
        color: var(--body-fg-color);
        background-color: transparent;
        border: none;
        box-shadow: none;
      }
      fui-disclosure[open] .chevron {
        transform: rotate(-180deg);
      }
      `}</style>
        <div style={{ maxWidth: '600px' }}>
          <FluentDisclosure onDisclosureHide={() => setIsOpen(false)} onDisclosureShow={() => setIsOpen(true)}>
            <h3 slot="trigger">
              <FluentButton className="disclosure-button">
                <FluentIcon slot="start" className="chevron" name="chevron-down" />
                <span>{isOpen ? 'Show Less' : 'Show More'}</span>
              </FluentButton>
            </h3>
            This is a disclosure with --disclosure-closed-max-height set to a non-zero value. When closed, only a few
            lines of this text will be shown due to the max-height constraint. When open, all of the content will become
            visible. You can use this to create collapsible previews for long sections of content without hiding them
            entirely. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut
            labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut
            aliquip ex ea commodo consequat.
          </FluentDisclosure>
        </div>
      </>
    );
  },
};
