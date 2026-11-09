// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { project } from '../../project-config.js';
import aiChat from './ai-chat.js';

export * from './ai-chat.js';

project.scope.registerComponent(aiChat);
