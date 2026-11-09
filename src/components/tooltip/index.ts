// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { project } from '../../project-config.js';
import tooltip from './tooltip.js';

export * from './tooltip.js';

project.scope.registerComponent(tooltip);
