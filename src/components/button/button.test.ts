import { html } from '@open-wc/testing';
import './index.js';
import { FluentButtonTests } from './button.test-harness.js';

new FluentButtonTests().runTests(config => html`<fui-button ${config}>Button</fui-button>`);
