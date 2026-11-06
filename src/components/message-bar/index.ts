// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { project } from '../../project-config.js';
import messageBar from './message-bar.js';

export * from './message-bar.js';

project.scope.registerComponent(messageBar);
