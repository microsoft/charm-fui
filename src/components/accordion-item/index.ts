// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { project } from '../../project-config.js';
import accordionItem from './accordion-item.js';

export * from './accordion-item.js';

project.scope.registerComponent(accordionItem);
