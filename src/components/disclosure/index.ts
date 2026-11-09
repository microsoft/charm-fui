// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { project } from '../../project-config.js';
import disclosure from './disclosure.js';

export * from './disclosure.js';

project.scope.registerComponent(disclosure);
