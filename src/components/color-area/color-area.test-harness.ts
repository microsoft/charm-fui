/// <reference types="mocha" />

import { elementUpdated, expect, fixture } from '@open-wc/testing';
import FluentColorArea from './color-area.js';

export class FluentColorAreaTests {
  public runTests(template: () => unknown): void {
    describe('fui-color-area', () => {
      it('renders a keyboard-accessible color area', async () => {
        const component = await fixture<FluentColorArea>(template() as HTMLElement);
        const thumb = component.shadowRoot?.querySelector('.thumb[role="slider"]');
        expect(thumb).to.exist;
        expect(thumb?.getAttribute('tabindex')).to.equal('0');
        expect(thumb?.getAttribute('aria-label')).to.equal('Color area');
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
