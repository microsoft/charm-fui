// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { project } from '../../project-config.js';
import overflow from './overflow.js';

export * from './overflow.js';

project.scope.registerComponent(overflow);
