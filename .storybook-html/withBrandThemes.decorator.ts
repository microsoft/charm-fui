import { DecoratorHelpers } from '@storybook/addon-themes';
import * as fluentTheme from '../dist/themes/fluent/selector-theme.css?inline';
import * as teamsTheme from '../dist/themes/teams/selector-theme.css?inline';
import * as excelTheme from '../dist/themes/excel/selector-theme.css?inline';
import { html } from 'lit';

const { initializeThemeState } = DecoratorHelpers;

const ALL_THEME_CLASSES = ['fluent-light', 'fluent-dark', 'teams-light', 'teams-dark', 'excel-light', 'excel-dark'];

function syncHtmlThemeClass(selected) {
  const htmlEl = document.documentElement;
  ALL_THEME_CLASSES.forEach(cls => htmlEl.classList.remove(cls));
  if (selected) {
    htmlEl.classList.add(selected);
  }
}

function getTheme(selected) {
  switch (true) {
    case selected?.startsWith('excel'):
      return excelTheme.default;
    case selected?.startsWith('teams'):
      return teamsTheme.default;
    default:
      return fluentTheme.default;
  }
}

export const withBrandThemes = ({ themes, defaultTheme }) => {
  // Register themes with the Storybook toolbar theme picker
  initializeThemeState(themes, defaultTheme);

  return (story, context) => {
    const selected = context.globals?.theme || defaultTheme;

    // Keep the <html> element's class in sync with the selected theme
    syncHtmlThemeClass(selected);

    return html`<div>
      <style>
        ${getTheme(selected)}
      </style>
      ${story()}
    </div>`;
  };
};
