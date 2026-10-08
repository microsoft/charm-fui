import globals from 'globals';
import js from '@eslint/js';
import tseslint from 'typescript-eslint';
import { configs as lit } from 'eslint-plugin-lit';
import eslintConfigPrettier from 'eslint-config-prettier';
import json from '@eslint/json';
import markdown from '@eslint/markdown';
import storybook from 'eslint-plugin-storybook';
import litA11y from 'eslint-plugin-lit-a11y';

/** @type {import('eslint').Linter.Config[]} */
export default [
  { languageOptions: { globals: globals.browser } },
  eslintConfigPrettier,
  ...storybook.configs['flat/recommended'],

  // lint JSON files
  {
    files: ['**/*.json'],
    language: 'json/json',
    ...json.configs.recommended,
    rules: {
      'json/no-duplicate-keys': 'error',
      'no-irregular-whitespace': 'off',
    },
  },

  // lint MD files
  ...markdown.configs.recommended,
  {
    files: ['**/*.md'],
    // commonmark doesn't support GFM task lists, causing "- [ ]" to be misread as a link reference
    language: 'markdown/gfm',
    rules: {
      'no-irregular-whitespace': 'off',
    },
  },

  // lint JS/TS files
  ...tseslint.configs.recommended,
  {
    files: ['**/*.{js,mjs,cjs,ts}'],
    ...lit['flat/recommended'],
    ...js.configs.recommended,
    rules: {},
  },

  {
    files: ['**/*.test-harness.ts'],
    rules: {
      '@typescript-eslint/no-unused-expressions': 'off',
    },
  },

  {
    plugins: {
      'lit-a11y': litA11y,
    },
  },

  {
    ignores: [
      '.azuredevops/*',
      '.vscode/*',
      'cdn/*',
      'dist/*',
      'eslint/*',
      'plop-templates/*',
      'public/*',
      'react/*',
      'results/*',
      'storybook-static*',
      'types/*',
      'wiki/*',
      'CHANGELOG.md',
      'custom-elements.json',
      'custom-element-jsx.d.ts',
      'vscode.css-custom-data.json',
      'vscode.html-custom-data.json',
      'web-types.json',
      'tsconfig.json',
    ],
  },
];
