// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { project } from '../../project-config.js';
import tree from './tree.js';

export * from './tree.js';

project.scope.registerComponent(tree);
