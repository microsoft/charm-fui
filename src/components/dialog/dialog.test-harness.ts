import { aTimeout, elementUpdated, expect } from '@open-wc/testing';
import { CoreDialogTests } from '@charm-ux/core/dist/components/dialog/dialog.test-harness.js';
import { project } from '../../project-config.js';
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
              invokerClose: {
                description: 'should close when the invoker is clicked',
                test: async () => {
                  const closeButton = document.createElement(project.scope.tagName('button'));
                  closeButton.setAttribute('hides', 'dialog-1');
                  this.component.appendChild(closeButton);
                  await elementUpdated(this.component);

                  this.component.open = true;
                  await elementUpdated(this.component);
                  await aTimeout(100);

                  closeButton.click();
                  await elementUpdated(this.component);
                  expect(this.component.open).to.be.false;

                  await aTimeout(250);
                  const dialogElement = this.component.shadowRoot?.querySelector('dialog');
                  const openAttr = dialogElement?.getAttribute('open');
                  expect(openAttr === null || openAttr === '').to.be.true;
                },
                config: {
                  id: 'dialog-1',
                },
              },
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
