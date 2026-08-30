import { css } from 'lit';

export default css`
  :host { display: block; width: min(100%, 280px); }
  .slider { width: 100%; height: 18px; padding: 0; appearance: none; background: linear-gradient(90deg, #f00, #ff0, #0f0, #0ff, #00f, #f0f, #f00); border-radius: var(--color-picker-border-radius, var(--border-radius-medium)); }
`;
