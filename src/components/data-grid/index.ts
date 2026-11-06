// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { project } from '../../project-config.js';
import dataGrid from './data-grid.js';

export * from './data-grid.js';

project.scope.registerComponent(dataGrid);
