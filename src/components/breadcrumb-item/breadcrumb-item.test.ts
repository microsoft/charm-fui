import { html } from '@open-wc/testing';
import './index.js';
import { FluentBreadcrumbItemTests } from './breadcrumb-item.test-harness.js';

new FluentBreadcrumbItemTests().runTests(config => html`<fui-breadcrumb-item ${config}></fui-breadcrumb-item>`);
