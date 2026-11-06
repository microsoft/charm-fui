// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { project } from '../../project-config.js';
import menuGroup from './menu-group.js';

export * from './menu-group.js';

project.scope.registerComponent(menuGroup);
