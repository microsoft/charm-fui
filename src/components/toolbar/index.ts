import { project } from '../../project-config.js';
import toolbar from './toolbar.js';

export * from './toolbar.js';

project.scope.registerComponent(toolbar);
