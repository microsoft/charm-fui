/// <reference types="mocha" />

import { elementUpdated, expect, fixture } from '@open-wc/testing';
import FluentAlphaSlider from './alpha-slider.js';

export class FluentAlphaSliderTests {
  public runTests(template: () => unknown): void {
    describe('fui-alpha-slider', () => {
      it('renders an alpha range from zero to one', async () => {
        const component = await fixture<FluentAlphaSlider>(template() as HTMLElement);
        const input = component.shadowRoot?.querySelector('input');
        expect(input?.min).to.equal('0');
        expect(input?.max).to.equal('1');
      });

      it('updates alpha when the range changes', async () => {
        const component = await fixture<FluentAlphaSlider>(template() as HTMLElement);
        const input = component.shadowRoot?.querySelector('input') as HTMLInputElement;
        input.value = '0.25';
        input.dispatchEvent(new Event('input', { bubbles: true }));
        await elementUpdated(component);
        expect(component.color.a).to.equal(0.25);
      });
    });
  }
}
