import { html } from '@open-wc/testing';
import './index.js';
import { FluentColorPickerTests } from './color-picker.test-harness.js';

new FluentColorPickerTests().runTests(
  config => html`<fui-color-picker ${config}></fui-color-picker>`
);