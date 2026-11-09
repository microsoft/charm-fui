// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { project } from '../../project-config.js';
import treeItem from './tree-item.js';

export * from './tree-item.js';

project.scope.registerComponent(treeItem);
