// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { useRef, useState } from 'react';
import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import { FluentTree, FluentTreeItem } from '../../../react/index.js';

const { args, reactArgTypes, events } = getStorybookHelpers('fui-tree');

const meta: Meta<typeof FluentTree> = {
  title: 'Components/Tree',
  component: FluentTree,
  args,
  argTypes: reactArgTypes,
  parameters: {
    actions: {
      handles: events,
    },
  },
  decorators: [
    Story => (
      <div
        style={{
          width: '332px',
          maxWidth: '332px',
          border: '1px solid #e0e0e0',
          borderRadius: 'var(--border-radius-md)',
          padding: '8px',
          boxSizing: 'border-box',
        }}
      >
        <Story />
      </div>
    ),
  ],
};

export default meta;

type Story = StoryObj<typeof FluentTree>;

export const Default: Story = {
  render: () => (
    <FluentTree>
      <FluentTreeItem>
        <span>Level 1, Item 1</span>
        <FluentTreeItem>Level 2, Item 1</FluentTreeItem>
        <FluentTreeItem>Level 2, Item 2</FluentTreeItem>
      </FluentTreeItem>
      <FluentTreeItem>
        Level 1, Item 2
        <FluentTreeItem>
          Level 2, Item 3<FluentTreeItem>Level 3, Item 1</FluentTreeItem>
        </FluentTreeItem>
      </FluentTreeItem>
      <FluentTreeItem>Level 1, Item 3</FluentTreeItem>
    </FluentTree>
  ),
};

export const SingleSelectionAll: Story = {
  render: () => (
    <FluentTree selectionMode="single" selectable="all">
      <FluentTreeItem value="1" open>
        Level 1, Item 1<FluentTreeItem value="1.1">Level 2, Item 1</FluentTreeItem>
        <FluentTreeItem value="1.2">Level 2, Item 2</FluentTreeItem>
      </FluentTreeItem>
      <FluentTreeItem value="2" open>
        Level 1, Item 2
        <FluentTreeItem value="2.1" open>
          Level 2, Item 3<FluentTreeItem value="2.1.1">Level 3, Item 1</FluentTreeItem>
        </FluentTreeItem>
      </FluentTreeItem>
      <FluentTreeItem value="3">Level 1, Item 3</FluentTreeItem>
    </FluentTree>
  ),
};

export const SingleSelectionLeaf: Story = {
  render: () => (
    <FluentTree selectionMode="single" selectable="leaf">
      <FluentTreeItem value="1" open>
        Level 1, Item 1<FluentTreeItem value="1.1">Level 2, Item 1</FluentTreeItem>
        <FluentTreeItem value="1.2">Level 2, Item 2</FluentTreeItem>
      </FluentTreeItem>
      <FluentTreeItem value="2" open>
        Level 1, Item 2
        <FluentTreeItem value="2.1" open>
          Level 2, Item 3<FluentTreeItem value="2.1.1">Level 3, Item 1</FluentTreeItem>
        </FluentTreeItem>
      </FluentTreeItem>
      <FluentTreeItem value="3">Level 1, Item 3</FluentTreeItem>
    </FluentTree>
  ),
};

export const MultiselectAll: Story = {
  render: () => (
    <FluentTree selectionMode="multiselect" selectable="all">
      <FluentTreeItem value="1" open>
        Level 1, Item 1<FluentTreeItem value="1.1">Level 2, Item 1</FluentTreeItem>
        <FluentTreeItem value="1.2">Level 2, Item 2</FluentTreeItem>
      </FluentTreeItem>
      <FluentTreeItem value="2" open>
        Level 1, Item 2
        <FluentTreeItem value="2.1" open>
          Level 2, Item 3<FluentTreeItem value="2.1.1">Level 3, Item 1</FluentTreeItem>
        </FluentTreeItem>
      </FluentTreeItem>
      <FluentTreeItem value="3">Level 1, Item 3</FluentTreeItem>
    </FluentTree>
  ),
};

export const MultiselectLeaf: Story = {
  render: () => (
    <FluentTree selectionMode="multiselect" selectable="leaf">
      <FluentTreeItem value="1" open>
        Level 1, Item 1<FluentTreeItem value="1.1">Level 2, Item 1</FluentTreeItem>
        <FluentTreeItem value="1.2">Level 2, Item 2</FluentTreeItem>
      </FluentTreeItem>
      <FluentTreeItem value="2" open>
        Level 1, Item 2
        <FluentTreeItem value="2.1" open>
          Level 2, Item 3<FluentTreeItem value="2.1.1">Level 3, Item 1</FluentTreeItem>
        </FluentTreeItem>
      </FluentTreeItem>
      <FluentTreeItem value="3">Level 1, Item 3</FluentTreeItem>
    </FluentTree>
  ),
};

export const SelectionApi: Story = {
  render: () => {
    const treeRef = useRef<{
      select: (v: string) => void;
      deselect: (v: string) => void;
      toggle: (v: string) => void;
      clearSelection: () => void;
      getSelectedValues: () => string[];
    } | null>(null);
    const [output, setOutput] = useState('');

    return (
      <div className="d-flex flex-column" style={{ gap: 8 }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center' }}>
          <button type="button" title="select('1')" onClick={() => treeRef.current?.select('1')}>
            select('1')
          </button>
          <button
            type="button"
            title="select('2') (parent item; cascades to children in multiselect)"
            onClick={() => treeRef.current?.select('2')}
          >
            select('2')
          </button>
          <button type="button" title="deselect('1')" onClick={() => treeRef.current?.deselect('1')}>
            deselect('1')
          </button>
          <button type="button" title="toggle('1.2')" onClick={() => treeRef.current?.toggle('1.2')}>
            toggle('1.2')
          </button>
          <button type="button" title="clearSelection()" onClick={() => treeRef.current?.clearSelection()}>
            clearSelection()
          </button>
          <button
            type="button"
            title="getSelectedValues()"
            onClick={() => {
              const values = treeRef.current?.getSelectedValues?.() ?? [];
              setOutput(Array.isArray(values) ? values.join(', ') : '');
            }}
          >
            getSelectedValues()
          </button>
        </div>

        <FluentTree ref={treeRef} id="api-tree-react" selectionMode="multiselect" selectable="all">
          <FluentTreeItem value="1" open>
            Level 1, Item 1<FluentTreeItem value="1.1">Level 2, Item 1</FluentTreeItem>
            <FluentTreeItem value="1.2">Level 2, Item 2</FluentTreeItem>
          </FluentTreeItem>
          <FluentTreeItem value="2" open>
            Level 1, Item 2
            <FluentTreeItem value="2.1" open>
              Level 2, Item 3<FluentTreeItem value="2.1.1">Level 3, Item 1</FluentTreeItem>
            </FluentTreeItem>
          </FluentTreeItem>
          <FluentTreeItem value="3">Level 1, Item 3</FluentTreeItem>
        </FluentTree>

        <div>
          <strong>Selected values:</strong> <span id="api-tree-output-react">{output}</span>
        </div>
      </div>
    );
  },
};

export const Appearance: Story = {
  render: () => (
    <div className="d-flex flex-column gap-lg">
      <div>
        <h4>Subtle (default)</h4>
        <FluentTree appearance="subtle">
          <FluentTreeItem>
            Level 1, Item 1<FluentTreeItem>Level 2, Item 1</FluentTreeItem>
          </FluentTreeItem>
          <FluentTreeItem>
            Level 1, Item 2<FluentTreeItem>Level 2, Item 1</FluentTreeItem>
          </FluentTreeItem>
          <FluentTreeItem>
            Level 1, Item 3<FluentTreeItem>Level 2, Item 1</FluentTreeItem>
          </FluentTreeItem>
        </FluentTree>
      </div>
      <div style={{ position: 'relative' }}>
        <div
          style={{
            position: 'absolute',
            inset: '0',
            zIndex: 0,
            background:
              'linear-gradient(137deg, rgba(217, 248, 250, 0.40) 16.38%, rgba(210, 205, 241, 0.40) 84.61%), #F5F5F5',
            padding: '10px',
          }}
          aria-hidden="true"
        ></div>
        <div style={{ position: 'relative', zIndex: 1 }}>
          <h4>Subtle Alpha</h4>
          <FluentTree appearance="subtle-alpha">
            <FluentTreeItem>
              Level 1, Item 1<FluentTreeItem>Level 2, Item 1</FluentTreeItem>
            </FluentTreeItem>
            <FluentTreeItem>
              Level 1, Item 2<FluentTreeItem>Level 2, Item 1</FluentTreeItem>
            </FluentTreeItem>
            <FluentTreeItem>
              Level 1, Item 3<FluentTreeItem>Level 2, Item 1</FluentTreeItem>
            </FluentTreeItem>
          </FluentTree>
        </div>
      </div>
      <div>
        <h4>Transparent</h4>
        <FluentTree appearance="transparent">
          <FluentTreeItem>
            Level 1, Item 1<FluentTreeItem>Level 2, Item 1</FluentTreeItem>
          </FluentTreeItem>
          <FluentTreeItem>
            Level 1, Item 2<FluentTreeItem>Level 2, Item 1</FluentTreeItem>
          </FluentTreeItem>
          <FluentTreeItem>
            Level 1, Item 3<FluentTreeItem>Level 2, Item 1</FluentTreeItem>
          </FluentTreeItem>
        </FluentTree>
      </div>
    </div>
  ),
};

export const Size: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      <div>
        <h4>Medium (default)</h4>
        <FluentTree size="medium">
          <FluentTreeItem>
            Level 1, Item 1<FluentTreeItem>Level 2, Item 1</FluentTreeItem>
          </FluentTreeItem>
        </FluentTree>
      </div>
      <div>
        <h4>Small</h4>
        <FluentTree size="small">
          <FluentTreeItem>
            Level 1, Item 1<FluentTreeItem>Level 2, Item 1</FluentTreeItem>
          </FluentTreeItem>
        </FluentTree>
      </div>
    </div>
  ),
};

export const WithIcons: Story = {
  render: () => (
    <FluentTree>
      <FluentTreeItem>
        <span slot="before">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M2 4.5V6H5.58579C5.71839 6 5.84557 5.94732 5.93934 5.85355L7.29289 4.5L5.93934 3.14645C5.84557 3.05268 5.71839 3 5.58579 3H3.5C2.67157 3 2 3.67157 2 4.5ZM1 4.5C1 3.11929 2.11929 2 3.5 2H5.58579C5.98361 2 6.36514 2.15804 6.64645 2.43934L8.20711 4H12.5C13.8807 4 15 5.11929 15 6.5V11.5C15 12.8807 13.8807 14 12.5 14H3.5C2.11929 14 1 12.8807 1 11.5V4.5ZM2 7V11.5C2 12.3284 2.67157 13 3.5 13H12.5C13.3284 13 14 12.3284 14 11.5V6.5C14 5.67157 13.3284 5 12.5 5H8.20711L6.64645 6.56066C6.36514 6.84197 5.98361 7 5.58579 7H2Z"
              fill="currentColor"
            />
          </svg>
        </span>
        Documents
        <FluentTreeItem>
          <span slot="before">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path
                d="M5 1C3.89543 1 3 1.89543 3 3V13C3 14.1046 3.89543 15 5 15H11C12.1046 15 13 14.1046 13 13V5.41421C13 5.01639 12.842 4.63486 12.5607 4.35355L9.64645 1.43934C9.36514 1.15804 8.98361 1 8.58579 1H5ZM4 3C4 2.44772 4.44772 2 5 2H8V4.5C8 5.32843 8.67157 6 9.5 6H12V13C12 13.5523 11.5523 14 11 14H5C4.44772 14 4 13.5523 4 13V3ZM11.7929 5H9.5C9.22386 5 9 4.77614 9 4.5V2.20711L11.7929 5Z"
                fill="currentColor"
              />
            </svg>
          </span>
          Resume.pdf
        </FluentTreeItem>
        <FluentTreeItem>
          <span slot="before">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path
                d="M5 1C3.89543 1 3 1.89543 3 3V13C3 14.1046 3.89543 15 5 15H11C12.1046 15 13 14.1046 13 13V5.41421C13 5.01639 12.842 4.63486 12.5607 4.35355L9.64645 1.43934C9.36514 1.15804 8.98361 1 8.58579 1H5ZM4 3C4 2.44772 4.44772 2 5 2H8V4.5C8 5.32843 8.67157 6 9.5 6H12V13C12 13.5523 11.5523 14 11 14H5C4.44772 14 4 13.5523 4 13V3ZM11.7929 5H9.5C9.22386 5 9 4.77614 9 4.5V2.20711L11.7929 5Z"
                fill="currentColor"
              />
            </svg>
          </span>
          CoverLetter.docx
        </FluentTreeItem>
      </FluentTreeItem>
      <FluentTreeItem>
        <span slot="before">
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path
              d="M2 4.5V6H5.58579C5.71839 6 5.84557 5.94732 5.93934 5.85355L7.29289 4.5L5.93934 3.14645C5.84557 3.05268 5.71839 3 5.58579 3H3.5C2.67157 3 2 3.67157 2 4.5ZM1 4.5C1 3.11929 2.11929 2 3.5 2H5.58579C5.98361 2 6.36514 2.15804 6.64645 2.43934L8.20711 4H12.5C13.8807 4 15 5.11929 15 6.5V11.5C15 12.8807 13.8807 14 12.5 14H3.5C2.11929 14 1 12.8807 1 11.5V4.5ZM2 7V11.5C2 12.3284 2.67157 13 3.5 13H12.5C13.3284 13 14 12.3284 14 11.5V6.5C14 5.67157 13.3284 5 12.5 5H8.20711L6.64645 6.56066C6.36514 6.84197 5.98361 7 5.58579 7H2Z"
              fill="currentColor"
            />
          </svg>
        </span>
        Pictures
        <FluentTreeItem>
          <span slot="before">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path
                d="M11.5 5.50207C11.5 6.0555 11.0514 6.50414 10.4979 6.50414C9.94449 6.50414 9.49585 6.0555 9.49585 5.50207C9.49585 4.94864 9.94449 4.5 10.4979 4.5C11.0514 4.5 11.5 4.94864 11.5 5.50207ZM2 4.5C2 3.11929 3.11929 2 4.5 2H11.5C12.8807 2 14 3.11929 14 4.5V11.5C14 12.8807 12.8807 14 11.5 14H4.5C3.11929 14 2 12.8807 2 11.5V4.5ZM4.5 3C3.67157 3 3 3.67157 3 4.5V11.5C3 11.7316 3.05248 11.9509 3.1462 12.1467L6.79796 8.49499C7.46185 7.8311 8.53823 7.8311 9.20212 8.49499L12.8538 12.1467C12.9475 11.9509 13 11.7316 13 11.5V4.5C13 3.67157 12.3284 3 11.5 3H4.5ZM12.1467 12.8538L8.49501 9.2021C8.22164 8.92873 7.77843 8.92873 7.50506 9.2021L3.85333 12.8538C4.04914 12.9475 4.26844 13 4.5 13H11.5C11.7316 13 11.9509 12.9475 12.1467 12.8538Z"
                fill="currentColor"
              />
            </svg>
          </span>
          Vacation.jpg
        </FluentTreeItem>
      </FluentTreeItem>
    </FluentTree>
  ),
};

export const OpenItems: Story = {
  render: () => (
    <FluentTree>
      <FluentTreeItem open>
        Level 1, Item 1 (Open)
        <FluentTreeItem>Level 2, Item 1</FluentTreeItem>
        <FluentTreeItem open>
          Level 2, Item 2 (Open)
          <FluentTreeItem>Level 3, Item 1</FluentTreeItem>
        </FluentTreeItem>
      </FluentTreeItem>
      <FluentTreeItem>Level 1, Item 2</FluentTreeItem>
    </FluentTree>
  ),
};

export const Disabled: Story = {
  render: () => (
    <FluentTree disabled>
      <FluentTreeItem open>
        Disabled Parent
        <FluentTreeItem>Disabled Child 1</FluentTreeItem>
        <FluentTreeItem>Disabled Child 2</FluentTreeItem>
      </FluentTreeItem>
      <FluentTreeItem>Another Disabled Root Item</FluentTreeItem>
    </FluentTree>
  ),
};
