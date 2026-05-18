import { html } from '@open-wc/testing';
import './index.js';
import { FluentToolbarTests } from './toolbar.test-harness.js';

new FluentToolbarTests().runTests(config => html`<fui-toolbar ${config}> </fui-toolbar>`);
