/// <reference types="mocha" />

import { elementUpdated, expect, fixture } from '@open-wc/testing';
import FluentColorArea from './color-area.js';

export class FluentColorAreaTests {
  public runTests(template: () => unknown): void {
    describe('fui-color-area', () => {
      it('renders a keyboard-accessible color area', async () => {
        const component = await fixture<FluentColorArea>(template() as HTMLElement);
        const area = component.shadowRoot?.querySelector('[role="slider"]');
        expect(area).to.exist;
        expect(area?.getAttribute('aria-label')).to.equal('Color area');
      });

      it('updates its hue property', async () => {
        const component = await fixture<FluentColorArea>(template() as HTMLElement);
        component.hue = 180;
        await elementUpdated(component);
        expect(component.hue).to.equal(180);
      });
    });
  }
}
