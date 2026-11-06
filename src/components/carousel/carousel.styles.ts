// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { css } from 'lit';

export default css`
  :host {
    overflow: hidden;
    display: block;
    --carousel-height: inherit;
    --carousel-padding-inline: var(--spacing-none);
    --chevron-background-color: transparent;
    --chevron-border-radius: var(--border-radius-medium);
    --chevron-padding-x: 1px;
    --chevron-padding-y: 1px;
    --slide-gap: var(--spacing-xxl);
    --peek-amount: var(--spacing-none);
    --carousel-nav-gap: var(--spacing-md);
    --carousel-nav-background: var(--neutral-background3);
    --carousel-heading-font-size: var(--font-size-base400);
    --carousel-description-font-size: var(--font-size-base200);
  }

  :host([at-start][peek]) .slides-container {
    padding-inline-start: var(--spacing-none);
    padding-inline-end: calc(var(--peek-amount));
  }

  :host([at-end][peek]) .slides-container {
    padding-inline-start: calc(var(--peek-amount));
    padding-inline-end: var(--spacing-none);
  }

  .heading-container {
    display: flex;
    align-items: center;
    justify-content: space-between;
    width: 100%;
  }

  .carousel-heading {
    color: var(--neutral-foreground1);
    font-size: var(--carousel-heading-font-size);
    font-weight: var(--font-weight-bold);
    line-height: var(--line-height-md);
    margin: var(--spacing-none);
  }

  .carousel-description {
    color: var(--neutral-foreground1);
    font-size: var(--carousel-description-font-size);
    font-weight: var(--font-weight-regular);
    line-height: var(--line-height-sm);
    margin-top: var(--spacing-xxs);
    margin-bottom: var(--spacing-md);
  }

  .carousel-track {
    display: flex;
    gap: var(--slide-gap, 0px);
    margin-bottom: var(--spacing-md);
    transition: transform 0.3s ease;
    /* Slide the whole track based on active slide index */
    transform: translateX(calc(var(--active-index, 0) * (100% + var(--slide-gap, 0px)) * -1));
  }

  ::slotted([carousel-item]) {
    flex: 0 0 100%;
  }

  .slides-container {
    position: relative;
    padding-inline: calc(var(--peek-amount) / 2);
    box-sizing: border-box;
  }

  .carousel-nav {
    display: flex;
    align-items: center;
    gap: var(--carousel-nav-gap);
    justify-content: center;
  }

  :host([nav-top]) .carousel-nav {
    gap: var(--spacing-none);
  }

  :host([chevrons='center']) .slides-container {
    padding-inline: 36px;
    --slide-gap: 60px;
  }

  :host([nav-overlay]) .carousel-nav {
    --nav-background-color: var(--carousel-nav-background);
    position: absolute;
    inset-inline: var(--spacing-none);
    padding: var(--spacing-none) var(--spacing-md);
    bottom: var(--spacing-md);
  }

  :host([peek]) {
    --peek-amount: 128px;
  }
  :host([chevrons='center-overlay']) .carousel-chevron::part(button-control) {
    background-color: var(--neutral-background3);
  }

  .carousel-chevron::part(button-control) {
    --button-icon-size: 20px;
    --button-bg-color: var(--chevron-background-color);
    --button-hover-bg-color: var(--chevron-background-color);
    --button-active-bg-color: var(--chevron-background-color);
    --button-focus-bg-color: var(--chevron-background-color);
    --button-border-radius: var(--chevron-border-radius);
    --button-padding-x: var(--chevron-padding-x);
    --button-padding-y: var(--chevron-padding-y);
  }

  :host([chevrons='edges']) .carousel-chevron-left {
    margin-inline-end: auto;
  }
  :host([chevrons='edges']) .carousel-chevron-right {
    margin-inline-start: auto;
  }

  .carousel-play-pause::part(button-control) {
    --button-icon-size: 20px;
    --button-bg-color: var(--chevron-background-color);
    --button-hover-bg-color: var(--chevron-background-color);
    --button-active-bg-color: var(--chevron-background-color);
    --button-focus-bg-color: var(--chevron-background-color);
    --button-padding-x: 1px;
    --button-padding-y: 1px;
  }

  :host([chevrons='center']) .carousel-chevron-left {
    position: absolute;
    left: 0;
    top: 50%;
    transform: translateY(-50%);
  }

  :host([chevrons='center']) .carousel-chevron-right {
    position: absolute;
    right: 0;
    top: 50%;
    transform: translateY(-50%);
  }

  :host([chevrons='center-overlay']) .carousel-chevron-left {
    position: absolute;
    left: var(--spacing-md);
    top: 50%;
    transform: translateY(-50%);
  }

  :host([chevrons='center-overlay']) .carousel-chevron-right {
    position: absolute;
    right: var(--spacing-md);
    top: 50%;
    transform: translateY(-50%);
  }
  :host([chevrons='center'][at-start][peek]) .carousel-chevron-left {
    left: 0;
  }
  :host([chevrons='center'][at-start][peek]) .carousel-chevron-right {
    right: var(--peek-amount);
  }
  :host([chevrons='center'][at-end][peek]) .carousel-chevron-right {
    right: 0;
  }
  :host([chevrons='center'][at-end][peek]) .carousel-chevron-left {
    left: var(--peek-amount);
  }

  .chevron-left {
    transform: rotate(180deg);
  }

  @media (forced-colors: active) {
    .carousel-chevron::part(button-control) {
      forced-color-adjust: none;
      color: var(--warning-background1);
      border-color: transparent;
      background-color: var(--chevron-background-color);
    }
  }
`;
