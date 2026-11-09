// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { html } from '@open-wc/testing';
import './index.js';
import { FluentTeachingPopoverTests } from './teaching-popover.test-harness.js';

new FluentTeachingPopoverTests().runTests(
  config =>
    html`<fui-teaching-popover ${config}>
      <button slot="anchor">anchor</button>
      <div slot="heading">Teaching popover header</div>
      Teaching popover body text
      <a href="#">Learn more</a>
      <div slot="footer">
        <button>Try it now</button>
        <button>Got it</button>
      </div>
    </fui-teaching-popover>`
);
