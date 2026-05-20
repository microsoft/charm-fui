import { project } from '../../project-config.js';
import menu from './menu.js';

export * from './menu.js';

project.scope.registerComponent(menu);
