// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { project } from '../../project-config.js';
import teachingPopover from './teaching-popover.js';

export * from './teaching-popover.js';

project.scope.registerComponent(teachingPopover);
