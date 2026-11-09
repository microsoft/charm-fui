// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { project } from '../../project-config.js';
import searchBox from './search-box.js';

export * from './search-box.js';

project.scope.registerComponent(searchBox);
