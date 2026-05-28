import { ThemeConfiguration } from '@charm-ux/theming';
import { fluentThemeConfig } from '../fluent/theme-config.js';

const excelThemeConfig: ThemeConfiguration = {
  ...structuredClone(fluentThemeConfig),
  outDir: 'dist/themes/excel',
  skipAlphaColorGeneration: true,
  skipCssUtilityGeneration: true,
  skipHelpers: true,
  skipReset: true,
  skipNonSelectorThemes: true,
  lightThemeSelector: '.excel-light',
  darkThemeSelector: '.excel-dark',
};

excelThemeConfig.tokens!.primitives!.color!.brand = {
  10: '#03160A',
  20: '#052912',
  30: '#094624',
  40: '#0A5325',
  50: '#0C5F32',
  60: '#0F703B',
  70: '#0F7937',
  80: '#107C41',
  90: '#218D51',
  100: '#10893C',
  110: '#1F954A',
  120: '#37A660',
  130: '#55B17E',
  140: '#60BD82',
  150: '#A0D8B9',
  160: '#CAEAD8',
};

export { excelThemeConfig };
