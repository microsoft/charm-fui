import { css } from 'lit';

export default css`
  :host {
    display: block;
    width: min(100%, 280px);
  }
  .area {
    position: relative;
    aspect-ratio: 1;
    border-radius: var(--color-picker-border-radius, var(--border-radius-md));
    border: 1px solid var(--neutral-stroke1, #d1d1d1);
    background-image:
      linear-gradient(to top, #000, transparent), linear-gradient(to right, #fff, hsl(var(--color-area-hue) 100% 50%));
    touch-action: none;
    box-sizing: border-box;
  }
  .thumb {
    position: absolute;
    width: var(--color-picker-thumb-size, 16px);
    height: var(--color-picker-thumb-size, 16px);
    border: 0.8px solid var(--neutral-stroke-accessible, rgb(112, 112, 112));
    box-shadow: 0 1px 4px rgba(0, 0, 0, 0.35);
    border-radius: 10000px;
    box-sizing: border-box;
    background: var(--color-area-thumb-color, currentColor);
    transform: translate(-50%, 50%);
    cursor: pointer;
  }
  .thumb::before {
    content: '';
    position: absolute;
    inset: 0;
    border: 1.6px solid var(--neutral-background1, #fff);
    border-radius: 10000px;
    box-sizing: border-box;
  }

  .thumb:focus-visible {
    outline: 2px solid var(--focus-stroke-outer, currentColor);
    outline-offset: 2px;
  }
`;
