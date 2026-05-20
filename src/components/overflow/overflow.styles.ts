import { css } from 'lit';

export default css`
  ::slotted([button]),
  ::slotted([menu]) {
    flex: 0 0 auto;
  }

  ::slotted([button]) {
    white-space: nowrap;
  }
`;
