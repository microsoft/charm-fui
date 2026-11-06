// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { project } from '../../project-config.js';
import switchComponent from './switch.js';

export * from './switch.js';

project.scope.registerComponent(switchComponent);
