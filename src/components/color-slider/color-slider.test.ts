import { html } from '@open-wc/testing';
import './index.js';
import { FluentColorSliderTests } from './color-slider.test-harness.js';

new FluentColorSliderTests().runTests(() => html`<fui-color-slider></fui-color-slider>`);
