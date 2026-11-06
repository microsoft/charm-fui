// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import * as React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import { FluentTree, FluentTreeItem, FluentAvatar } from '../../../react/index.js';

const { args, reactArgTypes, events } = getStorybookHelpers('fui-tree-item');

const meta: Meta<typeof FluentTreeItem> = {
  title: 'Components/Tree Item',
  component: FluentTreeItem,
  args,
  argTypes: reactArgTypes,
  parameters: {
    actions: {
      handles: events,
    },
  },
  decorators: [
    (Story, context) => {
      if (context?.parameters?.skipDefaultDecorator) {
        return <Story />;
      }
      return (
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
      );
    },
  ],
};

export default meta;

type Story = StoryObj<typeof FluentTreeItem>;

export const Default: Story = {
  render: () => (
    <FluentTree>
      <FluentTreeItem>
        Parent Item
        <FluentTreeItem>Child Item 1</FluentTreeItem>
        <FluentTreeItem>Child Item 2</FluentTreeItem>
      </FluentTreeItem>
      <FluentTreeItem>Tree Item</FluentTreeItem>
    </FluentTree>
  ),
};

export const OpenWithChildren: Story = {
  render: () => (
    <FluentTree>
      <FluentTreeItem open>
        Parent Item (Open)
        <FluentTreeItem>Child Item 1</FluentTreeItem>
        <FluentTreeItem>Child Item 2</FluentTreeItem>
      </FluentTreeItem>
    </FluentTree>
  ),
};

export const WithIcon: Story = {
  render: () => (
    <FluentTree>
      <FluentTreeItem>
        <span slot="before">
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path
              d="M2 4.5V6H5.58579C5.71839 6 5.84557 5.94732 5.93934 5.85355L7.29289 4.5L5.93934 3.14645C5.84557 3.05268 5.71839 3 5.58579 3H3.5C2.67157 3 2 3.67157 2 4.5ZM1 4.5C1 3.11929 2.11929 2 3.5 2H5.58579C5.98361 2 6.36514 2.15804 6.64645 2.43934L8.20711 4H12.5C13.8807 4 15 5.11929 15 6.5V11.5C15 12.8807 13.8807 14 12.5 14H3.5C2.11929 14 1 12.8807 1 11.5V4.5ZM2 7V11.5C2 12.3284 2.67157 13 3.5 13H12.5C13.3284 13 14 12.3284 14 11.5V6.5C14 5.67157 13.3284 5 12.5 5H8.20711L6.64645 6.56066C6.36514 6.84197 5.98361 7 5.58579 7H2Z"
              fill="currentColor"
            />
          </svg>
        </span>
        Before icon
        <FluentTreeItem>
          <span slot="before">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path
                d="M5 1C3.89543 1 3 1.89543 3 3V13C3 14.1046 3.89543 15 5 15H11C12.1046 15 13 14.1046 13 13V5.41421C13 5.01639 12.842 4.63486 12.5607 4.35355L9.64645 1.43934C9.36514 1.15804 8.98361 1 8.58579 1H5ZM4 3C4 2.44772 4.44772 2 5 2H8V4.5C8 5.32843 8.67157 6 9.5 6H12V13C12 13.5523 11.5523 14 11 14H5C4.44772 14 4 13.5523 4 13V3ZM11.7929 5H9.5C9.22386 5 9 4.77614 9 4.5V2.20711L11.7929 5Z"
                fill="currentColor"
              />
            </svg>
          </span>
          File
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
        After icons
        <span slot="after">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path
              d="M10 13C10.5523 13 11 12.5523 11 12C11 11.4477 10.5523 11 10 11C9.44771 11 9 11.4477 9 12C9 12.5523 9.44771 13 10 13ZM6 6H7V5C7 3.34315 8.34315 2 10 2C11.6569 2 13 3.34315 13 5V6H14C15.6569 6 17 7.34315 17 9V15C17 16.6569 15.6569 18 14 18H6C4.34315 18 3 16.6569 3 15V9C3 7.34315 4.34315 6 6 6ZM10 3C8.89543 3 8 3.89543 8 5V6H12V5C12 3.89543 11.1046 3 10 3ZM16 9C16 7.89543 15.1046 7 14 7H6C4.89543 7 4 7.89543 4 9V15C4 16.1046 4.89543 17 6 17H14C15.1046 17 16 16.1046 16 15V9Z"
              fill="currentColor"
            />
          </svg>
        </span>
        <span slot="after">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path
              d="M4.5 3C3.67157 3 3 3.67157 3 4.5V10.5C3 11.3284 3.67157 12 4.5 12H6V13H4.5C3.11929 13 2 11.8807 2 10.5V4.5C2 3.11929 3.11929 2 4.5 2H10.5C11.8807 2 13 3.11929 13 4.5V10.5C13 11.8807 11.8807 13 10.5 13H9V12H10.5C11.3284 12 12 11.3284 12 10.5V4.5C12 3.67157 11.3284 3 10.5 3H4.5ZM9.5 7H11V8H9.5C8.67157 8 8 8.67157 8 9.5V15.5C8 16.3284 8.67157 17 9.5 17H15.5C16.3284 17 17 16.3284 17 15.5V9.5C17 8.67157 16.3284 8 15.5 8H14V7H15.5C16.8807 7 18 8.11929 18 9.5V15.5C18 16.8807 16.8807 18 15.5 18H9.5C8.11929 18 7 16.8807 7 15.5V9.5C7 8.11929 8.11929 7 9.5 7Z"
              fill="currentColor"
            />
          </svg>
        </span>
        <FluentTreeItem>
          <span slot="before">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path
                d="M5 1C3.89543 1 3 1.89543 3 3V13C3 14.1046 3.89543 15 5 15H11C12.1046 15 13 14.1046 13 13V5.41421C13 5.01639 12.842 4.63486 12.5607 4.35355L9.64645 1.43934C9.36514 1.15804 8.98361 1 8.58579 1H5ZM4 3C4 2.44772 4.44772 2 5 2H8V4.5C8 5.32843 8.67157 6 9.5 6H12V13C12 13.5523 11.5523 14 11 14H5C4.44772 14 4 13.5523 4 13V3ZM11.7929 5H9.5C9.22386 5 9 4.77614 9 4.5V2.20711L11.7929 5Z"
                fill="currentColor"
              />
            </svg>
          </span>
          Child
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
        End icons
        <span slot="end" aria-hidden="true">
          <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 12 12" fill="none">
            <path
              d="M4.28338 2.9799C4.1341 1.93492 4.94496 1 6.00054 1C7.05613 1 7.86698 1.93492 7.7177 2.9799L7.14196 7.01005C7.06082 7.57808 6.57434 8 6.00054 8C5.42675 8 4.94027 7.57808 4.85912 7.01005L4.28338 2.9799ZM6.72775 2.83848C6.79097 2.39594 6.44758 2 6.00054 2C5.55351 2 5.21011 2.39594 5.27333 2.83848L5.84907 6.86863C5.85984 6.94401 5.9244 7 6.00054 7C6.07669 7 6.14125 6.94401 6.15201 6.86863L6.72775 2.83848ZM6.00049 11C6.55277 11 7.00049 10.5523 7.00049 10C7.00049 9.44771 6.55277 9 6.00049 9C5.4482 9 5.00049 9.44771 5.00049 10C5.00049 10.5523 5.4482 11 6.00049 11Z"
              fill="#D13438"
            />
          </svg>
        </span>
        <span
          slot="end"
          style={{
            display: 'inline-flex',
            minWidth: '16px',
            height: '16px',
            padding: '0 4px',
            alignItems: 'center',
            justifyContent: 'center',
            background: '#D13438',
            color: '#fff',
            borderRadius: '999px',
            font: '600 10px/1 var(--font-family-base, sans-serif)',
            letterSpacing: '.25px',
          }}
          aria-label="1 alert"
          role="status"
        >
          1
        </span>
        <FluentTreeItem>
          <span slot="before">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path
                d="M5 1C3.89543 1 3 1.89543 3 3V13C3 14.1046 3.89543 15 5 15H11C12.1046 15 13 14.1046 13 13V5.41421C13 5.01639 12.842 4.63486 12.5607 4.35355L9.64645 1.43934C9.36514 1.15804 8.98361 1 8.58579 1H5ZM4 3C4 2.44772 4.44772 2 5 2H8V4.5C8 5.32843 8.67157 6 9.5 6H12V13C12 13.5523 11.5523 14 11 14H5C4.44772 14 4 13.5523 4 13V3ZM11.7929 5H9.5C9.22386 5 9 4.77614 9 4.5V2.20711L11.7929 5Z"
                fill="currentColor"
              />
            </svg>
          </span>
          Child
        </FluentTreeItem>
      </FluentTreeItem>
    </FluentTree>
  ),
};

export const NestedStructure: Story = {
  render: () => (
    <FluentTree>
      <FluentTreeItem open>
        <span slot="before">
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none">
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
        <FluentTreeItem open>
          <span slot="before">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path
                d="M2 4.5V6H5.58579C5.71839 6 5.84557 5.94732 5.93934 5.85355L7.29289 4.5L5.93934 3.14645C5.84557 3.05268 5.71839 3 5.58579 3H3.5C2.67157 3 2 3.67157 2 4.5ZM1 4.5C1 3.11929 2.11929 2 3.5 2H5.58579C5.98361 2 6.36514 2.15804 6.64645 2.43934L8.20711 4H12.5C13.8807 4 15 5.11929 15 6.5V11.5C15 12.8807 13.8807 14 12.5 14H3.5C2.11929 14 1 12.8807 1 11.5V4.5ZM2 7V11.5C2 12.3284 2.67157 13 3.5 13H12.5C13.3284 13 14 12.3284 14 11.5V6.5C14 5.67157 13.3284 5 12.5 5H8.20711L6.64645 6.56066C6.36514 6.84197 5.98361 7 5.58579 7H2Z"
                fill="currentColor"
              />
            </svg>
          </span>
          Projects
          {/* Level 3: 2025 */}
          <FluentTreeItem open>
            <span slot="before">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path
                  d="M2 4.5V6H5.58579C5.71839 6 5.84557 5.94732 5.93934 5.85355L7.29289 4.5L5.93934 3.14645C5.84557 3.05268 5.71839 3 5.58579 3H3.5C2.67157 3 2 3.67157 2 4.5ZM1 4.5C1 3.11929 2.11929 2 3.5 2H5.58579C5.98361 2 6.36514 2.15804 6.64645 2.43934L8.20711 4H12.5C13.8807 4 15 5.11929 15 6.5V11.5C15 12.8807 13.8807 14 12.5 14H3.5C2.11929 14 1 12.8807 1 11.5V4.5ZM2 7V11.5C2 12.3284 2.67157 13 3.5 13H12.5C13.3284 13 14 12.3284 14 11.5V6.5C14 5.67157 13.3284 5 12.5 5H8.20711L6.64645 6.56066C6.36514 6.84197 5.98361 7 5.58579 7H2Z"
                  fill="currentColor"
                />
              </svg>
            </span>
            2025
            {/* Level 4: Q3 */}
            <FluentTreeItem slot="tree-item" open>
              <span slot="before">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path
                    d="M2 4.5V6H5.58579C5.71839 6 5.84557 5.94732 5.93934 5.85355L7.29289 4.5L5.93934 3.14645C5.84557 3.05268 5.71839 3 5.58579 3H3.5C2.67157 3 2 3.67157 2 4.5ZM1 4.5C1 3.11929 2.11929 2 3.5 2H5.58579C5.98361 2 6.36514 2.15804 6.64645 2.43934L8.20711 4H12.5C13.8807 4 15 5.11929 15 6.5V11.5C15 12.8807 13.8807 14 12.5 14H3.5C2.11929 14 1 12.8807 1 11.5V4.5ZM2 7V11.5C2 12.3284 2.67157 13 3.5 13H12.5C13.3284 13 14 12.3284 14 11.5V6.5C14 5.67157 13.3284 5 12.5 5H8.20711L6.64645 6.56066C6.36514 6.84197 5.98361 7 5.58579 7H2Z"
                    fill="currentColor"
                  />
                </svg>
              </span>
              Q3
              {/* Level 5: file */}
              <FluentTreeItem>
                <span slot="before">
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path
                      d="M5 1C3.89543 1 3 1.89543 3 3V13C3 14.1046 3.89543 15 5 15H11C12.1046 15 13 14.1046 13 13V5.41421C13 5.01639 12.842 4.63486 12.5607 4.35355L9.64645 1.43934C9.36514 1.15804 8.98361 1 8.58579 1H5ZM4 3C4 2.44772 4.44772 2 5 2H8V4.5C8 5.32843 8.67157 6 9.5 6H12V13C12 13.5523 11.5523 14 11 14H5C4.44772 14 4 13.5523 4 13V3ZM11.7929 5H9.5C9.22386 5 9 4.77614 9 4.5V2.20711L11.7929 5Z"
                      fill="currentColor"
                    />
                  </svg>
                </span>
                Q3-Report.pdf
              </FluentTreeItem>
            </FluentTreeItem>
          </FluentTreeItem>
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
      </FluentTreeItem>
    </FluentTree>
  ),
};

const useLazyTreeItemLoader = (options: { removeAttributeWhenDone?: boolean; childCount?: number; delay?: number }) => {
  const { removeAttributeWhenDone, childCount = 1, delay = 1000 } = options;
  const treeRef = React.useRef<HTMLElement>(null);
  const itemRef = React.useRef<HTMLElement>(null);
  const [children, setChildren] = React.useState<React.ReactNode[]>([]);
  const [isLazy, setIsLazy] = React.useState(true);
  const [isOpen, setIsOpen] = React.useState(false);

  React.useEffect(() => {
    const tree = treeRef.current;
    const item = itemRef.current;
    if (!tree || !item) return;

    const inFlight = new WeakSet<HTMLElement>();

    const handleLazyLoad = (e: Event) => {
      const { item: eventItem } = (e as CustomEvent<{ item: HTMLElement }>).detail;
      if (eventItem !== item || inFlight.has(eventItem)) return;

      try {
        inFlight.add(eventItem);

        // Collapse while loading
        setIsOpen(false);
        setChildren([]);

        const timer = setTimeout(() => {
          try {
            // Create children using React state
            const newChildren = Array.from({ length: childCount }, (_, i) => (
              <FluentTreeItem key={i} slot="tree-item">
                Loaded Child {childCount > 1 ? i + 1 : ''}
              </FluentTreeItem>
            ));

            setChildren(newChildren);

            // Remove lazy attribute if specified
            if (removeAttributeWhenDone) {
              setIsLazy(false);
            }

            // Expand after loading
            setIsOpen(true);
          } catch (error) {
            console.error('Error creating lazy tree items:', error);
          } finally {
            inFlight.delete(eventItem);
          }
        }, delay);

        return () => clearTimeout(timer);
      } catch (error) {
        console.error('Error handling lazy load event:', error);
        inFlight.delete(eventItem);
      }
    };

    tree.addEventListener('tree-item-lazy-load', handleLazyLoad as EventListener);
    return () => tree.removeEventListener('tree-item-lazy-load', handleLazyLoad as EventListener);
  }, [removeAttributeWhenDone, childCount, delay]);

  return { treeRef, itemRef, children, isLazy, isOpen };
};

export const LazyLoading: Story = {
  render: () => {
    const { treeRef, itemRef, children, isLazy, isOpen } = useLazyTreeItemLoader({
      childCount: 2,
    });

    return (
      <FluentTree ref={treeRef}>
        <FluentTreeItem ref={itemRef} lazy={isLazy} open={isOpen}>
          Lazy Item (expand to load)
          {children}
        </FluentTreeItem>
      </FluentTree>
    );
  },
};

export const LazyOnce: Story = {
  render: () => {
    const { treeRef, itemRef, children, isLazy, isOpen } = useLazyTreeItemLoader({
      removeAttributeWhenDone: true,
    });

    return (
      <FluentTree ref={treeRef}>
        <FluentTreeItem ref={itemRef} lazy={isLazy} open={isOpen}>
          Lazy Once (lazy removed after load)
          {children}
        </FluentTreeItem>
      </FluentTree>
    );
  },
};

export const States: Story = {
  render: () => (
    <FluentTree>
      <FluentTreeItem>Normal Item</FluentTreeItem>
      <FluentTreeItem selected>Selected Item</FluentTreeItem>
      <FluentTreeItem data-demo-focus>Focused Item</FluentTreeItem>
      <FluentTreeItem disabled>
        Disabled Item
        <FluentTreeItem>Child Item (disabled via parent)</FluentTreeItem>
      </FluentTreeItem>
      <FluentTreeItem open>
        Open Item with Children
        <FluentTreeItem slot="tree-item">Child Item</FluentTreeItem>
      </FluentTreeItem>
    </FluentTree>
  ),
  play: async ({ canvasElement }) => {
    const el = canvasElement.querySelector('fui-tree-item[data-demo-focus]') as HTMLElement | null;
    await new Promise(r => setTimeout(r, 0));
    el?.focus();
  },
};

export const InteractiveDemo: Story = {
  render: () => (
    <div>
      <h4>Interactive Tree Item Demo</h4>
      <p>Click on items to select them, use arrow keys to navigate, and Enter/Space to toggle expansion.</p>
      <FluentTree selectionMode="single">
        <FluentTreeItem>
          <span slot="before">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path
                d="M7.31299 1.26164C7.69849 0.897163 8.30151 0.897163 8.68701 1.26164L13.5305 5.84098C13.8302 6.12431 14 6.51853 14 6.93094V12.5002C14 13.3286 13.3284 14.0002 12.5 14.0002H10.5C9.67157 14.0002 9 13.3286 9 12.5002V10.0002C9 9.72407 8.77614 9.50021 8.5 9.50021H7.5C7.22386 9.50021 7 9.72407 7 10.0002V12.5002C7 13.3286 6.32843 14.0002 5.5 14.0002H3.5C2.67157 14.0002 2 13.3286 2 12.5002V6.93094C2 6.51853 2.1698 6.12431 2.46948 5.84098L7.31299 1.26164ZM8 1.98828L3.15649 6.56762C3.0566 6.66207 3 6.79347 3 6.93094V12.5002C3 12.7763 3.22386 13.0002 3.5 13.0002H5.5C5.77614 13.0002 6 12.7763 6 12.5002V10.0002C6 9.17179 6.67157 8.50022 7.5 8.50022H8.5C9.32843 8.50022 10 9.17179 10 10.0002V12.5002C10 12.7763 10.2239 13.0002 10.5 13.0002H12.5C12.7761 13.0002 13 12.7763 13 12.5002V6.93094C13 6.79347 12.9434 6.66207 12.8435 6.56762L8 1.98828Z"
                fill="currentColor"
              />
            </svg>
          </span>
          Home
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
            Important.pdf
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
            Notes.txt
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
          Downloads
          <FluentTreeItem>
            <span slot="before">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path
                  d="M11.5 5.50207C11.5 6.0555 11.0514 6.50414 10.4979 6.50414C9.94449 6.50414 9.49585 6.0555 9.49585 5.50207C9.49585 4.94864 9.94449 4.5 10.4979 4.5C11.0514 4.5 11.5 4.94864 11.5 5.50207ZM2 4.5C2 3.11929 3.11929 2 4.5 2H11.5C12.8807 2 14 3.11929 14 4.5V11.5C14 12.8807 12.8807 14 11.5 14H4.5C3.11929 14 2 12.8807 2 11.5V4.5ZM4.5 3C3.67157 3 3 3.67157 3 4.5V11.5C3 11.7316 3.05248 11.9509 3.1462 12.1467L6.79796 8.49499C7.46185 7.8311 8.53823 7.8311 9.20212 8.49499L12.8538 12.1467C12.9475 11.9509 13 11.7316 13 11.5V4.5C13 3.67157 12.3284 3 11.5 3H4.5ZM12.1467 12.8538L8.49501 9.2021C8.22164 8.92873 7.77843 8.92873 7.50506 9.2021L3.85333 12.8538C4.04914 12.9475 4.26844 13 4.5 13H11.5C11.7316 13 11.9509 12.9475 12.1467 12.8538Z"
                  fill="currentColor"
                />
              </svg>
            </span>
            photo1.jpg
          </FluentTreeItem>
          <FluentTreeItem slot="tree-item">
            <span slot="before">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path
                  d="M11.5 5.50207C11.5 6.0555 11.0514 6.50414 10.4979 6.50414C9.94449 6.50414 9.49585 6.0555 9.49585 5.50207C9.49585 4.94864 9.94449 4.5 10.4979 4.5C11.0514 4.5 11.5 4.94864 11.5 5.50207ZM2 4.5C2 3.11929 3.11929 2 4.5 2H11.5C12.8807 2 14 3.11929 14 4.5V11.5C14 12.8807 12.8807 14 11.5 14H4.5C3.11929 14 2 12.8807 2 11.5V4.5ZM4.5 3C3.67157 3 3 3.67157 3 4.5V11.5C3 11.7316 3.05248 11.9509 3.1462 12.1467L6.79796 8.49499C7.46185 7.8311 8.53823 7.8311 9.20212 8.49499L12.8538 12.1467C12.9475 11.9509 13 11.7316 13 11.5V4.5C13 3.67157 12.3284 3 11.5 3H4.5ZM12.1467 12.8538L8.49501 9.2021C8.22164 8.92873 7.77843 8.92873 7.50506 9.2021L3.85333 12.8538C4.04914 12.9475 4.26844 13 4.5 13H11.5C11.7316 13 11.9509 12.9475 12.1467 12.8538Z"
                  fill="currentColor"
                />
              </svg>
            </span>
            photo2.jpg
          </FluentTreeItem>
        </FluentTreeItem>
        <FluentTreeItem>
          <span slot="before">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path
                d="M7.99994 6C6.89537 6 5.99994 6.89543 5.99994 8C5.99994 9.10457 6.89537 10 7.99994 10C9.10451 10 9.99994 9.10457 9.99994 8C9.99994 6.89543 9.10451 6 7.99994 6ZM6.99994 8C6.99994 7.44772 7.44765 7 7.99994 7C8.55222 7 8.99994 7.44772 8.99994 8C8.99994 8.55228 8.55222 9 7.99994 9C7.44765 9 6.99994 8.55228 6.99994 8ZM10.618 4.39833C10.233 4.46825 9.86392 4.21413 9.7937 3.83074L9.53397 2.41496C9.50816 2.27427 9.39961 2.16301 9.25912 2.13325C8.84818 2.04621 8.42685 2.00195 8 2.00195C7.57289 2.00195 7.1513 2.04627 6.74013 2.13341C6.5996 2.1632 6.49104 2.27452 6.46529 2.41527L6.20629 3.8308C6.1994 3.86844 6.18942 3.90551 6.17647 3.9416C6.04476 4.30859 5.6392 4.49978 5.27062 4.36863L3.91115 3.88463C3.77603 3.83652 3.62511 3.87431 3.52891 3.98033C2.96005 4.60729 2.52892 5.34708 2.2672 6.15302C2.22305 6.28899 2.26562 6.43805 2.37502 6.53053L3.47694 7.46206C3.50626 7.48685 3.53352 7.51399 3.55843 7.5432C3.81177 7.84027 3.77528 8.28558 3.47693 8.53783L2.37502 9.46935C2.26562 9.56183 2.22305 9.71089 2.2672 9.84685C2.52892 10.6528 2.96005 11.3926 3.52891 12.0196C3.62511 12.1256 3.77603 12.1634 3.91115 12.1153L5.27068 11.6312C5.30687 11.6184 5.3441 11.6084 5.38196 11.6015C5.76701 11.5316 6.13608 11.7857 6.2063 12.1691L6.46529 13.5846C6.49104 13.7254 6.5996 13.8367 6.74013 13.8665C7.1513 13.9536 7.57289 13.9979 8 13.9979C8.42685 13.9979 8.84818 13.9537 9.25912 13.8666C9.39961 13.8369 9.50816 13.7256 9.53397 13.5849L9.79368 12.1692C9.8006 12.1314 9.81058 12.0944 9.82353 12.0583C9.95524 11.6913 10.3608 11.5001 10.7294 11.6312L12.0888 12.1153C12.224 12.1634 12.3749 12.1256 12.4711 12.0196C13.04 11.3926 13.4711 10.6528 13.7328 9.84685C13.777 9.71089 13.7344 9.56183 13.625 9.46935L12.5231 8.53782C12.4937 8.51303 12.4665 8.48589 12.4416 8.45667C12.1882 8.1596 12.2247 7.71429 12.5231 7.46205L13.625 6.53053C13.7344 6.43805 13.777 6.28899 13.7328 6.15302C13.4711 5.34708 13.04 4.60729 12.4711 3.98033C12.3749 3.87431 12.224 3.83652 12.0888 3.88463L10.7293 4.36865C10.6931 4.38152 10.6559 4.39146 10.618 4.39833ZM3.99863 4.97726L4.93522 5.3107C5.82017 5.62559 6.79872 5.16815 7.11769 4.2794C7.14903 4.19207 7.17324 4.1021 7.18996 4.01078L7.36738 3.04113C7.5757 3.01512 7.78684 3.00195 8 3.00195C8.213 3.00195 8.42397 3.0151 8.63214 3.04107L8.81011 4.01117C8.98053 4.9408 9.87266 5.55003 10.7967 5.38225C10.8877 5.36572 10.9775 5.34176 11.0647 5.31073L12.0014 4.97726C12.2564 5.31084 12.4684 5.67476 12.6319 6.06064L11.8774 6.6984C11.1566 7.30787 11.0675 8.38649 11.6807 9.10555C11.7408 9.17609 11.8067 9.24166 11.8775 9.3015L12.6319 9.93924C12.4684 10.3251 12.2564 10.689 12.0014 11.0226L11.0646 10.6891C10.1797 10.3742 9.20128 10.8317 8.88231 11.7205C8.85096 11.8078 8.82677 11.8978 8.81004 11.9891L8.63214 12.9588C8.42397 12.9848 8.213 12.9979 8 12.9979C7.78684 12.9979 7.5757 12.9848 7.36738 12.9587L7.18994 11.989C7.01965 11.0592 6.12743 10.4498 5.2033 10.6176C5.11227 10.6342 5.0225 10.6581 4.93528 10.6892L3.99863 11.0226C3.74357 10.689 3.53161 10.3251 3.36814 9.93924L4.12257 9.30148C4.84343 8.69201 4.93254 7.61339 4.31933 6.89433C4.25917 6.82378 4.19332 6.75822 4.12254 6.69838L3.36814 6.06064C3.53161 5.67476 3.74357 5.31084 3.99863 4.97726Z"
                fill="currentColor"
              />
            </svg>
          </span>
          Settings
        </FluentTreeItem>
      </FluentTree>
    </div>
  ),
};

export const Persona: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: '12px' }}>
      <h4 style={{ margin: 0 }}>Medium</h4>
      <FluentTree>
        <FluentTreeItem layout="persona" open>
          <FluentAvatar slot="before" initials="AJ" color="colorful" name="Alex Johnson" label="user" />
          Alex Johnson
          <span slot="subtext">Software Engineer</span>
          <FluentTreeItem layout="persona">
            <FluentAvatar slot="before" initials="JS" color="colorful" name="Jordan Smith" label="user" />
            Jordan Smith
            <span slot="subtext">Product Manager</span>
          </FluentTreeItem>
          <FluentTreeItem layout="persona">
            <FluentAvatar slot="before" initials="PP" color="colorful" name="Priya Patel" label="user" />
            Priya Patel
          </FluentTreeItem>
        </FluentTreeItem>
      </FluentTree>

      <h4 style={{ margin: 0 }}>Small</h4>
      <FluentTree size="small">
        <FluentTreeItem layout="persona" open>
          <FluentAvatar slot="before" initials="CL" color="colorful" name="Casey Li" label="user" />
          Casey Li
          <span slot="subtext">UX Designer</span>
          <FluentTreeItem layout="persona">
            <FluentAvatar slot="before" initials="JS" color="colorful" name="Jordan Smith" label="user" />
            Jordan Smith
            <span slot="subtext">Product Manager</span>
          </FluentTreeItem>
          <FluentTreeItem layout="persona">
            <FluentAvatar slot="before" initials="PP" color="colorful" name="Priya Patel" label="user" />
            Priya Patel
          </FluentTreeItem>
        </FluentTreeItem>
      </FluentTree>
    </div>
  ),
};

export const Reflow: Story = {
  parameters: { skipDefaultDecorator: true },
  render: () => {
    const boxRef = React.useRef<HTMLDivElement | null>(null);
    const handleRef = React.useRef<HTMLDivElement | null>(null);

    React.useEffect(() => {
      const box = boxRef.current;
      const handle = handleRef.current;
      if (!box || !handle) return;

      let startX = 0;
      let startW = 0;

      const num = (v: string) => (v.endsWith('px') ? parseFloat(v) : NaN);
      const styles = getComputedStyle(box);
      const min = num(styles.minWidth) || 0;
      const max = num(styles.maxWidth) || Infinity;

      const onMove = (e: PointerEvent) => {
        const dx = e.clientX - startX;
        const w = Math.max(min, Math.min(max, startW + dx));
        box.style.width = `${w}px`;
      };
      const onUp = () => {
        document.removeEventListener('pointermove', onMove);
        document.removeEventListener('pointerup', onUp);
      };
      const onDown = (e: PointerEvent) => {
        startX = e.clientX;
        startW = box.getBoundingClientRect().width;
        handle.setPointerCapture(e.pointerId);
        document.addEventListener('pointermove', onMove);
        document.addEventListener('pointerup', onUp);
        e.preventDefault();
      };
      handle.addEventListener('pointerdown', onDown);
      return () => {
        handle.removeEventListener('pointerdown', onDown);
        document.removeEventListener('pointermove', onMove);
        document.removeEventListener('pointerup', onUp);
      };
    }, []);

    return (
      <div>
        <p
          style={{
            width: 450,
            margin: '0 0 12px 0',
            color: '#666',
            fontSize: 14,
            lineHeight: 1.4,
          }}
        >
          For accessibility, content within tree nodes wrap by default. It is suggested that a minimum width be added to
          the Tree container. Drag the right border to resize and observe text reflow behavior.
          <br />
          <br />
          Badges will push content to wrap by default.
        </p>
        <div
          ref={boxRef}
          style={{
            position: 'relative',
            width: 450,
            minWidth: 300,
            maxWidth: 550,
            border: '1px solid #e0e0e0',
            borderRight: '4px double #e0e0e0',
            borderRadius: 'var(--border-radius-md)',
            padding: 8,
            boxSizing: 'border-box',
            overflow: 'auto',
          }}
        >
          <div
            ref={handleRef}
            style={{
              position: 'absolute',
              top: 0,
              right: -6,
              width: 12,
              height: '100%',
              cursor: 'ew-resize',
              touchAction: 'none',
              background: 'transparent',
            }}
          />
          <FluentTree>
            <FluentTreeItem open>
              Galactic Republic — Clone Wars era (Prequel Trilogy)
              <FluentTreeItem open>
                Jedi Council and frontline commanders
                <FluentTreeItem layout="persona">
                  <FluentAvatar slot="before" initials="YO" color="colorful" name="Yoda" label="user" />
                  Yoda
                  <span slot="subtext">Jedi Grand Master; wartime strategist and field commander.</span>
                  <span slot="end" style={{ display: 'inline-flex' }}>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="12"
                      height="12"
                      viewBox="0 0 12 12"
                      fill="none"
                      aria-hidden="true"
                    >
                      <path
                        d="M4.28338 2.9799C4.1341 1.93492 4.94496 1 6.00054 1C7.05613 1 7.86698 1.93492 7.7177 2.9799L7.14196 7.01005C7.06082 7.57808 6.57434 8 6.00054 8C5.42675 8 4.94027 7.57808 4.85912 7.01005L4.28338 2.9799ZM6.72775 2.83848C6.79097 2.39594 6.44758 2 6.00054 2C5.55351 2 5.21011 2.39594 5.27333 2.83848L5.84907 6.86863C5.85984 6.94401 5.9244 7 6.00054 7C6.07669 7 6.14125 6.94401 6.15201 6.86863L6.72775 2.83848ZM6.00049 11C6.55277 11 7.00049 10.5523 7.00049 10C7.00049 9.44771 6.55277 9 6.00049 9C5.4482 9 5.00049 9.44771 5.00049 10C5.00049 10.5523 5.4482 11 6.00049 11Z"
                        fill="#D13438"
                      />
                    </svg>
                  </span>
                  <span
                    slot="end"
                    style={{
                      display: 'inline-flex',
                      minWidth: 16,
                      height: 16,
                      padding: '0 4px',
                      alignItems: 'center',
                      justifyContent: 'center',
                      background: '#D13438',
                      color: '#fff',
                      borderRadius: 999,
                      font: '600 10px/1 var(--font-family-base, sans-serif)',
                      letterSpacing: '.25px',
                    }}
                    aria-label="1 alert"
                    role="status"
                  >
                    1
                  </span>
                </FluentTreeItem>
                <FluentTreeItem layout="persona">
                  <FluentAvatar slot="before" initials="MW" color="colorful" name="Mace Windu" label="user" />
                  Mace Windu
                  <span slot="subtext">Senior Council member; decisive leadership in high-risk engagements.</span>
                </FluentTreeItem>
              </FluentTreeItem>
              <FluentTreeItem open>
                Senators, chancellery, and political actors
                <FluentTreeItem layout="persona">
                  <FluentAvatar slot="before" initials="PA" color="colorful" name="Padmé Amidala" label="user" />
                  Padmé Amidala
                  <span slot="subtext">Senator from Naboo; civil-liberties advocate and anti-corruption voice.</span>
                </FluentTreeItem>
                <FluentTreeItem layout="persona">
                  <FluentAvatar slot="before" initials="SP" color="colorful" name="Sheev Palpatine" label="user" />
                  Sheev Palpatine
                  <span slot="subtext">Supreme Chancellor; consolidating emergency powers during crisis.</span>
                </FluentTreeItem>
              </FluentTreeItem>
            </FluentTreeItem>
            <FluentTreeItem open>
              Galactic Empire — Imperial Era (Original Trilogy)
              <FluentTreeItem open>
                Sith leadership and enforcers
                <FluentTreeItem layout="persona">
                  <FluentAvatar slot="before" initials="SP" color="colorful" name="Emperor Palpatine" label="user" />
                  Emperor Palpatine
                  <span slot="subtext">Galactic Emperor; absolute authority through fear and manipulation.</span>
                </FluentTreeItem>
                <FluentTreeItem layout="persona">
                  <FluentAvatar slot="before" initials="DV" color="colorful" name="Darth Vader" label="user" />
                  Darth Vader
                  <span slot="subtext">Sith enforcer; relentless pursuit and decisive intervention.</span>
                </FluentTreeItem>
              </FluentTreeItem>
              <FluentTreeItem open>
                Imperial High Command and governors
                <FluentTreeItem layout="persona">
                  <FluentAvatar slot="before" initials="WT" color="colorful" name="Wilhuff Tarkin" label="user" />
                  Wilhuff Tarkin
                  <span slot="subtext">Grand Moff; rule-by-fear doctrine and massive deterrence projects.</span>
                </FluentTreeItem>
                <FluentTreeItem layout="persona">
                  <FluentAvatar slot="before" initials="AP" color="colorful" name="Admiral Piett" label="user" />
                  Admiral Piett
                  <span slot="subtext">Imperial admiral; disciplined command aboard the Executor.</span>
                </FluentTreeItem>
              </FluentTreeItem>
            </FluentTreeItem>
          </FluentTree>
        </div>
      </div>
    );
  },
};
