// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { css } from 'lit';

export default css`
  :host {
    --pop-over-arrow-size: 10px;
    --pop-over-border-radius: var(--border-radius-md);
    --pop-over-box-shadow: var(--shadow-64);
    --pop-over-bg-color:  var(--neutral-background1);
    --pop-over-fg-color: var(--neutral-foreground1);
    --pop-over-padding: inherit;
    --pop-over-max-height: calc(min(calc(100vh - (var(--viewport-threshold, 0) * 2))));
    --pop-over-hide-transition:  opacity .4s cubic-bezier(0, 0, 0, 1);
    --pop-over-show-transition: opacity .4s cubic-bezier(0, 0, 0, 1);
    --pop-over-width: inherit;
    --popup-arrow-color: var(--pop-over-bg-color, white);
    --popup-arrow-size: var(--pop-over-arrow-size);
    --popup-hide-transition: var(--pop-over-hide-transition);  
    --popup-show-transition: var(--pop-over-show-transition);
    --popup-z-index: 1000;
    display: contents;
    font-size: var(--font-size-base300);
  }

  :host([appearance='brand']) {
    --pop-over-bg-color: var(--brand-background);
    --pop-over-fg-color: var(--neutral-foreground-on-brand);
  }

  :host([appearance='inverted']) {
    --pop-over-bg-color: var(--neutral-background-inverted);
    --pop-over-fg-color: var(--neutral-foreground-inverted);
  }

  .overlay {
    position: fixed;
    inset: 0;
    touch-action: none;
  }

  .arrow {
    border-style: none;
    z-index: 0;
  }

 .pop-over-body-wrapper {
    display: flex;
    flex-direction: column;
    max-width: var(--pop-over-width, 320px);
    max-height: var(--pop-over-max-height);
    position: relative;
    border-block: var(--default-border);
    border-inline: var(--default-border);
    border-color: transparent;
    border-radius: var(--pop-over-border-radius);
    box-shadow: var(--pop-over-box-shadow);
    background-color: var(--pop-over-bg-color);
    color: var(--pop-over-fg-color);
    padding: var(--pop-over-padding, 1rem);
  }

  :host([placement^='top']) .pop-over .dialog,
  :host([placement^='bottom']) .pop-over .dialog {
    max-height: calc(
      min(var(--auto-size-available-height, var(--pop-over-max-height, 540px)), var(--pop-over-max-height, 540px))
    );
  }

  #header {
    margin-top: 0;
  }

  h3 {
    font-size: 1.17em;
  }

  .heading {
    margin-top: 0;
  }

  .body {
    flex: 1;
    position: relative;
    overflow-y: auto;
  }

  :host([open]) .popup {
    max-width: 100vw;
    max-height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
    box-shadow: none;
`;
