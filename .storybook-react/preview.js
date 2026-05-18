import { setCustomElementsManifest } from '@storybook/web-components-vite';
import customElements from '../custom-elements.json';
import { setStorybookHelpersConfig } from '@wc-toolkit/storybook-helpers';
import '../dist/themes/fluent/reset.css';
import '../dist/themes/fluent/utility-classes.css';
import '../dist/themes/fluent/theme.css';
import '../.storybook-html/styles.css';
import '../.storybook-html/code-bubble-setup.js';
setStorybookHelpersConfig({ typeRef: 'parsedType' });
setCustomElementsManifest(customElements);

/** @type { import('@storybook/react-vite').Preview } */
const preview = {
  parameters: {
    actions: { argTypesRegex: '^on[A-Z].*' },
    controls: {
      sort: 'alpha',
      expanded: true,
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/,
      },
    },
  },
};

export default preview;
