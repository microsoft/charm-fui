import { project } from '../../project-config.js';
import menuItem from './menu-item.js';

export * from './menu-item.js';

project.scope.registerComponent(menuItem);
