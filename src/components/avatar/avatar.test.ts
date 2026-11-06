// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { html } from 'lit';
import { FluentAvatarTests } from './avatar.test-harness.js';
import './index.js';

new FluentAvatarTests().runTests(config => html`<fui-avatar ${config}></fui-avatar>`);
