// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import React from 'react';
import { Meta, StoryObj } from '@storybook/react-vite';
import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import { FluentButton, FluentTooltip } from '../../../react/index.js';
import { FluentIcon } from '../../../react/index.js';

const { reactArgs, reactArgTypes, events } = getStorybookHelpers('fui-tooltip');

const meta: Meta<typeof FluentTooltip> = {
  title: 'Components/Tooltip',
  component: FluentTooltip,
  args: reactArgs,
  argTypes: reactArgTypes,
  parameters: {
    actions: {
      handles: events,
    },
  },
};

export default meta;

type Story = StoryObj<typeof FluentTooltip | typeof reactArgs>;

export const Default: Story = {
  render: args => <FluentTooltip {...args}>{args['default-slot']}</FluentTooltip>,
  args: {
    'default-slot': <FluentButton>Hover</FluentButton>,
    content: 'Example tooltip',
  },
};

export const Inverted: Story = {
  render: args => <FluentTooltip {...args}>{args['default-slot']}</FluentTooltip>,
  args: {
    appearance: 'inverted',
    'default-slot': <FluentButton>Hover</FluentButton>,
    content: 'Example inverted tooltip',
  },
};

export const WithArrow: Story = {
  render: args => <FluentTooltip {...args}>{args['default-slot']}</FluentTooltip>,
  args: {
    arrow: true,
    'default-slot': <FluentButton>Hover</FluentButton>,
    content: 'Example tooltip with an arrow',
  },
};

export const Styled: Story = {
  render: args => (
    <FluentTooltip
      {...args}
      style={{
        '--tooltip-bg-color': 'var(--brand-background)',
        color: 'var(--neutral-foreground-inverted)',
      }}
      content="Styled"
    >
      {args['default-slot']}
    </FluentTooltip>
  ),
  args: {
    arrow: true,
    'default-slot': <FluentButton>Hover</FluentButton>,
  },
};

export const Controlled: Story = {
  render: () => {
    const [visible, setVisible] = React.useState(false);

    return (
      <FluentTooltip
        open={visible}
        trigger="manual"
        content="The visibility is controlled through parent component state"
      >
        <FluentButton onFocus={() => setVisible(true)} onBlur={() => setVisible(false)}>
          Hover
        </FluentButton>
      </FluentTooltip>
    );
  },
};

export const Positioning: Story = {
  render: args => {
    const placements = [
      'top-start',
      'top',
      'top-end',
      'bottom-start',
      'bottom',
      'bottom-end',
      'start-top',
      'start',
      'start-bottom',
      'end-top',
      'end',
      'end-bottom',
    ];
    return (
      <div style={{ padding: '25px' }}>
        {placements.map(placement => (
          <FluentTooltip {...args} arrow content={placement} placement={placement}>
            <FluentButton>{placement}</FluentButton>
          </FluentTooltip>
        ))}
      </div>
    );
  },
};

export const Icon: Story = {
  render: args => (
    <div className="d-flex gap-sm align-center">
      This is an icon with a Tooltip to show extra information
      <FluentTooltip {...args}>{args['default-slot']}</FluentTooltip>
    </div>
  ),
  args: {
    arrow: true,
    'default-slot': (
      <FluentButton iconOnly appearance="subtle" size="small">
        <FluentIcon name="warning-shield"></FluentIcon>
      </FluentButton>
    ),
    content: 'Tooltip content must never contain focusable elements.',
  },
};
