// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { SystemColors } from '@charm-ux/core';
import { css } from 'lit';

export default css`
  :host {
    --form-control-range-track-margin-top: -18px;
    --form-control-label-font-weight: var(--font-weight-regular);
    --form-control-label-font-size: var(--font-size-base300);
    --form-control-border-radius: var(--border-radius-xl);
    --form-control-icon-gap: var(--spacing-xxs);
    --form-control-input-height: 32px !important;
    --form-control-padding-x: 0;

    --input-range-thumb-color: var(--compound-brand-background);
    --input-range-progress-color: var(--compound-brand-background);
    --input-range-track-color: var(--neutral-stroke-accessible);

    --input-range-hover-fg-color: var(--compound-brand-background-hover);
    --input-range-hover-bg-color: var(--neutral-stroke-accessible);

    --input-range-active-fg-color: var(--compound-brand-background-pressed);
    --input-range-active-bg-color: var(--neutral-stroke-accessible);

    --input-range-disabled-fg-color: var(--neutral-foreground-disabled);
    --input-range-disabled-bg-color: var(--neutral-background-disabled);

    --slider-ticks-thickness: 2px;
    --slider-thumb-outline: 1px solid var(--button-border-color);
    width: fit-content;
    font-family: var(--font-family-base);
  }

  .form-control-base-input {
    appearance: none;
    outline-color: var(--transparent-stroke);
    border-radius: var(--form-control-border-radius);
  }

  .form-control-base-input::-webkit-slider-thumb {
    box-shadow: 0 0 0 calc(var(--form-control-range-thumb-size) * 0.2) var(--neutral-background1) inset;
    border-radius: 50%;
    outline: var(--slider-thumb-outline);
  }

  .form-control-base-input::-moz-range-thumb {
    box-shadow: 0 0 0 calc(var(--form-control-range-thumb-size) * 0.2) var(--neutral-background1) inset;
    border-radius: 50%;
    outline: var(--slider-thumb-outline);
  }

  .form-control-base-input::-webkit-slider-runnable-track {
    background-image: var(
      --input-range-track-background-image,
      linear-gradient(
        90deg,
        var(--input-range-progress-color) 0%,
        var(--input-range-progress-color) var(--slider-percent),
        var(--input-range-track-color) var(--slider-percent)
      )
    );
  }

  .form-control-base-input::-moz-range-track {
    background-image: var(
      --input-range-track-background-image,
      linear-gradient(
        90deg,
        var(--input-range-progress-color) 0%,
        var(--input-range-progress-color) var(--slider-percent),
        var(--input-range-track-color) var(--slider-percent)
      )
    );
  }

  :host([orientation='vertical']) {
    height: var(--vertical-slider-height, 140px);
    position: relative;
    margin-bottom: calc(var(--form-control-range-thumb-size) + var(--spacing-sm));
  }

  :host([orientation='vertical']) .input-control-wrapper {
    position: absolute;
    top: 105%;
    left: 50%;
    width: var(--form-control-input-height);
    transform-origin: 0 0;
    transform: rotate(270deg) translate(-50%, -50%);
  }

  :host([orientation='vertical']) .form-control-base-input {
    /* becomes the height of the slider when rotated-- leave space for the label */
    width: calc(var(--vertical-slider-height, 140px) - 10px);
  }

  :host([orientation='vertical']) .form-control-base-input::-webkit-slider-runnable-track {
    background-image: var(
      --input-range-track-background-image,
      linear-gradient(
        0deg,
        var(--input-range-progress-color) 0%,
        var(--input-range-progress-color) var(--slider-percent),
        var(--input-range-track-color) var(--slider-percent)
      )
    );
  }

  :host([orientation='vertical']) .form-control-base-input::-moz-range-track {
    background-image: var(
      --input-range-track-background-image,
      linear-gradient(
        0deg,
        var(--input-range-progress-color) 0%,
        var(--input-range-progress-color) var(--slider-percent),
        var(--input-range-track-color) var(--slider-percent)
      )
    );
  }

  :host([size='small']) {
    --form-control-range-track-size: 2px;
    --form-control-range-thumb-size: 16px;
  }

  .datalist {
    display: flex;
    justify-content: space-between;
    position: absolute;
    right: 0;
    left: 0;
    pointer-events: none;
  }

  .datalist option {
    display: inline-block;
    position: relative;
    background: white;
    padding: calc(var(--slider-ticks-thickness) / 2);
  }

  .input-control-wrapper {
    display: flex;
    align-items: center;
    position: relative;
    padding: var(--form-control-padding-y) var(--form-control-padding-x);
    gap: var(--form-control-icon-gap);
    grid-area: control;
  }

  .form-control,
  .input-control-wrapper {
    width: fit-content;
  }

  .input-control-wrapper:has(*:focus-visible) {
    outline: var(--focus-outline);
  }

  @media screen and (forced-colors: active) {
    :host {
      --input-range-thumb-color: ${SystemColors.Field};
      --input-range-hover-fg-color: ${SystemColors.Field};
      --input-range-active-fg-color: ${SystemColors.Field};
    }

    .form-control-base-input {
      forced-color-adjust: none;
      --input-range-track-color: ${SystemColors.FieldText};
      --input-range-progress-color: ${SystemColors.Highlight};
    }
  }
`;
