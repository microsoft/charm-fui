// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { project } from '../../project-config.js';
import textArea from './text-area.js';

export * from './text-area.js';

project.scope.registerComponent(textArea);
