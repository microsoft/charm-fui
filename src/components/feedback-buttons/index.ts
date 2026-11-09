// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { project } from '../../project-config.js';
import feedbackButtons from './feedback-buttons.js';

export * from './feedback-buttons.js';

project.scope.registerComponent(feedbackButtons);
