// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { project } from '../../project-config.js';
import navItem from './nav-item.js';

export * from './nav-item.js';

project.scope.registerComponent(navItem);
