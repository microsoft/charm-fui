// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { html } from '@open-wc/testing';
import './index.js';
import { FluentPersonaTests } from './persona.test-harness.js';

new FluentPersonaTests().runTests(config => html`<fui-persona ${config}></fui-persona>`);
