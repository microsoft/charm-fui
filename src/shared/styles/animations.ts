import { css } from 'lit';

export const afterAnimations = css`
  .form-control-input::after {
    position: absolute;
    content: '';
    right: 0;
    left: 0;
    bottom: 0;
    background: var(--colorCompoundBrandStroke);
    height: 1px;
    transition-delay: var(--curveDecelerateMid);
    transition-duration: var(--durationNormal);
    transition-property: transform;
    transform: scaleX(0);
  }
  .form-control-input:focus-within::after {
    transform: scaleX(1);
  }
`;
