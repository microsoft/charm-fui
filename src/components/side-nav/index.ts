// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { project } from '../../project-config.js';
import sideNav from './side-nav.js';

export * from './side-nav.js';

project.scope.registerComponent(sideNav);
