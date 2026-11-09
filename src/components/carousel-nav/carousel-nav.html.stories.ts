// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { StoryObj } from '@storybook/web-components-vite';
import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import { html } from 'lit/static-html.js';
import '../carousel-item/index.js';
import './index.js';
import '../carousel/index.js';
import '../input/index.js';
import type { FluentCarouselNav } from './index.js';

const { args, argTypes, events, template } = getStorybookHelpers('fui-carousel-nav');

export default {
  title: 'Components/Carousel Nav',
  component: 'fui-carousel-nav',
  args,
  argTypes,
  parameters: {
    actions: {
      handles: events,
    },
  },
};

type Story = StoryObj<FluentCarouselNav & typeof args>;

const basicCarouselStyle = html` <style>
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
</style>`;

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
  render: args =>
    html`${basicCarouselStyle}
      <fui-carousel>
        <fui-carousel-item> Content One </fui-carousel-item>
        <fui-carousel-item> Content Two </fui-carousel-item>
        <fui-carousel-item> Content Three </fui-carousel-item>
        <fui-carousel-item> Content Four </fui-carousel-item>
        ${template(args, html``)}
      </fui-carousel>`,
  args: {
    'nav-type': 'pips',
    slot: 'nav',
  },
};

export const PipsLarge: Story = {
  render: args =>
    html`${basicCarouselStyle}
      <fui-carousel>
        <fui-carousel-item> Content One </fui-carousel-item>
        <fui-carousel-item> Content Two </fui-carousel-item>
        <fui-carousel-item> Content Three </fui-carousel-item>
        <fui-carousel-item> Content Four </fui-carousel-item>
        ${template(args, html``)}
      </fui-carousel>`,
  args: {
    'nav-type': 'pips-large',
    slot: 'nav',
  },
};

export const PipsCompact: Story = {
  render: args =>
    html`${basicCarouselStyle}
      <fui-carousel>
        <fui-carousel-item> Content One </fui-carousel-item>
        <fui-carousel-item> Content Two </fui-carousel-item>
        <fui-carousel-item> Content Three </fui-carousel-item>
        <fui-carousel-item> Content Four </fui-carousel-item>
        <fui-carousel-item> Content Five </fui-carousel-item>
        <fui-carousel-item> Content Six </fui-carousel-item>
        <fui-carousel-item> Content Seven </fui-carousel-item>
        <fui-carousel-item> Content Eight </fui-carousel-item>
        ${template(args, html``)}
      </fui-carousel>`,
  args: {
    'nav-type': 'pips-compact',
    slot: 'nav',
  },
};

export const Thumbnails: Story = {
  render: args =>
    html` <style>
        .carousel-img {
          height: 100%;
          width: 100%;
          object-fit: cover;
        }
        fui-carousel {
          background-color: var(--neutral-background4);
          padding: var(--spacing-lg);
        }
      </style>
      <fui-carousel>
        ${THUMBNAIL_IMAGES.map(
          ({ url: src, previewUrl: thumbnail }, index) =>
            html`<fui-carousel-item
              ><img class="carousel-img" src="${src}" alt="Image ${index + 1}" /><img
                src="${thumbnail}"
                alt="Thumbnail ${index + 1}"
                slot="thumbnail"
            /></fui-carousel-item>`
        )}
        ${template(args, html``)}
      </fui-carousel>`,
  args: {
    'nav-type': 'thumbnails',
    slot: 'nav',
  },
};

export const Number: Story = {
  render: args =>
    html`${basicCarouselStyle}
      <fui-carousel>
        <fui-carousel-item> Content One </fui-carousel-item>
        <fui-carousel-item> Content Two </fui-carousel-item>
        <fui-carousel-item> Content Three </fui-carousel-item>
        <fui-carousel-item> Content Four </fui-carousel-item>
        <fui-carousel-item> Content Five </fui-carousel-item>
        ${template(args, html``)}
      </fui-carousel>`,
  args: {
    'nav-type': 'number',
    slot: 'nav',
  },
};

export const Letter: Story = {
  render: args =>
    html`${basicCarouselStyle}
      <fui-carousel>
        <fui-carousel-item> Content One </fui-carousel-item>
        <fui-carousel-item> Content Two </fui-carousel-item>
        <fui-carousel-item> Content Three </fui-carousel-item>
        <fui-carousel-item> Content Four </fui-carousel-item>
        <fui-carousel-item> Content Five </fui-carousel-item>
        ${template(args, html``)}
      </fui-carousel>`,
  args: {
    'nav-type': 'letter',
    slot: 'nav',
  },
};

export const Buttons: Story = {
  render: args =>
    html`${basicCarouselStyle}
      <fui-carousel>
        <fui-carousel-item> Content One </fui-carousel-item>
        <fui-carousel-item> Content Two </fui-carousel-item>
        <fui-carousel-item> Content Three </fui-carousel-item>
        <fui-carousel-item> Content Four </fui-carousel-item>
        <fui-carousel-item> Content Five </fui-carousel-item>
        ${template(args, html``)}
      </fui-carousel>`,
  args: {
    'nav-type': 'buttons',
    slot: 'nav',
  },
};

export const Select: Story = {
  render: args =>
    html`${basicCarouselStyle}
      <fui-carousel>
        <fui-carousel-item> Content One </fui-carousel-item>
        <fui-carousel-item> Content Two </fui-carousel-item>
        <fui-carousel-item> Content Three </fui-carousel-item>
        <fui-carousel-item> Content Four </fui-carousel-item>
        <fui-carousel-item> Content Five </fui-carousel-item>
        ${template(args, html``)}
      </fui-carousel>`,
  args: {
    'nav-type': 'select',
    slot: 'nav',
  },
};

export const ManyItems: Story = {
  render: args =>
    html`${basicCarouselStyle}
      <fui-carousel>
        ${Array.from({ length: 12 }, (_, i) => html`<fui-carousel-item> Content ${i + 1} </fui-carousel-item>`)}
        ${template(args, html``)}
      </fui-carousel>`,
  args: {
    'nav-type': 'pips-compact',
    slot: 'nav',
  },
};
