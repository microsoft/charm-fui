// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { project } from '../../project-config.js';
import persona from './persona.js';

export * from './persona.js';

project.scope.registerComponent(persona);
