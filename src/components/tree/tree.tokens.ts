// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

export type TreeAppearance = 'subtle' | 'subtle-alpha' | 'transparent';
export type TreeSize = 'medium' | 'small';

type TreeItemSizeVar =
  | '--tree-item-height'
  | '--tree-item-content-gap'
  | '--tree-item-text-font'
  | '--tree-item-secondary-font'
  | '--tree-item-tertiary-font'
  | '--tree-item-persona-subtext-height';

type TreeItemAppearanceVar =
  | '--tree-item-background-color'
  | '--tree-item-background-color-hover'
  | '--tree-item-background-color-active'
  | '--tree-item-background-color-selected'
  | '--tree-item-text-color'
  | '--tree-item-text-color-hover'
  | '--tree-item-text-color-active'
  | '--tree-item-text-color-selected';

const FONT = (step: 'base100' | 'base200' | 'base300') =>
  `var(--font-weight-regular) var(--font-size-${step}) var(--font-family-base)`;

export const SIZE_TOKENS = {
  small: {
    '--tree-item-height': 'var(--spacing-xxl)',
    '--tree-item-content-gap': 'var(--spacing-xxs)',
    '--tree-item-text-font': FONT('base200'),
    '--tree-item-secondary-font': FONT('base100'),
    '--tree-item-tertiary-font': FONT('base100'),
    '--tree-item-persona-subtext-height': '48px',
  },
  medium: {
    '--tree-item-height': 'var(--spacing-xxxl)',
    '--tree-item-content-gap': 'var(--spacing-xs)',
    '--tree-item-text-font': FONT('base300'),
    '--tree-item-secondary-font': FONT('base200'),
    '--tree-item-tertiary-font': FONT('base200'),
    '--tree-item-persona-subtext-height': '56px',
  },
} as const satisfies Record<TreeSize, Record<TreeItemSizeVar, string>>;

export const APPEARANCE_TOKENS = {
  subtle: {
    '--tree-item-background-color': 'var(--subtle-background)',
    '--tree-item-background-color-hover': 'var(--subtle-background-hover)',
    '--tree-item-background-color-active': 'var(--subtle-background-pressed)',
    '--tree-item-background-color-selected': 'var(--subtle-background-selected)',
    '--tree-item-text-color': 'var(--neutral-foreground2)',
    '--tree-item-text-color-hover': 'var(--neutral-foreground2hover)',
    '--tree-item-text-color-active': 'var(--neutral-foreground2pressed)',
    '--tree-item-text-color-selected': 'var(--neutral-foreground2selected)',
  },
  'subtle-alpha': {
    '--tree-item-background-color': 'var(--subtle-background)',
    '--tree-item-background-color-hover': 'var(--subtle-background-light-alpha-hover)',
    '--tree-item-background-color-active': 'var(--subtle-background-light-alpha-pressed)',
    '--tree-item-background-color-selected': 'var(--subtle-background-light-alpha-selected)',
    '--tree-item-text-color': 'var(--neutral-foreground2)',
    '--tree-item-text-color-hover': 'var(--neutral-foreground2hover)',
    '--tree-item-text-color-active': 'var(--neutral-foreground2pressed)',
    '--tree-item-text-color-selected': 'var(--neutral-foreground2selected)',
  },
  transparent: {
    '--tree-item-background-color': 'var(--transparent-background)',
    '--tree-item-background-color-hover': 'var(--transparent-background-hover)',
    '--tree-item-background-color-active': 'var(--transparent-background-pressed)',
    '--tree-item-background-color-selected': 'var(--transparent-background-selected)',
    '--tree-item-text-color': 'var(--neutral-foreground2)',
    '--tree-item-text-color-hover': 'var(--neutral-foreground2hover)',
    '--tree-item-text-color-active': 'var(--neutral-foreground2pressed)',
    '--tree-item-text-color-selected': 'var(--neutral-foreground2selected)',
  },
} as const satisfies Record<TreeAppearance, Record<TreeItemAppearanceVar, string>>;

export function applyCssVars(el: HTMLElement, vars: Record<string, string>) {
  for (const [name, value] of Object.entries(vars)) {
    el.style.setProperty(name, value);
  }
}
