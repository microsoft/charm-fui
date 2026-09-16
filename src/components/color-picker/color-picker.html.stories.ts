import { Meta, StoryObj } from '@storybook/web-components-vite';
import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import { html } from 'lit';
import './index.js';
import type { FluentColorPicker } from './index.js';

const { args, argTypes, events, template } = getStorybookHelpers('fui-color-picker');

const meta: Meta<FluentColorPicker> = {
  title: 'Components/Color Picker',
  component: 'fui-color-picker',
  args,
  argTypes,
  parameters: {
    actions: {
      handles: events,
    },
  },
};

export default meta;

type Story = StoryObj<FluentColorPicker & typeof args>;

export const Default: Story = {
  render: args =>
    template(
      args,
      html`
        <fui-color-area></fui-color-area>
        <fui-color-slider></fui-color-slider>
        <fui-alpha-slider></fui-alpha-slider>
      `
    ),
  args: {
    label: 'Color picker',
  },
};

export const WithoutAlpha: Story = {
  render: args =>
    template(
      args,
      html`
        <fui-color-area></fui-color-area>
        <fui-color-slider></fui-color-slider>
      `
    ),
  args: {
    label: 'Color picker without transparency',
  },
};

export const Disabled: Story = {
  render: args =>
    template(
      args,
      html`
        <fui-color-area></fui-color-area>
        <fui-color-slider></fui-color-slider>
        <fui-alpha-slider></fui-alpha-slider>
      `
    ),
  args: {
    label: 'Disabled color picker',
    disabled: true,
  },
};

export const SaturationSlider: Story = {
  render: args =>
    template(
      args,
      html`
        <fui-color-area></fui-color-area>
        <fui-color-slider channel="saturation"></fui-color-slider>
        <fui-color-slider channel="value"></fui-color-slider>
        <fui-alpha-slider></fui-alpha-slider>
      `
    ),
  args: {
    label: 'Color picker with saturation and value sliders',
  },
};
