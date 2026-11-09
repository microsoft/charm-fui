// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { project } from '../../project-config.js';
import carouselNav from './carousel-nav.js';

export * from './carousel-nav.js';

project.scope.registerComponent(carouselNav);
