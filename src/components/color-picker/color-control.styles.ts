import { css } from 'lit';

export default css`
  :host {
    display: block;
    font-family: var(--font-family-base);
  }

  :host([disabled]) {
    opacity: 0.6;
    pointer-events: none;
  }

  input {
    width: 100%;
    margin: 0;
  }
`;
