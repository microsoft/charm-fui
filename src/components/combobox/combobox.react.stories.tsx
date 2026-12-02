// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import React from 'react';
import { Meta, StoryObj } from '@storybook/react-vite';
import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import { FluentCombobox } from '../../../react/FluentCombobox.js';
import { FluentComboboxOption } from '../../../react/FluentComboboxOption.js';
import { FluentComboboxOptionGroup } from '../../../react/FluentComboboxOptionGroup.js';
import { FluentIcon } from '../../../react/FluentIcon.js';
import { FluentButton } from '../../../react/FluentButton.js';
import { FluentPersona } from '../../../react/FluentPersona.js';
import { FluentAvatar } from '../../../react/FluentAvatar.js';

const { args, reactArgTypes, events } = getStorybookHelpers('fui-combobox');

const meta: Meta<typeof FluentCombobox> = {
  title: 'Components/Combobox',
  component: FluentCombobox,
  args,
  argTypes: reactArgTypes,
  parameters: {
    actions: {
      handles: events,
    },
  },
};

const commonStyles = `
  .container {
    display: flex;
    flex-direction: column;
    gap: 1rem;
    padding: 48px 24px;
    background-color: var(--body-bg-color);
  }
  fui-combobox {
    max-width: 468px;
    padding: 10px;
  }
`;

export default meta;

type Story = StoryObj<typeof FluentCombobox | typeof args>;

export const Default: Story = {
  render: args => (
    <>
      <style>{commonStyles}</style>
      <div className="container">
        <FluentCombobox {...args} label="Select a Fruit" placeholder="Choose an option">
          <FluentComboboxOption>Apple</FluentComboboxOption>
          <FluentComboboxOption>Banana</FluentComboboxOption>
          <FluentComboboxOption>Orange</FluentComboboxOption>
          <FluentComboboxOption>Strawberry</FluentComboboxOption>
        </FluentCombobox>
      </div>
    </>
  ),
};

export const Grouped: Story = {
  render: args => (
    <>
      <style>{commonStyles}</style>
      <div className="container">
        <FluentCombobox {...args} label="Select a Fruit" placeholder="Choose a grouped option" listSize={4}>
          <FluentComboboxOptionGroup label="Favorites">
            <FluentComboboxOption value="apple">Apple</FluentComboboxOption>
            <FluentComboboxOption value="banana">Banana</FluentComboboxOption>
          </FluentComboboxOptionGroup>
          <FluentComboboxOptionGroup label="More fruit">
            <FluentComboboxOption value="orange">Orange</FluentComboboxOption>
            <FluentComboboxOption value="strawberry">Strawberry</FluentComboboxOption>
            <FluentComboboxOption value="blueberry">Blueberry</FluentComboboxOption>
            <FluentComboboxOption value="pineapple">Pineapple</FluentComboboxOption>
          </FluentComboboxOptionGroup>
        </FluentCombobox>
      </div>
    </>
  ),
};

export const Appearance: Story = {
  render: args => {
    const bgStyles = `
      .bg {
        background-color: var(--neutral-background-inverted);
        padding: 10px;
      }
    `;
    return (
      <>
        <style>
          {commonStyles}
          {bgStyles}
        </style>
        <div className="container">
          <FluentCombobox {...args} appearance="outline" label="Outline - Pick a Color" placeholder="Pick a color">
            <FluentComboboxOption>Red</FluentComboboxOption>
            <FluentComboboxOption>Blue</FluentComboboxOption>
            <FluentComboboxOption>Green</FluentComboboxOption>
          </FluentCombobox>
          <br />
          <FluentCombobox {...args} appearance="underline" label="Underline - Select Team" placeholder="Select team">
            <FluentComboboxOption>Frontend</FluentComboboxOption>
            <FluentComboboxOption>Backend</FluentComboboxOption>
            <FluentComboboxOption>Design</FluentComboboxOption>
          </FluentCombobox>
          <br />
          <div className="bg">
            <FluentCombobox
              {...args}
              appearance="filled-lighter"
              label="Filled Lighter - Difficulty"
              placeholder="Choose difficulty"
            >
              <FluentComboboxOption>Easy</FluentComboboxOption>
              <FluentComboboxOption>Medium</FluentComboboxOption>
              <FluentComboboxOption>Hard</FluentComboboxOption>
            </FluentCombobox>
          </div>
          <div className="bg">
            <FluentCombobox
              {...args}
              appearance="filled-darker"
              label="Filled Darker - Priority"
              placeholder="Select priority"
            >
              <FluentComboboxOption>Low</FluentComboboxOption>
              <FluentComboboxOption>Medium</FluentComboboxOption>
              <FluentComboboxOption>High</FluentComboboxOption>
            </FluentCombobox>
          </div>
        </div>
      </>
    );
  },
};

export const Size: Story = {
  render: args => (
    <>
      <style>{commonStyles}</style>
      <div className="container">
        <FluentCombobox {...args} size="small" label="Small - Animals" placeholder="Pick an animal">
          <FluentComboboxOption>Dog</FluentComboboxOption>
          <FluentComboboxOption>Cat</FluentComboboxOption>
          <FluentComboboxOption>Bird</FluentComboboxOption>
        </FluentCombobox>
        <FluentCombobox {...args} size="medium" label="Medium - Countries" placeholder="Select country">
          <FluentComboboxOption value="usa">United States</FluentComboboxOption>
          <FluentComboboxOption>Canada</FluentComboboxOption>
          <FluentComboboxOption>Mexico</FluentComboboxOption>
        </FluentCombobox>
        <FluentCombobox {...args} size="large" label="Large - Programming Languages" placeholder="Choose language">
          <FluentComboboxOption value="javascript">JavaScript</FluentComboboxOption>
          <FluentComboboxOption value="python">Python</FluentComboboxOption>
          <FluentComboboxOption value="rust">Rust</FluentComboboxOption>
          <FluentComboboxOption value="typescript">TypeScript</FluentComboboxOption>
        </FluentCombobox>
      </div>
    </>
  ),
};

export const ContentBeforeOrAfter: Story = {
  render: args => (
    <>
      <style>{commonStyles}</style>
      <div className="container">
        <FluentCombobox {...args} label="Search Cities" placeholder="Type city name or select">
          <FluentIcon slot="start" name="search" />
          <FluentComboboxOption value="nyc">New York</FluentComboboxOption>
          <FluentComboboxOption value="la">Los Angeles</FluentComboboxOption>
          <FluentComboboxOption value="chicago">Chicago</FluentComboboxOption>
          <FluentComboboxOption value="houston">Houston</FluentComboboxOption>
        </FluentCombobox>
        <FluentCombobox {...args} label="Browser Selection" placeholder="Choose a browser">
          <FluentButton slot="end" appearance="subtle" iconOnly>
            <FluentIcon name="info" />
          </FluentButton>
          <FluentComboboxOption>Chrome</FluentComboboxOption>
          <FluentComboboxOption>Firefox</FluentComboboxOption>
          <FluentComboboxOption>Safari</FluentComboboxOption>
        </FluentCombobox>
      </div>
    </>
  ),
};

export const Disabled: Story = {
  render: args => (
    <>
      <style>{commonStyles}</style>
      <div className="container">
        <FluentCombobox
          {...args}
          disabled
          label="Disabled - Unavailable"
          value="unavailable"
          placeholder="Service is currently unavailable"
        >
          <FluentComboboxOption value="option-1">Option 1</FluentComboboxOption>
          <FluentComboboxOption value="option-2">Option 2</FluentComboboxOption>
        </FluentCombobox>
      </div>
    </>
  ),
};

export const Clearable: Story = {
  render: args => (
    <>
      <style>{commonStyles}</style>
      <div className="container">
        <FluentCombobox {...args} clearable label="Clearable - Genres" placeholder="Select a genre" value="action">
          <FluentComboboxOption value="action">Action</FluentComboboxOption>
          <FluentComboboxOption value="comedy">Comedy</FluentComboboxOption>
          <FluentComboboxOption value="drama">Drama</FluentComboboxOption>
          <FluentComboboxOption value="scifi">Science Fiction</FluentComboboxOption>
        </FluentCombobox>
      </div>
    </>
  ),
};

export const Freeform: Story = {
  render: args => (
    <>
      <style>{commonStyles}</style>
      <div className="container">
        <FluentCombobox
          {...args}
          freeform
          label="Freeform - Enter City or Choose"
          placeholder="Type a city name or select from list"
        >
          <FluentComboboxOptionGroup label="Suggestions">
            <FluentComboboxOption value="paris">Paris</FluentComboboxOption>
            <FluentComboboxOption value="london">London</FluentComboboxOption>
            <FluentComboboxOption value="tokyo">Tokyo</FluentComboboxOption>
            <FluentComboboxOption value="sydney">Sydney</FluentComboboxOption>
            <FluentComboboxOption value="dubai">Dubai</FluentComboboxOption>
          </FluentComboboxOptionGroup>
        </FluentCombobox>
      </div>
    </>
  ),
};

export const Multiple: Story = {
  render: args => {
    const [selectedValues, setSelectedValues] = React.useState<string[]>([]);

    const handleChange = (event: Event) => {
      const combobox = event.target as HTMLElement & { selectedOptions: string[] };
      const values = combobox.selectedOptions?.join(', ') || '';
      setSelectedValues(values ? [values] : []);
    };

    return (
      <>
        <style>{commonStyles}</style>
        <div className="container">
          <FluentCombobox
            {...args}
            multiple
            label="Multiple - Skills"
            placeholder="Select your skills"
            onChange={handleChange}
          >
            <FluentComboboxOption>HTML</FluentComboboxOption>
            <FluentComboboxOption>CSS</FluentComboboxOption>
            <FluentComboboxOption>JavaScript</FluentComboboxOption>
            <FluentComboboxOption>React</FluentComboboxOption>
            <FluentComboboxOption>TypeScript</FluentComboboxOption>
            <FluentComboboxOption>Node.js</FluentComboboxOption>
          </FluentCombobox>
          <p>Selected options: {selectedValues[0] || '(none)'}</p>
        </div>
      </>
    );
  },
};

export const ListSize: Story = {
  render: args => (
    <>
      <style>{commonStyles}</style>
      <div className="container">
        <FluentCombobox {...args} listSize={3} label="Small List (3 items visible)" placeholder="Open to see 3 items">
          <FluentComboboxOption>Apple</FluentComboboxOption>
          <FluentComboboxOption>Banana</FluentComboboxOption>
          <FluentComboboxOption>Orange</FluentComboboxOption>
          <FluentComboboxOption>Strawberry</FluentComboboxOption>
          <FluentComboboxOption>Blueberry</FluentComboboxOption>
          <FluentComboboxOption>Mango</FluentComboboxOption>
          <FluentComboboxOption>Pineapple</FluentComboboxOption>
          <FluentComboboxOption>Grape</FluentComboboxOption>
        </FluentCombobox>
        <FluentCombobox {...args} listSize={5} label="Medium List (5 items visible)" placeholder="Open to see 5 items">
          <FluentComboboxOption value="javascript">JavaScript</FluentComboboxOption>
          <FluentComboboxOption value="python">Python</FluentComboboxOption>
          <FluentComboboxOption value="typescript">TypeScript</FluentComboboxOption>
          <FluentComboboxOption value="rust">Rust</FluentComboboxOption>
          <FluentComboboxOption value="go">Go</FluentComboboxOption>
          <FluentComboboxOption value="java">Java</FluentComboboxOption>
          <FluentComboboxOption value="csharp">C#</FluentComboboxOption>
          <FluentComboboxOption value="cpp">C++</FluentComboboxOption>
          <FluentComboboxOption value="php">PHP</FluentComboboxOption>
          <FluentComboboxOption value="ruby">Ruby</FluentComboboxOption>
        </FluentCombobox>
      </div>
    </>
  ),
};

export const ComplexOptions: Story = {
  render: args => (
    <>
      <style>{commonStyles}</style>
      <div className="container">
        <FluentCombobox {...args} label="Select a Team Member" placeholder="Choose a person">
          <FluentComboboxOptionGroup label="Product">
            <FluentComboboxOption value="allan">
              <FluentPersona size="small">
                <FluentAvatar name="Allan Munger" size={24} />
                <span slot="primary">Allan Munger</span>
                <span slot="secondary">Product Manager</span>
              </FluentPersona>
            </FluentComboboxOption>
          </FluentComboboxOptionGroup>
          <FluentComboboxOptionGroup label="Design">
            <FluentComboboxOption value="carla">
              <FluentPersona size="small">
                <FluentAvatar name="Carla Paulson" size={24} />
                <span slot="primary">Carla Paulson</span>
                <span slot="secondary">Design Lead</span>
              </FluentPersona>
            </FluentComboboxOption>
            <FluentComboboxOption value="elvia">
              <FluentPersona size="small">
                <FluentAvatar name="Elvia Atkins" size={24} />
                <span slot="primary">Elvia Atkins</span>
                <span slot="secondary">UX Researcher</span>
              </FluentPersona>
            </FluentComboboxOption>
          </FluentComboboxOptionGroup>
          <FluentComboboxOptionGroup label="Engineering">
            <FluentComboboxOption value="cecil">
              <FluentPersona size="small">
                <FluentAvatar name="Cecil Folk" size={24} />
                <span slot="primary">Cecil Folk</span>
                <span slot="secondary">Software Engineer</span>
              </FluentPersona>
            </FluentComboboxOption>
            <FluentComboboxOption value="grady">
              <FluentPersona size="small">
                <FluentAvatar name="Grady Archie" size={24} />
                <span slot="primary">Grady Archie</span>
                <span slot="secondary">QA Engineer</span>
              </FluentPersona>
            </FluentComboboxOption>
          </FluentComboboxOptionGroup>
        </FluentCombobox>
      </div>
    </>
  ),
};

export const Filtering: Story = {
  render: args => {
    const [visibleOptions, setVisibleOptions] = React.useState([
      'Alligator',
      'Bee',
      'Bird',
      'Cheetah',
      'Dog',
      'Dolphin',
      'Ferret',
      'Firefly',
      'Fish',
      'Goat',
      'Horse',
      'Lion',
    ]);

    const allOptions = [
      'Alligator',
      'Bee',
      'Bird',
      'Cheetah',
      'Dog',
      'Dolphin',
      'Ferret',
      'Firefly',
      'Fish',
      'Goat',
      'Horse',
      'Lion',
    ];

    const handleFilter = (event: CustomEvent<{ searchText: string }>) => {
      const query = event.detail.searchText?.toLowerCase() || '';

      if (!query) {
        setVisibleOptions(allOptions);
      } else {
        const filtered = allOptions.filter(option => option.toLowerCase().includes(query));
        setVisibleOptions(filtered);
      }
    };

    return (
      <>
        <style>
          {commonStyles}
          {`.filter-demo { position: relative; }`}
        </style>
        <div className="container">
          <FluentCombobox {...args} label="Best pet" placeholder="Select an animal" onFilter={handleFilter}>
            {visibleOptions.map(option => (
              <FluentComboboxOption key={option} disabled={option === 'Cheetah'}>
                {option}
              </FluentComboboxOption>
            ))}
          </FluentCombobox>
        </div>
      </>
    );
  },
};
