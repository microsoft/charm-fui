// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { project } from '../../project-config.js';
import carousel from './carousel.js';

export * from './carousel.js';

project.scope.registerComponent(carousel);
