// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { project } from '../../project-config.js';
import badge from './badge.js';

export * from './badge.js';

project.scope.registerComponent(badge);
