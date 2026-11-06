// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { project } from '../../project-config.js';
import dialog from './dialog.js';

export * from './dialog.js';

project.scope.registerComponent(dialog);
