// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { project } from '../../project-config.js';
import navHeading from './nav-heading.js';

export * from './nav-heading.js';

project.scope.registerComponent(navHeading);
