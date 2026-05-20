import { elementUpdated, expect } from '@open-wc/testing';
import { CoreDialogTests } from '@charm-ux/core/dist/components/dialog/dialog.test-harness.js';
import type { FluentDialog } from './index.js';

export class FluentDialogTests<T extends FluentDialog> extends CoreDialogTests<T> {
  public constructor() {
    super();
    this.updateTests({
      dialog: {
        description: 'dialog',
        tests: {
          properties: {
            description: 'properties',
            tests: {
              size: {
                description: 'should reflect size attribute',
                test: async () => {
                  const el = this.component;
                  el.size = 'small';
                  await elementUpdated(el);
                  expect(el.size).to.equal('small');
                  expect(el.getAttribute('size')).to.equal('small');

                  el.size = 'large';
                  await elementUpdated(el);
                  expect(el.size).to.equal('large');

                  el.size = 'full';
                  await elementUpdated(el);
                  expect(el.size).to.equal('full');
                },
              },
            },
          },
        },
      },
    });
  }
}
