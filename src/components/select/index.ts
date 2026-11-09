// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { project } from '../../project-config.js';
import select from './select.js';

export * from './select.js';

project.scope.registerComponent(select);
