import { project } from '../../project-config.js';
import breadcrumbItem from './breadcrumb-item.js';

export * from './breadcrumb-item.js';

project.scope.registerComponent(breadcrumbItem);
