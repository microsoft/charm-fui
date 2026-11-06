// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { project } from '../../project-config.js';
import progressBar from './progress-bar.js';

export * from './progress-bar.js';

project.scope.registerComponent(progressBar);
