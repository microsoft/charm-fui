// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { project } from '../../project-config.js';
import drawer from './drawer.js';

export * from './drawer.js';

project.scope.registerComponent(drawer);
