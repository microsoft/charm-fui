// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { project } from '../../project-config.js';
import scopedStyles from './scoped-styles.js';

export * from './scoped-styles.js';

project.scope.registerComponent(scopedStyles);
