// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { project } from '../../project-config.js';
import popOver from './pop-over.js';

export * from './pop-over.js';

project.scope.registerComponent(popOver);
