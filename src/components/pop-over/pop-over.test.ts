// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { html } from '@open-wc/testing';
import './index.js';
import { FluentPopOverTests } from './pop-over.test-harness.js';

new FluentPopOverTests().runTests(
  config =>
    html`<fui-pop-over ${config}>
      <button slot="anchor">anchor</button>
      card content
      <a href="#">link</a></fui-pop-over
    >`
);
