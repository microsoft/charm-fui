// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { project } from '../../project-config.js';
import checkbox from './checkbox.js';

export * from './checkbox.js';

project.scope.registerComponent(checkbox);
