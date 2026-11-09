// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { expect } from '@open-wc/testing';
import { CorePushPaneTests } from '@charm-ux/core/dist/components/push-pane/push-pane.test-harness.js';
import type { FluentPushPane } from './index.js';

export class FluentPushPaneTests<T extends FluentPushPane> extends CorePushPaneTests<T> {
  public constructor() {
    super();
    this.updateTests({
      pushPane: {
        description: 'pushPane',
        tests: {
          // attribute and property tests
          events: {
            description: 'events',
            tests: {
              emitAfterShow: {
                description: 'should emit "push-pane-after-show" after it is shown',
                test: async () => {},
              },
            },
          },
          properties: {
            description: 'properties',
            tests: {
              size: {
                description: 'size',
                tests: {
                  default: {
                    description: 'should have default size small',
                    test: async () => {
                      expect(this.component.size).to.be.undefined;
                      const componentStyle = window.getComputedStyle(this.component);
                      expect(componentStyle.getPropertyValue('--push-pane-size')).to.equal('320px');
                    },
                  },
                  small: {
                    description: 'should have 320px push-pane-size when size is small',
                    test: async () => {
                      expect(this.component.size).to.be.equal('small');
                      const componentStyle = window.getComputedStyle(this.component);
                      expect(componentStyle.getPropertyValue('--push-pane-size')).to.equal('320px');
                    },
                    config: {
                      size: 'small',
                    },
                  },
                  medium: {
                    description: 'should have 592px push-pane-size when size is medium',
                    test: async () => {
                      expect(this.component.size).to.be.equal('medium');
                      const componentStyle = window.getComputedStyle(this.component);
                      expect(componentStyle.getPropertyValue('--push-pane-size')).to.equal('592px');
                    },
                    config: {
                      size: 'medium',
                    },
                  },
                  large: {
                    description: 'should have 940px push-pane-size when size is large',
                    test: async () => {
                      expect(this.component.size).to.be.equal('large');
                      const componentStyle = window.getComputedStyle(this.component);
                      expect(componentStyle.getPropertyValue('--push-pane-size')).to.equal('940px');
                    },
                    config: {
                      size: 'large',
                    },
                  },
                  full: {
                    description: 'should have 100vw push-pane-size when size is full',
                    test: async () => {
                      expect(this.component.size).to.be.equal('full');
                      const componentStyle = window.getComputedStyle(this.component);
                      expect(componentStyle.getPropertyValue('--push-pane-size')).to.equal('100vw');
                    },
                    config: {
                      size: 'full',
                    },
                  },
                },
              },
            },
          },
        },
      },
    });
  }
}
