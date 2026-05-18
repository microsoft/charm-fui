import { html } from '@open-wc/testing';
import './index.js';
import { FluentComboboxTests } from './combobox.test-harness.js';

new FluentComboboxTests().runTests(
  config => html`
    <fui-combobox ${config} label="Combobox" placeholder="Choose an option">
      <fui-combobox-option value="option-1">Option 1</fui-combobox-option>
      <fui-combobox-option value="option-2">Option 2</fui-combobox-option>
      <fui-combobox-option value="option-3">Option 3</fui-combobox-option>
    </fui-combobox>
  `
);
