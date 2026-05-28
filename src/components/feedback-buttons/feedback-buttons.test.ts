import { html } from '@open-wc/testing';
import './index.js';
import { FluentFeedbackButtonsTests } from './feedback-buttons.test-harness.js';

new FluentFeedbackButtonsTests().runTests(config => html`<fui-feedback-buttons ${config}></fui-feedback-buttons>`);
