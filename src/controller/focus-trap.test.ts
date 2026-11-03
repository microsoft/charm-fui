import type {} from 'mocha';
import { aTimeout, expect, fixture, html } from '@open-wc/testing';
import type { FluentDialog } from '../components/dialog/index.js';
import '../components/dialog/index.js';
import { FocusTrapController } from './focus-trap.js';

class TestFocusTrapController extends FocusTrapController {
  public isElementInert(element: Element): boolean {
    return this.isInert(element);
  }

  public getCandidates(): HTMLElement[] {
    return this.getFocusableElements();
  }
}

describe('focus trap inert ancestry', () => {
  let host: FluentDialog;
  let controller: TestFocusTrapController;

  beforeEach(async () => {
    host = await fixture<FluentDialog>(html`<fui-dialog></fui-dialog>`);
    controller = new TestFocusTrapController(host);
  });

  it('crosses shadow roots to check inert hosts', () => {
    const wrapper = document.createElement('div');
    const input = document.createElement('input');
    wrapper.attachShadow({ mode: 'open' }).append(input);
    host.append(wrapper);

    expect(controller.isElementInert(input)).to.equal(false);
    wrapper.inert = true;
    expect(controller.isElementInert(input)).to.equal(true);
  });

  it('checks assigned slots rather than only light DOM ancestors', () => {
    const wrapper = document.createElement('div');
    const slot = document.createElement('slot');
    wrapper.attachShadow({ mode: 'open' }).append(slot);
    const input = document.createElement('input');
    wrapper.append(input);
    host.append(wrapper);

    expect(input.assignedSlot).to.equal(slot);
    expect(controller.isElementInert(input)).to.equal(false);
    slot.inert = true;
    expect(controller.isElementInert(input)).to.equal(true);
  });

  it('checks inert ancestors of slots across shadow boundaries', () => {
    const wrapper = document.createElement('div');
    const ancestor = document.createElement('div');
    ancestor.append(document.createElement('slot'));
    wrapper.attachShadow({ mode: 'open' }).append(ancestor);
    const input = document.createElement('input');
    wrapper.append(input);
    host.append(wrapper);

    ancestor.inert = true;
    expect(input.closest('[inert]')).to.equal(null);
    expect(controller.isElementInert(input)).to.equal(true);
    ancestor.inert = false;
    expect(controller.isElementInert(input)).to.equal(false);
  });

  it('returns no candidates when all rendered controls are inert', async () => {
    const input = document.createElement('input');
    input.inert = true;
    host.append(input);
    host.show();
    await aTimeout(300);

    const closeButton = host.shadowRoot!.querySelector<HTMLElement>('.close-btn')!;
    closeButton.inert = true;
    expect(controller.getCandidates()).to.deep.equal([]);

    input.inert = false;
    expect(controller.getCandidates()).to.deep.equal([input]);
  });
});
