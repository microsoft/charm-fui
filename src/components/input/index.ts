// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { project } from '../../project-config.js';
import input from './input.js';

export * from './input.js';

project.scope.registerComponent(input);
