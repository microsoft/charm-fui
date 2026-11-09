// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { project } from '../../project-config.js';
import breadcrumb from './breadcrumb.js';

export * from './breadcrumb.js';

project.scope.registerComponent(breadcrumb);
