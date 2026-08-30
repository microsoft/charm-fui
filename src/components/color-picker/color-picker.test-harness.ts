/// <reference types="mocha" />

import { elementUpdated, expect, fixture } from '@open-wc/testing';
import FluentColorPicker from './color-picker.js';
import type { HsvColor } from './color.types.js';

export class FluentColorPickerTests {
  private component!: FluentColorPicker;

  public runTests(template: (config: string) => unknown): void {
    describe('fui-color-picker', () => {
      beforeEach(async () => {
        this.component = await fixture<FluentColorPicker>(
          template('') as HTMLElement
        );
      });

      it('starts with the default color', () => {
        expect(this.component.color).to.deep.equal({
          h: 0,
          s: 1,
          v: 1,
          a: 1,
        });
      });

      it('normalizes color values when assigned', async () => {
        this.component.color = {
          h: 420,
          s: 2,
          v: -1,
          a: 0.5,
        };

        await elementUpdated(this.component);

        expect(this.component.color).to.deep.equal({
          h: 60,
          s: 1,
          v: 0,
          a: 0.5,
        });
      });

      it('reflects shape and disabled properties', async () => {
        this.component.shape = 'square';
        this.component.disabled = true;

        await elementUpdated(this.component);

        expect(this.component.getAttribute('shape')).to.equal('square');
        expect(this.component.hasAttribute('disabled')).to.be.true;
      });

      it('synchronizes shape, disabled, and color to slotted children', async () => {
        const child = document.createElement('fui-color-area') as HTMLElement & {
          color?: HsvColor;
          shape?: string;
          disabled?: boolean;
        };
        this.component.appendChild(child);
        this.component.shape = 'square';
        this.component.disabled = true;
        this.component.color = { h: 90, s: 0.5, v: 0.75, a: 1 };

        await elementUpdated(this.component);

        expect(child.color).to.deep.equal({ h: 90, s: 0.5, v: 0.75, a: 1 });
        expect(child.shape).to.equal('square');
        expect(child.disabled).to.be.true;
      });

      it('clears defaultColor when assigned undefined', async () => {
        this.component.defaultColor = { h: 100, s: 0.5, v: 0.5, a: 1 };
        this.component.defaultColor = undefined;

        await elementUpdated(this.component);

        expect(this.component.defaultColor).to.be.undefined;
      });

      it('resets to defaultColor', async () => {
        const defaultColor: HsvColor = {
          h: 180,
          s: 0.75,
          v: 0.8,
          a: 1,
        };

        this.component.defaultColor = defaultColor;
        this.component.color = {
          h: 20,
          s: 1,
          v: 1,
          a: 1,
        };

        await elementUpdated(this.component);

        this.component.reset();

        expect(this.component.color).to.deep.equal(defaultColor);
      });

      it('emits color-change when reset', async () => {
        const eventPromise = new Promise<CustomEvent>(resolve => {
          this.component.addEventListener('color-change', event => {
            resolve(event as CustomEvent);
          });
        });

        this.component.color = {
          h: 120,
          s: 0.5,
          v: 0.5,
          a: 1,
        };

        await elementUpdated(this.component);
        this.component.reset();

        const event = await eventPromise;

        expect(event.detail.color).to.deep.equal({
          h: 0,
          s: 1,
          v: 1,
          a: 1,
        });
        expect(event.detail.channel).to.be.undefined;
      });

      it('emits color-change when reset does not change the color', async () => {
        const eventPromise = new Promise<CustomEvent>(resolve => {
          this.component.addEventListener('color-change', event => {
            resolve(event as CustomEvent);
          });
        });

        this.component.reset();
        const event = await eventPromise;

        expect(event.detail.color).to.deep.equal(this.component.color);
      });

      it('ignores child events while disabled', async () => {
        this.component.disabled = true;
        const child = document.createElement('fui-color-area');
        this.component.appendChild(child);
        await elementUpdated(this.component);

        let eventReceived = false;
        this.component.addEventListener('color-input', () => {
          eventReceived = true;
        });

        child.dispatchEvent(
          new CustomEvent('input', {
            bubbles: true,
            composed: true,
            detail: { color: { h: 200, s: 0.5, v: 0.5, a: 1 } },
          })
        );

        expect(this.component.color).to.deep.equal({ h: 0, s: 1, v: 1, a: 1 });
        expect(eventReceived).to.be.false;
      });

      it('ignores events without a color detail', () => {
        const child = document.createElement('fui-color-area');
        this.component.appendChild(child);

        child.dispatchEvent(
          new CustomEvent('input', {
            bubbles: true,
            composed: true,
          })
        );

        expect(this.component.color).to.deep.equal({ h: 0, s: 1, v: 1, a: 1 });
      });

      it('ignores events from elements that are not color children', () => {
        const child = document.createElement('div');
        this.component.appendChild(child);

        child.dispatchEvent(
          new CustomEvent('input', {
            bubbles: true,
            composed: true,
            detail: { color: { h: 200, s: 0.5, v: 0.5, a: 1 } },
          })
        );

        expect(this.component.color).to.deep.equal({ h: 0, s: 1, v: 1, a: 1 });
      });

      it('identifies the alpha channel from an alpha slider event', async () => {
        const child = document.createElement('fui-alpha-slider');
        this.component.appendChild(child);
        await elementUpdated(this.component);

        const eventPromise = new Promise<CustomEvent>(resolve => {
          this.component.addEventListener('color-change', event => {
            resolve(event as CustomEvent);
          });
        });

        child.dispatchEvent(
          new CustomEvent('change', {
            bubbles: true,
            composed: true,
            detail: {
              color: { h: 30, s: 0.5, v: 0.5, a: 0.25 },
            },
          })
        );

        const event = await eventPromise;
        expect(event.detail.channel).to.equal('alpha');
      });

      it('uses an explicit channel from child event details', async () => {
        const child = document.createElement('fui-color-slider');
        this.component.appendChild(child);
        await elementUpdated(this.component);

        const eventPromise = new Promise<CustomEvent>(resolve => {
          this.component.addEventListener('color-input', event => {
            resolve(event as CustomEvent);
          });
        });

        child.dispatchEvent(
          new CustomEvent('input', {
            bubbles: true,
            composed: true,
            detail: {
              color: { h: 45, s: 0.5, v: 0.5, a: 1 },
              channel: 'hue',
            },
          })
        );

        const event = await eventPromise;
        expect(event.detail.channel).to.equal('hue');
      });

      it('does not emit reset events while disabled', () => {
        this.component.disabled = true;
        let eventReceived = false;
        this.component.addEventListener('color-change', () => {
          eventReceived = true;
        });

        this.component.reset();

        expect(eventReceived).to.be.false;
      });

      it('forwards a child color event and identifies its channel', async () => {
        const child = document.createElement('fui-color-area');
        this.component.appendChild(child);
        await elementUpdated(this.component);

        const eventPromise = new Promise<CustomEvent>(resolve => {
          this.component.addEventListener('color-input', event => {
            resolve(event as CustomEvent);
          });
        });

        child.dispatchEvent(
          new CustomEvent('input', {
            bubbles: true,
            composed: true,
            detail: {
              color: {
                h: 240,
                s: 0.4,
                v: 0.6,
                a: 1,
              },
            },
          })
        );

        const event = await eventPromise;

        expect(this.component.color).to.deep.equal({
          h: 240,
          s: 0.4,
          v: 0.6,
          a: 1,
        });
        expect(event.detail.channel).to.equal('area');
      });
    });
  }
}