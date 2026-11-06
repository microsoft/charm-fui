// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { project } from '../../project-config.js';
import tabPanelComponent from './tab-panel.js';

export * from './tab-panel.js';

project.scope.registerComponent(tabPanelComponent);
