// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { project } from '../../project-config.js';
import tabComponent from './tab.js';

export * from './tab.js';

project.scope.registerComponent(tabComponent);
