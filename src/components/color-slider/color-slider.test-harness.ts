/// <reference types="mocha" />

import { elementUpdated, expect, fixture } from '@open-wc/testing';
import FluentColorSlider from './color-slider.js';

export class FluentColorSliderTests {
  public runTests(template: () => unknown): void {
    describe('fui-color-slider', () => {
      it('renders a hue range input by default', async () => {
        const component = await fixture<FluentColorSlider>(template() as HTMLElement);
        const input = component.shadowRoot?.querySelector('input');
        expect(input?.type).to.equal('range');
        expect(input?.max).to.equal('360');
      });

      it('updates the color when the range changes', async () => {
        const component = await fixture<FluentColorSlider>(template() as HTMLElement);
        const input = component.shadowRoot?.querySelector('input') as HTMLInputElement;
        input.value = '120';
        input.dispatchEvent(new Event('input', { bubbles: true }));
        await elementUpdated(component);
        expect(component.color.h).to.equal(120);
      });
    });
  }
}
