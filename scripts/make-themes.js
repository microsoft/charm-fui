import { generateTheme } from '@charm-ux/theming';
import { fluentThemeConfig } from '../dist/themes/fluent/theme-config.js';
import { teamsThemeConfig } from '../dist/themes/teams/theme-config.js';
import { excelThemeConfig } from '../dist/themes/excel/theme-config.js';

generateTheme(fluentThemeConfig);
generateTheme(teamsThemeConfig);
generateTheme(excelThemeConfig);
