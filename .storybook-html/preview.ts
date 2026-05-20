import { setCustomElementsManifest } from '@storybook/web-components-vite';
import customElements from '../custom-elements.json';
import { setStorybookHelpersConfig } from '@wc-toolkit/storybook-helpers';
import { withThemeByClassName } from '@storybook/addon-themes';
import '../dist/themes/fluent/reset.css';
import '../dist/themes/fluent/utility-classes.css';
import '../dist/themes/fluent/selector-theme.css';
import '../dist/themes/teams/selector-theme.css';
import '../dist/themes/excel/selector-theme.css';
import './styles.css';
import './code-bubble-setup.js';
import '/html/index.js?url';

setStorybookHelpersConfig({ typeRef: 'parsedType' });
setCustomElementsManifest(customElements);

/** @type { import('@storybook/web-components-vite').Preview } */
const preview = {
  parameters: {
    controls: {
      sort: 'alpha',
      expanded: true,
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/,
      },
    },
    options: {
      storySort: {
        method: 'alphabetical',
        order: [
          'docs',
          ['Getting started', ['Try it out', 'Installation', 'Usage', 'FAQs']],
          ['Theme & styling', ['Theme features', 'Branding the theme', 'Component styling', 'Component variants']],
          'Components',
          '*',
        ],
      },
    },
  },
  decorators: [
    withThemeByClassName({
      themes: {
        'fluent-light': 'fluent-light',
        'fluent-dark': 'fluent-dark',
        'teams-light': 'teams-light',
        'teams-dark': 'teams-dark',
        'excel-light': 'excel-light',
        'excel-dark': 'excel-dark',
      },
      defaultTheme: 'fluent-light',
    }),
  ],
};

export default preview;
