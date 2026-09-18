import { css } from 'lit';

export default css`
  :host {
    display: block;
    width: min(100%, 280px);
  }

  .slider-wrapper {
    position: relative;
    width: calc(100% + var(--color-picker-thumb-size, 16px));
    margin: 0 calc(var(--color-picker-thumb-size, 16px) / -2);
    height: var(--color-picker-thumb-size, 16px);
  }

  .track {
    position: absolute;
    top: 50%;
    left: calc(var(--color-picker-thumb-size, 16px) / 2);
    right: calc(var(--color-picker-thumb-size, 16px) / 2);
    height: 20px;
    transform: translateY(-50%);
    background-image:
      linear-gradient(90deg, transparent, var(--alpha-slider-color, #000)),
      repeating-conic-gradient(var(--neutral-background3, #ccc) 0% 25%, var(--neutral-background1, #fff) 0% 50%);
    background-size:
      100% 100%,
      10px 10px;
    border: 1px solid var(--neutral-stroke1, #d1d1d1);
    border-radius: var(--color-picker-border-radius, var(--border-radius-md));
    box-sizing: border-box;
    pointer-events: none;
  }

  .slider {
    position: relative;
    width: 100%;
    height: var(--color-picker-thumb-size, 16px);
    margin: 0;
    padding: 0;
    appearance: none;
    background: transparent;
    box-sizing: border-box;
    cursor: pointer;
  }

  .thumb {
    position: absolute;
    z-index: 1;
    top: 50%;
    width: var(--color-picker-thumb-size, 16px);
    height: var(--color-picker-thumb-size, 16px);
    transform: translate(-50%, -50%);
    border-radius: 10000px;
    border: 1.6px solid var(--neutral-background1, #fff);
    box-shadow:
      0 0 0 0.8px var(--neutral-stroke-accessible, rgb(112, 112, 112)),
      0 1px 4px rgba(0, 0, 0, 0.35);
    background: var(--alpha-slider-thumb-color, #000);
    box-sizing: border-box;
    cursor: pointer;
    pointer-events: none;
  }

  .thumb:focus-visible {
    outline: 2px solid var(--focus-stroke-outer, currentColor);
    outline-offset: 2px;
  }

  .slider::-webkit-slider-runnable-track {
    height: var(--color-picker-thumb-size, 16px);
    background: transparent;
  }

  .slider::-moz-range-track {
    height: var(--color-picker-thumb-size, 16px);
    background: transparent;
  }

  .slider::-webkit-slider-thumb {
    appearance: none;
    width: 0;
    height: 0;
    border: 0;
    box-shadow: none;
    background: transparent;
  }

  .slider::-moz-range-thumb {
    width: 0;
    height: 0;
    border: 0;
    box-shadow: none;
    background: transparent;
  }
`;
