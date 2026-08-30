import { css } from 'lit';

export default css`
  :host {
    --color-picker-gap: var(--spacing-s-nudge);
    --color-picker-thumb-outline: 1px solid var(--neutral-stroke-accessible);
    --color-picker-thumb-size: 16px;
    --color-picker-border-radius: var(--border-radius-medium);

    display: block;
    font-family: var(--font-family-base);
    color: var(--neutral-foreground2);
  }

  .color-picker-base {
    display: flex;
    flex-direction: column;
    gap: var(--spacing-xxs);
  }

  .color-picker-label {
    display: block;
    font-size: var(--font-size-base300);
    font-weight: var(--font-weight-semibold);
    color: var(--neutral-foreground1);
  }

  .color-picker-body {
    display: grid;
    gap: var(--color-picker-gap);
  }

  .color-picker-help-text {
    display: block;
    font-size: var(--font-size-base200);
    color: var(--neutral-foreground3);
  }

  :host([disabled]) {
    opacity: 0.6;
    pointer-events: none;
  }
`;