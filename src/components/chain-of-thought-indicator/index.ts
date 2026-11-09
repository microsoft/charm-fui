// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { project } from '../../project-config.js';
import chainOfThoughtIndicator from './chain-of-thought-indicator.js';

export * from './chain-of-thought-indicator.js';

project.scope.registerComponent(chainOfThoughtIndicator);
