import { html } from '@open-wc/testing';
import './index.js';
import { FluentIconTests } from './icon.test-harness.js';

new FluentIconTests().runTests(config => html`<fui-icon ${config}></fui-icon>`);
