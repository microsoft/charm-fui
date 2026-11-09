// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { project } from '../../project-config.js';
import slider from './slider.js';

export * from './slider.js';

project.scope.registerComponent(slider);
