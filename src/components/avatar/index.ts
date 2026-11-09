// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { project } from '../../project-config.js';
import avatar from './avatar.js';

export * from './avatar.js';

project.scope.registerComponent(avatar);
