// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { html } from 'lit';
import { aTimeout, elementUpdated, expect, fixture, oneEvent } from '@open-wc/testing';
import { sendKeys } from '@web/test-runner-commands';
import sinon from 'sinon';
import { CharmElementTests } from '@charm-ux/core/dist/base/charm-element/charm-element.test-harness.js';
import { project } from '../../project-config.js';
import '../button/index.js';
import '../pop-over/index.js';
import { isSafari } from '@microsoft/applicationinsights-core-js';
import type { FluentDataGrid } from './index.js';
import type { Column, Row } from './data-grid.js';
import type Checkbox from '../checkbox/checkbox.js';
import type Radio from '../radio/radio.js';

export class FluentDataGridTests<T extends FluentDataGrid> extends CharmElementTests<T> {
  public constructor() {
    super();
    this.updateTests({
      base: {
        description: 'DataGrid base',
        tests: {
          accessibility: {
            description: 'should be accessible',
            test: async () => {
              const el = await this.element(this.component);
              await expect(el).to.be.accessible();
            },
          },
          styles: {
            description: 'styles',
            tests: {},
          },
        },
      },
      dataGrid: {
        description: 'DataGrid',
        tests: {
          dependencies: {
            description: 'dependencies',
            test: async () => {
              const dependencies = [
                project.scope.tagName('checkbox'),
                project.scope.tagName('icon'),
                project.scope.tagName('menu'),
                project.scope.tagName('menu-item'),
                project.scope.tagName('radio'),
                project.scope.tagName('skeleton'),
                project.scope.tagName('spinner'),
                project.scope.tagName('tooltip'),
              ];
              dependencies.forEach(dependency => {
                expect(window.customElements.get(dependency)).to.not.be.undefined;
              });
            },
          },

          sorting: {
            description: 'sorting',
            tests: {
              buttonsInHeadings: {
                description: 'should have buttons in headings',
                test: async () => {
                  const el = await this.element(this.component);
                  await elementUpdated(el);

                  const sortButtons = el.shadowRoot?.querySelectorAll('thead button.data-grid__sort');

                  expect(sortButtons?.length).to.equal(el.columns.length);
                },
              },
              sortByAscending: {
                description: 'should have `aria-sort="ascending"` on first headings when `sort-by` attribute is set',
                test: async () => {
                  const el = await this.element(this.component);

                  el.sortBy = 'field1';
                  await elementUpdated(el);
                  const headings = [...el.shadowRoot!.querySelectorAll('thead th')] as HTMLTableCellElement[];

                  expect(headings[0].getAttribute('aria-sort')).to.equal('ascending');
                },
              },
              sortFirstColumn: {
                description: 'should sort first column',
                test: async () => {
                  const el = await this.element(this.component);
                  await elementUpdated(el);
                  const handler = sinon.spy();
                  el.addEventListener('sort', handler);

                  const firstColumnSortButton = el.shadowRoot?.querySelector(
                    'thead button.data-grid__sort'
                  ) as HTMLButtonElement;
                  firstColumnSortButton.click();

                  expect(el.sortBy).to.equal('field1');
                  expect(el.sortDescending).to.be.false;
                  expect(handler).to.have.been.calledOnce;
                },
              },
            },
          },

          selectable: {
            description: 'selectable',
            tests: {
              selectedRowsOdd: {
                description: 'should have 3 selected rows from `selectedRows` property when odd rows are selected',
                test: async () => {
                  const el = await this.element(this.component);
                  el.rows = this.getDemoData().rows.map(x => ({ ...x, parentId: undefined }));
                  el.select = 'multiple';
                  await elementUpdated(el);
                  const handler = sinon.spy();
                  el.addEventListener('row-select-change', handler);

                  const checkboxes = el.shadowRoot?.querySelectorAll('.data-grid__select-row');
                  expect(checkboxes).to.not.be.null;

                  checkboxes?.forEach((x, i) => {
                    if (i % 2 === 0) {
                      (x as HTMLElement).click();
                    }
                  });
                  await aTimeout(50);

                  expect(el.selectedRows.length).to.equal(3);
                  expect(handler).to.have.been.calledThrice;
                },
              },
              selectedRowsSingleSelectClick: {
                description:
                  'should return 1 selected row from `selectedRows` property when grid is in single select mode and multiple radios are clicked',
                test: async () => {
                  const el = await this.element(this.component);
                  el.rows = this.getDemoData().rows.map(x => ({ ...x, parentId: undefined }));
                  el.select = 'single';
                  await elementUpdated(el);
                  // const handler = sinon.spy();
                  // el.addEventListener('row-select-change', handler);
                  await elementUpdated(el);

                  const radios = el.shadowRoot?.querySelectorAll('.data-grid__select-row');
                  radios?.forEach((x, i) => {
                    if (i % 2 === 0) {
                      (x as HTMLElement).click();
                    }
                  });
                  await aTimeout(50);

                  expect(el.selectedRows.length).to.equal(1);

                  // TODO: event is firing once as expected, but this test isn't seeing it...
                  // expect(handler).to.have.been.calledOnce;
                },
              },
              selectedRowsSingleSelectKeyboard: {
                description:
                  'should return 1 selected row from `selectedRows` property when grid is in single select mode and multiple radios are selected with keyboard',
                test: async () => {
                  const el = await this.element(this.component);
                  el.select = 'single';
                  await elementUpdated(el);
                  const handler = sinon.spy();
                  el.addEventListener('row-select-change', handler);

                  const firstRadio = el.shadowRoot?.querySelector('.data-grid__select-row') as Radio;
                  firstRadio?.focus();
                  await sendKeys({ press: ' ' });
                  await sendKeys({ press: 'ArrowDown' });
                  await sendKeys({ press: ' ' });
                  await sendKeys({ press: 'ArrowDown' });
                  await sendKeys({ press: ' ' });
                  await sendKeys({ press: 'ArrowDown' });
                  await elementUpdated(el);

                  expect(el.selectedRows.length).to.equal(1);
                  expect(handler).to.have.been.calledThrice;
                },
              },
              selectAll: {
                description: 'should select all rows when `selectAll` is set',
                test: async () => {
                  const el = await this.element(this.component);
                  el.select = 'multiple';
                  el.selectAll = true;
                  await elementUpdated(el);
                  const selectAllCheckbox = el.shadowRoot?.querySelector('.data-grid__select-all') as Checkbox;

                  expect(selectAllCheckbox.checked).to.be.true;
                  expect(el.selectedRows.length).to.equal(el.rows.length);
                },
              },
              hideSelectAllTrue: {
                description: 'should not show select-all-checkbox if hide-select-all attribute is added',
                test: async () => {
                  const el = await this.element(this.component);
                  el.select = 'multiple';
                  el.hideSelectAll = true;
                  await elementUpdated(el);
                  const selectAll = el.shadowRoot?.querySelector('.data-grid__select-all') as HTMLElement;
                  expect(selectAll).to.equal(null);
                },
              },
              hideSelectAllFalse: {
                description: 'should show select-all-checkbox if no hide-select-all attribute',
                test: async () => {
                  const el = await this.element(this.component);
                  el.select = 'multiple';
                  await elementUpdated(el);
                  const selectAll = el.shadowRoot?.querySelector('.data-grid__select-all') as HTMLElement;
                  expect(selectAll).to.not.equal(null);
                },
              },
              checkboxesInAllRows: {
                description: 'should have checkboxes in all rows + 1 to select all',
                test: async () => {
                  const el = await this.element(this.component);
                  el.select = 'multiple';
                  await elementUpdated(el);

                  const checkboxes = el.shadowRoot?.querySelectorAll('.data-grid__selector');

                  expect(checkboxes?.length).to.equal(el.rows.length + 1);
                },
              },
              selectAllRows: {
                description: 'should set "select-all" checkbox to checked if all rows are selected',
                test: async () => {
                  const el = await this.element(this.component);
                  el.select = 'multiple';
                  el.rows = el.rows.map(x => ({ ...x, selected: true }));
                  await elementUpdated(el);

                  const selectAll = el.shadowRoot?.querySelector('.data-grid__select-all') as Checkbox;

                  expect(el.selectAll).to.be.true;
                  expect(selectAll.checked).to.be.true;
                  expect(selectAll.indeterminate).to.not.be.true;

                  el.rows = el.rows.map(x => ({ ...x, selected: false }));
                  await elementUpdated(el);

                  expect(el.selectAll).to.be.false;
                  expect(selectAll.checked).to.be.false;
                  expect(selectAll.indeterminate).to.not.be.true;
                },
              },
              disableSelectAllCheckbox: {
                description: 'should disable "select all" checkbox when no rows are set',
                test: async () => {
                  const el = await this.element(this.component);
                  el.select = 'multiple';
                  el.rows = [];
                  await elementUpdated(el);
                  const selectAllCheckbox = el.shadowRoot?.querySelector('.data-grid__select-all') as Checkbox;

                  expect(selectAllCheckbox.disabled).to.be.true;
                },
              },
              selectAllChange: {
                description: 'should return all rows selected when `select all` checkbox is checked',
                test: async () => {
                  const el = await this.element(this.component);
                  el.select = 'multiple';
                  await elementUpdated(el);
                  const allHandler = sinon.spy();
                  const rowHandler = sinon.spy();
                  el.addEventListener('select-all-change', allHandler);
                  el.addEventListener('row-select-change', rowHandler);
                  await elementUpdated(el);

                  const selectAll = el.shadowRoot?.querySelector('.data-grid__select-all') as HTMLElement;
                  await elementUpdated(el);
                  selectAll.click();
                  await elementUpdated(el);

                  expect(el.selectedRows.length).to.equal(el.rows.length);
                  expect(allHandler).to.have.been.calledOnce;
                  expect(rowHandler).to.have.been.callCount(0);
                },
              },
              selectAllChecked: {
                description: 'should update the state of select-all button to checked if all rows are selected',
                test: async () => {
                  const el = await this.element(this.component);
                  el.select = 'multiple';
                  await elementUpdated(el);

                  const selectAll = el.shadowRoot?.querySelector('.data-grid__select-all') as Checkbox;
                  await elementUpdated(el);
                  selectAll.click();
                  expect(selectAll.checked).to.be.true;
                  expect(selectAll.indeterminate).to.be.false;
                },
              },
              selectAllCheckedDisabled: {
                description:
                  'should set "select-all" checkbox to checked if clicked when there are disabled rows, and unchecked when clicked again',
                test: async () => {
                  const el = await this.elementWithDisabled(this.component);
                  el.select = 'multiple';
                  await elementUpdated(el);

                  const selectAll = el.shadowRoot?.querySelector('.data-grid__select-all') as Checkbox;
                  selectAll.click();
                  await elementUpdated(el);

                  expect(selectAll.checked).to.be.true;
                  expect(selectAll.indeterminate).to.be.false;

                  selectAll.click();
                  await elementUpdated(el);
                  await elementUpdated(selectAll);

                  expect(selectAll.checked).to.be.false;
                  expect(selectAll.indeterminate).to.be.false;
                },
              },
              selectAllDisabled: {
                description: 'should not set "select-all" checkbox to checked if all rows are disabled',
                test: async () => {
                  const el = await this.elementWithDisabled(this.component);
                  el.select = 'multiple';
                  el.rows = el.rows.map(x => ({ ...x, disabled: true }));
                  await elementUpdated(el);

                  const selectAll = el.shadowRoot?.querySelector('.data-grid__select-all') as Checkbox;
                  selectAll.click();
                  await elementUpdated(el);

                  expect(el.selectAll).to.be.false;
                  expect(selectAll.checked).to.be.false;
                  expect(selectAll.indeterminate).to.be.false;
                },
              },
              selectAllIndeterminate: {
                description:
                  'should change the state of select-all button to intermediate by setting the selectAllIndeterminate property',
                test: async () => {
                  const el = await this.element(this.component);
                  await elementUpdated(el);
                  el.select = 'multiple';
                  el.selectAllIndeterminate = true;
                  await elementUpdated(el);

                  const selectAll = el.shadowRoot?.querySelector('.data-grid__select-all') as Checkbox;
                  await selectAll.updateComplete;
                  await elementUpdated(el);

                  expect(selectAll.indeterminate).to.be.true;
                },
              },
              selectDisabledRows: {
                description: 'should not select disabled rows when `select all` checkbox is checked',
                test: async () => {
                  const el = await this.elementWithDisabled(this.component);
                  el.select = 'multiple';
                  await elementUpdated(el);

                  const selectAll = el.shadowRoot?.querySelector('.data-grid__select-all') as HTMLElement;
                  await elementUpdated(el);

                  selectAll.click();
                  await elementUpdated(el);

                  expect(el.selectedRows.length).to.equal(el.rows.length / 2);
                },
              },
              selectRowCheckbox: {
                description: 'should select row when checkbox is clicked',
                test: async () => {
                  const el = await this.element(this.component);
                  el.select = 'multiple';
                  await elementUpdated(el);

                  const checkbox = el.shadowRoot?.querySelector('.data-grid__select-row') as HTMLElement;

                  checkbox.click();
                  await elementUpdated(el);

                  const selectedRows = el.selectedRows.filter(x => !x.parentId); // selected rows minus the children
                  expect(selectedRows).to.deep.equal([el.rows[0]]);
                },
              },
              selectRowRadio: {
                description: 'should select row when radio is clicked',
                test: async () => {
                  const el = await this.element(this.component);
                  el.select = 'single';
                  await elementUpdated(el);

                  const radios = el.shadowRoot?.querySelectorAll('.data-grid__select-row');
                  (radios![0] as HTMLElement).click();
                  await elementUpdated(el);

                  expect(el.selectedRows.length).to.equal(1);
                },
              },
            },
          },

          scrolling: {
            description: 'scrolling',
            tests: {
              noScrollTrue: {
                description: 'should not have scrolling on `responsive-table` if `no-scroll` is true',
                test: async () => {
                  const el = await this.element(this.component);
                  el.noScroll = true;
                  await elementUpdated(el);
                  const div = el.shadowRoot!.querySelector('.responsive-table')!;

                  expect(getComputedStyle(div).overflowX).to.equal('visible');
                  expect(getComputedStyle(div).overflowY).to.equal('visible');
                },
              },
              noScrollFalse: {
                description:
                  'should have "auto" overflow for both x and y on `responsive-table` if `no-scroll` is false',
                test: async () => {
                  const el = await this.element(this.component);
                  const div = el.shadowRoot!.querySelector('.responsive-table')!;

                  expect(getComputedStyle(div).overflowX).to.equal('auto');
                  expect(getComputedStyle(div).overflowY).to.equal('auto');
                },
              },
              fixedHeading: {
                description: 'should have a visible heading when scrolling down with `fixed-heading`',
                test: async () => {
                  const demoData = this.getDemoData();
                  const el = await fixture(html` <div style="height: 300px;"></div> `);
                  const dataGrid = document.createElement(project.scope.tagName('data-grid')) as FluentDataGrid;
                  dataGrid.fixedHeading = true;
                  dataGrid.columns = demoData.columns;
                  dataGrid.rows = demoData.rows
                    .map(x => ({ ...x, expanded: true }))
                    .concat(demoData.rows.map(x => ({ ...x, expanded: true })));
                  el.appendChild(dataGrid);
                  await elementUpdated(el);

                  const scrollContainer = dataGrid?.shadowRoot?.querySelector('.data-grid__responsive-table');
                  const header = dataGrid?.shadowRoot?.querySelector('.data-grid__table-header');
                  const firstCell = dataGrid?.shadowRoot?.querySelector('.data-grid__cell');

                  scrollContainer!.scrollTop = 300;
                  await elementUpdated(scrollContainer!);

                  expect(firstCell!.getBoundingClientRect().top).to.be.lessThan(header!.getBoundingClientRect().top);
                },
              },
              fixedHeadingNoScroll: {
                description:
                  'should have a visible heading when scrolling down in a parent scrollable container with `fixed-heading` and `no-scroll`',
                test: async () => {
                  const demoData = this.getDemoData();
                  const el = await fixture(html` <div style="height: 200px; overflow: auto;"></div> `);
                  const dataGrid = document.createElement(project.scope.tagName('data-grid')) as FluentDataGrid;
                  dataGrid.fixedHeading = true;
                  dataGrid.noScroll = true;
                  dataGrid.columns = demoData.columns;
                  dataGrid.rows = demoData.rows
                    .map(x => ({ ...x, expanded: true }))
                    .concat(demoData.rows.map(x => ({ ...x, expanded: true })));
                  el.appendChild(dataGrid);
                  await elementUpdated(el);

                  const topOfContainer = el.getBoundingClientRect().top;
                  await elementUpdated(el);

                  el.scrollTop = 200;
                  await elementUpdated(el);
                  const header = dataGrid.shadowRoot!.querySelector('.data-grid__table-header')!;
                  const firstCell = dataGrid.shadowRoot!.querySelector('.data-grid__cell')!;

                  expect(header.getBoundingClientRect().y).to.be.greaterThanOrEqual(topOfContainer); // first row should be visible
                  expect(firstCell.getBoundingClientRect().y).to.be.lessThan(topOfContainer); // second row should be scrolled out of view
                },
              },
              fixedHeadingFirstColumn: {
                description: 'should have a visible first column when scrolling right with `fixed-column`',
                test: async () => {
                  const el = await this.element(this.component);

                  el.fixedColumn = true;
                  el.style.width = '200px';
                  await elementUpdated(el);

                  const scrollContainer = el.shadowRoot!.querySelector('.responsive-table')!;
                  scrollContainer.scrollBy(200, 0);

                  const firstColumnCell = el.shadowRoot!.querySelector('.data-grid__row-header')!;
                  const secondColumnCell = el.shadowRoot!.querySelector('.data-grid__cell')!;

                  expect(firstColumnCell.getBoundingClientRect().x > 0).to.be.true; // first column should be visible
                  expect(secondColumnCell.getBoundingClientRect().x < 0).to.be.true; // second column should be scrolled out of view
                },
              },
              fixedHeadingFirstColumnNoScroll: {
                description:
                  'should have a visible first column when scrolling right in a parent scrollable container with `fixed-column` and `no-scroll`',
                test: async () => {
                  const demoData = this.getDemoData();
                  const el = await fixture(html` <div style="height: 200px; width: 300px; overflow: auto;"></div> `);
                  const dataGrid = document.createElement(project.scope.tagName('data-grid')) as FluentDataGrid;
                  dataGrid.fixedColumn = true;
                  dataGrid.noScroll = true;
                  dataGrid.columns = demoData.columns;
                  dataGrid.rows = demoData.rows;
                  Reflect.set(dataGrid, 'style', 'min-width: 500px;');
                  el.appendChild(dataGrid);
                  await elementUpdated(el);

                  const firstColumnCell = dataGrid.shadowRoot!.querySelector('.data-grid__row-header')!;
                  const secondColumnCell = dataGrid.shadowRoot!.querySelector('.data-grid__cell')!;
                  el.scrollLeft = 200;
                  await elementUpdated(el);

                  expect(firstColumnCell.getBoundingClientRect().x > 0).to.be.true; // first column should be visible
                  expect(secondColumnCell.getBoundingClientRect().x < 0).to.be.true; // second column should be scrolled out of view
                },
              },
              loadingSkeleton: {
                description: 'should show skeleton in all content cells when the data grid is loading',
                test: async () => {
                  const el = await this.element(this.component);
                  el.select = 'multiple';
                  el.loading = true;
                  await elementUpdated(el);

                  el.shadowRoot!.querySelector('tbody')!
                    .querySelectorAll('.data-grid__cell-content-wrapper')
                    .forEach(cell => {
                      expect(cell.querySelector('[skeleton]')).to.not.be.null;
                    });
                },
              },
            },
          },

          expandable: {
            description: 'expandable',
            tests: {
              expandButtonClick: {
                description: 'should expand and collapse child rows when the expand button is clicked',
                test: async () => {
                  const el = await this.element(this.component);
                  el.rows[0].expanded = false;
                  el.rows = [...el.rows];
                  await elementUpdated(el);

                  const row1 = el.shadowRoot!.querySelector('#row-1') as HTMLTableRowElement;
                  const row2 = el.shadowRoot!.querySelector('#row-2') as HTMLTableRowElement;
                  const row3 = el.shadowRoot!.querySelector('#row-3') as HTMLTableRowElement;
                  const expandButton = row1.querySelector('.data-grid__expander__button') as HTMLButtonElement;

                  expect(row1.getAttribute('aria-expanded')).to.equal('false');
                  expect(getComputedStyle(row1).display).to.not.equal('none');
                  expect(getComputedStyle(row2).display).to.equal('none');
                  expect(getComputedStyle(row3).display).to.equal('none');

                  setTimeout(async () => expandButton.click());
                  await oneEvent(el, 'after-row-expand');

                  expect(row1.getAttribute('aria-expanded')).to.equal('true');
                  expect(getComputedStyle(row1).display).to.not.equal('none');
                  expect(getComputedStyle(row2).display).to.not.equal('none');
                  expect(getComputedStyle(row3).display).to.not.equal('none');

                  setTimeout(async () => expandButton.click());
                  await oneEvent(el, 'after-row-collapse');

                  expect(row1.getAttribute('aria-expanded')).to.equal('false');
                  expect(getComputedStyle(row1).display).to.not.equal('none');
                  expect(getComputedStyle(row2).display).to.equal('none');
                  expect(getComputedStyle(row3).display).to.equal('none');
                },
              },
              ariaExpanded: {
                description:
                  'should have an attribute aria-expanded matching expanded state on row and expander button',
                test: async () => {
                  const el = await this.element(this.component);
                  const row = el.shadowRoot!.querySelector('#row-3') as HTMLElement;
                  const expandButton = row.querySelector('.data-grid__expander__button') as HTMLElement;

                  expect(row.getAttribute('aria-expanded')).to.equal('false');
                  expect(expandButton.getAttribute('aria-expanded')).to.equal('false');

                  el.rows[2].expanded = true;
                  el.rows = [...el.rows];
                  await elementUpdated(el);

                  expect(row.getAttribute('aria-expanded')).to.equal('true');
                  expect(expandButton.getAttribute('aria-expanded')).to.equal('true');
                },
              },
              ariaExpandedOff: {
                description:
                  'should not have aria-expanded attribute on the row or an expand button if row is not expandable',
                test: async () => {
                  const el = await this.element(this.component);
                  const row = el.shadowRoot!.querySelector(
                    '.data-grid__row:not(.data-grid__row--has-children)'
                  ) as HTMLElement;

                  expect(row.hasAttribute('aria-expanded')).to.be.false;
                  expect(row.querySelector('.data-grid__expander__button')).to.be.null;
                },
              },
              ariaLevel: {
                description: 'should have the correct aria-level on rows',
                test: async () => {
                  const el = await this.element(this.component);
                  const rows = el.shadowRoot!.querySelectorAll('tbody tr') as NodeListOf<HTMLElement>;

                  // expected data
                  // row 0: level 1
                  // - row 1: level 2
                  // - row 2: level 2
                  //   - row 3: level 3
                  // row 4: level 1

                  expect(rows[0].getAttribute('aria-level')).to.equal('1');
                  expect(rows[1].getAttribute('aria-level')).to.equal('2');
                  expect(rows[2].getAttribute('aria-level')).to.equal('2');
                  expect(rows[3].getAttribute('aria-level')).to.equal('3');
                  expect(rows[4].getAttribute('aria-level')).to.equal('1');
                },
              },
              ariaPosinset: {
                description: 'should have the correct aria-posinset on rows',
                test: async () => {
                  const el = await this.element(this.component);
                  const rows = el.shadowRoot!.querySelectorAll('tbody tr') as NodeListOf<HTMLElement>;

                  expect(rows[0].getAttribute('aria-posinset')).to.equal('1');
                  expect(rows[1].getAttribute('aria-posinset')).to.equal('1');
                  expect(rows[2].getAttribute('aria-posinset')).to.equal('2');
                  expect(rows[3].getAttribute('aria-posinset')).to.equal('1');
                  expect(rows[4].getAttribute('aria-posinset')).to.equal('2');
                },
              },
              ariaSetSize: {
                description: 'should have the correct aria-setsize on rows',
                test: async () => {
                  const el = await this.element(this.component);
                  const rows = el.shadowRoot!.querySelectorAll('tbody tr') as NodeListOf<HTMLElement>;

                  expect(rows[0].getAttribute('aria-setsize')).to.equal('2');
                  expect(rows[1].getAttribute('aria-setsize')).to.equal('2');
                  expect(rows[2].getAttribute('aria-setsize')).to.equal('2');
                  expect(rows[3].getAttribute('aria-setsize')).to.equal('1');
                  expect(rows[4].getAttribute('aria-setsize')).to.equal('2');
                },
              },
              expandAllExists: {
                description: 'should have an expand all expander if there are expandable rows',
                test: async () => {
                  const el = await this.element(this.component);
                  expect(el.shadowRoot!.querySelector('thead .data-grid__expander__button')).to.not.be.null;
                },
              },
              expandAllLazy: {
                description: 'should not have an expand all expander if `lazy` is set',
                test: async () => {
                  const el = await this.element(this.component);
                  el.lazy = true;
                  await elementUpdated(el);

                  expect(el.querySelector('thead .data-grid__expander__button')).to.be.null;
                },
              },
              expandAllClick: {
                description: 'should expand all rows when clicking on the expand all expander',
                test: async () => {
                  const el = await this.element(this.component);
                  el.rows[0].expanded = false;
                  el.rows = [...el.rows];
                  await elementUpdated(el);

                  const expandAllButton = el.shadowRoot!.querySelector(
                    'thead .data-grid__expander__button'
                  ) as HTMLButtonElement;
                  const rows = el.shadowRoot!.querySelectorAll('tbody tr') as NodeListOf<HTMLElement>;

                  expect(rows[0].getAttribute('aria-expanded')).to.equal('false');
                  expect(rows[1].getAttribute('aria-expanded')).to.be.null; // non expandable rows shouldn't have the attribute at all
                  expect(rows[2].getAttribute('aria-expanded')).to.equal('false');
                  expect(rows[3].getAttribute('aria-expanded')).to.be.null;
                  expect(rows[4].getAttribute('aria-expanded')).to.be.null;

                  expandAllButton.click();
                  await elementUpdated(el);

                  expect(rows[0].getAttribute('aria-expanded')).to.equal('true');
                  expect(rows[1].getAttribute('aria-expanded')).to.be.null;
                  expect(rows[2].getAttribute('aria-expanded')).to.equal('true');
                  expect(rows[3].getAttribute('aria-expanded')).to.be.null;
                  expect(rows[4].getAttribute('aria-expanded')).to.be.null;
                },
              },
              lazyLoadChildren: {
                description: 'loadChildren',
                test: async () => {
                  const el = await this.element(this.component);
                  const row = el.shadowRoot!.querySelector('#row-1') as HTMLElement;
                  const expandButton = row.querySelector('.data-grid__expander__button') as HTMLButtonElement;

                  el.lazy = true;
                  el.rows[0].expanded = false;
                  el.rows = [...el.rows];
                  el.loadChildren = (parentRow: Row) => {
                    return new Promise(resolve => {
                      // simulate asynchronous loading
                      setTimeout(() => {
                        const children = [
                          {
                            id: `${parentRow.id}-1`,
                            cells: {
                              field1: `Row ${parentRow.id}-1, Column 1`,
                              field2: `Row ${parentRow.id}-1, Column 2`,
                              field3: `Row ${parentRow.id}-1, Column 3`,
                            },
                          },
                          {
                            id: `${parentRow.id}-2`,
                            cells: {
                              field1: `Row ${parentRow.id}-2, Column 1`,
                              field2: `Row ${parentRow.id}-2, Column 2`,
                              field3: `Row ${parentRow.id}-2, Column 3`,
                            },
                          },
                        ];
                        resolve(children);
                      }, 20);
                    });
                  };
                  await elementUpdated(el);

                  expandButton.click();
                  await elementUpdated(el);

                  // children shouldn't exist and row shouldn't visually expand until promise is resolved
                  expect(row.getAttribute('aria-expanded')).to.equal('false');
                  expect(el.rows.find(row => row.id === '1-1')).to.not.exist;
                  expect(el.rows.find(row => row.id === '1-2')).to.not.exist;
                  expect(el.shadowRoot!.querySelector('#row-1-1')).to.not.exist;
                  expect(el.shadowRoot!.querySelector('#row-1-2')).to.not.exist;

                  // wait for the after expand event
                  await oneEvent(el, 'after-row-expand');

                  // now children should be loaded and row should be expanded
                  expect(row.getAttribute('aria-expanded')).to.equal('true');
                  expect(el.rows.find(row => row.id === '1-1')).to.exist;
                  expect(el.rows.find(row => row.id === '1-2')).to.exist;
                  expect(el.shadowRoot!.querySelector('#row-1-1')).to.exist;
                  expect(el.shadowRoot!.querySelector('#row-1-2')).to.exist;
                  expect(getComputedStyle(el.shadowRoot!.querySelector('#row-1-1')!).display).to.not.equal('none');
                  expect(getComputedStyle(el.shadowRoot!.querySelector('#row-1-2')!).display).to.not.equal('none');

                  // old child from demoData shouldn't exist
                  expect(el.shadowRoot!.querySelector('#row-2')).to.not.exist;
                },
              },
              lazyNotFound: {
                description:
                  'should expand a row with a no results found message when `lazy` is set and `loadChildren` returns an empty array',
                test: async () => {
                  const el = await this.element(this.component);
                  const row = el.shadowRoot!.querySelector('#row-1') as HTMLElement;
                  const expandButton = row.querySelector('.data-grid__expander__button') as HTMLButtonElement;

                  el.lazy = true;
                  el.rows[0].expanded = false;
                  el.rows = [...el.rows];
                  await elementUpdated(el);

                  setTimeout(async () => expandButton.click());
                  await oneEvent(el, 'after-row-expand');

                  expect(row.getAttribute('aria-expanded')).to.equal('true');
                  expect(row.nextElementSibling?.textContent?.trim()).to.contain('No results found');
                },
              },
              rowId: {
                description: 'should use the row id to set an HTML id on each row and cell',
                test: async () => {
                  const el = await this.element(this.component);
                  const rows = el.shadowRoot!.querySelectorAll('tbody tr') as NodeListOf<HTMLElement>;

                  expect(rows.length).to.equal(5);

                  rows.forEach((row, index) => {
                    expect(row.id).to.equal(`row-${el.rows[index].id}`);
                    expect(row.querySelector('th')!.id).to.equal(`cell-field1-${el.rows[index].id}`);
                    expect(row.querySelector('td:nth-child(2)')!.id).to.equal(`cell-field2-${el.rows[index].id}`);
                    expect(row.querySelector('td:nth-child(3)')!.id).to.equal(`cell-field3-${el.rows[index].id}`);
                    expect(row.querySelector('td:nth-child(4)')!.id).to.equal(`cell-field4-${el.rows[index].id}`);
                    expect(row.querySelector('td:nth-child(5)')!.id).to.equal(`cell-field5-${el.rows[index].id}`);
                  });
                },
              },
              generatedRowId: {
                description: "should assign a unique id to each row if row id isn't provided",
                test: async () => {
                  const el = await this.element(this.component);
                  el.rows = el.rows.map(row => {
                    // @ts-expect-error - "The operand of a 'delete' operator must be optional."
                    delete row.id;
                    delete row.parentId;
                    return row;
                  });
                  await elementUpdated(el);

                  expect(el.rows[0].id).to.equal('row-0');
                  expect(el.rows[1].id).to.equal('row-1');
                  expect(el.rows[2].id).to.equal('row-2');
                  expect(el.rows[3].id).to.equal('row-3');
                  expect(el.rows[4].id).to.equal('row-4');
                },
              },
              expandOnClick: {
                description: 'should expand row when row is clicked if `expandOnClick` is true',
                test: async () => {
                  const el = await this.element(this.component);
                  el.expandOnClick = true;
                  await elementUpdated(el);

                  const row3 = el.shadowRoot!.querySelector('#row-3') as HTMLTableRowElement;

                  expect(row3.getAttribute('aria-expanded')).to.equal('false');

                  row3.click();
                  await elementUpdated(el);

                  expect(row3.getAttribute('aria-expanded')).to.equal('true');
                },
              },
              expandOnClickPrevented: {
                description:
                  'should not expand row when row is clicked if `event.preventDefault()` is called on `row-invoke` event listener',
                test: async () => {
                  const el = await this.element(this.component);
                  const row3 = el.shadowRoot!.querySelector('#row-3') as HTMLTableRowElement;

                  el.addEventListener('row-invoke', e => e.preventDefault());

                  row3.click();
                  await elementUpdated(el);

                  expect(row3.getAttribute('aria-expanded')).to.equal('false');
                },
              },
              parentSelect: {
                description: 'should select children when parent row is selected',
                test: async () => {
                  const el = await this.element(this.component);
                  el.select = 'multiple';
                  await elementUpdated(el);

                  const row = el.shadowRoot!.querySelector('#row-1') as HTMLElement;
                  const checkbox = row.querySelector('.data-grid__select-row') as HTMLElement;

                  checkbox.click();
                  await elementUpdated(el);

                  expect(el.selectedRows.length).to.equal(4);
                },
              },
              lazyParentSelect: {
                description: 'should set lazy children to selected on expand if parent row is selected',
                test: async () => {
                  const el = await this.element(this.component);
                  el.rows = this.getDemoData().rows.map((row: Row) => ({
                    ...row,
                    hasLazyChildren: true,
                    parentId: undefined,
                  }));
                  el.select = 'multiple';
                  el.lazy = true;
                  el.rows[0].expanded = false;
                  el.rows = [...el.rows];
                  el.loadChildren = (parentRow: Row) => {
                    return new Promise(resolve => {
                      // simulate asynchronous loading
                      setTimeout(() => {
                        const children = [
                          {
                            id: `${parentRow.id}-1`,
                            cells: {
                              field1: `Row ${parentRow.id}-1, Column 1`,
                              field2: `Row ${parentRow.id}-1, Column 2`,
                              field3: `Row ${parentRow.id}-1, Column 3`,
                            },
                          },
                          {
                            id: `${parentRow.id}-2`,
                            cells: {
                              field1: `Row ${parentRow.id}-2, Column 1`,
                              field2: `Row ${parentRow.id}-2, Column 2`,
                              field3: `Row ${parentRow.id}-2, Column 3`,
                            },
                          },
                        ];
                        resolve(children);
                      }, 20);
                    });
                  };
                  await elementUpdated(el);

                  const row = el.shadowRoot!.querySelector('#row-1') as HTMLElement;
                  const checkbox = row.querySelector('.data-grid__select-row') as HTMLElement;
                  const expandButton = row.querySelector('.data-grid__expander__button') as HTMLButtonElement;

                  checkbox.click();
                  await elementUpdated(el);

                  setTimeout(async () => expandButton.click());
                  await oneEvent(el, 'after-row-expand');

                  expect(el.selectedRows.length).to.equal(3);
                },
              },
            },
          },

          keyboardFocus: {
            description: 'keyboard focus',
            tests: {
              initialTabindex: {
                description: 'should start with tabindex -1 on all rows and cells and tabindex 0 on table',
                test: async () => {
                  const el = await this.element(this.component);
                  const table = el.shadowRoot!.querySelector('table') as HTMLTableElement;
                  const rows = el.shadowRoot!.querySelectorAll('tr') as NodeListOf<HTMLTableRowElement>;
                  const cells = el.shadowRoot!.querySelectorAll('th,td') as NodeListOf<HTMLTableCellElement>;

                  expect(table.tabIndex).to.equal(0);

                  rows.forEach(row => {
                    expect(row.tabIndex).to.equal(-1);
                  });

                  cells.forEach(cell => {
                    expect(cell.tabIndex).to.equal(-1);
                  });
                },
              },
              focusedRow: {
                description: 'should set tabindex to 0 on focused row',
                test: async () => {
                  const el = await this.element(this.component);
                  const row = el.shadowRoot!.querySelector('tbody tr') as HTMLTableRowElement;

                  expect(row.tabIndex).to.equal(-1);

                  row.focus();
                  await elementUpdated(el);

                  expect(el.shadowRoot?.activeElement).to.equal(row);
                  expect(row.tabIndex).to.equal(0);
                },
              },
              previousRow: {
                description: 'should set tabindex to -1 on previously focused row',
                test: async () => {
                  const el = await this.element(this.component);
                  const row1 = el.shadowRoot!.querySelector('#row-1') as HTMLTableRowElement;
                  const row2 = el.shadowRoot!.querySelector('#row-2') as HTMLTableRowElement;

                  row1.focus();
                  await elementUpdated(el);

                  expect(el.shadowRoot?.activeElement).to.equal(row1);
                  expect(row1.tabIndex).to.equal(0);
                  expect(row2.tabIndex).to.equal(-1);

                  row2.focus();
                  await elementUpdated(el);

                  expect(el.shadowRoot?.activeElement).to.equal(row2);
                  expect(row1.tabIndex).to.equal(-1);
                  expect(row2.tabIndex).to.equal(0);
                },
              },
              tableFocus: {
                description: 'should focus on header row when table is focused',
                test: async () => {
                  const el = await this.element(this.component);
                  const table = el.shadowRoot!.querySelector('table') as HTMLTableElement;
                  const headerRow = el.shadowRoot!.querySelector('thead tr') as HTMLTableRowElement;

                  table.focus();
                  await elementUpdated(el);

                  expect(el.shadowRoot?.activeElement).to.equal(headerRow);
                },
              },
              rightArrowRowExpanderFocus: {
                description: 'should focus on expander on Right Arrow if row with expander is focused',
                test: async () => {
                  const el = await this.element(this.component);
                  const row = el.shadowRoot!.querySelector('#row-1') as HTMLTableRowElement;
                  const expander = row.querySelector('.data-grid__expander__button') as HTMLButtonElement;

                  row?.focus();
                  await sendKeys({ press: 'ArrowRight' });
                  await elementUpdated(el);

                  expect(el.shadowRoot?.activeElement).to.equal(expander);
                },
              },
              rightArrowRowFocus: {
                description: 'should focus on first cell in the row on Right Arrow if row without expander is focused',
                test: async () => {
                  const el = await this.element(this.component);
                  const row = el.shadowRoot!.querySelector('#row-5') as HTMLTableRowElement;
                  const cell = row.querySelector('th,td') as HTMLTableCellElement;

                  row?.focus();
                  await sendKeys({ press: 'ArrowRight' });
                  await elementUpdated(el);

                  expect(el.shadowRoot?.activeElement).to.equal(cell);
                },
              },
              rightArrowCellFocus: {
                description:
                  'should move focus one cell to the right on Right Arrow if focus on any cell but the one in the last column',
                test: async () => {
                  const el = await this.element(this.component);

                  const firstCell = el.shadowRoot!.querySelector('tbody tr > *') as HTMLTableCellElement;
                  const secondCell = el.shadowRoot!.querySelector('tbody tr > *:nth-child(2)') as HTMLTableCellElement;
                  const thirdCell = el.shadowRoot!.querySelector('tbody tr > *:nth-child(3)') as HTMLTableCellElement;
                  const fourthCell = el.shadowRoot!.querySelector('tbody tr > *:nth-child(4)') as HTMLTableCellElement;
                  const fifthCell = el.shadowRoot!.querySelector('tbody tr > *:nth-child(5)') as HTMLTableCellElement;

                  firstCell?.focus();
                  await sendKeys({ press: 'ArrowRight' });
                  expect(el.shadowRoot?.activeElement).to.equal(secondCell);

                  await sendKeys({ press: 'ArrowRight' });
                  expect(el.shadowRoot?.activeElement).to.equal(thirdCell);

                  await sendKeys({ press: 'ArrowRight' });
                  expect(el.shadowRoot?.activeElement).to.equal(fourthCell);

                  await sendKeys({ press: 'ArrowRight' });
                  expect(el.shadowRoot?.activeElement).to.equal(fifthCell);

                  // focus should not move past the last cell
                  await sendKeys({ press: 'ArrowRight' });
                  expect(el.shadowRoot?.activeElement).to.equal(fifthCell);
                },
              },
              rightArrowExpanderFocus: {
                description: 'should move focus to first cell on Right Arrow if focus is on expander',
                test: async () => {
                  const el = await this.element(this.component);
                  const row = el.shadowRoot!.querySelector('#row-1') as HTMLTableRowElement;
                  const cell = el.shadowRoot!.querySelector('#cell-field1-1') as HTMLTableCellElement;
                  const expander = row.querySelector('.data-grid__expander__button') as HTMLButtonElement;

                  expander?.focus();
                  await sendKeys({ press: 'ArrowRight' });

                  expect(el.shadowRoot?.activeElement).to.equal(cell);
                },
              },
              leftArrowChildFocus: {
                description: 'should focus on parent row on Left Arrow if child row is focused',
                test: async () => {
                  const el = await this.element(this.component);

                  // expanded first row
                  const parentRow = el.shadowRoot!.querySelector('#row-1') as HTMLTableRowElement;
                  expect(parentRow).to.have.attribute('aria-expanded', 'true');

                  // child row that also has children but is collapsed
                  const childRow = el.shadowRoot!.querySelector('#row-3') as HTMLTableRowElement;
                  expect(childRow).to.have.attribute('aria-expanded', 'false');

                  childRow?.focus();
                  await sendKeys({ press: 'ArrowLeft' });
                  await elementUpdated(el);

                  expect(el.shadowRoot?.activeElement).to.equal(parentRow);
                  expect(childRow).to.have.attribute('aria-expanded', 'false'); // child row should still be collapsed
                },
              },
              leftArrowFirstCell: {
                description:
                  'should focus on the row on Left Arrow if cell in first column is focused and there is no expander',
                test: async () => {
                  const el = await this.element(this.component);

                  // first visible row without expander
                  const row = el.shadowRoot!.querySelector(
                    'tbody tr:not(.data-grid__row--hidden):not(.data-grid__row--has-children)'
                  ) as HTMLTableRowElement;
                  const firstCell = row.querySelector('td,th') as HTMLTableCellElement;

                  firstCell?.focus();
                  await sendKeys({ press: 'ArrowLeft' });

                  expect(el.shadowRoot?.activeElement).to.equal(row);
                },
              },
              leftArrowFirstCellExpander: {
                description:
                  'should focus on expander on Left Arrow if cell in first column is focused and there is an expander',
                test: async () => {
                  const el = await this.element(this.component);
                  const row = el.shadowRoot!.querySelector('#row-1') as HTMLTableRowElement;
                  const firstCell = row.querySelector('td,th') as HTMLTableCellElement;
                  const expander = row.querySelector('.data-grid__expander__button') as HTMLButtonElement;

                  firstCell?.focus();
                  await sendKeys({ press: 'ArrowLeft' });

                  expect(el.shadowRoot?.activeElement).to.equal(expander);
                },
              },
              leftArrowExpander: {
                description: 'should focus on the row on Left Arrow if expander is focused',
                test: async () => {
                  const el = await this.element(this.component);

                  // first visible row with expander
                  const row = el.shadowRoot!.querySelector(
                    'tbody tr.data-grid__row--has-children:not(.data-grid__row--hidden)'
                  ) as HTMLTableRowElement;
                  const expanderButton = row.querySelector('tbody .data-grid__expander__button') as HTMLButtonElement;

                  expanderButton?.focus();
                  await sendKeys({ press: 'ArrowLeft' });

                  expect(el.shadowRoot?.activeElement).to.equal(row);
                },
              },
              leftArrowCellFocus: {
                description:
                  'should move focus one cell to the left on Left Arrow if focus on any cell but the one in the first column',
                test: async () => {
                  const el = await this.element(this.component);

                  // when going all the way to the left, focus will go to the expand button
                  const expanderButton = el.shadowRoot!.querySelector(
                    'tbody .data-grid__expander__button'
                  ) as HTMLButtonElement;
                  const firstCell = el.shadowRoot!.querySelector('tbody tr > *') as HTMLTableCellElement;
                  const secondCell = el.shadowRoot!.querySelector('tbody tr > *:nth-child(2)') as HTMLTableCellElement;
                  const thirdCell = el.shadowRoot!.querySelector('tbody tr > *:nth-child(3)') as HTMLTableCellElement;
                  const fourthCell = el.shadowRoot!.querySelector('tbody tr > *:nth-child(4)') as HTMLTableCellElement;
                  const fifthCell = el.shadowRoot!.querySelector('tbody tr > *:nth-child(5)') as HTMLTableCellElement;

                  fifthCell?.focus();
                  await sendKeys({ press: 'ArrowLeft' });
                  expect(el.shadowRoot?.activeElement).to.equal(fourthCell);

                  await sendKeys({ press: 'ArrowLeft' });
                  expect(el.shadowRoot?.activeElement).to.equal(thirdCell);

                  await sendKeys({ press: 'ArrowLeft' });
                  expect(el.shadowRoot?.activeElement).to.equal(secondCell);

                  await sendKeys({ press: 'ArrowLeft' });
                  expect(el.shadowRoot?.activeElement).to.equal(firstCell);

                  await sendKeys({ press: 'ArrowLeft' });
                  expect(el.shadowRoot?.activeElement).to.equal(expanderButton);
                },
              },
              downArrowRowFocus: {
                description: 'should move focus one row down on Down Arrow if row is focused',
                test: async () => {
                  const el = await this.element(this.component);
                  const visibleRows = el.shadowRoot!.querySelectorAll(
                    'tr:not(.data-grid__row--hidden)'
                  ) as NodeListOf<HTMLTableRowElement>;

                  visibleRows[0]?.focus();
                  await sendKeys({ press: 'ArrowDown' });

                  expect(el.shadowRoot?.activeElement).to.equal(visibleRows[1]);
                },
              },
              downArrowCellFocus: {
                description: 'should move focus one cell down on Down Arrow if cell is focused',
                test: async () => {
                  const el = await this.element(this.component);
                  const visibleRows = el.shadowRoot!.querySelectorAll(
                    'tr:not(.data-grid__row--hidden)'
                  ) as NodeListOf<HTMLTableRowElement>;

                  const firstRowCell = visibleRows[0].querySelector('th,td') as HTMLTableCellElement;
                  const secondRowCell = visibleRows[1].querySelector('th,td') as HTMLTableCellElement;
                  const thirdRowCell = visibleRows[2].querySelector('th,td') as HTMLTableCellElement;
                  const fourthRowCell = visibleRows[3].querySelector('th,td') as HTMLTableCellElement;
                  const fifthRowCell = visibleRows[4].querySelector('th,td') as HTMLTableCellElement;

                  firstRowCell?.focus();

                  await sendKeys({ press: 'ArrowDown' });
                  expect(el.shadowRoot?.activeElement).to.equal(secondRowCell);

                  await sendKeys({ press: 'ArrowDown' });
                  expect(el.shadowRoot?.activeElement).to.equal(thirdRowCell);

                  await sendKeys({ press: 'ArrowDown' });
                  expect(el.shadowRoot?.activeElement).to.equal(fourthRowCell);

                  await sendKeys({ press: 'ArrowDown' });
                  expect(el.shadowRoot?.activeElement).to.equal(fifthRowCell);

                  // focus should stay put if on last row
                  await sendKeys({ press: 'ArrowDown' });
                  expect(el.shadowRoot?.activeElement).to.equal(fifthRowCell);
                },
              },
              downArrowLastRow: {
                description: 'should not move focus on Down Arrow if last row is focused',
                test: async () => {
                  const el = await this.element(this.component);
                  const visibleRows = el.shadowRoot!.querySelectorAll(
                    'tr:not(.data-grid__row--hidden)'
                  ) as NodeListOf<HTMLTableRowElement>;
                  const lastRow = visibleRows[visibleRows.length - 1];

                  lastRow?.focus();
                  await sendKeys({ press: 'ArrowDown' });

                  expect(el.shadowRoot?.activeElement).to.equal(lastRow);
                },
              },
              downArrowExpanderFocus: {
                description:
                  'should move focus to expander in below row on Down Arrow if expander is focused, or if no expander in below row, focus on the row itself',
                test: async () => {
                  const el = await this.element(this.component);

                  // all visible rows, including header row
                  const visibleRows = el.shadowRoot!.querySelectorAll(
                    'tr:not(.data-grid__row--hidden)'
                  ) as NodeListOf<HTMLTableRowElement>;

                  (visibleRows[0].querySelector('.data-grid__expander__button') as HTMLButtonElement)?.focus();

                  await sendKeys({ press: 'ArrowDown' });
                  expect(el.shadowRoot?.activeElement).to.equal(
                    visibleRows[1].querySelector('.data-grid__expander__button')
                  );

                  await sendKeys({ press: 'ArrowDown' });
                  // this row has no expander, so focus on row
                  expect(el.shadowRoot?.activeElement).to.equal(visibleRows[2]);

                  await sendKeys({ press: 'ArrowDown' });
                  expect(el.shadowRoot?.activeElement).to.equal(
                    visibleRows[3].querySelector('.data-grid__expander__button')
                  );

                  await sendKeys({ press: 'ArrowDown' });
                  expect(el.shadowRoot?.activeElement).to.equal(visibleRows[4]);
                },
              },
              upArrowRowFocus: {
                description: 'should move focus one row up on Up Arrow if row is focused',
                test: async () => {
                  const el = await this.element(this.component);

                  const visibleRows = el.shadowRoot!.querySelectorAll(
                    'tr:not(.data-grid__row--hidden)'
                  ) as NodeListOf<HTMLTableRowElement>;

                  visibleRows[1]?.focus();
                  await sendKeys({ press: 'ArrowUp' });

                  expect(el.shadowRoot?.activeElement).to.equal(visibleRows[0]);
                },
              },
              upArrowCellFocus: {
                description: 'should move focus one cell up on Up Arrow if cell is focused',
                test: async () => {
                  const el = await this.element(this.component);

                  const visibleRows = el.shadowRoot!.querySelectorAll(
                    'tr:not(.data-grid__row--hidden)'
                  ) as NodeListOf<HTMLTableRowElement>;

                  // first row has sort button in it, focus is on that instead of the cell itself
                  const firstRowCellContent = visibleRows[0].querySelector('th .data-grid__sort') as HTMLButtonElement;
                  const secondRowCell = visibleRows[1].querySelector('th,td') as HTMLTableCellElement;
                  const thirdRowCell = visibleRows[2].querySelector('th,td') as HTMLTableCellElement;
                  const fourthRowCell = visibleRows[3].querySelector('th,td') as HTMLTableCellElement;

                  fourthRowCell?.focus();

                  await sendKeys({ press: 'ArrowUp' });
                  expect(el.shadowRoot?.activeElement).to.equal(thirdRowCell);

                  await sendKeys({ press: 'ArrowUp' });
                  expect(el.shadowRoot?.activeElement).to.equal(secondRowCell);

                  await sendKeys({ press: 'ArrowUp' });
                  expect(el.shadowRoot?.activeElement).to.equal(firstRowCellContent);

                  // focus should stay put if on first row
                  await sendKeys({ press: 'ArrowUp' });
                  expect(el.shadowRoot?.activeElement).to.equal(firstRowCellContent);
                },
              },
              upArrowFirstRow: {
                description: 'should not move focus on Up Arrow if first row is focused',
                test: async () => {
                  const el = await this.element(this.component);
                  const firstRow = el.shadowRoot!.querySelector(
                    'tr:not(.data-grid__row--hidden)'
                  ) as HTMLTableRowElement;

                  firstRow?.focus();
                  await sendKeys({ press: 'ArrowUp' });

                  expect(el.shadowRoot?.activeElement).to.equal(firstRow);
                },
              },
              upArrowExpanderFocus: {
                description:
                  'should move focus on in expander in above row on Up Arrow if expander is focused, or if no expander, focus on the row itself',
                test: async () => {
                  const el = await this.element(this.component);

                  // all visible rows, including header row
                  const visibleRows = el.shadowRoot!.querySelectorAll(
                    'tr:not(.data-grid__row--hidden)'
                  ) as NodeListOf<HTMLTableRowElement>;

                  (visibleRows[3].querySelector('.data-grid__expander__button') as HTMLButtonElement)?.focus();

                  await sendKeys({ press: 'ArrowUp' });
                  expect(el.shadowRoot?.activeElement).to.equal(visibleRows[2]);

                  await sendKeys({ press: 'ArrowUp' });
                  expect(el.shadowRoot?.activeElement).to.equal(
                    visibleRows[1].querySelector('.data-grid__expander__button')
                  );

                  await sendKeys({ press: 'ArrowUp' });
                  expect(el.shadowRoot?.activeElement).to.equal(
                    visibleRows[0].querySelector('.data-grid__expander__button')
                  );
                },
              },
              homeRowFocus: {
                description: 'should move focus to the first row on Home if row is focused',
                test: async () => {
                  const el = await this.element(this.component);
                  const visibleRows = el.shadowRoot!.querySelectorAll(
                    'tr:not(.data-grid__row--hidden)'
                  ) as NodeListOf<HTMLTableRowElement>;

                  visibleRows[1].focus();
                  await sendKeys({ press: 'Home' });

                  expect(el.shadowRoot?.activeElement).to.equal(visibleRows[0]);
                },
              },
              ctrlHomeRowFocus: {
                description: 'should move focus to the first row on Control + Home if row is focused',
                test: async () => {
                  const el = await this.element(this.component);
                  const visibleRows = el.shadowRoot!.querySelectorAll(
                    'tr:not(.data-grid__row--hidden)'
                  ) as NodeListOf<HTMLTableRowElement>;

                  visibleRows[2]?.focus();
                  await sendKeys({ press: 'Control+Home' });

                  expect(el.shadowRoot?.activeElement).to.equal(visibleRows[0]);
                },
              },
              homeCellFocus: {
                description: 'should move focus to the first cell in the row on Home if cell is focused',
                test: async () => {
                  const el = await this.element(this.component);

                  const visibleRows = el.shadowRoot!.querySelectorAll(
                    'tr:not(.data-grid__row--hidden)'
                  ) as NodeListOf<HTMLTableRowElement>;

                  const firstCellContent = visibleRows[2].querySelector('tbody th, tbody td') as HTMLTableCellElement;
                  const secondCell = visibleRows[2].querySelector('tbody th, tbody td') as HTMLTableCellElement;

                  secondCell.focus();
                  await sendKeys({ press: 'Home' });

                  expect(el.shadowRoot?.activeElement).to.equal(firstCellContent);
                },
              },
              endRowFocus: {
                description: 'should move focus to the last row on End if row is focused',
                test: async () => {
                  const el = await this.element(this.component);

                  const visibleRows = el.shadowRoot!.querySelectorAll(
                    'tr:not(.data-grid__row--hidden)'
                  ) as NodeListOf<HTMLTableRowElement>;
                  const lastRow = visibleRows[visibleRows.length - 1];

                  visibleRows[0]?.focus();
                  await sendKeys({ press: 'End' });

                  expect(el.shadowRoot?.activeElement).to.equal(lastRow);
                },
              },
              ctrlEndRowFocus: {
                description: 'should move focus to the last row on Control + End if row is focused',
                test: async () => {
                  const el = await this.element(this.component);

                  const visibleRows = el.shadowRoot!.querySelectorAll(
                    'tr:not(.data-grid__row--hidden)'
                  ) as NodeListOf<HTMLTableRowElement>;
                  const lastRow = visibleRows[visibleRows.length - 1];

                  visibleRows[0]?.focus();
                  await sendKeys({ press: 'Control+End' });

                  expect(el.shadowRoot?.activeElement).to.equal(lastRow);
                },
              },
              endCellFocus: {
                description: 'should move focus to the last cell in the row on End if cell is focused',
                test: async () => {
                  const el = await this.element(this.component);
                  const cells = el.shadowRoot!.querySelectorAll(
                    '#row-1 th, #row-1 td'
                  ) as NodeListOf<HTMLTableCellElement>;

                  cells[1].focus();
                  await sendKeys({ press: 'End' });

                  expect(el.shadowRoot?.activeElement).to.equal(cells[4]);
                },
              },
              ctrlHomeCellFocus: {
                description:
                  'should move focus to the cell in the first row in the same column as the cell that has focus on Control + Home if cell is focused',
                test: async () => {
                  const el = await this.element(this.component);
                  // headerCells cells have sort button in them that will get focus as the cell
                  const headerCells = el.shadowRoot!.querySelectorAll(
                    '.data-grid__sort'
                  ) as NodeListOf<HTMLTableCellElement>;
                  const row3Cells = el.shadowRoot!.querySelectorAll(
                    '#row-3 th, #row-3 td'
                  ) as NodeListOf<HTMLTableCellElement>;

                  // should be 5 columns
                  expect(headerCells.length).to.equal(5);

                  row3Cells[2].focus();
                  await sendKeys({ press: 'Control+Home' });
                  expect(el.shadowRoot?.activeElement).to.equal(headerCells[2]);

                  row3Cells[0].focus();
                  await sendKeys({ press: 'Control+Home' });
                  expect(el.shadowRoot?.activeElement).to.equal(headerCells[0]);
                },
              },
              ctrlEndCellFocus: {
                description:
                  'should move focus to the cell in the last row in the same column as the cell that has focus on Control + End if cell is focused',
                test: async () => {
                  const el = await this.element(this.component);
                  const row3Cells = el.shadowRoot!.querySelectorAll(
                    '#row-3 th, #row-3 td'
                  ) as NodeListOf<HTMLTableCellElement>;
                  const row5Cells = el.shadowRoot!.querySelectorAll(
                    '#row-5 th, #row-5 td'
                  ) as NodeListOf<HTMLTableCellElement>;

                  // should be 5 columns
                  expect(row3Cells.length).to.equal(5);

                  row3Cells[3].focus();
                  await sendKeys({ press: 'Control+End' });
                  expect(el.shadowRoot?.activeElement).to.equal(row5Cells[3]);

                  row3Cells[0].focus();
                  await sendKeys({ press: 'Control+End' });
                  expect(el.shadowRoot?.activeElement).to.equal(row5Cells[0]);
                },
              },
              enterRowFocus: {
                description: 'should emit `row-invoke` on Enter if row is focused',
                test: async () => {
                  const el = await this.element(this.component);
                  const row = el.shadowRoot!.querySelector(
                    'tbody tr:not(.data-grid__row--hidden)'
                  ) as HTMLTableRowElement;
                  const handler = sinon.spy();

                  el.addEventListener('row-invoke', handler);

                  row.focus();
                  await sendKeys({ press: 'Enter' });
                  await elementUpdated(el);

                  expect(handler).to.have.been.calledOnce;

                  const spyCall = handler.getCall(0);
                  expect(spyCall.args[0].detail).to.deep.equal(el.rows[0]);
                },
              },
              enterSingleSelect: {
                description:
                  'should select row on Enter if `selectOnClick` is true, row is focused and `select` is "single"',
                test: async () => {
                  const el = await this.element(this.component);
                  el.select = 'single';
                  el.selectOnClick = true;
                  await elementUpdated(el);

                  const row = el.shadowRoot!.querySelector(
                    'tbody tr:not(.data-grid__row--hidden)'
                  ) as HTMLTableRowElement;

                  row.focus();
                  await sendKeys({ press: 'Enter' });
                  await elementUpdated(el);

                  const selectedRows = el.selectedRows.filter(x => !x.parentId); // selected rows minus the children
                  expect(selectedRows).to.deep.equal([el.rows[0]]);
                },
              },
              enterMultipleSelect: {
                description:
                  'should select row on Enter if `selectOnClick` is true, row is focused and `select` is "multiple"',
                test: async () => {
                  const el = await this.element(this.component);
                  el.select = 'multiple';
                  el.selectOnClick = true;
                  await elementUpdated(el);

                  const row = el.shadowRoot!.querySelector(
                    'tbody tr:not(.data-grid__row--hidden)'
                  ) as HTMLTableRowElement;

                  row.focus();
                  await sendKeys({ press: 'Enter' });
                  await elementUpdated(el);

                  const selectedRows = el.selectedRows.filter(x => !x.parentId); // selected rows minus the children
                  expect(selectedRows).to.deep.equal([el.rows[0]]);
                },
              },
              enterNoSelectOnClick: {
                description: 'should not select row on Enter when `selectOnClick` is false',
                test: async () => {
                  const el = await this.element(this.component);
                  el.select = 'multiple';
                  await elementUpdated(el);

                  const row = el.shadowRoot!.querySelector(
                    'tbody tr:not(.data-grid__row--hidden)'
                  ) as HTMLTableRowElement;

                  row.focus();
                  await sendKeys({ press: 'Enter' });
                  await elementUpdated(el);

                  expect(el.selectedRows).to.be.empty;
                },
              },
              shiftSpaceRowFocus: {
                description: 'should toggle selection on Shift + Space if row is focused',
                test: async () => {
                  const el = await this.element(this.component);
                  el.select = 'multiple';
                  await elementUpdated(el);

                  const row = el.shadowRoot!.querySelector(
                    'tbody tr:not(.data-grid__row--hidden)'
                  ) as HTMLTableRowElement;

                  row.focus();
                  await sendKeys({ press: 'Shift+Space' });
                  await elementUpdated(el);

                  const selectedRows = el.selectedRows.filter(x => !x.parentId); // selected rows minus the children
                  expect(selectedRows).to.deep.equal([el.rows[0]]);

                  await sendKeys({ press: 'Shift+Space' });
                  await elementUpdated(el);

                  expect(el.selectedRows).to.be.empty;
                },
              },
              tableFocusRowMemory: {
                description: 'should remember last focused row and focus on it when table is focused',
                test: async () => {
                  const el = await this.element(this.component);
                  const button = document.createElement('button');
                  const table = el.shadowRoot!.querySelector('table') as HTMLTableElement;
                  const row = el.shadowRoot!.querySelector(
                    'tbody tr:not(.data-grid__row--hidden)'
                  ) as HTMLTableRowElement;

                  el.parentElement?.appendChild(button);

                  row.focus();
                  expect(el.shadowRoot?.activeElement).to.equal(row);

                  button.focus();
                  expect(el.shadowRoot?.activeElement).to.be.null;

                  table.focus();
                  expect(el.shadowRoot?.activeElement).to.equal(row);
                },
              },
              tableFocusCellMemory: {
                description: 'should remember last focused cell and focus on it when table is focused',
                test: async () => {
                  const el = await this.element(this.component);
                  const button = document.createElement('button');
                  const table = el.shadowRoot!.querySelector('table') as HTMLTableElement;
                  const cell = el.shadowRoot!.querySelector(
                    'tbody tr:not(.data-grid__row--hidden) td'
                  ) as HTMLTableCellElement;

                  el.parentElement?.appendChild(button);

                  cell.focus();
                  expect(el.shadowRoot?.activeElement).to.equal(cell);

                  button.focus();
                  expect(el.shadowRoot?.activeElement).to.be.null;

                  table.focus();
                  expect(el.shadowRoot?.activeElement).to.equal(cell);
                },
              },
            },
          },

          keyboardFocusWidgets: {
            description: 'keyboard focus with widgets',
            tests: {
              shadowRootClass: {
                description:
                  'should have .data-grid__widget class on all focusable widgets in the table in the shadow root',
                test: async () => {
                  const el = await this.element(this.component);

                  const focusableItems = ['button', 'input', 'select', 'textarea', 'a[href]', '[focusable]'];

                  const table = el.shadowRoot!.querySelector('table') as HTMLTableElement;
                  const widgets = table.querySelectorAll(focusableItems.join(',')) as NodeListOf<HTMLElement>;

                  expect(widgets.length).to.be.greaterThan(0);

                  widgets.forEach(widget => {
                    expect(widget.classList.contains('data-grid__widget')).to.be.true;
                  });
                },
              },
              initialTabIndex: {
                description: 'should start with tabindex -1 on all widgets in shadow root',
                test: async () => {
                  const el = await this.element(this.component);
                  const widgets = el.shadowRoot!.querySelectorAll('.data-grid__widget') as NodeListOf<HTMLElement>;

                  expect(widgets.length).to.be.greaterThan(0);

                  widgets.forEach(widget => {
                    expect(widget.tabIndex).to.equal(-1);
                  });
                },
              },
              initialTabIndexSlotted: {
                description:
                  'should start with tabindex -1 on all slotted widgets, excluding anything in slots outside of the table',
                test: async () => {
                  const el = await this.elementWithSlottedWidgets(this.component);

                  const exclude = '[slot="pagination"] *, [slot="data-grid-controls"] *';
                  const slottedButtons = [...el.querySelectorAll('[button]')] as HTMLElement[];

                  expect(slottedButtons.length).to.be.greaterThan(0);

                  slottedButtons.forEach(button => {
                    if (!button.matches(exclude)) {
                      expect(button.getAttribute('tabindex')).to.equal('-1');
                    } else {
                      expect(button.getAttribute('tabindex')).to.not.exist;
                    }
                  });
                },
              },
              focusedRow: {
                description:
                  'should set tabindex to 0 on widgets in focused row and set tabindex to -1 on widgets in previously focused row',
                test: async () => {
                  const el = await this.elementWithSlottedWidgets(this.component);
                  const row1 = el.shadowRoot!.querySelector('#row-1') as HTMLTableRowElement;
                  const row2 = el.shadowRoot!.querySelector('#row-2') as HTMLTableRowElement;
                  const row1Widgets = [
                    ...el.querySelectorAll('.test-widget-row-1'),
                    ...el.shadowRoot!.querySelectorAll('#row-1 .data-grid__widget'),
                  ] as HTMLElement[];
                  const row2Widgets = [
                    ...el.querySelectorAll('.test-widget-row-2'),
                    ...el.shadowRoot!.querySelectorAll('#row-2 .data-grid__widget'),
                  ] as HTMLElement[];

                  expect(row1Widgets.length).to.be.greaterThan(0);

                  [...row1Widgets, ...row2Widgets].forEach(widget => {
                    expect(widget.getAttribute('tabindex')).to.equal('-1');
                  });

                  // focus on row 2
                  row2.focus();
                  await elementUpdated(el);

                  row1Widgets.forEach(widget => {
                    expect(widget.getAttribute('tabindex')).to.equal('-1');
                  });

                  row2Widgets.forEach(widget => {
                    // charm widgets get tabindex removed, other types of focusable widgets get tabindex 0
                    widget.matches('[focusable]')
                      ? expect(widget.getAttribute('tabindex')).to.not.exist
                      : expect(widget.getAttribute('tabindex')).to.equal('0');
                  });

                  // move focus to row 1
                  row1.focus();
                  await elementUpdated(el);

                  row1Widgets.forEach(widget => {
                    widget.matches('[focusable]')
                      ? expect(widget.getAttribute('tabindex')).to.not.exist
                      : expect(widget.getAttribute('tabindex')).to.equal('0');
                  });

                  row2Widgets.forEach(widget => {
                    expect(widget.getAttribute('tabindex')).to.equal('-1');
                  });
                },
              },
              focusCellWidget: {
                description: 'should focus on widget if cell is focused and a single widget is in cell',
                test: async () => {
                  const el = await this.elementWithSlottedWidgets(this.component);
                  const cell = el.shadowRoot!.querySelector('#cell-field1-1') as HTMLTableCellElement;
                  const widget = el.querySelector('.test-widget-row-1.test-widget-field1') as HTMLElement;

                  cell.focus();
                  await elementUpdated(el);

                  expect(document.activeElement).to.equal(widget);
                },
              },
              focusCellMultiSelect: {
                description: 'should focus on checkbox if cell is focused in multiple select',
                test: async () => {
                  const el = await this.elementWithSlottedWidgets(this.component);
                  el.select = 'multiple';
                  await elementUpdated(el);

                  const cell = el.shadowRoot!.querySelector('#cell-selection-1') as HTMLTableCellElement;
                  const checkbox = cell.querySelector('[checkbox]') as HTMLElement;

                  cell.focus();
                  await elementUpdated(el);

                  expect(el.shadowRoot!.activeElement).to.equal(checkbox);
                },
              },
              focusCellMultiWidget: {
                description: 'should not focus on widget if cell is focused and more than one widget is in cell',
                test: async () => {
                  const el = await this.elementWithSlottedWidgets(this.component);
                  const cell = el.shadowRoot!.querySelector('#cell-field5-5') as HTMLTableCellElement;

                  cell.focus();
                  await elementUpdated(el);

                  expect(el.shadowRoot!.activeElement).to.equal(cell);
                },
              },
              checkboxArrowDown: {
                description:
                  'should move focus one checkbox up/down on Up/Down Arrow if checkbox is focused (multiple select)',
                test: async () => {
                  const el = await this.element(this.component);
                  el.select = 'multiple';
                  await elementUpdated(el);

                  const checkboxes = el.shadowRoot!.querySelectorAll(
                    'tr:not(.data-grid__row--hidden) .data-grid__selector'
                  ) as NodeListOf<HTMLElement>;

                  expect(checkboxes.length).to.equal(5);

                  checkboxes[0].focus();
                  expect(el.shadowRoot?.activeElement).to.equal(checkboxes[0]);

                  await sendKeys({ press: 'ArrowDown' });
                  expect(el.shadowRoot?.activeElement).to.equal(checkboxes[1]);

                  await sendKeys({ press: 'ArrowDown' });
                  expect(el.shadowRoot?.activeElement).to.equal(checkboxes[2]);

                  await sendKeys({ press: 'ArrowDown' });
                  expect(el.shadowRoot?.activeElement).to.equal(checkboxes[3]);

                  await sendKeys({ press: 'ArrowDown' });
                  expect(el.shadowRoot?.activeElement).to.equal(checkboxes[4]);

                  await sendKeys({ press: 'ArrowUp' });
                  expect(el.shadowRoot?.activeElement).to.equal(checkboxes[3]);

                  await sendKeys({ press: 'ArrowUp' });
                  expect(el.shadowRoot?.activeElement).to.equal(checkboxes[2]);

                  await sendKeys({ press: 'ArrowUp' });
                  expect(el.shadowRoot?.activeElement).to.equal(checkboxes[1]);

                  await sendKeys({ press: 'ArrowUp' });
                  expect(el.shadowRoot?.activeElement).to.equal(checkboxes[0]);
                },
              },
              radioArrowDown: {
                description: 'should move focus one radio up/down on Up/Down Arrow if radio is focused (single select)',
                test: async () => {
                  const el = await this.element(this.component);
                  el.select = 'single';
                  await elementUpdated(el);

                  const radios = el.shadowRoot!.querySelectorAll(
                    'tr:not(.data-grid__row--hidden) .data-grid__selector'
                  ) as NodeListOf<HTMLElement>;

                  expect(radios.length).to.equal(4);

                  radios[0].focus();
                  expect(el.shadowRoot?.activeElement).to.equal(radios[0]);

                  await sendKeys({ press: 'ArrowDown' });
                  expect(el.shadowRoot?.activeElement).to.equal(radios[1]);

                  await sendKeys({ press: 'ArrowDown' });
                  expect(el.shadowRoot?.activeElement).to.equal(radios[2]);

                  await sendKeys({ press: 'ArrowDown' });
                  expect(el.shadowRoot?.activeElement).to.equal(radios[3]);

                  await sendKeys({ press: 'ArrowUp' });
                  expect(el.shadowRoot?.activeElement).to.equal(radios[2]);

                  await sendKeys({ press: 'ArrowUp' });
                  expect(el.shadowRoot?.activeElement).to.equal(radios[1]);

                  await sendKeys({ press: 'ArrowUp' });
                  expect(el.shadowRoot?.activeElement).to.equal(radios[0]);
                },
              },
              headerArrowRight: {
                description: 'should move focus to sort button on Right Arrow if header row is focused',
                test: async () => {
                  const el = await this.element(this.component);
                  el.rows = el.rows.map(row => ({ ...row, parentId: undefined }));

                  const headerRow = el.shadowRoot!.querySelector('thead tr') as HTMLTableRowElement;
                  const sortButton = el.shadowRoot!.querySelector('.data-grid__sort') as HTMLButtonElement;

                  headerRow.focus();
                  await sendKeys({ press: 'ArrowRight' });
                  expect(el.shadowRoot?.activeElement).to.equal(sortButton);
                },
              },
              headerArrowLeft: {
                description:
                  'should move focus to next/previous sort button on Right/Left Arrow if sort button is focused',
                test: async () => {
                  const el = await this.element(this.component);
                  el.rows = el.rows.map(row => ({ ...row, parentId: undefined }));

                  const headerRow = el.shadowRoot!.querySelector('thead tr') as HTMLTableRowElement;
                  const sortButtons = el.shadowRoot!.querySelectorAll(
                    'thead .data-grid__sort'
                  ) as NodeListOf<HTMLButtonElement>;

                  sortButtons[0].focus();

                  await sendKeys({ press: 'ArrowRight' });
                  expect(el.shadowRoot?.activeElement).to.equal(sortButtons[1]);

                  await sendKeys({ press: 'ArrowRight' });
                  expect(el.shadowRoot?.activeElement).to.equal(sortButtons[2]);

                  await sendKeys({ press: 'ArrowRight' });
                  expect(el.shadowRoot?.activeElement).to.equal(sortButtons[3]);

                  await sendKeys({ press: 'ArrowRight' });
                  expect(el.shadowRoot?.activeElement).to.equal(sortButtons[4]);

                  await sendKeys({ press: 'ArrowLeft' });
                  expect(el.shadowRoot?.activeElement).to.equal(sortButtons[3]);

                  await sendKeys({ press: 'ArrowLeft' });
                  expect(el.shadowRoot?.activeElement).to.equal(sortButtons[2]);

                  await sendKeys({ press: 'ArrowLeft' });
                  expect(el.shadowRoot?.activeElement).to.equal(sortButtons[1]);

                  await sendKeys({ press: 'ArrowLeft' });
                  expect(el.shadowRoot?.activeElement).to.equal(sortButtons[0]);

                  await sendKeys({ press: 'ArrowLeft' });
                  expect(el.shadowRoot?.activeElement).to.equal(headerRow);
                },
              },
              enterCellMultiWidget: {
                description:
                  'should move focus to first widget and lock grid navigation if Enter is pushed on a cell with more than one widget, and should focus back on cell and unlock grid navigation if Escape is pushed',
                test: async () => {
                  const el = await this.elementWithSlottedWidgets(this.component);
                  const cell = el.shadowRoot!.querySelector('#cell-field5-5') as HTMLTableCellElement;
                  const widget = el.querySelector('.test-widget-row-5.test-widget-field5') as HTMLElement;

                  cell.focus();
                  await elementUpdated(el);

                  expect(el.shadowRoot?.activeElement).to.equal(cell);
                  // @ts-expect-error 'navigationLocked' is protected
                  expect(el.navigationLocked).to.be.false;

                  await sendKeys({ press: 'Enter' });

                  expect(document.activeElement).to.equal(widget);
                  // @ts-expect-error 'navigationLocked' is protected
                  expect(el.navigationLocked).to.be.true;

                  await sendKeys({ press: 'Escape' });

                  expect(el.shadowRoot?.activeElement).to.equal(cell);
                  // @ts-expect-error 'navigationLocked' is protected
                  expect(el.navigationLocked).to.be.false;
                },
              },
              f2CellMultiWidget: {
                description:
                  'should move focus to first widget and lock grid navigation if F2 is pushed on a cell with more than one widget, and should focus back on cell and unlock grid navigation if F2 is pushed again',
                test: async () => {
                  const el = await this.elementWithSlottedWidgets(this.component);
                  const cell = el.shadowRoot!.querySelector('#cell-field5-5') as HTMLTableCellElement;
                  const widget = el.querySelector('.test-widget-row-5.test-widget-field5') as HTMLElement;

                  cell.focus();
                  await elementUpdated(el);

                  expect(el.shadowRoot?.activeElement).to.equal(cell);
                  // @ts-expect-error 'navigationLocked' is protected
                  expect(el.navigationLocked).to.be.false;

                  await sendKeys({ press: 'F2' });

                  expect(document.activeElement).to.equal(widget);
                  // @ts-expect-error 'navigationLocked' is protected
                  expect(el.navigationLocked).to.be.true;

                  await sendKeys({ press: 'F2' });

                  expect(el.shadowRoot?.activeElement).to.equal(cell);
                  // @ts-expect-error 'navigationLocked' is protected
                  expect(el.navigationLocked).to.be.false;
                },
              },
              enterCellSingleWidget: {
                description: 'should not lock grid navigation if Enter is pushed on a cell that has only one widget',
                test: async () => {
                  const el = await this.elementWithSlottedWidgets(this.component);
                  const cell = el.shadowRoot!.querySelector('#cell-field1-1') as HTMLTableCellElement;

                  cell.focus();
                  await sendKeys({ press: 'Enter' });

                  // @ts-expect-error 'navigationLocked' is protected
                  expect(el.navigationLocked).to.be.false;

                  await sendKeys({ press: 'F2' });

                  // @ts-expect-error 'navigationLocked' is protected
                  expect(el.navigationLocked).to.be.false;
                },
              },
              blurUnlock: {
                description:
                  'should unlock navigation if it was locked but focus was moved to another element outside of the cell',
                test: async () => {
                  const el = await this.elementWithSlottedWidgets(this.component);
                  const cellWithMultipleWidgets = el.shadowRoot!.querySelector(
                    '#cell-field5-5'
                  ) as HTMLTableCellElement;
                  const otherCell = el.shadowRoot!.querySelector('#cell-field1-1') as HTMLTableCellElement;

                  cellWithMultipleWidgets.focus();
                  await sendKeys({ press: 'Enter' });

                  // @ts-expect-error 'navigationLocked' is protected
                  expect(el.navigationLocked).to.be.true;

                  otherCell.focus();

                  // @ts-expect-error 'navigationLocked' is protected
                  expect(el.navigationLocked).to.be.false;
                },
              },
              widgetArrowRight: {
                description:
                  'should move focus between widgets with Arrow Right / Left when focus is on widgets in a cell with more than one widget',
                test: async () => {
                  const el = await this.elementWithSlottedWidgets(this.component);
                  const cell = el.shadowRoot!.querySelector('#cell-field5-5') as HTMLTableCellElement;
                  const widgets = el.querySelectorAll(
                    '.test-widget-row-5.test-widget-field5'
                  ) as NodeListOf<HTMLElement>;

                  cell.focus();

                  // there should be 3 widgets in this cell
                  expect(widgets.length).to.equal(3);

                  await sendKeys({ press: 'Enter' });
                  expect(document.activeElement).to.equal(widgets[0]);

                  await sendKeys({ press: 'ArrowRight' });
                  expect(document.activeElement).to.equal(widgets[1]);

                  await sendKeys({ press: 'ArrowRight' });
                  expect(document.activeElement).to.equal(widgets[2]);

                  // cycles back to first widget
                  await sendKeys({ press: 'ArrowRight' });
                  expect(document.activeElement).to.equal(widgets[0]);

                  // cycles back to last widget
                  await sendKeys({ press: 'ArrowLeft' });
                  expect(document.activeElement).to.equal(widgets[2]);

                  await sendKeys({ press: 'ArrowLeft' });
                  expect(document.activeElement).to.equal(widgets[1]);

                  await sendKeys({ press: 'ArrowLeft' });
                  expect(document.activeElement).to.equal(widgets[0]);
                },
              },
              /** in locked navigation, arrow down does the same thing as arrow right, and arrow up does the same thing as arrow left */
              lockedWidgetArrowDown: {
                description:
                  'should move focus between widgets with Arrow Up / Down when focus is on widgets in a cell with more than one widget',
                test: async () => {
                  const el = await this.elementWithSlottedWidgets(this.component);
                  const cell = el.shadowRoot!.querySelector('#cell-field5-5') as HTMLTableCellElement;
                  const widgets = el.querySelectorAll(
                    '.test-widget-row-5.test-widget-field5'
                  ) as NodeListOf<HTMLElement>;

                  cell.focus();

                  // there should be 3 widgets in this cell
                  expect(widgets.length).to.equal(3);

                  await sendKeys({ press: 'Enter' });
                  expect(document.activeElement).to.equal(widgets[0]);

                  await sendKeys({ press: 'ArrowDown' });
                  expect(document.activeElement).to.equal(widgets[1]);

                  await sendKeys({ press: 'ArrowDown' });
                  expect(document.activeElement).to.equal(widgets[2]);

                  // cycles back to first widget
                  await sendKeys({ press: 'ArrowDown' });
                  expect(document.activeElement).to.equal(widgets[0]);

                  // cycles back to last widget
                  await sendKeys({ press: 'ArrowUp' });
                  expect(document.activeElement).to.equal(widgets[2]);

                  await sendKeys({ press: 'ArrowUp' });
                  expect(document.activeElement).to.equal(widgets[1]);

                  await sendKeys({ press: 'ArrowUp' });
                  expect(document.activeElement).to.equal(widgets[0]);
                },
              },
              lockedWidgetTab: {
                description:
                  'should move focus between widgets with Tab and Shift + Tab after Enter is pushed on a cell with more than one widget',
                test: async () => {
                  const el = await this.elementWithSlottedWidgets(this.component);
                  const cell = el.shadowRoot!.querySelector('#cell-field5-5') as HTMLTableCellElement;
                  const widgets = el.querySelectorAll(
                    '.test-widget-row-5.test-widget-field5'
                  ) as NodeListOf<HTMLElement>;

                  cell.focus();

                  // there should be 3 widgets in this cell
                  expect(widgets.length).to.equal(3);

                  await sendKeys({ press: 'Enter' });
                  expect(document.activeElement).to.equal(widgets[0]);

                  await this.sendTabKey();
                  expect(document.activeElement).to.equal(widgets[1]);

                  await this.sendTabKey();
                  expect(document.activeElement).to.equal(widgets[2]);

                  // cycles back to first widget
                  await this.sendTabKey();
                  expect(document.activeElement).to.equal(widgets[0]);

                  // cycles back to last widget
                  await this.sendShiftTabKey();
                  expect(document.activeElement).to.equal(widgets[2]);

                  await this.sendShiftTabKey();
                  expect(document.activeElement).to.equal(widgets[1]);

                  await this.sendShiftTabKey();
                  expect(document.activeElement).to.equal(widgets[0]);
                },
              },
              /**
               * TODO
               * The following skipped tests are timing out on Azure DevOps in Chromium, works locally
               */
              widgetTabLast: {
                description:
                  'should move focus out of the grid on Tab if focus is on the last interactive element in the row',
                test: async () => {
                  // tab doesn't cause focus change on chromium ado. Works locally
                  if (/chrome/i.test(navigator.userAgent)) return;
                  const el = await this.elementWithSlottedWidgets(this.component);
                  const slottedWidgets = el.querySelectorAll<HTMLElement>('.test-widget-row-1');
                  const buttonInPaginationSlot = el.querySelector<HTMLElement>('[slot="pagination"] [button]');

                  slottedWidgets[slottedWidgets.length - 1].focus();
                  await this.sendTabKey();
                  expect(document.activeElement).to.equal(buttonInPaginationSlot);
                },
              },
              widgetTab: {
                description: 'should move focus to next widget in row on Tab',
                test: async () => {
                  // tab doesn't cause focus change on chromium ado. Works locally
                  if (/chrome/i.test(navigator.userAgent)) return;
                  const el = await this.elementWithSlottedWidgets(this.component);
                  const row = el.shadowRoot!.querySelector('#row-1') as HTMLTableRowElement;
                  const slottedWidgets = el.querySelectorAll('.test-widget-row-1') as NodeListOf<HTMLElement>;
                  const shadowWidgets = row.querySelectorAll('.data-grid__widget') as NodeListOf<HTMLElement>;

                  // the only shadowWidget in row 1 should be the expand button
                  expect(shadowWidgets.length).to.equal(1);

                  row.focus();

                  await this.sendTabKey();
                  expect(el.shadowRoot!.activeElement).to.equal(shadowWidgets[0]);

                  await this.sendTabKey();
                  expect(document.activeElement).to.equal(slottedWidgets[0]);

                  await this.sendTabKey();
                  expect(document.activeElement).to.equal(slottedWidgets[1]);
                },
              },
              widgetShiftTab: {
                description: 'should move focus to previous widget in row on Shift + Tab if widget is focused',
                test: async () => {
                  // tab doesn't cause focus change on chromium ado. Works locally
                  if (/chrome/i.test(navigator.userAgent)) return;
                  const el = await this.elementWithSlottedWidgets(this.component);
                  const row = el.shadowRoot!.querySelector('#row-1') as HTMLTableRowElement;
                  const slottedWidgets = el.querySelectorAll('.test-widget-row-1') as NodeListOf<HTMLElement>;
                  const shadowWidgets = row.querySelectorAll('.data-grid__widget') as NodeListOf<HTMLElement>;

                  slottedWidgets[1].focus();

                  await this.sendShiftTabKey();
                  expect(document.activeElement).to.equal(slottedWidgets[0]);

                  await this.sendShiftTabKey();
                  expect(el.shadowRoot!.activeElement).to.equal(shadowWidgets[shadowWidgets.length - 1]);
                },
              },
              cellShiftTab: {
                description: 'should move focus to previous widget in row on Shift + Tab if cell is focused',
                test: async () => {
                  // tab doesn't cause focus change on chromium ado. Works locally
                  if (/chrome/i.test(navigator.userAgent)) return;
                  const el = await this.elementWithSlottedWidgets(this.component);
                  const row2Cell2 = el.shadowRoot!.querySelector('#cell-field2-2') as HTMLTableCellElement;
                  const row2Cell1Widget = el.querySelectorAll(
                    '.test-widget-row-2.test-widget-field1'
                  ) as NodeListOf<HTMLElement>;

                  row2Cell2.focus();
                  await this.sendShiftTabKey();

                  expect(document.activeElement).to.equal(row2Cell1Widget[0]);
                },
              },
              firstCellShiftTab: {
                description: 'should move focus to expander on Shift + Tab if first cell is focused',
                test: async () => {
                  // tab doesn't cause focus change on chromium ado. Works locally
                  if (/chrome/i.test(navigator.userAgent)) return;
                  const el = await this.element(this.component);
                  const cell = el.shadowRoot!.querySelector('#cell-field1-1') as HTMLTableCellElement;
                  const expander = cell.querySelector('.data-grid__expander__button') as HTMLElement;

                  cell.focus();
                  await this.sendShiftTabKey();

                  expect(el.shadowRoot!.activeElement).to.equal(expander);
                },
              },
              firstWidgetShiftTab: {
                description: 'should move focus to row on Shift + Tab if focus is on the first widget in the row',
                test: async () => {
                  // tab doesn't cause focus change on chromium ado. Works locally
                  if (/chrome/i.test(navigator.userAgent)) return;
                  const el = await this.elementWithSlottedWidgets(this.component);
                  const row = el.shadowRoot!.querySelector('#row-1') as HTMLTableRowElement;
                  const firstWidget = row.querySelector('.data-grid__widget') as HTMLElement;

                  firstWidget.focus();
                  await this.sendShiftTabKey();

                  expect(el.shadowRoot!.activeElement).to.equal(row);
                },
              },
              /**
               * TODO
               * Shift + Tab is getting stuck on popup component in Firefox, this was working core-0.1.0-alpha.29
               */
              rowShiftTab: {
                description: 'should move focus out of the grid on Shift + Tab if row is focused',
                test: async () => {
                  if (/chrome/i.test(navigator.userAgent)) return;
                  const el = await this.elementWithSlottedWidgets(this.component);
                  const row = el.shadowRoot!.querySelector('#row-1') as HTMLTableRowElement;
                  const lastButtonInControlsSlot = el.querySelector(
                    '[slot="data-grid-controls"] [button]:last-child'
                  ) as HTMLElement;

                  row.focus();
                  await this.sendShiftTabKey();

                  console.log(document.activeElement);

                  expect(document.activeElement).to.equal(lastButtonInControlsSlot);
                },
              },
              slottedWidgetTableFocus: {
                description: 'should remember last focused slotted widget and focus on it when table is focused',
                test: async () => {
                  if (/chrome/i.test(navigator.userAgent)) return;
                  const el = await this.elementWithSlottedWidgets(this.component);
                  const button = document.createElement('button');
                  const table = el.shadowRoot!.querySelector('table') as HTMLTableElement;
                  const widget = el.querySelector('.test-widget-row-2') as HTMLTableCellElement;

                  el.parentElement?.appendChild(button);

                  widget.focus();
                  expect(document.activeElement).to.equal(widget);

                  button.focus();
                  expect(document.activeElement).to.equal(button);

                  table.focus();
                  expect(document.activeElement).to.equal(widget);
                },
              },
              shadowWidgetTableFocus: {
                description: 'should remember last focused shadow widget and focus on it when table is focused',
                test: async () => {
                  if (/chrome/i.test(navigator.userAgent)) return;
                  const el = await this.elementWithSlottedWidgets(this.component);
                  const button = document.createElement('button');
                  const table = el.shadowRoot!.querySelector('table') as HTMLTableElement;
                  const widget = el.shadowRoot!.querySelector('.data-grid__widget') as HTMLElement;

                  // put a button outside our data grid
                  el.parentElement?.appendChild(button);

                  widget.focus();
                  expect(el.shadowRoot?.activeElement).to.equal(widget);

                  button.focus();
                  expect(el.shadowRoot?.activeElement).to.be.null;

                  table.focus();
                  expect(el.shadowRoot?.activeElement).to.equal(widget);
                },
              },
            },
          },

          tooltip: {
            description: 'tooltip',
            tests: {
              lineClampTrue: {
                description: 'should have tooltip when `lineClamp` is set',
                test: async () => {
                  const el = await this.element(this.component);
                  el.columns = [
                    ...el.columns.map(column => {
                      if (column.field === 'field3') {
                        return {
                          ...column,
                          display: {
                            width: '300px',
                            lineClamp: 3,
                            hideAt: 450,
                          },
                        };
                      }
                      return column;
                    }),
                  ];
                  await elementUpdated(el);

                  const tooltips = el.shadowRoot!.querySelectorAll('[tooltip]');
                  expect(tooltips.length).to.equal(5);
                  tooltips.forEach((tooltip, index) => {
                    expect(tooltip.getAttribute('anchor')).to.equal(`cell-field3-${index + 1}`);
                  });
                },
              },
              lineClampFalse: {
                description: 'should not have tooltip when `lineClamp` is not set',
                test: async () => {
                  const el = await this.element(this.component);
                  const tooltips = el.shadowRoot!.querySelectorAll('[tooltip]');
                  expect(tooltips.length).to.equal(0);
                },
              },
            },
          },
        },
      },
    });
  }

  /**
   * Returns a sample data object for the data grid.
   */
  public getDemoData() {
    const demoData = Array.from({ length: 5 }, (_x, i) => i + 1); // [1, 2, 3, 4, 5]
    const columns: Column[] = demoData.map(x => {
      return {
        field: `field${x}`,
        content: `Column ${x}`,
        sortable: true,
      };
    });
    const rows: Row[] = demoData.map(id => {
      // give some rows parent ids to create nested rows (2 and 3 are under 1, 4 is under 3)
      const parentId = [2, 3].includes(id) ? 1 : id === 4 ? 3 : undefined;

      // start with the first row expanded
      const expanded = id === 1 ? true : undefined;

      return {
        id: id,
        parentId,
        expanded,
        cells: columns.reduce(
          (cell, column) => {
            cell[column.field] = `Row ${id}, ${column.content}`;
            return cell;
          },
          {} as { [key: string]: string }
        ),
      };
    });

    return {
      columns,
      rows,
    };
  }

  /**
   * Returns a sample data object for the data grid with disabled rows.
   */
  public getDemoDataWithDisabled() {
    const demoData = Array.from({ length: 8 }, (_x, i) => i + 1);
    const columns = demoData.map(x => {
      return {
        field: `field${x}`,
        content: `Column ${x}`,
      };
    });
    const rows = demoData.map(x => {
      const cond = x % 2 == 0;
      const row = {
        id: x,
        cells: columns.reduce(
          (cell, column) => {
            cell[column.field] = `Row ${x}, ${column.content}`;
            return cell;
          },
          {} as { [key: string]: string }
        ),
        disabled: cond,
      };
      return row;
    });

    return {
      columns,
      rows,
    };
  }

  public async element(el: FluentDataGrid) {
    const demoData = this.getDemoData();
    el.columns = demoData.columns;
    el.rows = demoData.rows;
    await elementUpdated(el);
    return el;
  }

  public async elementWithDisabled(el: FluentDataGrid) {
    const demoDataWithDisabled = this.getDemoDataWithDisabled();
    el.columns = demoDataWithDisabled.columns;
    el.rows = demoDataWithDisabled.rows;
    await elementUpdated(el);
    return el;
  }

  public async elementWithSlottedWidgets(el: FluentDataGrid) {
    const demoData = this.getDemoData();

    el.innerHTML = `
      <div slot="data-grid-controls">
        <fui-button>New</fui-button>
        <fui-button>Edit</fui-button>
      </div>

      <fui-pop-over slot="field1-column-header" heading="Field1 callout" fixed-placement>
        <fui-button slot="anchor" class="test-widget-header-row">Info</fui-button>
        <p>Lorem ipsum dolor sit amet.</p>
      </fui-pop-over>
  
      <fui-button class="test-widget-row-1 test-widget-field1" slot="field1-1">Button in Row 1, Column 1</fui-button>
  
      <span slot="field2-1">
        <fui-button class="test-widget-row-1 test-widget-field2">Button in Row 1, Column 2</fui-button>
      </span>
  
      <span slot="field1-2">
        <fui-button class="test-widget-row-2 test-widget-field1">Button in Row 2, Column 1</fui-button>
      </span>
  
      <fui-button class="test-widget-row-4 test-widget-field2" appearance="link" slot="field2-4" href="#">
        Link in Row 4, Column 2
      </fui-button>
  
      <span slot="field3-4">
        <fui-button class="test-widget-row-4 test-widget-field3" appearance="link" href="#"
          >Link in Row 4, Column 3</fui-button
        >
      </span>
  
      <fui-button class="test-widget-row-5 test-widget-field3" appearance="link" slot="field3-5" href="#">
        Link in Row 5, Column 3
      </fui-button>
  
      <span slot="field5-5">
        <fui-button class="test-widget-row-5 test-widget-field5" appearance="link" href="#"
          >Link 1 in Row 5, Column 5</fui-button
        >
        <fui-button class="test-widget-row-5 test-widget-field5" appearance="link" href="#"
          >Link 2 in Row 5, Column 5</fui-button
        >
        <fui-button class="test-widget-row-5 test-widget-field5" appearance="link" href="#"
          >Link 3 in Row 5, Column 5</fui-button
        >
      </span>
  
      <span slot="pagination"><fui-button>Pagination</fui-button></span>
    `;

    el.columns = demoData.columns.map(col => {
      return { ...col, sortable: false };
    });
    el.rows = demoData.rows;

    await elementUpdated(el);

    return el;
  }

  /**
   * Sends "Tab" key, but sends "Alt+Tab" keys if browser is Safari.
   */
  public sendTabKey() {
    if (isSafari()) {
      return sendKeys({ press: 'Alt+Tab' });
    } else {
      return sendKeys({ press: 'Tab' });
    }
  }

  /**
   * Sends "Shift+Tab" keys, but sends "Alt+Tab" keys if browser is Safari.
   */
  public sendShiftTabKey() {
    if (isSafari()) {
      return sendKeys({ press: 'Alt+Shift+Tab' });
    } else {
      return sendKeys({ press: 'Shift+Tab' });
    }
  }
}
