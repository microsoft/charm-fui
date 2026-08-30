import { css } from 'lit';

export default css`
  :host { display: block; width: min(100%, 280px); }
  .area {
    position: relative;
    aspect-ratio: 1;
    border-radius: var(--color-picker-border-radius, var(--border-radius-medium));
    background-image: linear-gradient(to top, #000, transparent), linear-gradient(to right, #fff, hsl(var(--color-area-hue) 100% 50%));
    cursor: crosshair;
    touch-action: none;
  }
  .thumb {
    position: absolute;
    width: var(--color-picker-thumb-size, 16px);
    height: var(--color-picker-thumb-size, 16px);
    border: var(--color-picker-thumb-outline, 1px solid currentColor);
    border-radius: 50%;
    box-sizing: border-box;
    transform: translate(-50%, 50%);
    pointer-events: none;
  }
`;
