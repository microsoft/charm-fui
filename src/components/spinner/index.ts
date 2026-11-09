// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { project } from '../../project-config.js';
import spinner from './spinner.js';

export * from './spinner.js';

project.scope.registerComponent(spinner);
