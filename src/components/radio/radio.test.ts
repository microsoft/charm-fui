import { html } from '@open-wc/testing';
import './index.js';
import { FluentRadioTests } from './radio.test-harness.js';

new FluentRadioTests().runTests(config => html`<fui-radio ${config}>Radio</fui-radio>`);
