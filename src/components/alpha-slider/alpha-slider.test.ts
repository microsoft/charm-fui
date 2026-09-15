import { html } from '@open-wc/testing';
import './index.js';
import { FluentAlphaSliderTests } from './alpha-slider.test-harness.js';

new FluentAlphaSliderTests().runTests(() => html`<fui-alpha-slider></fui-alpha-slider>`);
