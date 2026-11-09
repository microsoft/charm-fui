// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { project } from '../../project-config.js';
import skeleton from './skeleton.js';

export * from './skeleton.js';

project.scope.registerComponent(skeleton);
