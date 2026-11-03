import { project } from '../../project-config.js';
import colorPicker from './color-picker.js';
import '../color-area/index.js';
import '../color-slider/index.js';
import '../alpha-slider/index.js';

export * from './color-picker.js';
export * from '../color-area/index.js';
export * from '../color-slider/index.js';
export * from '../alpha-slider/index.js';

project.scope.registerComponent(colorPicker);
