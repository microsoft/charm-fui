// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { StoryObj } from '@storybook/web-components-vite';
import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import { html } from 'lit/static-html.js';
import '../button/index.js';
import '../checkbox/index.js';
import '../select/index.js';
import './index.js';
import {
  simpleColumns,
  simpleRows,
  treeGridColumns,
  treeGridLazyChildren,
  treeGridLazyRows,
  treeGridRows,
} from './sample-data.js';
import type { FluentDataGrid } from './index.js';

const { args, argTypes, events, template } = getStorybookHelpers('fui-data-grid');

// remove selectedRows from args as storybook doesn't like properties with no setters
delete args.selectedRows;

export default {
  title: 'Components/Data Grid',
  component: 'fui-data-grid',
  args,
  argTypes,
  parameters: {
    actions: {
      handles: events,
    },
  },
};

type Story = StoryObj<FluentDataGrid & typeof args>;

export const Default: Story = {
  render: args => template(args),
  args: {
    columns: simpleColumns,
    rows: simpleRows,
  },
};

export const SingleSelect: Story = {
  render: args => template(args),
  args: {
    select: 'single',
    columns: simpleColumns,
    rows: simpleRows,
  },
};

export const MultipleSelect: Story = {
  render: args => template(args),
  args: {
    select: 'multiple',
    columns: simpleColumns,
    rows: simpleRows,
  },
};

export const MultipleNoSelectAll: Story = {
  render: args => template(args),
  args: {
    select: 'multiple',
    'hide-select-all': true,
    columns: simpleColumns,
    rows: simpleRows,
  },
};

export const NoRowsSelectAll: Story = {
  render: args => template(args),
  args: {
    select: 'multiple',
    columns: simpleColumns,
  },
};

export const SelectAllInitialRender: Story = {
  render: args => template(args),
  args: {
    select: 'multiple',
    'select-all': true,
    columns: simpleColumns,
    rows: simpleRows.map(x => ({ ...x, selected: true })),
  },
};

export const TreeGrid: Story = {
  render: args => template(args),
  args: {
    columns: treeGridColumns,
    rows: treeGridRows,
  },
};

export const TreeGridWithWidgets: Story = {
  render: args =>
    template(
      args,
      html`
        <span slot="field1-1">
          <span><fui-button appearance="link" href="https://bing.com/" target="_blank">Link Button 1</fui-button></span>
          <br />
          <small>Secondary string</small>
        </span>
        <span slot="field1-2">
          <span><fui-button appearance="link" href="https://bing.com/" target="_blank">Link Button 2</fui-button></span>
          <br />
          <small>Secondary string</small>
        </span>
        <span slot="field1-3">
          <fui-button appearance="link" href="https://bing.com/" target="_blank">Link Button 3</fui-button>
          <br />
          <small>Secondary string</small>
        </span>
        <fui-button slot="field1-4" appearance="link" href="https://bing.com/" target="_blank"
          >Link Button 4</fui-button
        >
        <span slot="field1-5">
          <fui-button appearance="link" href="https://bing.com/" target="_blank">Link Button 5.1</fui-button>
          <br />
          <small>Secondary string</small>
          <br />
          <fui-button appearance="link" href="https://bing.com/" target="_blank">Link Button 5.2</fui-button>
        </span>

        <fui-button appearance="link" slot="field2-1" href="https://bing.com/" target="_blank"
          >Link in Row 1, Column 2</fui-button
        >
        <fui-button appearance="link" slot="field3-1" href="https://bing.com/" target="_blank"
          >Link in Row 1, Column 3</fui-button
        >
        <fui-button appearance="link" slot="field4-1" href="https://bing.com/" target="_blank"
          >Link in Row 1, Column 4</fui-button
        >

        <fui-select slot="field3-5" label="Select">
          <option>Option 1</option>
          <option>Option 2</option>
        </fui-select>

        <fui-checkbox slot="field1-9" label="Checkbox"></fui-checkbox>
      `
    ),
  args: {
    columns: treeGridColumns,
    rows: treeGridRows,
  },
};

export const TreeGridLazyLoad: Story = {
  render: args => template(args),
  args: {
    lazy: true,
    columns: treeGridColumns,
    rows: treeGridLazyRows,
    loadChildren: treeGridLazyChildren,
  },
};

export const DisabledRow: Story = {
  render: args => template(args),
  args: {
    select: 'multiple',
    columns: simpleColumns,
    rows: simpleRows.map((x, i) => ({ ...x, disabled: i === 1 })),
  },
};

export const MultipleWithButton: Story = {
  render: args =>
    template(
      args,
      html`
        <span slot="field1-1">
          <fui-button appearance="link">Link Button 1</fui-button>
          <br />
          <small>Secondary string</small>
        </span>
        <span slot="field1-2">
          <fui-button appearance="link">Link Button 2</fui-button>
          <br />
          <small>Secondary string</small>
        </span>
        <span slot="field1-3">
          <fui-button appearance="link">Link Button 3</fui-button>
          <br />
          <small>Secondary string</small>
        </span>
        <span slot="field1-4">
          <fui-button appearance="link">Link Button 4</fui-button>
          <br />
          <small>Secondary string</small>
        </span>
        <span slot="field1-5">
          <fui-button appearance="link">Link Button 5</fui-button>
          <br />
          <small>Secondary string</small>
        </span>
      `
    ),
  args: {
    select: 'multiple',
    columns: treeGridColumns,
    rows: treeGridRows,
  },
};

export const Sortable: Story = {
  render: args =>
    html`${template(args)}
      <script type="module">
        const component = document.querySelector('fui-data-grid');
        component.addEventListener('sort', handleSort);

        function handleSort(e) {
          component.rows.sort((a, b) => {
            const fieldA = a.cells[e.detail.sortBy];
            const fieldB = b.cells[e.detail.sortBy];
            const isAscending = e.detail.isAscending;

            if (fieldA > fieldB) {
              return isAscending ? 1 : -1;
            }
            if (fieldA < fieldB) {
              return isAscending ? -1 : 1;
            }
            return 0;
          });
        }
      </script> `,
  args: {
    columns: simpleColumns.map(x => ({ ...x, sortable: true })),
    rows: simpleRows,
    select: 'single',
  },
};

export const WithLineClamp: Story = {
  render: args =>
    template(
      args,
      html`
        <div slot="field3-2">
          <p style="margin-top:0">
            Slotted content. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur sit amet faucibus lorem.
          </p>
          <fui-text appearance="small">Secondary text content</fui-text>
        </div>
      `
    ),
  args: {
    columns: [
      {
        field: 'field1',
        content: 'Column 1',
        display: {
          noWrap: true,
        },
      },
      {
        field: 'field2',
        content: 'Column 2',
        display: {
          hideAt: 700,
        },
      },
      {
        field: 'field3',
        content: 'Column 3',
        display: {
          width: '300px',
          lineClamp: 3,
          hideAt: 450,
        },
      },
      {
        field: 'field4',
        content: 'Column 4',
      },
      {
        field: 'field5',
        content: 'Column 5',
      },
    ],
    rows: [
      {
        id: 1,
        cells: {
          field1: 'Row 1, Column 1',
          field2: 'Row 1, Column 2',
          field3:
            'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.',
          field4: 'Row 1, Column 4',
          field5: 'Row 1, Column 5',
        },
      },
      {
        id: 2,
        cells: {
          field1: 'Row 2, Column 1',
          field2: 'Row 2, Column 2',
          // field3 left blank to see slotted content in tooltip
          field4: 'Row 2, Column 4',
          field5: 'Row 2, Column 5',
        },
      },
      {
        id: 3,
        cells: {
          field1: 'Row 3, Column 1',
          field2: 'Row 3, Column 2',
          field3: 'Row 3, Column 3',
          field4: 'Row 3, Column 4',
          field5: 'Row 3, Column 5',
        },
      },
    ],
  },
};
