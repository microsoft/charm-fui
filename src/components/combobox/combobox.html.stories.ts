// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { StoryObj } from '@storybook/web-components-vite';
import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';
import { html } from 'lit/static-html.js';
import './index.js';
import '../combobox-option/index.js';
import '../combobox-option-group/index.js';
import '../icon/index.js';
import '../button/index.js';
import '../persona/index.js';
import '../avatar/index.js';
import type { FluentCombobox } from './index.js';

const { args, argTypes, events, template } = getStorybookHelpers('fui-combobox');

export default {
  title: 'Components/Combobox',
  component: 'fui-combobox',
  args,
  argTypes,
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

type Story = StoryObj<FluentCombobox & typeof args>;

export const Default: Story = {
  render: args => html`
    <style>
      ${commonStyles}
    </style>
    <div class="container">
      ${template(
        {
          ...args,
          label: 'Select a Fruit',
          placeholder: 'Choose an option',
        },
        html`
          <fui-combobox-option>Apple</fui-combobox-option>
          <fui-combobox-option>Banana</fui-combobox-option>
          <fui-combobox-option>Orange</fui-combobox-option>
          <fui-combobox-option>Strawberry</fui-combobox-option>
        `
      )}
    </div>
  `,
};

export const Grouped: Story = {
  render: args => html`
    <style>
      ${commonStyles}
    </style>
    <div class="container">
      ${template(
        {
          ...args,
          label: 'Select a Fruit',
          placeholder: 'Choose a grouped option',
          'list-size': 4,
        },
        html`
          <fui-combobox-option-group label="Favorites">
            <fui-combobox-option value="apple">Apple</fui-combobox-option>
            <fui-combobox-option value="banana">Banana</fui-combobox-option>
          </fui-combobox-option-group>
          <fui-combobox-option-group label="More fruit">
            <fui-combobox-option value="orange">Orange</fui-combobox-option>
            <fui-combobox-option value="strawberry">Strawberry</fui-combobox-option>
            <fui-combobox-option value="blueberry">Blueberry</fui-combobox-option>
            <fui-combobox-option value="pineapple">Pineapple</fui-combobox-option>
          </fui-combobox-option-group>
        `
      )}
    </div>
  `,
};

export const Appearance: Story = {
  render: args => html`
    <style>
      ${commonStyles} .bg {
        background-color: var(--neutral-background-inverted);
        padding: 10px;
      }
    </style>
    <div class="container">
      ${template(
        {
          ...args,
          open: undefined,
          appearance: 'outline',
          label: 'Outline - Pick a Color',
          placeholder: 'Pick a color',
        },
        html`
          <fui-combobox-option>Red</fui-combobox-option>
          <fui-combobox-option>Blue</fui-combobox-option>
          <fui-combobox-option>Green</fui-combobox-option>
        `
      )}
      ${template(
        {
          ...args,
          open: undefined,
          appearance: 'underline',
          label: 'Underline - Select Team',
          placeholder: 'Select team',
        },
        html`
          <fui-combobox-option>Frontend</fui-combobox-option>
          <fui-combobox-option>Backend</fui-combobox-option>
          <fui-combobox-option>Design</fui-combobox-option>
        `
      )}
      <br />
      <div class="bg">
        ${template(
          {
            ...args,
            open: undefined,
            appearance: 'filled-lighter',
            label: 'Filled Lighter - Difficulty',
            placeholder: 'Choose difficulty',
          },
          html`
            <fui-combobox-option>Easy</fui-combobox-option>
            <fui-combobox-option>Medium</fui-combobox-option>
            <fui-combobox-option>Hard</fui-combobox-option>
          `
        )}
      </div>
      <div class="bg">
        ${template(
          {
            ...args,
            open: undefined,
            appearance: 'filled-darker',
            label: 'Filled Darker - Priority',
            placeholder: 'Select priority',
          },
          html`
            <fui-combobox-option>Low</fui-combobox-option>
            <fui-combobox-option>Medium</fui-combobox-option>
            <fui-combobox-option>High</fui-combobox-option>
          `
        )}
      </div>
    </div>
  `,
};

export const Size: Story = {
  render: args => html`
    <style>
      ${commonStyles}
    </style>
    <div class="container">
      ${template(
        {
          ...args,
          open: undefined,
          size: 'small',
          label: 'Small - Animals',
          placeholder: 'Pick an animal',
        },
        html`
          <fui-combobox-option>Dog</fui-combobox-option>
          <fui-combobox-option>Cat</fui-combobox-option>
          <fui-combobox-option>Bird</fui-combobox-option>
        `
      )}
      ${template(
        {
          ...args,
          open: undefined,
          size: 'medium',
          label: 'Medium - Countries',
          placeholder: 'Select country',
        },
        html`
          <fui-combobox-option value="usa">United States</fui-combobox-option>
          <fui-combobox-option>Canada</fui-combobox-option>
          <fui-combobox-option>Mexico</fui-combobox-option>
        `
      )}
      ${template(
        {
          ...args,
          open: undefined,
          size: 'large',
          label: 'Large - Programming Languages',
          placeholder: 'Choose language',
        },
        html`
          <fui-combobox-option value="javascript">JavaScript</fui-combobox-option>
          <fui-combobox-option value="python">Python</fui-combobox-option>
          <fui-combobox-option value="rust">Rust</fui-combobox-option>
          <fui-combobox-option value="typescript">TypeScript</fui-combobox-option>
        `
      )}
    </div>
  `,
};

export const ContentBeforeOrAfter: Story = {
  render: args => html`
    <style>
      ${commonStyles}
    </style>
    <div class="container">
      ${template(
        {
          ...args,
          open: undefined,
          label: 'Search Cities',
          placeholder: 'Type city name or select',
          'start-slot': `<fui-icon slot="start" name="search"></fui-icon>`,
        },
        html`
          <fui-combobox-option value="nyc">New York</fui-combobox-option>
          <fui-combobox-option value="la">Los Angeles</fui-combobox-option>
          <fui-combobox-option value="chicago">Chicago</fui-combobox-option>
          <fui-combobox-option value="houston">Houston</fui-combobox-option>
        `
      )}
      ${template(
        {
          ...args,
          open: undefined,
          label: 'Browser Selection',
          placeholder: 'Choose a browser',
          'end-slot': `<fui-button slot="end" icon-only appearance="subtle"><fui-icon name="info"></fui-icon></fui-button>`,
        },
        html`
          <fui-combobox-option>Chrome</fui-combobox-option>
          <fui-combobox-option>Firefox</fui-combobox-option>
          <fui-combobox-option>Safari</fui-combobox-option>
        `
      )}
    </div>
  `,
};

export const Disabled: Story = {
  render: args => html`
    <style>
      ${commonStyles}
    </style>
    <div class="container">
      ${template(
        {
          ...args,
          disabled: true,
          label: 'Disabled - Unavailable',
          value: 'unavailable',
          placeholder: 'Service is currently unavailable',
        },
        html`
          <fui-combobox-option value="option-1">Option 1</fui-combobox-option>
          <fui-combobox-option value="option-2">Option 2</fui-combobox-option>
        `
      )}
    </div>
  `,
};

export const Clearable: Story = {
  render: args => html`
    <style>
      ${commonStyles}
    </style>
    <div class="container">
      ${template(
        {
          ...args,
          clearable: true,
          label: 'Clearable - Genres',
          placeholder: 'Select a genre',
          value: 'action',
        },
        html`
          <fui-combobox-option value="action">Action</fui-combobox-option>
          <fui-combobox-option value="comedy">Comedy</fui-combobox-option>
          <fui-combobox-option value="drama">Drama</fui-combobox-option>
          <fui-combobox-option value="scifi">Science Fiction</fui-combobox-option>
        `
      )}
    </div>
  `,
};

export const Freeform: Story = {
  render: args => html`
    <style>
      ${commonStyles}
    </style>
    <div class="container">
      ${template(
        {
          ...args,
          freeform: true,
          label: 'Freeform - Enter City or Choose',
          placeholder: 'Type a city name or select from list',
        },
        html`
          <fui-combobox-option-group label="Suggestions">
            <fui-combobox-option value="paris">Paris</fui-combobox-option>
            <fui-combobox-option value="london">London</fui-combobox-option>
            <fui-combobox-option value="tokyo">Tokyo</fui-combobox-option>
            <fui-combobox-option value="sydney">Sydney</fui-combobox-option>
            <fui-combobox-option value="dubai">Dubai</fui-combobox-option>
          </fui-combobox-option-group>
        `
      )}
    </div>
  `,
};

export const Multiple: Story = {
  render: args => html`
    <style>
      ${commonStyles}
    </style>
    <div class="container">
      ${template(
        {
          ...args,
          multiple: true,
          label: 'Multiple - Skills',
          placeholder: 'Select your skills',
          class: 'multiple-demo',
        },
        html`
          <fui-combobox-option>HTML</fui-combobox-option>
          <fui-combobox-option>CSS</fui-combobox-option>
          <fui-combobox-option>JavaScript</fui-combobox-option>
          <fui-combobox-option>React</fui-combobox-option>
          <fui-combobox-option>TypeScript</fui-combobox-option>
          <fui-combobox-option>Node.js</fui-combobox-option>
        `
      )}
      <p>Selected options: <span class="selected-values"></span></p>
      <script>
        const combobox = document.querySelector('.multiple-demo');
        const selectedValuesSpan = combobox.parentElement.querySelector('.selected-values');

        const updateSelectedValues = () => {
          const values = combobox.selectedOptions?.join(', ');
          selectedValuesSpan.textContent = values || '(none)';
        };

        combobox.addEventListener('change', updateSelectedValues);
        updateSelectedValues();
      </script>
    </div>
  `,
};

export const ListSize: Story = {
  render: args => html`
    <style>
      ${commonStyles}
    </style>
    <div class="container">
      ${template(
        {
          ...args,
          open: undefined,
          'list-size': 3,
          label: 'Small List (3 items visible)',
          placeholder: 'Open to see 3 items',
        },
        html`
          <fui-combobox-option>Apple</fui-combobox-option>
          <fui-combobox-option>Banana</fui-combobox-option>
          <fui-combobox-option>Orange</fui-combobox-option>
          <fui-combobox-option>Strawberry</fui-combobox-option>
          <fui-combobox-option>Blueberry</fui-combobox-option>
          <fui-combobox-option>Mango</fui-combobox-option>
          <fui-combobox-option>Pineapple</fui-combobox-option>
          <fui-combobox-option>Grape</fui-combobox-option>
        `
      )}
      ${template(
        {
          ...args,
          open: undefined,
          'list-size': 5,
          label: 'Medium List (5 items visible)',
          placeholder: 'Open to see 5 items',
        },
        html`
          <fui-combobox-option value="javascript">JavaScript</fui-combobox-option>
          <fui-combobox-option value="python">Python</fui-combobox-option>
          <fui-combobox-option value="typescript">TypeScript</fui-combobox-option>
          <fui-combobox-option value="rust">Rust</fui-combobox-option>
          <fui-combobox-option value="go">Go</fui-combobox-option>
          <fui-combobox-option value="java">Java</fui-combobox-option>
          <fui-combobox-option value="csharp">C#</fui-combobox-option>
          <fui-combobox-option value="cpp">C++</fui-combobox-option>
          <fui-combobox-option value="php">PHP</fui-combobox-option>
          <fui-combobox-option value="ruby">Ruby</fui-combobox-option>
        `
      )}
    </div>
  `,
};

export const ComplexOptions: Story = {
  render: args => html`
    <style>
      ${commonStyles} [persona]::part(persona-base) {
        padding-block: 5px;
      }
    </style>
    <div class="container">
      ${template(
        {
          ...args,
          label: 'Select a Team Member',
          placeholder: 'Choose a person',
        },
        html`
          <fui-combobox-option-group label="Product">
            <fui-combobox-option value="allan">
              <fui-persona size="small">
                <fui-avatar name="Allan Munger" size="24"></fui-avatar>
                <span slot="primary">Allan Munger</span>
                <span slot="secondary">Product Manager</span>
              </fui-persona>
            </fui-combobox-option>
          </fui-combobox-option-group>
          <fui-combobox-option-group label="Design">
            <fui-combobox-option value="carla">
              <fui-persona size="small">
                <fui-avatar name="Carla Paulson" size="24"></fui-avatar>
                <span slot="primary">Carla Paulson</span>
                <span slot="secondary">Design Lead</span>
              </fui-persona>
            </fui-combobox-option>
            <fui-combobox-option value="elvia">
              <fui-persona size="small">
                <fui-avatar name="Elvia Atkins" size="24"></fui-avatar>
                <span slot="primary">Elvia Atkins</span>
                <span slot="secondary">UX Researcher</span>
              </fui-persona>
            </fui-combobox-option>
          </fui-combobox-option-group>
          <fui-combobox-option-group label="Engineering">
            <fui-combobox-option value="cecil">
              <fui-persona size="small">
                <fui-avatar name="Cecil Folk" size="24"></fui-avatar>
                <span slot="primary">Cecil Folk</span>
                <span slot="secondary">Software Engineer</span>
              </fui-persona>
            </fui-combobox-option>
            <fui-combobox-option value="grady">
              <fui-persona size="small">
                <fui-avatar name="Grady Archie" size="24"></fui-avatar>
                <span slot="primary">Grady Archie</span>
                <span slot="secondary">QA Engineer</span>
              </fui-persona>
            </fui-combobox-option>
          </fui-combobox-option-group>
        `
      )}
    </div>
  `,
};

export const Filtering: Story = {
  render: args => html`
    <style>
      ${commonStyles} .filter-demo {
        position: relative;
      }
      .no-options-message {
        display: none;
        padding: 10px;
        text-align: center;
        color: var(--neutral-foreground-3);
        font-size: 14px;
      }
      .no-options-message.show {
        display: block;
      }
    </style>
    <div class="container">
      ${template(
        {
          ...args,
          label: 'Best pet',
          placeholder: 'Select an animal',
          class: 'filter-demo',
        },
        html`
          <fui-combobox-option>Alligator</fui-combobox-option>
          <fui-combobox-option>Bee</fui-combobox-option>
          <fui-combobox-option>Bird</fui-combobox-option>
          <fui-combobox-option disabled>Cheetah</fui-combobox-option>
          <fui-combobox-option>Dog</fui-combobox-option>
          <fui-combobox-option>Dolphin</fui-combobox-option>
          <fui-combobox-option>Ferret</fui-combobox-option>
          <fui-combobox-option>Firefly</fui-combobox-option>
          <fui-combobox-option>Fish</fui-combobox-option>
          <fui-combobox-option>Goat</fui-combobox-option>
          <fui-combobox-option>Horse</fui-combobox-option>
          <fui-combobox-option>Lion</fui-combobox-option>
        `
      )}
      <script>
        {
          const combobox = document.querySelector('.filter-demo');
          const options = Array.from(combobox.querySelectorAll('fui-combobox-option'));
          let noOptionsMsg = null;

          const handleFilter = event => {
            const query = event.detail.searchText?.toLowerCase() || '';
            let visibleCount = 0;

            options.forEach(option => {
              const text = option.textContent?.trim().toLowerCase() || '';
              const matches = text.includes(query);

              if (matches && query) {
                option.style.display = '';
                visibleCount++;
              } else if (!query) {
                option.style.display = '';
                visibleCount++;
              } else {
                option.style.display = 'none';
              }
            });

            // Show/hide "no options" message
            let listbox = combobox.shadowRoot?.querySelector('.combobox-listbox');
            if (listbox) {
              const shouldShowMessage = visibleCount === 0 && query;

              if (shouldShowMessage && !noOptionsMsg) {
                // Create and add message
                noOptionsMsg = document.createElement('div');
                noOptionsMsg.className = 'no-options-message show';
                noOptionsMsg.textContent = 'No animals match your search.';
                listbox.appendChild(noOptionsMsg);
              } else if (!shouldShowMessage && noOptionsMsg) {
                // Remove message
                noOptionsMsg.remove();
                noOptionsMsg = null;
              }
            }
          };

          // Listen for combobox filter events
          combobox.addEventListener('filter', handleFilter);
        }
      </script>
    </div>
  `,
};
