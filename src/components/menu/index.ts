// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { project } from '../../project-config.js';
import menu from './menu.js';

export * from './menu.js';

project.scope.registerComponent(menu);
