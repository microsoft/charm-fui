import { css } from 'lit';

export default css`
  :host { display: block; width: min(100%, 280px); }

  .slider {
    width: 100%;
    height: 20px;
    margin: 4px 0;
    padding: 0;
    appearance: none;
    background-image: linear-gradient(90deg, transparent, var(--alpha-slider-color, #000)),
      repeating-conic-gradient(#ccc 0% 25%, #fff 0% 50%);
    background-size:
      100% 100%,
      10px 10px;
    border: 1px solid var(--neutral-stroke1, #d1d1d1);
    border-radius: var(--color-picker-border-radius, var(--border-radius-md));
    box-sizing: border-box;
  }

  .slider::-webkit-slider-thumb {
    appearance: none;
    width: var(--color-picker-thumb-size, 16px);
    height: var(--color-picker-thumb-size, 16px);
    border-radius: 50%;
    border: 2px solid var(--neutral-background1, #fff);
    box-shadow: 0 0 0 1px var(--neutral-stroke-accessible, rgba(0, 0, 0, 0.35));
    background: var(--alpha-slider-color, #000);
    cursor: pointer;
  }

  .slider::-moz-range-thumb {
    width: var(--color-picker-thumb-size, 16px);
    height: var(--color-picker-thumb-size, 16px);
    border-radius: 50%;
    border: 2px solid var(--neutral-background1, #fff);
    box-shadow: 0 0 0 1px var(--neutral-stroke-accessible, rgba(0, 0, 0, 0.35));
    background: var(--alpha-slider-color, #000);
    cursor: pointer;
  }
`;
