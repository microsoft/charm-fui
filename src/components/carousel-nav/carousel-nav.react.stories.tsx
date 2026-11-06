// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import React from 'react';
import { Meta, StoryObj } from '@storybook/react-vite';
import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import { FluentCarousel, FluentCarouselItem, FluentCarouselNav } from '../../../react/index.js';

const { reactArgs, reactArgTypes, events } = getStorybookHelpers('fui-carousel-nav');

const meta: Meta<typeof FluentCarouselNav> = {
  title: 'Components/Carousel Nav',
  component: FluentCarouselNav,
  args: reactArgs,
  argTypes: reactArgTypes,
  parameters: {
    actions: {
      handles: events,
    },
  },
};

export default meta;

type Story = StoryObj<typeof FluentCarouselNav | typeof reactArgs>;

const basicCarouselCardStyle = `
  [carousel-item] {
    display: flex;
    background-color: var(--brand-background2);
    border: 1px solid var(--brand-background);
    align-items: center;
    justify-content: center;
    height: 200px;
  }
  fui-carousel {
    background-color: var(--neutral-background4);
    padding: var(--spacing-lg);
  }
`;

const THUMBNAIL_IMAGES = [
  {
    previewUrl: 'https://fabricweb.azureedge.net/fabric-website/assets/images/swatch-picker/sea-swatch.jpg',
    url: 'https://fabricweb.azureedge.net/fabric-website/assets/images/swatch-picker/sea-full-img.jpg',
    label: 'sea',
  },
  {
    previewUrl: 'https://fabricweb.azureedge.net/fabric-website/assets/images/swatch-picker/bridge-swatch.jpg',
    url: 'https://fabricweb.azureedge.net/fabric-website/assets/images/swatch-picker/bridge-full-img.jpg',
    label: 'bridge',
  },
  {
    previewUrl: 'https://fabricweb.azureedge.net/fabric-website/assets/images/swatch-picker/park-swatch.jpg',
    url: 'https://fabricweb.azureedge.net/fabric-website/assets/images/swatch-picker/park-full-img.jpg',
    label: 'park',
  },
];

export const PipsDefault: Story = {
  render: args => (
    <>
      <style>{basicCarouselCardStyle}</style>
      <FluentCarousel>
        <FluentCarouselItem>Content One</FluentCarouselItem>
        <FluentCarouselItem>Content Two</FluentCarouselItem>
        <FluentCarouselItem>Content Three</FluentCarouselItem>
        <FluentCarouselItem>Content Four</FluentCarouselItem>
        <FluentCarouselNav slot="nav" {...args} />
      </FluentCarousel>
    </>
  ),
  args: {
    navType: 'pips',
  },
};

export const PipsLarge: Story = {
  render: args => (
    <>
      <style>{basicCarouselCardStyle}</style>
      <FluentCarousel>
        <FluentCarouselItem>Content One</FluentCarouselItem>
        <FluentCarouselItem>Content Two</FluentCarouselItem>
        <FluentCarouselItem>Content Three</FluentCarouselItem>
        <FluentCarouselItem>Content Four</FluentCarouselItem>
        <FluentCarouselNav slot="nav" {...args} />
      </FluentCarousel>
    </>
  ),
  args: {
    navType: 'pips-large',
  },
};

export const PipsCompact: Story = {
  render: args => (
    <>
      <style>{basicCarouselCardStyle}</style>
      <FluentCarousel>
        <FluentCarouselItem>Content One</FluentCarouselItem>
        <FluentCarouselItem>Content Two</FluentCarouselItem>
        <FluentCarouselItem>Content Three</FluentCarouselItem>
        <FluentCarouselItem>Content Four</FluentCarouselItem>
        <FluentCarouselItem>Content Five</FluentCarouselItem>
        <FluentCarouselItem>Content Six</FluentCarouselItem>
        <FluentCarouselItem>Content Seven</FluentCarouselItem>
        <FluentCarouselItem>Content Eight</FluentCarouselItem>
        <FluentCarouselNav slot="nav" {...args} />
      </FluentCarousel>
    </>
  ),
  args: {
    navType: 'pips-compact',
  },
};

export const Thumbnails: Story = {
  render: args => (
    <>
      <style>{`
        .carousel-img {
          height: 100%;
          width: 100%;
          object-fit: cover;
        }
        fui-carousel {
          background-color: var(--neutral-background4);
          padding: var(--spacing-lg);
        }
      `}</style>
      <FluentCarousel>
        {THUMBNAIL_IMAGES.map(({ url: src, previewUrl: thumbnail }, index) => (
          <FluentCarouselItem key={index}>
            <img className="carousel-img" src={src} alt={`Image ${index + 1}`} />
            <img src={thumbnail} alt={`Thumbnail ${index + 1}`} slot="thumbnail" />
          </FluentCarouselItem>
        ))}
        <FluentCarouselNav slot="nav" {...args} />
      </FluentCarousel>
    </>
  ),
  args: {
    navType: 'thumbnails',
  },
};

export const Number: Story = {
  render: args => (
    <>
      <style>{basicCarouselCardStyle}</style>
      <FluentCarousel>
        <FluentCarouselItem>Content One</FluentCarouselItem>
        <FluentCarouselItem>Content Two</FluentCarouselItem>
        <FluentCarouselItem>Content Three</FluentCarouselItem>
        <FluentCarouselItem>Content Four</FluentCarouselItem>
        <FluentCarouselItem>Content Five</FluentCarouselItem>
        <FluentCarouselNav slot="nav" {...args} />
      </FluentCarousel>
    </>
  ),
  args: {
    navType: 'number',
  },
};

export const Letter: Story = {
  render: args => (
    <>
      <style>{basicCarouselCardStyle}</style>
      <FluentCarousel>
        <FluentCarouselItem>Content One</FluentCarouselItem>
        <FluentCarouselItem>Content Two</FluentCarouselItem>
        <FluentCarouselItem>Content Three</FluentCarouselItem>
        <FluentCarouselItem>Content Four</FluentCarouselItem>
        <FluentCarouselItem>Content Five</FluentCarouselItem>
        <FluentCarouselNav slot="nav" {...args} />
      </FluentCarousel>
    </>
  ),
  args: {
    navType: 'letter',
  },
};

export const Buttons: Story = {
  render: args => (
    <>
      <style>{basicCarouselCardStyle}</style>
      <FluentCarousel>
        <FluentCarouselItem>Content One</FluentCarouselItem>
        <FluentCarouselItem>Content Two</FluentCarouselItem>
        <FluentCarouselItem>Content Three</FluentCarouselItem>
        <FluentCarouselItem>Content Four</FluentCarouselItem>
        <FluentCarouselItem>Content Five</FluentCarouselItem>
        <FluentCarouselNav slot="nav" {...args} />
      </FluentCarousel>
    </>
  ),
  args: {
    navType: 'buttons',
  },
};

export const Select: Story = {
  render: args => (
    <>
      <style>{basicCarouselCardStyle}</style>
      <FluentCarousel>
        <FluentCarouselItem>Content One</FluentCarouselItem>
        <FluentCarouselItem>Content Two</FluentCarouselItem>
        <FluentCarouselItem>Content Three</FluentCarouselItem>
        <FluentCarouselItem>Content Four</FluentCarouselItem>
        <FluentCarouselItem>Content Five</FluentCarouselItem>
        <FluentCarouselNav slot="nav" {...args} />
      </FluentCarousel>
    </>
  ),
  args: {
    navType: 'select',
  },
};

export const ManyItems: Story = {
  render: args => (
    <>
      <style>{basicCarouselCardStyle}</style>
      <FluentCarousel>
        {Array.from({ length: 12 }, (_, i) => (
          <FluentCarouselItem key={i}>Content {i + 1}</FluentCarouselItem>
        ))}
        <FluentCarouselNav slot="nav" {...args} />
      </FluentCarousel>
    </>
  ),
  args: {
    navType: 'pips-compact',
  },
};
