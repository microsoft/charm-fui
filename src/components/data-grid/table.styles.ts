// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { css } from 'lit';

export default css`
  .table {
    --border-color: var(--neutral-stroke3);
    --hover-background-color: var(--subtle-background-hover);
    --hover-foreground-color: var(--neutral-foreground2hover);
    --selected-background-color: var(--subtle-background-selected);
    --selected-hover-background-color: var(--subtle-background-pressed);
    --table-background-color: var(--neutral-background1);
    --table-foreground-color: var(--neutral-foreground2);
    --table-header-color: var(--neutral-foreground1);
    --row-header-color: var(--neutral-foreground1);

    border-collapse: separate !important;
    border-spacing: 0;
    min-width: 100%;
    table-layout: fixed;
    font-family: var(--font-family-base);
  }

  .table tbody {
    background-color: var(--table-background-color);
    color: var(--table-foreground-color);
  }

  .table tr th,
  .table tr td {
    vertical-align: var(--table-cell-vertical-align, top);
    background-color: inherit;
    padding: var(--spacing-md);
    border-inline-start: none;
    border-inline-end: none;
    border-top: none;
    border-bottom: 1px solid var(--border-color);
  }

  .table tr th {
    font-weight: var(--font-weight-regular);
    text-align: start;
  }

  .table thead tr,
  .table tbody tr {
    background-color: var(--table-background-color) !important;
  }

  .table tbody tr {
    color: var(--table-foreground-color);
    font-size: var(--font-size-base300);
  }

  .table tbody tr:focus-within {
    outline: var(--focus-outline);
    outline-offset: calc(var(--focus-outline-offset) * -1);
  }

  .table tbody tr[aria-selected='true'] {
    background-color: var(--selected-background-color) !important;
  }

  .table thead tr th,
  .table thead tr th button {
    color: var(--table-header-color);
    font-size: var(--font-size-base300);
    font-weight: var(--font-weight-semi-bold);
  }

  .table thead tr th {
    vertical-align: var(--table-cell-vertical-align, top);
  }

  .table thead tr th button {
    vertical-align: middle;
  }

  .table thead tr th button:focus-visible {
    outline: var(--focus-outline);
    outline-offset: var(--focus-outline-offset);
  }

  .table tbody tr th {
    color: var(--row-header-color);
  }

  /* Hover Rows */
  .table.table--hover tbody tr:hover,
  .table.table--hover tbody tr:hover td /* needed for Safari */ {
    color: var(--hover-foreground-color);
    background-color: var(--hover-background-color) !important;
  }

  .table.table--hover tbody tr[aria-selected='true']:hover,
  .table.table--hover tbody tr[aria-selected='true']:hover td /* needed for Safari */ {
    background-color: var(--selected-hover-background-color) !important;
  }

  /* Fixed Heading */
  .table.table--fixed-heading thead th {
    position: sticky;
    top: 0;
    z-index: 1;
  }

  .table.table--fixed-heading thead tr > :first-child {
    top: 0;
    z-index: 3;
  }

  /* Fixed Column */
  .table.table--fixed-column tr > :first-child {
    position: sticky;
    left: 0;
    z-index: 2;
  }

  html[dir='rtl'] .table.table--fixed-column:not([dir='ltr']) tr > :first-child,
  :host([dir='rtl']) .table.table--fixed-column:not([dir='ltr']) tr > :first-child,
  .table.table--fixed-column[dir='rtl'] tr > :first-child {
    left: unset;
    right: 0;
  }

  /*
    Fix border not showing up when using position: sticky
    https://stackoverflow.com/questions/41882616/why-border-is-not-visible-with-position-sticky-when-background-color-exists
  */
  .table.table--fixed-heading tr,
  .table.table--fixed-column tr {
    background-clip: padding-box;
  }

  /* Responsive Table */
  .responsive-table {
    width: 100%;
    overflow-x: auto;
  }
`;
