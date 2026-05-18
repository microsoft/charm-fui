import { html } from '@open-wc/testing';
import './index.js';
import { FluentMessageBarTests } from './message-bar.test-harness.js';

new FluentMessageBarTests().runTests(config => html`<fui-message-bar ${config}></fui-message-bar>`);
