// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { StoryObj } from '@storybook/web-components-vite';
import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import './index.js';
import '../button/index.js';
import { html } from 'lit/static-html.js';
import type { FluentDrawer } from './index.js';

const { args, argTypes, events, template } = getStorybookHelpers('fui-drawer');

export default {
  title: 'Components/Drawer',
  component: 'fui-drawer',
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

type Story = StoryObj<FluentDrawer & typeof args>;

export const Default: Story = {
  render: args =>
    html`${template(
        args,
        html`<span slot="heading">drawer title</span>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam exercitationem cumque repellendus eaque est
          dolor eius expedita nulla ullam? Tenetur reprehenderit aut voluptatum impedit voluptates in natus iure cumque
          eaque?

          <fui-button slot="footer" hides="default-drawer">Close</fui-button>
          <fui-button appearance="primary" slot="footer">Do Something</fui-button> `
      )}
      <fui-button appearance="outline" shows="default-drawer">Open drawer</fui-button>
      ${sampleContentTemplate} `,
  args: {
    id: 'default-drawer',
  },
};

export const Inline: Story = {
  render: args => html`
    <div class="push-pane-overview">
      ${template(
        args,
        html`<span slot="heading">drawer title</span>
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam exercitationem cumque repellendus eaque
            est dolor eius expedita nulla ullam? Tenetur reprehenderit aut voluptatum impedit voluptates in natus iure
            cumque eaque?
          </p>`
      )}
      <div>
        <fui-button toggles="inline-drawer">toggle pane</fui-button>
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
    id: 'inline-drawer',
    inline: true,
  },
};

export const Position: Story = {
  render: args =>
    html`${template(
        args,
        html`<span slot="heading">drawer title</span>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam exercitationem cumque repellendus eaque est
          dolor eius expedita nulla ullam? Tenetur reprehenderit aut voluptatum impedit voluptates in natus iure cumque
          eaque?

          <fui-button hides="position-drawer" slot="footer">Close</fui-button>
          <fui-button appearance="primary" slot="footer">Do Something</fui-button> `
      )}
      <fui-button appearance="outline" shows="position-drawer">Open drawer</fui-button>
      ${sampleContentTemplate}`,
  args: {
    id: 'position-drawer',
    position: 'end',
  },
};

export const Scroll: Story = {
  render: args =>
    html` ${template(
        args,
        html`<span slot="heading">drawer title</span>
          <div>${sampleContentTemplate}</div>
          <div slot="footer">
            <fui-button hides="scroll-drawer">Close</fui-button>
            <fui-button appearance="primary">Do Something</fui-button>
          </div>`
      )}

      <fui-button appearance="outline" shows="scroll-drawer">Open drawer</fui-button>`,
  args: {
    id: 'scroll-drawer',
  },
};

export const Size: Story = {
  render: args =>
    html`${template(
        args,
        html`<span slot="heading">drawer title</span>
          Drawer content `
      )}
      <fui-button appearance="outline" shows="size-drawer">Open drawer</fui-button>
      ${sampleContentTemplate}`,
  args: {
    id: 'size-drawer',
    size: 'small',
  },
};

export const Separator: Story = {
  render: args =>
    html` <div class="push-pane-overview">
        ${template(
          args,
          html`<span slot="heading">drawer title</span>
            <p>Push pane content</p>`
        )}
        <div>
          <fui-button toggles="separator-drawer">toggle pane</fui-button>
          ${sampleContentTemplate}
        </div>
      </div>
      <style>
        .push-pane-overview {
          display: grid;
          grid-template-columns: minmax(0, auto) 1fr;
        }

        [drawer]::part(drawer-inline) {
          --push-pane-divider-color: var(--neutral-background3);
        }
      </style>`,
  args: {
    id: 'separator-drawer',
    inline: true,
  },
};

export const Actions: Story = {
  render: args =>
    html`${template(
        args,
        html`<span slot="heading">drawer title</span>
          Drawer content
          <fui-button slot="actions" appearance="subtle" class="action-button">
            <fui-icon class="action-icon" name="warning-shield"></fui-icon
          ></fui-button> `
      )}
      <fui-button appearance="outline" shows="actions-drawer">Open drawer</fui-button>
      ${sampleContentTemplate} `,
  args: { id: 'actions-drawer' },
};

export const NoAnimation: Story = {
  render: args =>
    html`${template(
        args,
        html`<span slot="heading">drawer title</span>
          Drawer content
          <fui-button slot="actions" appearance="subtle" class="action-button">
            <fui-icon class="action-icon" name="warning-shield"></fui-icon
          ></fui-button> `
      )}
      <fui-button appearance="outline" shows="no-animation-drawer">Open drawer</fui-button>
      ${sampleContentTemplate}
      <style>
        [drawer]::part(drawer-overlay) {
          --dialog-transition: none;
        }
      </style>`,
  args: {
    id: 'no-animation-drawer',
  },
};

export const AlwaysOpenInline: Story = {
  render: args => html`
    <div class="push-pane-overview">
      ${template(
        args,
        html`<span slot="heading">drawer title</span>
          <p>Push pane content</p>`
      )}
      <div>
        <fui-button toggles="always-open-inline-drawer">toggle pane</fui-button>
        ${sampleContentTemplate}
      </div>
    </div>
    <style>
      .push-pane-overview {
        display: grid;
        grid-template-columns: minmax(0, auto) 1fr;
      }

      [drawer]::part(drawer-inline) {
        --push-pane-divider-color: var(--neutral-background3);
      }
    </style>
  `,
  args: {
    id: 'always-open-inline-drawer',
    inline: true,
    open: true,
    'hide-close-button': true,
  },
};
