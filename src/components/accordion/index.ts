// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { project } from '../../project-config.js';
import accordion from './accordion.js';

export * from './accordion.js';

project.scope.registerComponent(accordion);
