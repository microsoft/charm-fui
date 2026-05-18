import { project } from '../../project-config.js';
import carouselItem from './carousel-item.js';

export * from './carousel-item.js';

project.scope.registerComponent(carouselItem);
