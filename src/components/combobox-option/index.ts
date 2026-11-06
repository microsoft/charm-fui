// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { project } from '../../project-config.js';
import comboboxOption from './combobox-option.js';

export * from './combobox-option.js';

project.scope.registerComponent(comboboxOption);
