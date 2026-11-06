// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import React from 'react';
import { Meta, StoryObj } from '@storybook/react-vite';
import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import { FluentCarousel, FluentCarouselItem, FluentCarouselNav } from '../../../react/index.js';

const { reactArgs, reactArgTypes, events } = getStorybookHelpers('fui-carousel');

const meta: Meta<typeof FluentCarousel> = {
  title: 'Components/Carousel',
  component: FluentCarousel,
  args: reactArgs,
  argTypes: reactArgTypes,
  parameters: {
    actions: {
      handles: events,
    },
  },
};

export default meta;

type Story = StoryObj<typeof FluentCarousel | typeof reactArgs>;

const IMAGES = [
  {
    previewUrl: 'https://fabricweb.azureedge.net/fabric-website/assets/images/swatch-picker/sea-swatch.jpg',
    url: 'https://fabricweb.azureedge.net/fabric-website/assets/images/swatch-picker/sea-full-img.jpg',
    label: 'sea',
  },
  {
    previewUrl: 'https://fabricweb.azureedge.net/fabric-website/assets/images/swatch-picker/bridge-swatch.jpg',
    url: 'https://fabricweb.azureedge.net/fabric-website/assets/images/swatch-picker/bridge-full-img.jpg',
    label: 'bridge',
    disabled: true,
  },
  {
    previewUrl: 'https://fabricweb.azureedge.net/fabric-website/assets/images/swatch-picker/park-swatch.jpg',
    url: 'https://fabricweb.azureedge.net/fabric-website/assets/images/swatch-picker/park-full-img.jpg',
    label: 'park',
  },
];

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

export const Default: Story = {
  render: args => (
    <>
      <style>{basicCarouselCardStyle}</style>
      <FluentCarousel {...args}>
        <FluentCarouselItem>Content One</FluentCarouselItem>
        <FluentCarouselItem>Content Two</FluentCarouselItem>
        <FluentCarouselItem>Content Three</FluentCarouselItem>
        <FluentCarouselItem>Content Four</FluentCarouselItem>
        <FluentCarouselNav slot="nav" />
      </FluentCarousel>
    </>
  ),
  args: {
    heading: 'Descriptive title',
    description: 'Description of content in the carousel',
  },
};

export const NavGrouped: Story = {
  render: args => (
    <>
      <style>{basicCarouselCardStyle}</style>
      <FluentCarousel {...args}>
        <FluentCarouselItem>Content One</FluentCarouselItem>
        <FluentCarouselItem>Content Two</FluentCarouselItem>
        <FluentCarouselItem>Content Three</FluentCarouselItem>
        <FluentCarouselItem>Content Four</FluentCarouselItem>
        <FluentCarouselNav slot="nav" />
      </FluentCarousel>
    </>
  ),
  args: {
    heading: 'Carousel with Grouped Chevrons',
    chevrons: 'grouped',
  },
};

export const NavOverlay: Story = {
  render: args => (
    <>
      <style>{basicCarouselCardStyle}</style>
      <FluentCarousel {...args}>
        <FluentCarouselItem>Content One</FluentCarouselItem>
        <FluentCarouselItem>Content Two</FluentCarouselItem>
        <FluentCarouselItem>Content Three</FluentCarouselItem>
        <FluentCarouselItem>Content Four</FluentCarouselItem>
        <FluentCarouselNav slot="nav" />
      </FluentCarousel>
    </>
  ),
  args: {
    heading: 'Carousel with Navigation Overlay',
    chevrons: 'edges',
    navOverlay: true,
  },
};

export const ChevronsCentered: Story = {
  render: args => (
    <>
      <style>{basicCarouselCardStyle}</style>
      <FluentCarousel {...args}>
        <FluentCarouselItem>Content One</FluentCarouselItem>
        <FluentCarouselItem>Content Two</FluentCarouselItem>
        <FluentCarouselItem>Content Three</FluentCarouselItem>
        <FluentCarouselItem>Content Four</FluentCarouselItem>
        <FluentCarouselNav slot="nav" />
      </FluentCarousel>
    </>
  ),
  args: {
    heading: 'Carousel with Centered Chevrons',
    description: 'Description of content in the carousel',
    chevrons: 'center',
  },
};

export const ChevronsCenteredOverlay: Story = {
  render: args => (
    <>
      <style>{basicCarouselCardStyle}</style>
      <FluentCarousel {...args}>
        <FluentCarouselItem>Content One</FluentCarouselItem>
        <FluentCarouselItem>Content Two</FluentCarouselItem>
        <FluentCarouselItem>Content Three</FluentCarouselItem>
        <FluentCarouselItem>Content Four</FluentCarouselItem>
        <FluentCarouselNav slot="nav" />
      </FluentCarousel>
    </>
  ),
  args: {
    heading: 'Carousel with Chevron Overlay',
    chevrons: 'center-overlay',
  },
};

export const Loop: Story = {
  render: args => (
    <>
      <style>{basicCarouselCardStyle}</style>
      <FluentCarousel {...args}>
        <FluentCarouselItem>Content One</FluentCarouselItem>
        <FluentCarouselItem>Content Two</FluentCarouselItem>
        <FluentCarouselItem>Content Three</FluentCarouselItem>
        <FluentCarouselItem>Content Four</FluentCarouselItem>
        <FluentCarouselNav slot="nav" />
      </FluentCarousel>
    </>
  ),
  args: {
    heading: 'Carousel with Loop',
    loop: true,
  },
};

export const Autoplay: Story = {
  render: args => (
    <>
      <style>{basicCarouselCardStyle}</style>
      <FluentCarousel {...args}>
        <FluentCarouselItem>Content One</FluentCarouselItem>
        <FluentCarouselItem>Content Two</FluentCarouselItem>
        <FluentCarouselItem>Content Three</FluentCarouselItem>
        <FluentCarouselItem>Content Four</FluentCarouselItem>
        <FluentCarouselNav slot="nav" />
      </FluentCarousel>
    </>
  ),
  args: {
    autoplay: 3000,
    heading: 'Carousel with Autoplay',
  },
};

export const Peek: Story = {
  render: args => (
    <>
      <style>{basicCarouselCardStyle}</style>
      <FluentCarousel {...args}>
        <FluentCarouselItem>Content One</FluentCarouselItem>
        <FluentCarouselItem>Content Two</FluentCarouselItem>
        <FluentCarouselItem>Content Three</FluentCarouselItem>
        <FluentCarouselItem>Content Four</FluentCarouselItem>
        <FluentCarouselNav slot="nav" />
      </FluentCarousel>
    </>
  ),
  args: {
    heading: 'Carousel Peek',
    peek: true,
  },
};

export const Images: Story = {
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
      <FluentCarousel {...args}>
        {IMAGES.map(({ url: src }, index) => (
          <FluentCarouselItem key={index}>
            <img className="carousel-img" src={src} alt={`Image ${index + 1}`} />
          </FluentCarouselItem>
        ))}
        <FluentCarouselNav slot="nav" />
      </FluentCarousel>
    </>
  ),
  args: {
    heading: 'Images with Overlay',
    navOverlay: true,
    chevrons: 'center',
  },
};

export const ImagesWithChevronOverlay: Story = {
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
          --chevron-background-color: var(--neutral-background2);
          --chevron-padding-x: var(--spacing-sm);
          --chevron-padding-y: var(--spacing-sm);
          --chevron-border-radius: var(--border-radius-circular);
        }
      `}</style>
      <FluentCarousel {...args}>
        {IMAGES.map(({ url: src, previewUrl: thumbnail }, index) => (
          <FluentCarouselItem key={index}>
            <img className="carousel-img" src={src} alt={`Image ${index + 1}`} />
            <img src={thumbnail} alt={`Thumbnail ${index + 1}`} slot="thumbnail" />
          </FluentCarouselItem>
        ))}
        <FluentCarouselNav slot="nav" navType="thumbnails" />
      </FluentCarousel>
    </>
  ),
  args: {
    heading: 'Images with Chevron Overlay',
    chevrons: 'center-overlay',
  },
};

export const MultiItems: Story = {
  render: args => (
    <>
      <style>{`
        .multi-slide {
          display: flex;
          height: 100%;
          gap: var(--spacing-md);
          padding: var(--spacing-md);
          box-sizing: border-box;
        }
        .multi-slide-card {
          flex: 1;
          border-radius: var(--border-radius-xl);
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--neutral-foreground-on-brand);
          font-weight: var(--font-weight-semi-bold);
          font-size: var(--font-size-base300);
        }
        [carousel-item] {
          height: 200px;
          background-color: var(--neutral-background2);
        }
        fui-carousel {
          background-color: var(--neutral-background4);
          padding: var(--spacing-lg);
        }
        .card-1 { background-color: var(--color-brand-30); }
        .card-2 { background-color: var(--color-brand-50); }
        .card-3 { background-color: var(--color-brand-70); }
        .card-4 { background-color: var(--color-brand-40); }
        .card-5 { background-color: var(--color-brand-60); }
        .card-6 { background-color: var(--color-brand-80); }
        .card-7 { background-color: var(--color-brand-30); }
        .card-8 { background-color: var(--color-brand-50); }
        .card-9 { background-color: var(--color-brand-70); }
        .fluent-dark .card-1 { background-color: var(--color-brand-60); }
        .fluent-dark .card-2 { background-color: var(--color-brand-70); }
        .fluent-dark .card-3 { background-color: var(--color-brand-80); }
        .fluent-dark .card-4 { background-color: var(--color-brand-70); }
        .fluent-dark .card-5 { background-color: var(--color-brand-80); }
        .fluent-dark .card-6 { background-color: var(--color-brand-90); }
        .fluent-dark .card-7 { background-color: var(--color-brand-50); }
        .fluent-dark .card-8 { background-color: var(--color-brand-60); }
        .fluent-dark .card-9 { background-color: var(--color-brand-70); }
      `}</style>
      <FluentCarousel {...args}>
        <FluentCarouselItem>
          <div className="multi-slide">
            <div className="multi-slide-card card-1">Item 1</div>
            <div className="multi-slide-card card-2">Item 2</div>
            <div className="multi-slide-card card-3">Item 3</div>
          </div>
        </FluentCarouselItem>
        <FluentCarouselItem>
          <div className="multi-slide">
            <div className="multi-slide-card card-4">Item 4</div>
            <div className="multi-slide-card card-5">Item 5</div>
            <div className="multi-slide-card card-6">Item 6</div>
          </div>
        </FluentCarouselItem>
        <FluentCarouselItem>
          <div className="multi-slide">
            <div className="multi-slide-card card-7">Item 7</div>
            <div className="multi-slide-card card-8">Item 8</div>
            <div className="multi-slide-card card-9">Item 9</div>
          </div>
        </FluentCarouselItem>
        <FluentCarouselNav slot="nav" />
      </FluentCarousel>
    </>
  ),
  args: {
    heading: 'Multiple items per slide',
    description: 'Each slide contains three items displayed side by side',
  },
};

export const NavTop: Story = {
  render: args => (
    <>
      <style>{basicCarouselCardStyle}</style>
      <FluentCarousel {...args}>
        <FluentCarouselItem>Content One</FluentCarouselItem>
        <FluentCarouselItem>Content Two</FluentCarouselItem>
        <FluentCarouselItem>Content Three</FluentCarouselItem>
        <FluentCarouselItem>Content Four</FluentCarouselItem>
        <FluentCarouselItem>Content Five</FluentCarouselItem>
        <FluentCarouselNav slot="nav" />
      </FluentCarousel>
    </>
  ),
  args: {
    heading: 'Navigation on top',
    navTop: true,
    chevrons: 'grouped',
  },
};
