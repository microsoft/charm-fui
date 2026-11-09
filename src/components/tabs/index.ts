// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { project } from '../../project-config.js';
import tabsComponent from './tabs.js';

export * from './tabs.js';

project.scope.registerComponent(tabsComponent);
