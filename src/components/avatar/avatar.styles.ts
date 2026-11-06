// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { css } from 'lit';
import { SystemColors } from '@charm-ux/core';

export default css`
  :host {
    --avatar-active-color: inherit;
    --avatar-active-ring-color: inherit;
    --avatar-font-size: var(--font-size-base300);
    --avatar-indicator-background-color: var(--neutral-background1);
    --avatar-indicator-border-width: 1px;
    --avatar-indicator-border-color: var(--neutral-stroke-on-brand);
    --avatar-indicator-border-radius: var(--border-radius-circular);
    color: var(--neutral-foreground3);
    font-family: var(--font-family-base);
    font-weight: var(--font-weight-semi-bold);

    --avatar-color-bg-anchor: #b4bbc0;
    --avatar-color-fg-anchor: #1d2123;

    --avatar-color-bg-beige: #d1cece;
    --avatar-color-fg-beige: #3c3a39;

    --avatar-color-bg-blue: #9fcdf0;
    --avatar-color-fg-blue: #003b6c;

    --avatar-color-bg-brass: #dcc798;
    --avatar-color-fg-brass: #4b360a;

    --avatar-color-bg-brown: #d8bba7;
    --avatar-color-fg-brown: #462a19;

    --avatar-color-bg-cornflower: #c1cbf9;
    --avatar-color-fg-cornflower: #27357a;

    --avatar-color-bg-cranberry: #eba2a9;
    --avatar-color-fg-cranberry: #630c12;

    --avatar-color-bg-dark-green: #8fcc8f;
    --avatar-color-fg-dark-green: #0a340a;

    --avatar-color-bg-dark-red: #d0919b;
    --avatar-color-fg-dark-red: #3a0a11;

    --avatar-color-bg-forest: #b5d490;
    --avatar-color-fg-forest: #254108;

    --avatar-color-bg-gold: #e9da9b;
    --avatar-color-fg-gold: #614d00;

    --avatar-color-bg-grape: #d49ddc;
    --avatar-color-fg-grape: #430f4b;

    --avatar-color-bg-lavender: #ccc5f7;
    --avatar-color-fg-lavender: #372f77;

    --avatar-color-bg-light-teal: #9ce6ea;
    --avatar-color-fg-light-teal: #005b62;

    --avatar-color-bg-lilac: #e2b7ea;
    --avatar-color-fg-lilac: #582362;

    --avatar-color-bg-magenta: #e99bcb;
    --avatar-color-fg-magenta: #64053f;

    --avatar-color-bg-marigold: #f8dea4;
    --avatar-color-fg-marigold: #785100;

    --avatar-color-bg-mink: #c7c5c4;
    --avatar-color-fg-mink: #2e2c2b;

    --avatar-color-bg-navy: #99a9e5;
    --avatar-color-fg-navy: #00165a;

    --avatar-color-bg-peach: #ffd8aa;
    --avatar-color-fg-peach: #844500;

    --avatar-color-bg-pink: #f6b8df;
    --avatar-color-fg-pink: #751e53;

    --avatar-color-bg-platinum: #c6d0d3;
    --avatar-color-fg-platinum: #343c3e;

    --avatar-color-bg-plum: #d08bb8;
    --avatar-color-fg-plum: #3b0026;

    --avatar-color-bg-pumpkin: #edbca3;
    --avatar-color-fg-pumpkin: #66280d;

    --avatar-color-bg-purple: #bfa8d9;
    --avatar-color-fg-purple: #2e1947;

    --avatar-color-bg-red: #efb3b4;
    --avatar-color-fg-red: #6a1b1d;

    --avatar-color-bg-royal-blue: #8fb7d7;
    --avatar-color-fg-royal-blue: #002745;

    --avatar-color-bg-seafoam: #9eeec6;
    --avatar-color-fg-seafoam: #006734;

    --avatar-color-bg-steel: #89c1ce;
    --avatar-color-fg-steel: #002d37;

    --avatar-color-bg-teal: #9bd9db;
    --avatar-color-fg-teal: #064043;
  }

  .base {
    font-size: var(--avatar-font-size);
  }

  .background {
    container-type: inline-size;
  }

  @container (max-width:16px) {
    /* Avatar is supposed to show a single initial at size 16. This CSS allows the same behavior without needing to pass attributes to the slotted avatar*/
    .initials {
      font-size: 0px;
    }

    .initials::first-letter {
      font-size: var(--avatar-font-size);
    }
  }

  :host([shape='circular']) .background {
    --avatar-border-radius: var(--border-radius-circular);
  }

  :host([shape='square']) .background {
    --avatar-border-radius: var(--border-radius-md);
  }

  :host([size='16']) .base {
    --avatar-size: 16px;
    --avatar-font-size: var(--font-size-base100);
    --avatar-indicator-size: 6px;
  }

  :host([size='20']) .base {
    --avatar-size: 20px;
    --avatar-font-size: var(--font-size-base100);
    --avatar-indicator-size: 6px;
  }

  :host([size='24']) .base {
    --avatar-size: 24px;
    --avatar-font-size: var(--font-size-base100);
    --avatar-indicator-size: 6px;
  }

  :host([size='28']) .base {
    --avatar-size: 28px;
    --avatar-font-size: var(--font-size-base200);
    --avatar-indicator-size: 10px;
  }

  :host([size='32']) .base {
    --avatar-size: 32px;
    --avatar-font-size: var(--font-size-base300);
    --avatar-indicator-size: 10px;
  }

  :host([size='36']) .base {
    --avatar-size: 36px;
    --avatar-font-size: var(--font-size-base300);
    --avatar-indicator-size: 10px;
  }

  :host([size='40']) .base {
    --avatar-size: 40px;
    --avatar-font-size: var(--font-size-base300);
    --avatar-indicator-size: 16px;
  }

  :host([size='48']) .base {
    --avatar-size: 48px;
    --avatar-font-size: var(--font-size-base300);
    --avatar-indicator-size: 16px;
  }

  :host([size='56']) .base {
    --avatar-size: 56px;
    --avatar-font-size: var(--font-size-base400);
    --avatar-indicator-size: 16px;
  }

  :host([size='64']) .base {
    --avatar-size: 64px;
    --avatar-font-size: var(--font-size-base500);
    --avatar-indicator-size: 20px;
  }

  :host([size='72']) .base {
    --avatar-size: 72px;
    --avatar-font-size: var(--font-size-base500);
    --avatar-indicator-size: 20px;
  }

  :host([size='96']) .base {
    --avatar-size: 96px;
    --avatar-font-size: var(--font-size-base500);
    --avatar-indicator-size: 24px;
  }

  :host([size='120']) .base {
    --avatar-size: 120px;
    --avatar-font-size: var(--font-size-base500);
    --avatar-indicator-size: 32px;
  }

  :host([size='128']) .base {
    --avatar-size: 128px;
    --avatar-font-size: var(--font-size-base500);
    --avatar-indicator-size: 32px;
  }

  :host([color='neutral']) .background {
    background-color: var(--neutral-background6);
    color: var(--neutral-foreground3);
  }

  :host([color='brand']) .background {
    background-color: var(--brand-background-static);
    color: var(--neutral-foreground-static-inverted);
  }

  /* begin named color list */
  :host([color='anchor']) .background {
    background-color: var(--avatar-color-bg-anchor);
    color: var(--avatar-color-fg-anchor);
  }

  :host([color='beige']) .background {
    background-color: var(--avatar-color-bg-beige);
    color: var(--avatar-color-fg-beige);
  }

  :host([color='blue']) .background {
    background-color: var(--avatar-color-bg-blue);
    color: var(--avatar-color-fg-blue);
  }

  :host([color='brass']) .background {
    background-color: var(--avatar-color-bg-brass);
    color: var(--avatar-color-fg-brass);
  }

  :host([color='brown']) .background {
    background-color: var(--avatar-color-bg-brown);
    color: var(--avatar-color-fg-brown);
  }

  :host([color='cornflower']) .background {
    background-color: var(--avatar-color-bg-cornflower);
    color: var(--avatar-color-fg-cornflower);
  }

  :host([color='cranberry']) .background {
    background-color: var(--avatar-color-bg-cranberry);
    color: var(--avatar-color-fg-cranberry);
  }

  :host([color='dark-green']) .background {
    background-color: var(--avatar-color-bg-dark-green);
    color: var(--avatar-color-fg-dark-green);
  }

  :host([color='dark-red']) .background {
    background-color: var(--avatar-color-bg-dark-red);
    color: var(--avatar-color-fg-dark-red);
  }

  :host([color='forest']) .background {
    background-color: var(--avatar-color-bg-forest);
    color: var(--avatar-color-fg-forest);
  }

  :host([color='gold']) .background {
    background-color: var(--avatar-color-bg-gold);
    color: var(--avatar-color-fg-gold);
  }

  :host([color='grape']) .background {
    background-color: var(--avatar-color-bg-grape);
    color: var(--avatar-color-fg-grape);
  }

  :host([color='lavender']) .background {
    background-color: var(--avatar-color-bg-lavender);
    color: var(--avatar-color-fg-lavender);
  }

  :host([color='light-teal']) .background {
    background-color: var(--avatar-color-bg-light-teal);
    color: var(--avatar-color-fg-light-teal);
  }

  :host([color='lilac']) .background {
    background-color: var(--avatar-color-bg-lilac);
    color: var(--avatar-color-fg-lilac);
  }

  :host([color='magenta']) .background {
    background-color: var(--avatar-color-bg-magenta);
    color: var(--avatar-color-fg-magenta);
  }

  :host([color='marigold']) .background {
    background-color: var(--avatar-color-bg-marigold);
    color: var(--avatar-color-fg-marigold);
  }

  :host([color='mink']) .background {
    background-color: var(--avatar-color-bg-mink);
    color: var(--avatar-color-fg-mink);
  }

  :host([color='navy']) .background {
    background-color: var(--avatar-color-bg-navy);
    color: var(--avatar-color-fg-navy);
  }

  :host([color='peach']) .background {
    background-color: var(--avatar-color-bg-peach);
    color: var(--avatar-color-fg-peach);
  }

  :host([color='pink']) .background {
    background-color: var(--avatar-color-bg-pink);
    color: var(--avatar-color-fg-pink);
  }

  :host([color='platinum']) .background {
    background-color: var(--avatar-color-bg-platinum);
    color: var(--avatar-color-fg-platinum);
  }

  :host([color='plum']) .background {
    background-color: var(--avatar-color-bg-plum);
    color: var(--avatar-color-fg-plum);
  }

  :host([color='pumpkin']) .background {
    background-color: var(--avatar-color-bg-pumpkin);
    color: var(--avatar-color-fg-pumpkin);
  }

  :host([color='purple']) .background {
    background-color: var(--avatar-color-bg-purple);
    color: var(--avatar-color-fg-purple);
  }

  :host([color='red']) .background {
    background-color: var(--avatar-color-bg-red);
    color: var(--avatar-color-fg-red);
  }

  :host([color='royal-blue']) .background {
    background-color: var(--avatar-color-bg-royal-blue);
    color: var(--avatar-color-fg-royal-blue);
  }

  :host([color='seafoam']) .background {
    background-color: var(--avatar-color-bg-seafoam);
    color: var(--avatar-color-fg-seafoam);
  }

  :host([color='steel']) .background {
    background-color: var(--avatar-color-bg-steel);
    color: var(--avatar-color-fg-steel);
  }

  :host([color='teal']) .background {
    background-color: var(--avatar-color-bg-teal);
    color: var(--avatar-color-fg-teal);
  }

  /* end named color list */

  :host .base::before,
  :host .base::after {
    position: absolute;
    content: '';
    box-sizing: border-box;
    inset: 0px;
    z-index: -1;
    margin: calc(-2 * var(--fui-Avatar-ringWidth, 0px));
    border-radius: var(--border-radius-circular);
  }

  :host .base::before {
    border-width: 2px;
    border-style: solid;
    border-color: transparent;
    top: -4px;
    left: -4px;
    width: calc(100% + 8px);
    height: calc(100% + 8px);
  }

  :host([active='active'][active-appearance='ring']) .base::before,
  :host([active='active'][active-appearance='ring-shadow']) .base::before {
    border-color: var(--avatar-active-ring-color, var(--brand-stroke1));
  }

  :host([active='active'][active-appearance='shadow']) .base::after,
  :host([active='active'][active-appearance='ring-shadow']) .base::after {
    box-shadow: var(--shadow-8);
  }

  :host([name=''][initials='']) {
    --avatar-font-size: var(--font-size-base500);
  }

  @media (forced-colors: active) {
    :host {
      color: ${SystemColors.ButtonText};
      fill: ${SystemColors.ButtonText};
    }

    .status-container,
    :host .base::before {
      background-color: ${SystemColors.ButtonFace};
      border-color: ${SystemColors.ButtonFace};
    }

    :host([active]) .base::before,
    :host([active='active'][active-appearance='ring']) .base::before,
    :host([active='active'][active-appearance='ring-shadow']) .base::before {
      border-color: ${SystemColors.Highlight};
    }
  }
`;
