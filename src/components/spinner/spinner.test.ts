import { html } from '@open-wc/testing';
import './index.js';
import { FluentSpinnerTests } from './spinner.test-harness.js';

new FluentSpinnerTests().runTests(config => html`<fui-spinner ${config}></fui-spinner>`);
