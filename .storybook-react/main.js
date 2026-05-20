/** @type { import('@storybook/react-vite').StorybookConfig } */
const config = {
  stories: ['../src/**/*.mdx', '../src/**/*react.stories.@(js|jsx|ts|tsx)'],
  addons: ['@storybook/addon-links', '@storybook/addon-a11y', '@storybook/addon-docs'],
  staticDirs: ['../public'],

  framework: {
    name: '@storybook/react-vite',
    options: {
      legacyRootApi: true,
    },
  },
};
export default config;
