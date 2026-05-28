import { ThemeConfiguration } from '@charm-ux/theming';
import { fluentThemeConfig } from '../fluent/theme-config.js';

const teamsThemeConfig: ThemeConfiguration = {
  ...structuredClone(fluentThemeConfig),
  outDir: 'dist/themes/teams',
  skipAlphaColorGeneration: true,
  skipCssUtilityGeneration: true,
  skipHelpers: true,
  skipReset: true,
  skipNonSelectorThemes: true,
  lightThemeSelector: '.teams-light',
  darkThemeSelector: '.teams-dark',
};

teamsThemeConfig.tokens!.primitives!.color!.brand = {
  10: '#2B2B40',
  20: '#2F2F4A',
  30: '#333357',
  40: '#383966',
  50: '#3D3E78',
  60: '#444791',
  70: '#4F52B2',
  80: '#5B5FC7',
  90: '#7579EB',
  100: '#7F85F5',
  110: '#9299F7',
  120: '#AAB1FA',
  130: '#B6BCFA',
  140: '#C5CBFA',
  150: '#DCDFFA',
  160: '#E8EBFA',
};

export { teamsThemeConfig };
