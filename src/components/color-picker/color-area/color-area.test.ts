import { html } from '@open-wc/testing';
import './index.js';
import { FluentColorAreaTests } from './color-area.test-harness.js';

new FluentColorAreaTests().runTests(() => html`<fui-color-area></fui-color-area>`);
