// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { project } from '../../project-config.js';
import combobox from './combobox.js';

export * from './combobox.js';

project.scope.registerComponent(combobox);
