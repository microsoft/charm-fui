// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { project } from '../../project-config.js';
import tag from './tag.js';

export * from './tag.js';

project.scope.registerComponent(tag);
