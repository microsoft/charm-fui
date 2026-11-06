// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { css } from 'lit';
import { SystemColors } from '@charm-ux/core';

export default css`
  :host {
    --button-size: 32px;
    --checkbox-size: 20px;
    display: block;
  }

  button {
    margin: 0;
    padding: 0;
    border: none;
  }

  :host,
  .data-grid {
    height: 100%;
  }

  .data-grid {
    display: flex;
    flex-direction: column;
  }

  .data-grid__responsive-table {
    flex-grow: 1;
    overflow: auto;
  }

  .data-grid--no-scroll .data-grid__responsive-table {
    overflow: visible;
  }

  .data-grid__controls {
    margin-bottom: var(--spacing-md);
  }

  .data-grid__table {
    min-width: 100%;
  }

  .data-grid__table tbody tr:focus-within {
    outline: none;
  }

  .data-grid__table thead tr:focus-visible,
  .data-grid__table tbody tr:focus-visible,
  .data-grid__table th:focus-visible,
  .data-grid__table td:focus-visible {
    outline: var(--focus-outline);
    outline-offset: calc(var(--focus-outline-offset) * -1);
  }

  /* when expand icons are present, we want focus ring on that cell to draw only around the content area, as
   the expanders are focused as if they treated like they are in a separate column. */
  .data-grid--tree .data-grid__table .data-grid__row-header:focus-visible,
  .data-grid--tree .data-grid__table .data-grid__table-header:focus-visible {
    outline: none;
  }
  .data-grid--tree .data-grid__table .data-grid__row-header:focus-visible .data-grid__cell-content,
  .data-grid--tree .data-grid__table .data-grid__table-header:focus-visible .data-grid__cell-content {
    outline: var(--focus-outline);
    outline-offset: calc(var(--spacing-md) - 1px);
  }

  .data-grid__loading {
    border-radius: 4px;
    height: 16px;
    width: 100%;
  }

  .data-grid__selector {
    line-height: 1;
  }

  .data-grid__sort {
    background-color: transparent;
    color: var(--neutral-foreground1);
    outline-offset: var(--spacing-xs);
    cursor: pointer;
    display: flex;
    align-items: baseline;
    text-align: start;
  }

  .data-grid__sort:hover .data-grid__sort-icon,
  .data-grid__sort:focus-visible .data-grid__sort-icon {
    visibility: visible;
  }

  .data-grid__sort-icon {
    font-size: var(--font-size-base200);
    margin-inline-start: var(--spacing-sm);
    visibility: hidden;
    transform: rotate(90deg);
  }

  .data-grid__sort-icon--sorted {
    visibility: visible;
  }

  .data-grid__sort-icon--descending {
    transform: rotate(-90deg);
  }

  .data-grid__table-header__content {
    display: flex;
    align-items: center;
    position: relative;
    top: 0px;
    left: 0px;
    bottom: 0px;
    right: 0px;
  }

  .data-grid__column__content {
    font-weight: var(--font-weight-semi-bold);
  }

  .data-grid__cell-content-wrapper {
    height: 100%;
    display: flex;
    align-items: stretch;
  }

  .data-grid__cell-content-wrapper .data-grid__cell-content {
    flex: 1;
  }

  .data-grid__table-header__content .data-grid__cell-content {
    display: flex;
  }

  .data-grid__table-header {
    font-weight: unset !important;
  }

  .data-grid__table-header--selector,
  .data-grid__table-header--selector .data-grid__table-header__content {
    width: var(--checkbox-size);
  }

  .data-grid__table-header--selector.data-grid__table-header--bulk-options,
  .data-grid__table-header--selector.data-grid__table-header--bulk-options .data-grid__table-header__content {
    width: calc(var(--checkbox-size) + var(--font-size-base300));
  }

  .data-grid__table-header__slot::slotted(*) {
    margin-top: -0.4em;
    margin-inline-start: var(--spacing-xs);
  }

  .data-grid__no-wrap {
    white-space: nowrap;
  }

  .data-grid__line-clamp {
    overflow: hidden;
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: attr(data-line-clamp type(<number>), none);
  }

  .data-grid__no-records__wrapper {
    min-height: 150px;
    padding: var(--spacing-lg);
    display: flex;
    justify-content: center;
    align-items: center;
    text-align: center;
  }

  .data-grid__bulk-select {
    margin-inline-start: var(--spacing-xxs);
  }

  .data-grid__bulk-select__trigger {
    background-color: transparent;
    color: var(--neutral-foreground1);
  }

  .data-grid__bulk-select__icon {
    padding: var(--spacing-xs);
    font-size: var(--font-size-base300);
  }

  .data-grid__bulk-select__trigger:focus-visible {
    outline: var(--focus-outline);
    outline-offset: var(--focus-outline-offset);
  }

  .data-grid__bulk-select__options::part(content) {
    font-weight: var(--font-weight-regular);
  }

  .data-grid__expander {
    color: var(--table-foreground-color);
    width: var(--button-size);
    height: 100%;
    position: relative;
    margin-inline-start: attr(data-margin-inline-start type(<string>), 0);
  }

  .data-grid__expander__button {
    transition: transform 0.2s ease;
    display: flex;
    align-items: center;
    justify-content: center;
    width: var(--button-size);
    height: var(--button-size);
    font-size: var(--font-size-base400);
    margin: -6px;
    background: none;
    cursor: pointer;
  }

  .data-grid__expander__button:focus-visible {
    outline: var(--focus-outline);
  }

  .data-grid__expander__button--expanded {
    transform: rotate(90deg);
  }

  .data-grid__expander__progress {
    height: var(--spinner-ring-size, 32px);
    position: absolute;
    top: 2px;
  }

  .data-grid__expander__progress,
  .data-grid__row[aria-busy='true'] .data-grid__expander__button [icon],
  .data-grid__row--hidden:not(.data-grid__row--animating) {
    display: none;
  }

  .data-grid__row[aria-busy='true'] .data-grid__expander__progress {
    display: block;
  }

  .data-grid__row--animating .data-grid__cell-content-wrapper,
  .data-grid__row--animating .data-grid__expander {
    overflow: hidden;
  }

  .data-grid--tree .data-grid__row-header,
  .data-grid--tree .data-grid__cell {
    transition: padding 200ms ease-in-out;
  }

  .data-grid__row--hidden .data-grid__row-header,
  .data-grid__row--hidden .data-grid__cell {
    padding-top: 0;
    padding-bottom: 0;
  }

  /* High contrast */
  @media screen and (forced-colors: active) {
    .data-grid__sort,
    .data-grid__bulk-select__trigger {
      background-color: ${SystemColors.ButtonFace};
      color: ${SystemColors.ButtonText};
    }

    [class*='icon'] {
      fill: ${SystemColors.ButtonText};
    }
  }
`;
