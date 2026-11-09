// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { project } from '../../project-config.js';
import chainOfThoughtItem from './chain-of-thought-item.js';

export * from './chain-of-thought-item.js';

project.scope.registerComponent(chainOfThoughtItem);
