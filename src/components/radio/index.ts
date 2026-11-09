// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { project } from '../../project-config.js';
import radio from './radio.js';

export * from './radio.js';

project.scope.registerComponent(radio);
