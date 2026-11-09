// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { StoryObj } from '@storybook/web-components-vite';
import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import './index.js';
import { html } from 'lit/static-html.js';
import type { FluentPushPane } from './index.js';
import '../button/index.js';

const { args, argTypes, events, template } = getStorybookHelpers('fui-push-pane');

export default {
  title: 'Components/Push Pane',
  component: 'fui-push-pane',
  args,
  argTypes,
  parameters: {
    actions: {
      handles: events,
    },
  },
};

const sampleContentTemplate = html`
  <article>
    <p>
      Integer nec nulla vitae lacus ultricies euismod. Integer libero nulla, ultricies ut rhoncus vestibulum, pulvinar
      vitae metus. Ut rhoncus felis id condimentum pretium. Curabitur ipsum mi, venenatis a quam ut, auctor dapibus sem.
      Proin magna sem, malesuada at lacinia eget, ornare ac erat. Pellentesque nec arcu feugiat, luctus justo sit amet,
      bibendum sem. Ut pellentesque malesuada molestie.
    </p>
    <p>
      Fusce euismod massa at nisi congue, id tempor libero congue. Sed congue elit ac magna efficitur, at placerat
      libero suscipit. Nunc ullamcorper sed ligula sed rutrum. Lorem ipsum dolor sit amet, consectetur adipiscing elit.
      Mauris ultricies tempor orci sit amet molestie. In venenatis vitae nibh sed ultricies. Curabitur porttitor justo
      lectus, et hendrerit tortor egestas quis. Suspendisse vel ante ut nisi porta maximus consectetur vitae urna.
      Suspendisse id nunc scelerisque, porta nunc ut, pulvinar lorem. Curabitur ac nibh ut ex pellentesque lacinia ut et
      erat. Proin ultricies, justo id vehicula rhoncus, nibh tortor fermentum mauris, vel hendrerit diam mi pulvinar
      sem. Sed vitae arcu suscipit, cursus diam cursus, fringilla enim. Integer luctus pellentesque leo non rutrum.
      Nulla a tortor tincidunt libero tincidunt pulvinar. Integer vitae semper neque. Morbi sit amet orci ante.
    </p>
    <p>
      Sed congue mauris vel dui viverra maximus. Praesent quis aliquam velit, at scelerisque metus. Nam fringilla
      placerat velit quis egestas. In magna ligula, dictum id lorem eu, auctor faucibus risus. Praesent lacinia
      tincidunt maximus. Etiam libero tellus, fermentum eget ligula id, vestibulum pharetra nunc. Curabitur imperdiet
      nisi non leo iaculis, eu consequat lacus ornare. Praesent consequat laoreet turpis a tincidunt. Sed quam neque,
      scelerisque quis elit a, egestas suscipit enim.
    </p>
  </article>
`;

type Story = StoryObj<FluentPushPane & typeof args>;

export const Default: Story = {
  render: args => html`
    <div class="push-pane-overview">
      ${template(args, html`<p>Push pane content</p>`)}
      <div>
        <fui-button toggles="default-push-pane">toggle pane</fui-button>
        ${sampleContentTemplate}
      </div>
    </div>
    <style>
      .push-pane-overview {
        display: grid;
        grid-template-columns: minmax(0, auto) 1fr;
      }
    </style>
  `,
  args: {
    id: 'default-push-pane',
    heading: 'Push pane heading',
  },
};

export const PositionAtEnd: Story = {
  render: args => html`
    <div class="push-pane-overview">
      <div>
        <fui-button toggles="position-end">toggle pane</fui-button>
        ${sampleContentTemplate}
      </div>
      ${template(args, html`<p>Push pane content</p>`)}
    </div>
    <style>
      .push-pane-overview {
        display: grid;
        grid-template-columns: 1fr minmax(0, auto);
      }
    </style>
  `,
  args: {
    heading: 'Push pane heading',
    id: 'position-end',
    position: 'end',
  },
};

export const PositionAtBottom: Story = {
  render: args => html`
    <div class="push-pane-overview">
      <div class="shrinkable">
        <fui-button toggles="position-bottom">toggle pane</fui-button>
        ${sampleContentTemplate}
      </div>
      ${template(args, html`<p>Push pane content</p>`)}
    </div>
    <style>
      .push-pane-overview {
        max-height: calc(100vh - 32px);
        display: grid;
        grid-template-rows: 1fr minmax(0, auto);
      }
      .shrinkable {
        overflow: auto;
      }
    </style>
  `,
  args: {
    heading: 'Push pane heading',
    id: 'position-bottom',
    position: 'bottom',
  },
};

export const Actions: Story = {
  render: args => html`
    <div class="push-pane-overview">
      ${template(
        args,
        html`<p>Push pane content</p>
          <fui-button slot="actions" appearance="subtle" class="action-button">
            <fui-icon class="action-icon" name="warning-shield"></fui-icon
          ></fui-button>
          <fui-button slot="footer" hides="actions-pane">Close</fui-button>
          <fui-button slot="footer" appearance="primary">Do something</fui-button> `
      )}
      <div>
        <fui-button toggles="actions-pane">toggle pane</fui-button>
        ${sampleContentTemplate}
      </div>
    </div>
    <style>
      .push-pane-overview {
        display: grid;
        grid-template-columns: minmax(0, auto) 1fr;
      }

      .action-icon {
        width: 20px;
        height: 20px;
      }
    </style>
  `,
  args: {
    heading: 'Push pane heading',
    id: 'actions-pane',
    position: 'end',
  },
};

export const Scroll: Story = {
  render: args => html`
    <div class="push-pane-overview">
      ${template(
        args,
        html`<p>Push pane content</p>
          ${sampleContentTemplate}
          <fui-button slot="actions" appearance="subtle" class="action-button">
            <fui-icon class="action-icon" name="warning-shield"></fui-icon
          ></fui-button>
          <fui-button slot="footer" hides="scroll-pane">Close</fui-button>
          <fui-button slot="footer" appearance="primary">Do something</fui-button> `
      )}
      <div>
        <fui-button toggles="scroll-pane">toggle pane</fui-button>
      </div>
    </div>
    <style>
      .push-pane-overview {
        display: grid;
        grid-template-columns: minmax(0, auto) 1fr;
      }

      .action-icon {
        width: 20px;
        height: 20px;
      }

      fui-push-pane {
        max-height: 300px;
      }
    </style>
  `,
  args: {
    heading: 'Push pane heading',
    id: 'scroll-pane',
    position: 'end',
  },
};

export const Separator: Story = {
  render: args => html`
    <div class="push-pane-overview">
      ${template(args, html`<p>Push pane content</p>`)}
      <div>
        <fui-button toggles="separator-pane">toggle pane</fui-button>
        ${sampleContentTemplate}
      </div>
    </div>
    <style>
      .push-pane-overview {
        display: grid;
        grid-template-columns: minmax(0, auto) 1fr;
      }

      [push-pane] {
        --push-pane-divider-color: var(--neutral-background3);
      }
    </style>
  `,
  args: {
    heading: 'Push pane heading',
    id: 'separator-pane',
  },
};

export const Size: Story = {
  render: args =>
    html`<div class="push-pane-overview">
        ${template(args, html`<p>Push pane content</p>`)}
        <div>${sampleContentTemplate}</div>
      </div>
      <fui-button appearance="outline" toggles="size-pane">Toggle pane</fui-button>
      <style>
        .push-pane-overview {
          display: grid;
          grid-template-columns: minmax(0, auto) 1fr;
        }

        [push-pane] {
          --push-pane-divider-color: var(--neutral-background3);
        }
      </style>`,
  args: {
    position: 'end',
    size: 'large',
    id: 'size-pane',
  },
};
