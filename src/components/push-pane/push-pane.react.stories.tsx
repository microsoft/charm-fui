// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import React from 'react';
import { Meta, StoryObj } from '@storybook/react-vite';
import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import { FluentPushPane, FluentButton, FluentIcon } from '../../../react/index.js';

const { reactArgs, reactArgTypes, events } = getStorybookHelpers('fui-push-pane');

const meta: Meta<typeof FluentPushPane> = {
  title: 'Components/Push Pane',
  component: FluentPushPane,
  args: reactArgs,
  argTypes: reactArgTypes,
  parameters: {
    actions: {
      handles: events,
    },
  },
};

export default meta;

type Story = StoryObj<typeof FluentPushPane | typeof reactArgs>;

export const Default: Story = {
  render: () => {
    return (
      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, auto) 1fr' }}>
        <FluentPushPane id="default" heading="Dialog heading">
          <p>Push pane content</p>
        </FluentPushPane>

        <div>
          <FluentButton appearance="outline" toggles="default">
            toggle pane
          </FluentButton>
          <p>
            Integer nec nulla vitae lacus ultricies euismod. Integer libero nulla, ultricies ut rhoncus vestibulum,
            pulvinar vitae metus. Ut rhoncus felis id condimentum pretium. Curabitur ipsum mi, venenatis a quam ut,
            auctor dapibus sem. Proin magna sem, malesuada at lacinia eget, ornare ac erat. Pellentesque nec arcu
            feugiat, luctus justo sit amet, bibendum sem. Ut pellentesque malesuada molestie.
          </p>
          <p>
            Fusce euismod massa at nisi congue, id tempor libero congue. Sed congue elit ac magna efficitur, at placerat
            libero suscipit. Nunc ullamcorper sed ligula sed rutrum. Lorem ipsum dolor sit amet, consectetur adipiscing
            elit. Mauris ultricies tempor orci sit amet molestie. In venenatis vitae nibh sed ultricies. Curabitur
            porttitor justo lectus, et hendrerit tortor egestas quis. Suspendisse vel ante ut nisi porta maximus
            consectetur vitae urna. Suspendisse id nunc scelerisque, porta nunc ut, pulvinar lorem. Curabitur ac nibh ut
            ex pellentesque lacinia ut et erat. Proin ultricies, justo id vehicula rhoncus, nibh tortor fermentum
            mauris, vel hendrerit diam mi pulvinar sem. Sed vitae arcu suscipit, cursus diam cursus, fringilla enim.
            Integer luctus pellentesque leo non rutrum. Nulla a tortor tincidunt libero tincidunt pulvinar. Integer
            vitae semper neque. Morbi sit amet orci ante.
          </p>
          <p>
            Sed congue mauris vel dui viverra maximus. Praesent quis aliquam velit, at scelerisque metus. Nam fringilla
            placerat velit quis egestas. In magna ligula, dictum id lorem eu, auctor faucibus risus. Praesent lacinia
            tincidunt maximus. Etiam libero tellus, fermentum eget ligula id, vestibulum pharetra nunc. Curabitur
            imperdiet nisi non leo iaculis, eu consequat lacus ornare. Praesent consequat laoreet turpis a tincidunt.
            Sed quam neque, scelerisque quis elit a, egestas suscipit enim.
          </p>
        </div>
      </div>
    );
  },
};

export const PositionAtEnd: Story = {
  render: () => {
    return (
      <div style={{ display: 'grid', gridTemplateColumns: '1fr minmax(0, auto)' }}>
        <div>
          <FluentButton appearance="outline" toggles="position">
            toggle pane
          </FluentButton>

          <p>
            Integer nec nulla vitae lacus ultricies euismod. Integer libero nulla, ultricies ut rhoncus vestibulum,
            pulvinar vitae metus. Ut rhoncus felis id condimentum pretium. Curabitur ipsum mi, venenatis a quam ut,
            auctor dapibus sem. Proin magna sem, malesuada at lacinia eget, ornare ac erat. Pellentesque nec arcu
            feugiat, luctus justo sit amet, bibendum sem. Ut pellentesque malesuada molestie.
          </p>
          <p>
            Fusce euismod massa at nisi congue, id tempor libero congue. Sed congue elit ac magna efficitur, at placerat
            libero suscipit. Nunc ullamcorper sed ligula sed rutrum. Lorem ipsum dolor sit amet, consectetur adipiscing
            elit. Mauris ultricies tempor orci sit amet molestie. In venenatis vitae nibh sed ultricies. Curabitur
            porttitor justo lectus, et hendrerit tortor egestas quis. Suspendisse vel ante ut nisi porta maximus
            consectetur vitae urna. Suspendisse id nunc scelerisque, porta nunc ut, pulvinar lorem. Curabitur ac nibh ut
            ex pellentesque lacinia ut et erat. Proin ultricies, justo id vehicula rhoncus, nibh tortor fermentum
            mauris, vel hendrerit diam mi pulvinar sem. Sed vitae arcu suscipit, cursus diam cursus, fringilla enim.
            Integer luctus pellentesque leo non rutrum. Nulla a tortor tincidunt libero tincidunt pulvinar. Integer
            vitae semper neque. Morbi sit amet orci ante.
          </p>
          <p>
            Sed congue mauris vel dui viverra maximus. Praesent quis aliquam velit, at scelerisque metus. Nam fringilla
            placerat velit quis egestas. In magna ligula, dictum id lorem eu, auctor faucibus risus. Praesent lacinia
            tincidunt maximus. Etiam libero tellus, fermentum eget ligula id, vestibulum pharetra nunc. Curabitur
            imperdiet nisi non leo iaculis, eu consequat lacus ornare. Praesent consequat laoreet turpis a tincidunt.
            Sed quam neque, scelerisque quis elit a, egestas suscipit enim.
          </p>
        </div>
        <FluentPushPane id="position" heading="Dialog heading" position="end">
          <p>Push pane content</p>
        </FluentPushPane>
      </div>
    );
  },
};

export const Actions: Story = {
  render: () => {
    return (
      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, auto) 1fr' }}>
        <FluentPushPane id="actions" heading="Dialog heading">
          <FluentButton slot="actions" className="action-button" appearance="subtle">
            <FluentIcon name="warning-shield" className="action-icon"></FluentIcon>
          </FluentButton>
          <p>Push pane content</p>
          <FluentButton slot="footer" appearance="outline" hides="actions">
            Close
          </FluentButton>
          <FluentButton slot="footer" appearance="primary">
            Do Something
          </FluentButton>
        </FluentPushPane>

        <div>
          <FluentButton appearance="outline" toggles="actions">
            toggle pane
          </FluentButton>
          <p>
            Integer nec nulla vitae lacus ultricies euismod. Integer libero nulla, ultricies ut rhoncus vestibulum,
            pulvinar vitae metus. Ut rhoncus felis id condimentum pretium. Curabitur ipsum mi, venenatis a quam ut,
            auctor dapibus sem. Proin magna sem, malesuada at lacinia eget, ornare ac erat. Pellentesque nec arcu
            feugiat, luctus justo sit amet, bibendum sem. Ut pellentesque malesuada molestie.
          </p>
          <p>
            Fusce euismod massa at nisi congue, id tempor libero congue. Sed congue elit ac magna efficitur, at placerat
            libero suscipit. Nunc ullamcorper sed ligula sed rutrum. Lorem ipsum dolor sit amet, consectetur adipiscing
            elit. Mauris ultricies tempor orci sit amet molestie. In venenatis vitae nibh sed ultricies. Curabitur
            porttitor justo lectus, et hendrerit tortor egestas quis. Suspendisse vel ante ut nisi porta maximus
            consectetur vitae urna. Suspendisse id nunc scelerisque, porta nunc ut, pulvinar lorem. Curabitur ac nibh ut
            ex pellentesque lacinia ut et erat. Proin ultricies, justo id vehicula rhoncus, nibh tortor fermentum
            mauris, vel hendrerit diam mi pulvinar sem. Sed vitae arcu suscipit, cursus diam cursus, fringilla enim.
            Integer luctus pellentesque leo non rutrum. Nulla a tortor tincidunt libero tincidunt pulvinar. Integer
            vitae semper neque. Morbi sit amet orci ante.
          </p>
          <p>
            Sed congue mauris vel dui viverra maximus. Praesent quis aliquam velit, at scelerisque metus. Nam fringilla
            placerat velit quis egestas. In magna ligula, dictum id lorem eu, auctor faucibus risus. Praesent lacinia
            tincidunt maximus. Etiam libero tellus, fermentum eget ligula id, vestibulum pharetra nunc. Curabitur
            imperdiet nisi non leo iaculis, eu consequat lacus ornare. Praesent consequat laoreet turpis a tincidunt.
            Sed quam neque, scelerisque quis elit a, egestas suscipit enim.
          </p>
        </div>

        <style>
          {`
          .action-icon{
            width: 20px;
            height: 20px;
          }

          .action-button{
            --button-padding-x: 5px;
          }
        `}
        </style>
      </div>
    );
  },
};

export const Scroll: Story = {
  render: () => {
    return (
      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, auto) 1fr' }}>
        <FluentPushPane id="scroll" heading="Dialog heading" style={{ maxHeight: '300px' }}>
          <p>Push pane content</p>
          <p>
            Integer nec nulla vitae lacus ultricies euismod. Integer libero nulla, ultricies ut rhoncus vestibulum,
            pulvinar vitae metus. Ut rhoncus felis id condimentum pretium. Curabitur ipsum mi, venenatis a quam ut,
            auctor dapibus sem. Proin magna sem, malesuada at lacinia eget, ornare ac erat. Pellentesque nec arcu
            feugiat, luctus justo sit amet, bibendum sem. Ut pellentesque malesuada molestie.
          </p>
          <p>
            Fusce euismod massa at nisi congue, id tempor libero congue. Sed congue elit ac magna efficitur, at placerat
            libero suscipit. Nunc ullamcorper sed ligula sed rutrum. Lorem ipsum dolor sit amet, consectetur adipiscing
            elit. Mauris ultricies tempor orci sit amet molestie. In venenatis vitae nibh sed ultricies. Curabitur
            porttitor justo lectus, et hendrerit tortor egestas quis. Suspendisse vel ante ut nisi porta maximus
            consectetur vitae urna. Suspendisse id nunc scelerisque, porta nunc ut, pulvinar lorem. Curabitur ac nibh ut
            ex pellentesque lacinia ut et erat. Proin ultricies, justo id vehicula rhoncus, nibh tortor fermentum
            mauris, vel hendrerit diam mi pulvinar sem. Sed vitae arcu suscipit, cursus diam cursus, fringilla enim.
            Integer luctus pellentesque leo non rutrum. Nulla a tortor tincidunt libero tincidunt pulvinar. Integer
            vitae semper neque. Morbi sit amet orci ante.
          </p>
          <p>
            Sed congue mauris vel dui viverra maximus. Praesent quis aliquam velit, at scelerisque metus. Nam fringilla
            placerat velit quis egestas. In magna ligula, dictum id lorem eu, auctor faucibus risus. Praesent lacinia
            tincidunt maximus. Etiam libero tellus, fermentum eget ligula id, vestibulum pharetra nunc. Curabitur
            imperdiet nisi non leo iaculis, eu consequat lacus ornare. Praesent consequat laoreet turpis a tincidunt.
            Sed quam neque, scelerisque quis elit a, egestas suscipit enim.
          </p>
          <FluentButton slot="footer" appearance="outline" hides="scroll">
            Close
          </FluentButton>
          <FluentButton slot="footer" appearance="primary">
            Do Something
          </FluentButton>
        </FluentPushPane>

        <div>
          <FluentButton appearance="outline" toggles="scroll">
            toggle pane
          </FluentButton>
        </div>
      </div>
    );
  },
};

export const Separator: Story = {
  render: () => {
    return (
      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, auto) 1fr' }}>
        <FluentPushPane id="separator" heading="Dialog heading">
          <p>Push pane content</p>
        </FluentPushPane>

        <div>
          <FluentButton appearance="outline" toggles="separator">
            toggle pane
          </FluentButton>
          <p>
            Integer nec nulla vitae lacus ultricies euismod. Integer libero nulla, ultricies ut rhoncus vestibulum,
            pulvinar vitae metus. Ut rhoncus felis id condimentum pretium. Curabitur ipsum mi, venenatis a quam ut,
            auctor dapibus sem. Proin magna sem, malesuada at lacinia eget, ornare ac erat. Pellentesque nec arcu
            feugiat, luctus justo sit amet, bibendum sem. Ut pellentesque malesuada molestie.
          </p>
          <p>
            Fusce euismod massa at nisi congue, id tempor libero congue. Sed congue elit ac magna efficitur, at placerat
            libero suscipit. Nunc ullamcorper sed ligula sed rutrum. Lorem ipsum dolor sit amet, consectetur adipiscing
            elit. Mauris ultricies tempor orci sit amet molestie. In venenatis vitae nibh sed ultricies. Curabitur
            porttitor justo lectus, et hendrerit tortor egestas quis. Suspendisse vel ante ut nisi porta maximus
            consectetur vitae urna. Suspendisse id nunc scelerisque, porta nunc ut, pulvinar lorem. Curabitur ac nibh ut
            ex pellentesque lacinia ut et erat. Proin ultricies, justo id vehicula rhoncus, nibh tortor fermentum
            mauris, vel hendrerit diam mi pulvinar sem. Sed vitae arcu suscipit, cursus diam cursus, fringilla enim.
            Integer luctus pellentesque leo non rutrum. Nulla a tortor tincidunt libero tincidunt pulvinar. Integer
            vitae semper neque. Morbi sit amet orci ante.
          </p>
          <p>
            Sed congue mauris vel dui viverra maximus. Praesent quis aliquam velit, at scelerisque metus. Nam fringilla
            placerat velit quis egestas. In magna ligula, dictum id lorem eu, auctor faucibus risus. Praesent lacinia
            tincidunt maximus. Etiam libero tellus, fermentum eget ligula id, vestibulum pharetra nunc. Curabitur
            imperdiet nisi non leo iaculis, eu consequat lacus ornare. Praesent consequat laoreet turpis a tincidunt.
            Sed quam neque, scelerisque quis elit a, egestas suscipit enim.
          </p>
        </div>

        <style>
          {`
          [push-pane]{
            --push-pane-divider-color: var(--neutral-background3);          
          }
        `}
        </style>
      </div>
    );
  },
};

export const Size: Story = {
  render: () => {
    return (
      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, auto) 1fr' }}>
        <FluentPushPane id="size" heading="Dialog heading" size="large">
          <p>Push pane content</p>
        </FluentPushPane>

        <div>
          <FluentButton appearance="outline" toggles="size">
            toggle pane
          </FluentButton>
          <p>
            Integer nec nulla vitae lacus ultricies euismod. Integer libero nulla, ultricies ut rhoncus vestibulum,
            pulvinar vitae metus. Ut rhoncus felis id condimentum pretium. Curabitur ipsum mi, venenatis a quam ut,
            auctor dapibus sem. Proin magna sem, malesuada at lacinia eget, ornare ac erat. Pellentesque nec arcu
            feugiat, luctus justo sit amet, bibendum sem. Ut pellentesque malesuada molestie.
          </p>
          <p>
            Fusce euismod massa at nisi congue, id tempor libero congue. Sed congue elit ac magna efficitur, at placerat
            libero suscipit. Nunc ullamcorper sed ligula sed rutrum. Lorem ipsum dolor sit amet, consectetur adipiscing
            elit. Mauris ultricies tempor orci sit amet molestie. In venenatis vitae nibh sed ultricies. Curabitur
            porttitor justo lectus, et hendrerit tortor egestas quis. Suspendisse vel ante ut nisi porta maximus
            consectetur vitae urna. Suspendisse id nunc scelerisque, porta nunc ut, pulvinar lorem. Curabitur ac nibh ut
            ex pellentesque lacinia ut et erat. Proin ultricies, justo id vehicula rhoncus, nibh tortor fermentum
            mauris, vel hendrerit diam mi pulvinar sem. Sed vitae arcu suscipit, cursus diam cursus, fringilla enim.
            Integer luctus pellentesque leo non rutrum. Nulla a tortor tincidunt libero tincidunt pulvinar. Integer
            vitae semper neque. Morbi sit amet orci ante.
          </p>
          <p>
            Sed congue mauris vel dui viverra maximus. Praesent quis aliquam velit, at scelerisque metus. Nam fringilla
            placerat velit quis egestas. In magna ligula, dictum id lorem eu, auctor faucibus risus. Praesent lacinia
            tincidunt maximus. Etiam libero tellus, fermentum eget ligula id, vestibulum pharetra nunc. Curabitur
            imperdiet nisi non leo iaculis, eu consequat lacus ornare. Praesent consequat laoreet turpis a tincidunt.
            Sed quam neque, scelerisque quis elit a, egestas suscipit enim.
          </p>
        </div>

        <style>
          {`
          [push-pane]{
            --push-pane-divider-color: var(--neutral-background3);          
          }
        `}
        </style>
      </div>
    );
  },
};
