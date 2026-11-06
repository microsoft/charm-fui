// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { project } from '../../project-config.js';
import chainOfThought from './chain-of-thought.js';

export * from './chain-of-thought.js';

project.scope.registerComponent(chainOfThought);
