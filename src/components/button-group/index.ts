// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { project } from '../../project-config.js';
import buttonGroup from './button-group.js';

export * from './button-group.js';

project.scope.registerComponent(buttonGroup);
