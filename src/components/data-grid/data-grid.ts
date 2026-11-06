// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { html } from 'lit/static-html.js';
import { property, query, queryAll, state } from 'lit/decorators.js';
import { classMap } from 'lit/directives/class-map.js';
import { ifDefined } from 'lit/directives/if-defined.js';
import { when } from 'lit/directives/when.js';
import { repeat } from 'lit/directives/repeat.js';
import { live } from 'lit/directives/live.js';
import CharmElement from '@charm-ux/core/dist/base/charm-element/charm-element.js';
import { keys } from '@charm-ux/core/dist/utilities/key-map.js';
import { TemplateResult } from 'lit';
import Button from '../button/button.js';
import Checkbox from '../checkbox/checkbox.js';
import Icon from '../icon/icon.js';
import Menu from '../menu/menu.js';
import MenuItem from '../menu-item/menu-item.js';
import Radio from '../radio/radio.js';
import Skeleton from '../skeleton/skeleton.js';
import Spinner from '../spinner/spinner.js';
import Tooltip from '../tooltip/tooltip.js';
import styles from './data-grid.styles.js';
import table from './table.styles.js';

export interface Column {
  /** Unique field name for this column. */
  field: string;
  /** Column heading text. */
  content: string;
  /** Controls whether or not the column is sortable. */
  sortable?: boolean;
  /** Column display options. */
  display?: {
    /** Hides column at a specified table width (in pixels). */
    hideAt?: number;
    /** Default width of the column. */
    width?: string;
    /** Minimum width of the column. */
    minWidth?: string;
    /** Maximum width of the column. */
    maxWidth?: string;
    /** Controls the maximum number of lines displayed in a cell. Additional lines will be hidden and will display an ellipsis (...) to indicate there is more content. */
    lineClamp?: number;
    /** Controls whether or not the content wraps to a new line when the columns condense. */
    noWrap?: boolean;
  };
}

export interface Row<CustomData = unknown> {
  /** Unique id for the row. */
  id: string | number;
  /** ID of the parent of this row. */
  parentId?: string | number;
  /** Cell content, keyed with the `field` prop of each Column. */
  cells: Record<string, string>;
  selected?: boolean;
  disabled?: boolean;
  expanded?: boolean;
  /** When using lazy loading, use this to indicate this row has child rows that will be loaded later. */
  hasLazyChildren?: boolean;
  /** Custom data object attached to a row. */
  customData?: CustomData;
}

export interface BulkSelectOption {
  name: string;
  content: string;
}

export interface SortBy {
  sortBy: string;
  isAscending: boolean;
}

export interface CellData {
  field: Column['field'];
  rowId: Row['id'];
}

// used if no id is provided for a row
let uniqueRowId = 0;

/**
 * @tag fui-data-grid
 * @since 0.0.1
 * @status early-release
 * @figma https://www.figma.com/file/UvgzWQM5R18Lrs4VHs2UPd/Partner-Center-extended-toolkit?type=design&node-id=86%3A19261&mode=design&t=FrLbCdXM439ktBGm-1
 *
 * @dependency fui-checkbox
 * @dependency fui-icon
 * @dependency fui-menu
 * @dependency fui-menu-item
 * @dependency fui-radio
 * @dependency fui-skeleton
 * @dependency fui-spinner
 * @dependency fui-tooltip
 *
 * @slot data-grid-controls - This will position the command bar and search controls above the data-grid.
 * @slot pagination - This will position a pagination control below the data-grid.
 * @slot no-records - This is a placeholder for the content displayed when no items are displayed in the data-grid.
 *
 * @event ready - Emitted when the component has completed its initial render.
 * @event {SortBy} sort - Emitted when a sortable column header is clicked.
 * @event {Row} row-select-change - Emitted when selectable row is toggled.
 * @event {boolean} select-all-change - Emitted when "select all" checkbox is toggled.
 * @event {string} bulk-select - Emitted when a bulk-select option is clicked.
 * @event {Row} row-expand - Emitted when a row expands.
 * @event {Row} after-row-expand - Emitted after a row expands and children are loaded.
 * @event {Row} row-collapse - Emitted when a row collapses.
 * @event {Row} after-row-collapse - Emitted after a row collapses.
 * @event {boolean} expand-all-change - Emitted when a expand all toggle is clicked.
 * @event {Row} row-invoke - Emitted when a row is clicked or enter key is pressed on it.
 *
 * @csspart table-head - Allows for custom styles in data grid table heading.
 * @csspart table-body - Allows for custom styles in data grid table body.
 * @csspart no-records - Controls styles for empty records message container.
 **/
export class FluentDataGrid extends CharmElement {
  public static override styles = [...super.styles, table, styles];
  public static override baseName = 'data-grid';

  /** Fixes the table headings to the top of the screen when table is scrolled. */
  @property({ attribute: 'fixed-heading', type: Boolean })
  public fixedHeading: boolean = false;

  /** Fixes the first column to the left of the screen when table is scrolled. */
  @property({ attribute: 'fixed-column', type: Boolean })
  public fixedColumn: boolean = false;

  /** Puts table in a loading state. */
  @property({ type: Boolean })
  public loading: boolean = false;

  /** Shows checkbox or radio control on each row and a "select all" checkbox in header if 'multiple' is selected. */
  @property()
  public select?: 'single' | 'multiple';

  /** Set the "select all" checkbox to indeterminate state. */
  @property({ attribute: 'select-all-indeterminate', type: Boolean, reflect: true })
  public selectAllIndeterminate: boolean = false;

  /** Enables toggling selection when clicking the row. */
  @property({ attribute: 'select-on-click', type: Boolean })
  public selectOnClick: boolean = false;

  /** Enables expanding/collapsing a row when clicking it. */
  @property({ attribute: 'expand-on-click', type: Boolean })
  public expandOnClick: boolean = false;

  /** Field that data is sorted by. */
  @property({ attribute: 'sort-by' })
  public sortBy?: string;

  /** Indicates if field is sorted descending. */
  @property({ attribute: 'sort-descending', type: Boolean })
  public sortDescending: boolean = false;

  /** Used to provide screen readers with a label for the data grid. */
  @property({ reflect: true })
  public label?: string;

  /** Turns off internal scrollbars. Use this if you want to handle overflow scrolling outside of the table. Make sure to handle both vertical and horizontal scrolling. */
  @property({ attribute: 'no-scroll', type: Boolean, reflect: true })
  public noScroll: boolean = false;

  /** Hide the "select all" checkbox. */
  @property({ attribute: 'hide-select-all', type: Boolean })
  public hideSelectAll: boolean = false;

  /** Enable this option to prevent the select options dropdown from being clipped when the component is placed inside a container with `overflow: auto|hidden|scroll`. */
  @property({ type: Boolean, attribute: 'fixed-placement', reflect: true })
  public fixedPlacement = false;

  /** Enables lazy loading behavior. */
  @property({ type: Boolean })
  public lazy: boolean = false;

  /** Used to generate custom selections in a multiselect table */
  @property({ type: Array, attribute: false })
  public bulkSelectOptions: BulkSelectOption[] = [];

  /** Label for the "collapse all rows" button. */
  @property({ attribute: 'collapse-all-rows-label' })
  public collapseAllRowsLabel: string = 'Collapse all rows';

  /** Label for the "collapse row" button. */
  @property({ attribute: 'collapse-row-label' })
  public collapseRowLabel: string = 'Collapse row';

  /** Label for the "expand all rows" button. */
  @property({ attribute: 'expand-all-rows-label' })
  public expandAllRowsLabel: string = 'Expand all rows';

  /** Label for the "expand row" button. */
  @property({ attribute: 'expand-row-label' })
  public expandRowLabel: string = 'Expand row';

  /** Label for the bulk select checkbox. */
  @property({ attribute: 'select-all-label' })
  public selectAllLabel: string = 'Select all';

  /** Label for the row selection checkbox. */
  @property({ attribute: 'select-row-label' })
  public selectRowLabel: string = 'Select row';

  /** Label for the "more options" dropdown. */
  @property({ attribute: 'more-options-label' })
  public moreOptionsLabel: string = 'More Options';

  /** String displayed when no results are found. */
  @property({ attribute: 'no-results-label' })
  public noResultsLabel: string = 'No results found';

  /** Current width of the component for use with responsive column hiding. */
  @state()
  protected componentWidth?: number;

  /** Current count of columns. */
  @state()
  protected columnCount: number = 0;

  /** Current count of rows. */
  @state()
  protected rowCount: number = 0;

  /** True if there are any rows with children or marked "lazy". */
  @state()
  protected isTree: boolean = false;

  /** Current state of the "expand all / collapse all" button. */
  @state()
  protected expandAllExpanded: boolean = false;

  /** ID of the currently focused item. */
  @state()
  protected currentFocusId?: string;

  /** Tab index of the table. */
  @state()
  protected tableTabIndex: 0 | -1 = 0;

  /** Table element. */
  @query('table')
  protected table!: HTMLTableElement;

  /** Table header row. */
  @query('thead tr')
  protected tableHeadRow!: HTMLTableRowElement;

  /** Node list of visible rows. */
  @queryAll('tr:not(.data-grid__row--hidden)')
  protected visibleRows!: NodeListOf<HTMLTableRowElement>;

  /** Bulk select Menu element. */
  @query('.data-grid__bulk-select')
  protected bulkSelectDropdown?: Menu;

  protected _columns: Column[] = [];
  protected _rows: Row[] = [];
  protected _navigationLocked = false;
  protected resizeObserver?: ResizeObserver;
  protected currentFocusItem?: HTMLElement;
  protected currentLockedCell?: HTMLElement;
  protected currentlyFocusingExpanders = false;
  protected cellSelector = 'th,td';
  protected expanderSelector = '.data-grid__expander__button'; // expand chevron button
  protected selectionSelector = '.data-grid__selector'; // selection checkbox or radio
  protected headerRowId = 'column-header';

  public static override get dependencies(): (typeof CharmElement)[] {
    return [Button, Checkbox, Icon, Menu, MenuItem, Radio, Skeleton, Spinner, Tooltip];
  }

  /** Toggles the "select all" checkbox when `select` is set to "multiple". */
  @property({ attribute: 'select-all', type: Boolean, reflect: true })
  public get selectAll(): boolean {
    const enabledRows = this.rows.filter(x => x?.disabled !== true);
    return enabledRows.length > 0 && enabledRows.every(x => x?.selected === true);
  }

  /** The table columns and their configuration. */
  @property({ type: Object, attribute: false })
  public get columns(): Column[] {
    return this._columns;
  }

  /** The table rows and their configuration. */
  @property({ type: Object, attribute: false })
  public get rows(): Row[] {
    return this._rows;
  }

  /** Locks navigation to the current cell. */
  @state()
  protected get navigationLocked() {
    return this._navigationLocked;
  }

  /** Gets all rows that are currently selected. */
  public get selectedRows(): Row[] {
    return this.rows.filter(x => x.selected);
  }

  protected get isMultiSelect() {
    return this.select === 'multiple';
  }

  protected get isSingleSelect() {
    return this.select === 'single';
  }

  /** All widgets in the shadow root and slotted elements. */
  protected get allWidgets() {
    return [...this.shadowWidgets, ...this.slottedWidgets];
  }

  /** Widgets in the shadow root. */
  protected get shadowWidgets() {
    if (!this.shadowRoot) return [];
    return [...this.shadowRoot.querySelectorAll(this.tabbableSelector)] as HTMLElement[];
  }

  /** All widgets in the light dom. */
  protected get slottedWidgets() {
    return [...this.querySelectorAll(this.tabbableSelector)] as HTMLElement[];
  }

  /** Rows with no parent row. */
  protected get rootRows() {
    return this.rows.filter((x: Row) => !x?.parentId);
  }

  /** Selector for tabbable items. */
  protected get tabbableSelector() {
    const select = [
      'button',
      'input',
      'select',
      'textarea',
      'a[href]',
      'audio[controls]',
      'video[controls]',
      'summary',
      '[contenteditable]:not([contenteditable="false"])',
      '[tabindex]:not(table):not(tr):not(td):not(th):not([menu-item])',
      '[focusable]',
      '.focusable',
    ];

    const externalSlots = this.externalSlotNames.map(s => `[slot="${s}"]`);
    const externalSlotChildren = this.externalSlotNames.map(s => `[slot="${s}"] *`);
    const skip = [...externalSlots, ...externalSlotChildren, '[disabled]', '[aria-disabled="true"]', '[hidden]'];

    return select.map(item => item + skip.map(s => `:not(${s})`).join('')).join(',');
  }

  /** Selector for items that use arrow keys. */
  protected get usesArrowKeysSelector() {
    return [
      'input',
      'select',
      'textarea',
      'audio[controls]',
      'video[controls]',
      '[contenteditable]:not([contenteditable="false"])',
      '[uses-arrow-keys]',
      '[uses-arrow-keys] *',
      '.uses-arrow-keys',
      '.uses-arrow-keys *',
    ].join(',');
  }

  /** Slots outside of the `<table>`. */
  protected get externalSlotNames() {
    if (!this.shadowRoot) return [];

    const slots = [...this.shadowRoot.querySelectorAll('slot:not(table *)')] as HTMLSlotElement[];
    const slotNames = slots.map(slot => slot.name);

    return slotNames;
  }

  public set selectAll(value: boolean) {
    if (!this.isMultiSelect) return;
    this.toggleRows(value);
  }

  public set columns(value: Column[]) {
    this._columns = value;
    this.initResizeObserver();
  }

  public set rows(value: Row[]) {
    this._rows = value;

    this.isTree = this.lazy || this.rows.some(x => x?.parentId);

    // total row count, including header row. -1 means the size is unknown.
    this.rowCount = this.lazy ? -1 : this.rows.length + 1;

    // assign unique id to any rows missing id
    this.rows.forEach((row, i, arr) => {
      if (row === undefined) {
        arr[i] = { id: `row-${uniqueRowId++}`, cells: {} };
      } else if (!row.id) {
        row.id = `row-${uniqueRowId++}`;
      }
    });

    if (this.isTree && !this.lazy) {
      this.expandAllExpanded = this.rows.every(x => !this.hasChildren(x) || x.expanded);
    }

    if (this.lazy) {
      this.updateExpandedRows();
    }
  }

  protected set navigationLocked(value: boolean) {
    this._navigationLocked = value;

    this.currentLockedCell =
      this.navigationLocked && this.currentFocusItem ? this.getParentCell(this.currentFocusItem) : undefined;
  }

  /**
   * When lazy loading is on, set this function to return a promise that resolves to an array of child rows for the
   * provided parent row.
   *
   * @example
   * dataGrid.loadChildren = (parentRow, rows) => {
   *  return fetch(`https://api.example.com/rows/${parentRow.id}/children`)
   *   .then(response => response.json())
   *   .then(data => data.rows);
   * }
   */
  @property({ type: Object, attribute: false })
  public loadChildren: (parentRow: Row, currentChildren: Row[]) => Promise<Row[]> = () => Promise.resolve([]);

  public override disconnectedCallback() {
    if (this.resizeObserver) {
      this.resizeObserver.unobserve(this);
      this.resizeObserver.disconnect();
    }

    this.navigationLocked = false;

    super.disconnectedCallback();
  }

  protected getChildRows(row: Row): Row[] {
    return this.rows.filter(x => x?.parentId === row?.id);
  }

  /** HTML ID based on the row ID. HTML ids can't start with numbers, so we prefix them to be safe. */
  protected getHTMLRowId(id: Row['id']) {
    return `row-${id}`;
  }

  /** HTML ID based on the row ID and column name. HTML ids can't start with numbers, so we prefix them to be safe. */
  protected getHTMLCellId(field: Column['field'], rowId: Row['id']) {
    return `cell-${this.getCellSlotName(field, rowId)}`;
  }

  /** Slot name based on the row ID and column name. */
  protected getCellSlotName(field: Column['field'], rowId: Row['id']) {
    return `${field}-${rowId}`;
  }

  /** Get the corresponding dynamic slot name from a cell element. **/
  protected getSlotNameFromCell(cell: HTMLTableCellElement) {
    return cell?.querySelector('slot[name]')?.getAttribute('name');
  }

  /** Get the corresponding Row object from the HTML row element. */
  protected getRowData(el: HTMLTableRowElement) {
    if (!this.isRow(el)) return;

    if (this.isHeaderRow(el)) return { id: this.headerRowId } as Row;

    return this.rows.find(x => this.getHTMLRowId(x.id) === el.id);
  }

  /** Get the field name of the cell from the HTML cell element */
  protected getCellData(el: HTMLTableCellElement): CellData | undefined {
    if (!this.isCell(el)) return;

    const rowId = this.isHeaderCell(el)
      ? this.headerRowId
      : // : this.rows.find(x => this.getHTMLRowId(x.id) === el.parentElement?.id)?.id;
        this.getRowData(this.getParentRow(el))?.id;
    if (!rowId) return;

    const column = this.columns.find(x => this.getHTMLCellId(x.field, rowId) === el.id);
    if (!column) return;

    return {
      field: column.field,
      rowId: rowId,
    };
  }

  /** Get the parent cell if element is a child element or a slotted element. */
  protected getParentCell(el: HTMLElement) {
    return this.getParentElement(el, this.cellSelector) as HTMLTableCellElement;
  }

  /** Get the parent row of a child element or a slotted element. */
  protected getParentRow(el: HTMLElement) {
    return this.getParentElement(el, 'tr') as HTMLTableRowElement;
  }

  /** Get the closest parent element in the shadow root with matching selector of a child element or a slotted element. */
  protected getParentElement(el: HTMLElement, selector: string) {
    if (el.getRootNode() instanceof ShadowRoot) {
      return el.closest(selector) as HTMLElement | null;
    }

    const slotName = el.closest('[data-grid] > [slot]')?.getAttribute('slot');
    const slot = this.shadowRoot?.querySelector(`slot[name="${slotName}"]`);
    return slot?.closest(selector) as HTMLElement | null;
  }

  /** If it's the header row, get the first body row, otherwise get next sibling row. */
  protected getNextRow(rowElement: HTMLTableRowElement): HTMLTableRowElement {
    return this.isHeaderRow(rowElement)
      ? this.visibleRows[1]
      : (this.getVisibleSibling(rowElement, 'next') as HTMLTableRowElement);
  }

  /** Get previous row, or if none get the header row. */
  protected getPreviousRow(rowElement: HTMLTableRowElement): HTMLTableRowElement {
    return (this.getVisibleSibling(rowElement, 'previous') as HTMLTableRowElement) || this.tableHeadRow;
  }

  /** Returns ArrowLeft or ArrowRight based on this.dir */
  protected getHorizontalDirection(key: (typeof keys)['ArrowLeft'] | (typeof keys)['ArrowRight']) {
    return this.dir === 'rtl' ? (key === keys.ArrowLeft ? keys.ArrowRight : keys.ArrowLeft) : key;
  }

  protected isRow(element: HTMLElement) {
    return element?.matches('tr');
  }

  protected isCell(element: HTMLElement) {
    return element?.matches(this.cellSelector);
  }

  protected isHeaderRow(element: HTMLElement) {
    return element?.matches('thead tr');
  }

  protected isHeaderCell(element: HTMLElement) {
    return element?.matches('thead th');
  }

  protected isVisible(element: HTMLElement) {
    return !element.matches('.data-grid__row--hidden') && !element.hidden;
  }

  /** Whether the "select all" checkbox should be indeterminate. */
  protected isIndeterminate() {
    // if consumer is forcing indeterminate state, return true
    if (this.selectAllIndeterminate) return true;

    const enabledRows = this.rows.filter(x => x?.disabled !== true);
    return enabledRows.some(x => x?.selected === true) && enabledRows.some(x => x?.selected !== true);
  }

  /** Checks if an element is slotted in or a child in the shadow root of a specific row. */
  protected isInRow(rowElement: HTMLTableRowElement, widget: HTMLElement) {
    const row = this.getRowData(rowElement);

    const slotNames = row?.id ? this.columns.map(x => this.getCellSlotName(x.field, row.id)) : null;
    const slotSelector = slotNames?.map(x => `[slot="${x}"], [slot="${x}"] *`).join(', ');

    return widget?.matches(`#${rowElement?.id} *${slotSelector ? `, ${slotSelector}` : ''}`);
  }

  /** Checks if an element is slotted in or a child in the shadow root of a specific cell. */
  protected isInCell(cellElement: HTMLTableCellElement, widget: HTMLElement) {
    const slotName = this.getSlotNameFromCell(cellElement);
    const slotSelector = slotName ? `[slot="${slotName}"], [slot="${slotName}"] *` : null;

    return widget?.matches(`#${cellElement?.id} *${slotSelector ? `, ${slotSelector}` : ''}`);
  }

  protected hasChildren(row: Row) {
    return (this.lazy && row?.hasLazyChildren) || this.rows.some(x => x?.parentId === row?.id);
  }

  /** Emits "sort" event when sort button is clicked. */
  protected handleSort(field: Column['field']) {
    if (field === this.sortBy) {
      this.sortDescending = !this.sortDescending;
    } else {
      this.sortBy = field;
      this.sortDescending = false;
    }

    this.emitSort();
  }

  /** Emits "bulk-select" event when bulk select menu item is clicked. */
  protected handleBulkSelect(name: BulkSelectOption['name']) {
    this.emit('bulk-select', { detail: name });
    this.bulkSelectDropdown?.hide();
  }

  /** Change handler on the "select all" checkbox. */
  protected async handleSelectAll(e: KeyboardEvent) {
    const key = e.key;
    if (key && key !== ' ') {
      return;
    }

    const checkbox = e.target as Checkbox;
    const checked = !!checkbox.checked;

    this.toggleRows(checked);
    this.emit('select-all-change', { detail: checked });
  }

  /** Change handler on the row selection checkbox. */
  protected async handleSelectRow(row: Row, e: Event) {
    const checkbox = e.target as Checkbox;
    await this.updateComplete;

    if (!this.isMultiSelect) {
      this.toggleRowById(row.id);
    }

    if (this.isMultiSelect) {
      row.selected = !!checkbox.checked;

      // select all child rows
      this.selectDescendants(row, row.selected);

      // trigger update of template repeat item
      this.rows = [...this.rows];
    }

    this.emit('row-select-change', { detail: row });
  }

  /** Selects/unselects child rows. */
  protected selectDescendants(row: Row, checked: boolean) {
    this.getChildRows(row).forEach(child => {
      child.selected = checked;
      this.selectDescendants(child, checked);
    });
  }

  /** Emits "sort" with sortBy and sortAscending details. */
  protected emitSort() {
    const sortBy: SortBy = {
      sortBy: this.sortBy || '',
      isAscending: !this.sortDescending,
    };

    this.emit('sort', { detail: sortBy });
  }

  protected toggleRows(checked: boolean) {
    this.rows = this.rows.map((row: Row) => {
      if (!row.disabled) {
        row.selected = checked;
      }
      return row;
    });
  }

  protected toggleRowById(id: Row['id']) {
    this.rows = this.rows.map((row: Row) => {
      if (!row.disabled) {
        row.selected = row.id === id;
      }

      return row;
    });
  }

  protected setColumnWidths() {
    setTimeout(() => {
      if (!this.shadowRoot) return;
      this.shadowRoot.querySelectorAll('th[data-width]').forEach(th => {
        const header = th as HTMLElement;
        header.style.width = header.getAttribute('data-width') || '';
      });
      this.shadowRoot.querySelectorAll('th[data-min-width]').forEach(th => {
        const header = th as HTMLElement;
        header.style.minWidth = header.getAttribute('data-min-width') || '';
      });
      this.shadowRoot.querySelectorAll('th[data-max-width]').forEach(th => {
        const header = th as HTMLElement;
        header.style.maxWidth = header.getAttribute('data-max-width') || '';
      });
    });
  }

  protected initResizeObserver() {
    this.setColumnWidths();
    this.columnCount = this.columns?.length;
    const hasResponsiveColumns = this.columns && this.columns.some(x => x?.display?.hideAt);
    if (!hasResponsiveColumns) {
      return;
    }

    this.resizeObserver = new ResizeObserver(() => {
      this.componentWidth = this.clientWidth;
      this.columnCount = this.columns.filter(
        x => !x?.display?.hideAt || (this.componentWidth as number) > x.display.hideAt
      ).length;
    });

    this.resizeObserver.observe(this);
  }

  protected handleExpandAll() {
    const expand = !this.expandAllExpanded;

    this.rows.forEach((row: Row) => {
      if (this.hasChildren(row)) {
        if (expand) {
          this.expandRow(row);
        } else {
          this.collapseRow(row);
        }
      }
    });

    this.emit('expand-all-change', { detail: expand });
  }

  /** Returns a promise with lazy loaded children for a row. */
  protected async getLazyChildren(row: Row): Promise<Row[]> {
    const currentChildren = this.rows.filter(x => x.parentId === row.id);
    let loadChildren = await this.loadChildren(row, currentChildren);

    // if no children are returned, show a disabled row with a message
    if (!loadChildren?.length) {
      loadChildren = [
        {
          id: `${row.id}-empty-child`,
          disabled: true,
          cells: this.columns.reduce<Record<string, string>>((cell, column, i) => {
            cell[column.field] = i === 0 ? this.noResultsLabel : '';
            return cell;
          }, {}),
        },
      ];
    }

    // add parent id and selected state to children
    return loadChildren.map((child: Row) => {
      if (child.selected === undefined || child.selected === null) child.selected = row.selected;
      if (!child.parentId) child.parentId = row.id;
      return child;
    });
  }

  /** Loads children for row if lazy is on, otherwise returns existing children. */
  protected async loadLazyChildren(row: Row) {
    if (!this.lazy) {
      return this.getChildRows(row);
    }

    const rowEl = this.shadowRoot?.querySelector(`#${this.getHTMLRowId(row.id)}`) as HTMLTableRowElement;

    rowEl.setAttribute('aria-busy', 'true');
    const children = await this.getLazyChildren(row);
    this.rows = this.setRowChildren(row.id, children);
    await this.updateComplete;
    rowEl.setAttribute('aria-busy', 'false');

    return children;
  }

  /** Sets children for a row and returns the updated rows array. */
  protected setRowChildren(rowId: Row['id'], children: Row[]): Row[] {
    if (!children.length) return this.rows;

    // remove existing children
    const rows = this.rows.filter(x => x.parentId !== rowId);

    // return rows with new children
    return [...rows, ...children];
  }

  /** Updates expanded rows when lazy loading is on. */
  protected updateExpandedRows() {
    if (!this.lazy) return;

    const expandedRows = this.rows.filter(x => x.expanded);

    expandedRows.forEach(async row => {
      // if children don't exist when lazy and expanded, state must must have been changed programmatically and not by user,
      // load them in now (with no animation)
      if (!this.getChildRows(row)?.length) {
        await this.updateComplete;
        this.loadLazyChildren(row);
      }
    });
  }

  /** Expands the given row. */
  protected async expandRow(row: Row) {
    if (row.expanded || !this.hasChildren(row)) return;

    const event = this.emit('row-expand', { detail: { expanded: true, ...row }, cancelable: true });
    if (event.defaultPrevented) return;

    await this.loadLazyChildren(row);
    row.expanded = true;
    this.rows = [...this.rows];

    this.emit('after-row-expand', { detail: { row, expand: true } });
  }

  /** Collapses the given row. */
  protected async collapseRow(row: Row) {
    if (!row.expanded) return;

    const event = this.emit('row-collapse', { detail: { expanded: false, ...row }, cancelable: true });
    if (event.defaultPrevented) return;

    row.expanded = false;
    this.rows = [...this.rows];

    this.emit('after-row-collapse', { detail: { row, expand: false } });
  }

  /** Toggles the expanded state of a row. */
  protected async toggleRowExpand(row: Row) {
    if (row.expanded) {
      this.collapseRow(row);
    } else {
      this.expandRow(row);
    }
  }

  protected handleFocusIn(event: FocusEvent) {
    const target = event.target as HTMLElement;

    this.tableTabIndex = -1;

    if (target === this.table) {
      this.handleTableFocusIn();
      return;
    }

    // target otherwise could be a cell, row, a widget in our shadowRoot, or a slotted widget

    const isRow = this.isRow(target);
    const isCell = this.isCell(target);
    const rowEl = isRow ? (target as HTMLTableRowElement) : this.getParentRow(target);
    const initialTabIndex = target.getAttribute('tabindex');

    // tab indexes for rows and cells will be set in template based on currentFocusId
    this.currentFocusId = isRow || isCell ? target.id : undefined;
    this.currentFocusItem = target;

    if (!isRow) this.currentlyFocusingExpanders = false;

    // if navigation is locked and focus was moved to another element in the table but outside the locked cell, unlock navigation
    if (this.navigationLocked && this.currentLockedCell && !event.composedPath().includes(this.currentLockedCell)) {
      this.navigationLocked = false;
    }

    // for some reason selected text combined with tabindex changes causes click not to be seen on checkboxes, so clear it first
    if (target.matches('[checkbox]')) {
      window?.getSelection()?.empty();
    }

    // update all tab indexes so widgets in current row are available for focus
    this.setAllWidgetsTabIndexByRow(rowEl);

    // if it's a Harmony widget, focus gets lost in chromium when focus() is called and the tabindex started as -1,
    // so in that scenario call focus again now that tab indexes are updated
    if (target.matches('[focusable]') && initialTabIndex === '-1') {
      target.focus();
      return;
    }

    if (isCell) {
      // if focus is on the cell with an expander, remove expander from the tab order so Tab won't move to it
      target.querySelector(this.expanderSelector)?.setAttribute('tabindex', '-1');

      // if focus() was called on a cell, but there is a single approved widget in it, focus on it
      const focusWidget = this.getFocusCellWidget(target as HTMLTableCellElement);
      focusWidget?.focus();
      return;
    }
  }

  protected handleTableFocusIn() {
    // if the table has been focused, move the focus to the last focused item or the header row
    const focusItem =
      this.currentFocusItem && this.isVisible(this.currentFocusItem) ? this.currentFocusItem : this.tableHeadRow;
    const focusItemIsRow = this.isRow(focusItem);
    const focusItemIsCell = this.isCell(focusItem);

    if (!focusItemIsRow && !focusItemIsCell) {
      const rowEl = focusItemIsRow ? (focusItem as HTMLTableRowElement) : this.getParentRow(focusItem);
      this.setAllWidgetsTabIndexByRow(rowEl);
    }

    focusItem.focus();
  }

  protected handleFocusOut(event: FocusEvent) {
    const relatedTarget = event.relatedTarget as HTMLElement;
    const externalSlots = this.externalSlotNames.map(s => `[slot="${s}"]`);
    const externalSlotChildren = this.externalSlotNames.map(s => `[slot="${s}"] *`);
    const skip = [...externalSlots, ...externalSlotChildren].join(', ');

    // if the element that got the focus is not in the table, reset tab indexes
    if (
      !relatedTarget ||
      (!this.contains(relatedTarget) && !this.renderRoot?.contains(relatedTarget)) ||
      relatedTarget?.matches(skip)
    ) {
      this.tableTabIndex = 0;
      this.allWidgets.filter(x => x !== this.currentFocusItem).forEach(widget => widget.setAttribute('tabindex', '-1'));
    }
  }

  protected handleKeydown(e: KeyboardEvent) {
    // ignore keys we don't want to handle
    if (
      ![
        keys.ArrowDown,
        keys.ArrowLeft,
        keys.ArrowRight,
        keys.ArrowUp,
        keys.End,
        keys.Enter,
        keys.Escape,
        keys.F2,
        keys.Home,
        keys.Tab,
        keys.Space,
      ].includes(e.key) ||
      !(e.target instanceof HTMLElement)
    )
      return;

    if (this.navigationLocked) {
      this.handleLockedKeydown(e);
    } else {
      this.handleUnlockedKeydown(e);
    }

    switch (e.key) {
      case keys.Home:
      case keys.End:
        e.preventDefault();
        if (this.isRow(e.target as HTMLElement)) {
          this.handleRowHomeEnd(e);
        } else {
          this.handleCellHomeEnd(e);
        }
        break;

      case keys.Escape:
        this.navigationLocked = false;
        this.getParentCell(e.target)?.focus();
        e.stopPropagation();
        break;
    }
  }

  protected handleUnlockedKeydown(e: KeyboardEvent) {
    const el = e.target as HTMLElement;

    switch (e.key) {
      case keys.ArrowDown:
      case keys.ArrowUp:
        if (el.matches(this.usesArrowKeysSelector)) return;

        e.preventDefault();
        if (this.isRow(el)) {
          this.handleRowArrowUpDown(e);
        } else {
          this.handleCellArrowUpDown(e);
        }
        break;

      case keys.ArrowRight:
      case keys.ArrowLeft:
        if (el.matches(this.usesArrowKeysSelector)) return;

        e.preventDefault();
        if (this.isRow(el)) {
          this.handleRowArrowRightLeft(e);
        } else {
          this.handleCellArrowRightLeft(e);
        }
        break;

      case keys.Home:
      case keys.End:
        e.preventDefault();
        if (this.isRow(el)) {
          this.handleRowHomeEnd(e);
        } else {
          this.handleCellHomeEnd(e);
        }
        break;

      case keys.Enter:
        this.handleEnterSpace(e);
        break;

      case keys.Space:
        if (e.shiftKey) {
          this.handleShiftSpace(e);
        } else {
          this.handleEnterSpace(e);
        }
        break;

      case keys.F2:
        if (this.isCell(el)) {
          e.preventDefault();
          this.cellAction(el as HTMLTableCellElement);
        }
        break;

      case keys.Tab:
        this.handleTab(e);
        break;
    }
  }

  protected handleRowArrowUpDown(e: KeyboardEvent) {
    if (!this.isRow(e.target as HTMLElement)) return;
    const el = e.target as HTMLTableRowElement;
    const focusRow = e.key === keys.ArrowDown ? this.getNextRow(el) : this.getPreviousRow(el);

    if (this.currentlyFocusingExpanders) {
      const expander = focusRow?.querySelector(this.expanderSelector) as HTMLElement | null;
      if (expander) {
        expander.focus();
        return;
      }
    }

    focusRow?.focus();
  }

  protected handleRowArrowRightLeft(e: KeyboardEvent) {
    if (!this.isRow(e.target as HTMLElement)) return;
    const el = e.target as HTMLTableRowElement;

    if (!this.isHeaderRow(el) && !this.loading) {
      const row = this.getRowData(el);
      if (!row) return;

      // left arrow focuses on parent if it's a child row and collapsed
      if (e.key === this.getHorizontalDirection(keys.ArrowLeft) && row?.parentId && !row?.expanded) {
        const focusRow = this.shadowRoot?.querySelector(`#${this.getHTMLRowId(row.parentId)}`) as HTMLElement | null;
        focusRow?.focus();
        return;
      }
    }

    // right arrow focuses on first cell in the row otherwise
    if (e.key === this.getHorizontalDirection(keys.ArrowRight)) {
      const firstCell = el.querySelector(this.cellSelector) as HTMLTableCellElement | null;
      const expander = firstCell?.querySelector(this.expanderSelector) as HTMLElement | null;

      // if it has an expander, focus on that first
      (expander || firstCell)?.focus();
      return;
    }
  }

  protected handleRowHomeEnd(e: KeyboardEvent) {
    if (!this.isRow(e.target as HTMLElement)) return;

    const focusRow = e.key === keys.Home ? this.tableHeadRow : this.visibleRows[this.visibleRows.length - 1];
    focusRow?.focus();
  }

  protected handleCellArrowRightLeft(e: KeyboardEvent) {
    const el = e.target as HTMLElement;
    const currentCell = this.getParentCell(el);
    if (!currentCell) return;

    let nextCell = this.getVisibleSibling(
      currentCell,
      e.key === this.getHorizontalDirection(keys.ArrowRight) ? 'next' : 'previous'
    ) as HTMLTableCellElement | null;

    let nextExpander: HTMLElement | null = null;

    if (e.key === this.getHorizontalDirection(keys.ArrowRight)) {
      // if focus is on an expander, focus on the current cell
      if (el.matches(this.expanderSelector)) {
        nextCell = currentCell;
      } else {
        nextExpander = nextCell?.querySelector(this.expanderSelector) as HTMLElement | null;
      }
    } else if (e.key === this.getHorizontalDirection(keys.ArrowLeft)) {
      const thisCellExpander = currentCell?.querySelector(this.expanderSelector) as HTMLElement | null;

      // if there is an expander in this cell, focus on that
      if (thisCellExpander && !el.matches(this.expanderSelector)) {
        nextExpander = thisCellExpander;
      }

      // if there is no previous cell or expander, focus on parent
      if (!nextCell && (!thisCellExpander || el.matches(this.expanderSelector))) {
        currentCell.parentElement?.focus();
        return;
      }
    }

    // if nextExpander is set, focus on that, otherwise focus on the cell
    (nextExpander || nextCell)?.focus();
  }

  protected handleCellArrowUpDown(e: KeyboardEvent) {
    const el = e.target as HTMLElement;
    const currentCell = this.getParentCell(el);
    if (!currentCell) return;

    // if focus is on an expander button, we keep focus on expander buttons and just move to the next one
    if (el.matches(this.expanderSelector)) {
      const nextFocus = this.getSiblingRowExpander(el, e.key === keys.ArrowDown ? 'next' : 'previous');

      if (!nextFocus?.matches(this.expanderSelector)) {
        // if there is no next expander, nextFocus will be the next row, keep track that user wants to focus on expanders
        this.currentlyFocusingExpanders = true;
      }

      nextFocus?.focus();
      return;
    }

    const nextCell =
      e.key === keys.ArrowDown
        ? this.getSiblingRowCell(currentCell, 'next')
        : this.getSiblingRowCell(currentCell, 'previous');

    // we are changing rows, so update tab indexes
    if (nextCell) this.setAllWidgetsTabIndexByRow(this.getParentRow(nextCell));

    nextCell?.focus();
  }

  protected handleTab(e: KeyboardEvent) {
    const el = e.target as HTMLElement;

    // if shift isn't used or focus is on a row, do default Tab behavior
    if (!e.shiftKey || this.isRow(el)) return;

    const isCell = this.isCell(el);
    const expander = el.querySelector(this.expanderSelector) as HTMLElement | null;

    // if focus is on the first cell and it has an expander, focus on the expander
    if (isCell && expander) {
      e.preventDefault();
      expander.focus();
      return;
    }

    const widgets = this.allWidgets.filter(widget => this.isInRow(this.getParentRow(widget), el));

    // if focus is on a cell and there are widgets in the row in previous cells, it should do default behavior
    if (isCell && widgets.length > 0 && widgets[0] !== el) {
      const previousCells = this.getAllVisibleSiblings(el, 'previous') as HTMLTableCellElement[];

      if (previousCells.some(cell => widgets.some(widget => this.isInCell(cell, widget)))) {
        return;
      }
    }

    // if there are no previous widgets in row, shift tab should focus on parent row
    if (isCell || widgets.length === 0 || widgets[0] === el) {
      const row = this.getParentRow(el);
      if (!row) return;

      e.preventDefault();
      row.focus();
    }
  }

  protected handleEnterSpace(e: KeyboardEvent) {
    const el = e.target as HTMLElement;

    // checkboxes/radios don't normally trigger with Enter, but in this case we still want it to do the default
    // action of selecting the row when the checkbox is focused
    if (e.key === keys.Enter && el.matches(this.selectionSelector)) {
      el.click();
      e.preventDefault();
      return;
    }

    // continue with default behavior if it's a widget focused and not a row or cell
    if (!this.isRow(el) && !this.isCell(el)) return;

    e.preventDefault();

    if (this.isRow(el)) {
      this.rowInvoke(el as HTMLTableRowElement);
    } else {
      this.cellAction(el as HTMLTableCellElement);
    }
  }

  protected handleShiftSpace(e: KeyboardEvent) {
    const el = e.target as HTMLElement;

    // default behavior if no shift key or rows are not selectable
    if (!e.shiftKey || !this.select) return;

    e.preventDefault();

    // shift space selects row
    const row = this.isRow(el) ? el : this.getParentRow(el);
    const selector = row.querySelector(this.selectionSelector) as HTMLElement | null;

    selector?.click();
  }

  protected handleLockedKeydown(e: KeyboardEvent) {
    const el = e.target as HTMLElement;

    // ignore keys we don't want to handle
    if (
      ![keys.ArrowDown, keys.ArrowLeft, keys.ArrowRight, keys.ArrowUp, keys.F2, keys.Tab].includes(e.key) ||
      !(e.target instanceof HTMLElement)
    )
      return;

    // if we are focused on a row or cell, something went wrong and navigation should not be locked...
    if (this.isRow(el) || this.isCell(el)) {
      this.navigationLocked = false;
      this.handleUnlockedKeydown(e);
      return;
    }

    switch (e.key) {
      case keys.ArrowDown:
      case keys.ArrowUp:
      case keys.ArrowRight:
      case keys.ArrowLeft:
      case keys.Tab:
        // if a widget uses arrow keys and an arrow key was pushed, we should not handle it
        if (e.key !== keys.Tab && el.matches(this.usesArrowKeysSelector)) return;

        this.handleLockedDirectionKeys(e);
        break;

      case keys.F2:
        this.navigationLocked = false;
        this.getParentCell(el)?.focus();
        break;
    }
  }

  protected handleLockedDirectionKeys(e: KeyboardEvent) {
    const el = e.target as HTMLElement;

    const widgets = this.getCellWidgets(this.getParentCell(el));
    const direction =
      e.key === keys.ArrowDown ||
      e.key === this.getHorizontalDirection(keys.ArrowRight) ||
      (e.key === keys.Tab && !e.shiftKey)
        ? 1
        : -1;

    // if grid is locked just due to a widget needing arrow keys, but there is only one widget in cell, tab should unlock navigation
    if (e.key === keys.Tab && widgets.length === 1 && widgets[0].matches(this.usesArrowKeysSelector)) {
      this.navigationLocked = false;
      return;
    }

    // if we are focused on a widget in the cell, focus next widget
    if (widgets.includes(el)) {
      e.preventDefault();

      const nextWidget = widgets[widgets.indexOf(el) + direction];

      if (nextWidget) {
        nextWidget?.focus();
      } else {
        // if there is no next widget, wrap around to the first/last widget
        widgets[direction === 1 ? 0 : widgets.length - 1]?.focus();
      }
    }
  }

  protected handleCellHomeEnd(e: KeyboardEvent) {
    const el = e.target as HTMLElement;
    const currentCell = this.getParentCell(el);
    if (!currentCell) return;

    let focusCell;

    if (e.ctrlKey) {
      // with ctrl focus should move to the first/last cell in the column
      const row = e.key === keys.Home ? this.tableHeadRow : this.visibleRows[this.visibleRows.length - 1];
      focusCell = row?.children[currentCell.cellIndex];
    } else {
      // without ctrl it should focus on first/last cell in current row
      const row = currentCell.parentElement as HTMLTableRowElement;
      focusCell = e.key === keys.Home ? row.firstElementChild : row.lastElementChild;
    }

    (focusCell as HTMLTableCellElement)?.focus();
  }

  protected handleSlotChange() {
    this.slottedWidgets
      .filter(x => x !== this.currentFocusItem)
      .forEach(widget => widget.setAttribute('tabindex', '-1'));
  }

  protected handleRowClick = (e: MouseEvent) => {
    const row = e.currentTarget as HTMLTableRowElement;
    if (!this.isRow(row) || this.isHeaderRow(row)) return;

    // path of elements from click target to row
    const path = e
      .composedPath()
      .filter(x => x instanceof HTMLElement)
      .filter(x => this.isInRow(row, x as HTMLElement)) as HTMLElement[];

    if (path.some(x => x.matches(this.tabbableSelector))) return;

    this.rowInvoke(row);
  };

  /** Make all widgets in row focusable, and all widgets in any other row non-focusable. */
  protected setAllWidgetsTabIndexByRow(activeRowElement: HTMLTableRowElement) {
    this.allWidgets.forEach(widget => {
      this.setWidgetTabIndexByRow(activeRowElement, widget);
    });
  }

  protected setWidgetTabIndexByRow(activeRowElement: HTMLTableRowElement, widget: HTMLElement) {
    // keep radios non focusable, focusing on radio group will focus correct radio
    if (widget.matches('[radio-group] [radio]') || widget.matches('[checkbox-group] [checkbox]')) return;

    if (this.isInRow(activeRowElement, widget)) {
      // elements with [focusable] have focus in their shadow root, tabbing is restored by removing the attribute
      // for others, set to 0 as they may have only been focusable due to having tabindex=0 on them to begin with
      if (widget.matches('[focusable]')) {
        widget.removeAttribute('tabindex');
      } else {
        widget.setAttribute('tabindex', '0');
      }
    } else {
      widget.setAttribute('tabindex', '-1');
    }
  }

  /** Get all widgets in cell, excluding expander. */
  protected getCellWidgets(cellElement: HTMLTableCellElement): HTMLElement[] {
    return this.allWidgets.filter(
      widget => this.isInCell(cellElement, widget) && !widget.matches(this.expanderSelector)
    );
  }

  /** If there is exactly one widget, and it doesn't use arrow keys, focus should go to widget instead of cell */
  protected getFocusCellWidget(cellElement: HTMLTableCellElement): HTMLElement | null {
    const widgets = this.getCellWidgets(cellElement);
    return widgets.length === 1 && !widgets[0].matches(this.usesArrowKeysSelector) ? widgets[0] : null;
  }

  /** Get next/previous visible sibling. */
  protected getVisibleSibling(el: HTMLElement, direction: 'next' | 'previous' = 'next'): HTMLElement | null {
    const next = direction === 'previous' ? el.previousElementSibling : el.nextElementSibling;
    if (!next || !(next instanceof HTMLElement)) return null;

    if (!this.isVisible(next)) {
      return this.getVisibleSibling(next, direction);
    }

    return next;
  }

  /** Get all next/previous visible siblings. */
  protected getAllVisibleSiblings(el: HTMLElement, direction: 'next' | 'previous' = 'next'): HTMLElement[] {
    const next = this.getVisibleSibling(el, direction);
    if (!next || !(next instanceof HTMLElement)) return [];

    return [next, ...this.getAllVisibleSiblings(next, direction)];
  }

  /** Get cell in the next/previous row in the same column. */
  protected getSiblingRowCell(
    cellElement: HTMLTableCellElement,
    direction: 'next' | 'previous' = 'next'
  ): HTMLTableCellElement | null {
    const row = cellElement.parentElement as HTMLTableRowElement;
    const cells = [...row.querySelectorAll(this.cellSelector)];
    const columnNumber = cells.indexOf(cellElement);
    const nextRow = direction === 'previous' ? this.getPreviousRow(row) : this.getNextRow(row);
    if (!nextRow) return null;

    return [...nextRow.querySelectorAll(this.cellSelector)][columnNumber] as HTMLTableCellElement;
  }

  /** Get expander in the next/previous row, or return row if no expander. */
  protected getSiblingRowExpander(
    expanderElement: HTMLElement,
    direction: 'next' | 'previous' = 'next'
  ): HTMLTableRowElement | Button | null {
    const currentRow = this.getParentRow(expanderElement);
    const nextRow = direction === 'previous' ? this.getPreviousRow(currentRow) : this.getNextRow(currentRow);
    if (!nextRow) return null;

    const expander = nextRow.querySelector(this.expanderSelector) as Button | null;

    return expander || nextRow;
  }

  /** Invoke default row action. */
  protected rowInvoke(el: HTMLTableRowElement) {
    if (this.isHeaderRow(el) || !this.isRow(el)) return;

    const emit = this.emit('row-invoke', { detail: this.getRowData(el), cancelable: true });
    if (emit.defaultPrevented) return;

    // if selectOnClick is on and there is a checkbox/radio, click it
    if (this.select && this.selectOnClick) {
      const selector = el.querySelector(this.selectionSelector) as HTMLElement | null;
      if (selector) {
        selector.click();
        return;
      }
    }

    if (this.expandOnClick) {
      const expander = el.querySelector(this.expanderSelector) as HTMLElement | null;
      if (expander) {
        expander.click();
        return;
      }
    }
  }

  /** If there are multiple widgets in the cell or a widget that uses arrow keys, locks grid navigation and focuses on the first widget. */
  protected cellAction(el: HTMLTableCellElement) {
    const widgets = this.getCellWidgets(el);

    if (widgets.length > 1 || widgets.some(x => x.matches(this.usesArrowKeysSelector))) {
      this.navigationLocked = true;
    }

    if (widgets.length > 0) widgets[0].focus();
  }

  /** Base template. */
  protected dataGridTemplate() {
    return html`
      <div
        class=${classMap({
          'data-grid': true,
          'data-grid--fixed-heading': this.fixedHeading,
          'data-grid--fixed-column': this.fixedColumn,
          'data-grid--no-scroll': this.noScroll,
          'data-grid--tree': this.isTree,
        })}
      >
        ${this.controlsTemplate()} ${this.tableTemplate()} ${this.noRecordsTemplate()} ${this.paginationTemplate()}
      </div>
    `;
  }

  /** Template of the table element and responsive wrapper. */
  protected tableTemplate() {
    return html`<div class="data-grid__responsive-table responsive-table">
      <table
        role="${this.isTree ? 'treegrid' : 'grid'}"
        aria-rowcount="${this.rowCount}"
        aria-colcount="${this.columnCount}"
        aria-busy="${this.loading}"
        aria-multiselectable="${this.isMultiSelect}"
        aria-label=${ifDefined(this.label)}
        class=${classMap({
          'data-grid__table': true,
          table: true,
          'table--hover': true,
          'table--fixed-heading': this.fixedHeading,
          'table--fixed-column': this.fixedColumn,
        })}
        @keydown=${this.handleKeydown}
        @focusin=${this.handleFocusIn}
        @focusout=${this.handleFocusOut}
        tabindex=${this.tableTabIndex}
      >
        <thead role="rowgroup" part="table-head">
          <tr
            role="row"
            id=${this.headerRowId}
            aria-rowindex="${ifDefined(this.isTree && !this.lazy ? 1 : undefined)}"
            tabindex=${this.currentFocusId === this.headerRowId ? '0' : '-1'}
          >
            ${repeat(
              this.columns,
              col => col?.field,
              (col, index) => this.columnHeaderTemplate(col, index)
            )}
          </tr>
        </thead>
        <tbody role="rowgroup" part="table-body">
          ${repeat(
            this.rootRows,
            row => row?.id,
            (row, index) => this.rowTemplate(row, index, this.rootRows.length)
          )}
        </tbody>
      </table>
    </div>`;
  }

  /** Loading template with skeleton element. */
  protected loadingTemplate() {
    return html`
      <${this.scope.tag('skeleton')}
        class="data-grid__loading"
        shape="rect"
        shimmer
      >
      </${this.scope.tag('skeleton')}>
    `;
  }

  /** Template that shows when no records are found. */
  protected noRecordsTemplate() {
    return html`<div class="data-grid__no-records" aria-live="polite">
      ${!this.rows || this.rows.length === 0
        ? html`
            <div class="data-grid__no-records__wrapper" part="no-records">
              <slot name="no-records"></slot>
            </div>
          `
        : ''}
    </div>`;
  }

  /** Template for the "data-grid-controls" slot. */
  protected controlsTemplate() {
    return html`<div class="data-grid__controls">
      <slot name="data-grid-controls"></slot>
    </div>`;
  }

  /** Template for the "pagination" slot. */
  protected paginationTemplate() {
    return html`<div class="data-grid__pagination">
      <slot name="pagination"></slot>
    </div>`;
  }

  /** "Select all" checkbox template. */
  protected selectAllCheckboxTemplate() {
    return html`
      <${this.scope.tag('checkbox')}
        class="data-grid__selector data-grid__select-all data-grid__widget"
        ?indeterminate=${live(this.isIndeterminate())}
        ?checked=${live(this.selectAll)}
        ?disabled=${this.rows?.length === 0}
        @keyup=${(event: KeyboardEvent) => this.handleSelectAll(event)}
        @change=${this.handleSelectAll}
        tabindex="-1"
        hide-label
      >
        ${this.selectAllLabel}
      </${this.scope.tag('checkbox')}>
    `;
  }

  /** Bulk options dropdown template. */
  protected bulkOptionsDropdownTemplate() {
    return html`
      <${this.scope.tag('menu')} class="data-grid__bulk-select" ?fixed-placement=${this.fixedPlacement}>
        <button slot="trigger" class="data-grid__bulk-select__trigger data-grid__widget" tabindex="-1">
          <${this.scope.tag('icon')}
            name="chevron-right"
            label="${this.moreOptionsLabel}"
            class="data-grid__bulk-select__icon"
          >
            </${this.scope.tag('icon')}>
        </button>
          ${this.bulkSelectOptions.map(
            x => html`
              <${this.scope.tag('menu-item')}
                class="data-grid__bulk-select__options"
                @click=${() => this.handleBulkSelect(x.name)}
              >
                ${x.content}
              </${this.scope.tag('menu-item')}>
            `
          )}
      </${this.scope.tag('menu')}>
    `;
  }

  /** Template for the header cell containing the select all checkbox and the bulk options dropdown. */
  protected selectAllTemplate() {
    if (!this.select) return '';

    return html`
      <th
        role="columnheader"
        class=${classMap({
          'data-grid__table-header': true,
          'data-grid__table-header--selector': true,
          'data-grid__table-header--bulk-options': this.bulkSelectOptions?.length,
        })}
        id="header-selection"
        tabindex=${this.currentFocusId === 'header-selection' ? '0' : '-1'}
      >
        ${when(
          this.isMultiSelect && !this.hideSelectAll,
          () => html`
            <span class="data-grid__table-header__content">
              ${this.selectAllCheckboxTemplate()}
              ${this.bulkSelectOptions?.length ? this.bulkOptionsDropdownTemplate() : ''}
            </span>
          `
        )}
      </th>
    `;
  }

  /** "Expand all" button template. */
  protected expandAllExpanderTemplate() {
    return html`<span class="data-grid__expand-all data-grid__expander">
      ${!this.lazy
        ? html`
          <button
            class=${classMap({
              'data-grid__widget': true,
              'data-grid__expand-all__button': true,
              'data-grid__expander__button': true,
              'data-grid__expander__button--expanded': this.expandAllExpanded,
            })}
            aria-expanded="${this.expandAllExpanded}"
            @click=${this.handleExpandAll}
            tabindex="-1"
          >
            <${this.scope.tag('icon')}
              name="chevron-right"
              label="${this.expandAllExpanded ? this.collapseAllRowsLabel : this.expandAllRowsLabel}"
            ></${this.scope.tag('icon')}>
          </button>`
        : ''}
    </span>`;
  }

  /** Column header cell template. */
  protected columnHeaderTemplate(column: Column, index: number) {
    const isHidden = !!(column?.display?.hideAt && column.display.hideAt >= (this.componentWidth as number));
    const cellId = this.getHTMLCellId(column?.field, this.headerRowId);

    return html`
      ${index === 0 ? this.selectAllTemplate() : ''}
      <th
        role="columnheader"
        class=${classMap({
          'data-grid__table-header': true,
          'data-grid__table-header--sortable': column?.sortable ? true : false,
          [`data-grid__table-header--${column.field}`]: true,
        })}
        data-width="${ifDefined(column?.display?.width)}"
        data-min-width="${ifDefined(column?.display?.minWidth)}"
        data-max-width="${ifDefined(column?.display?.maxWidth)}"
        aria-sort="${ifDefined(
          this.sortBy === column?.field ? (this.sortDescending ? 'descending' : 'ascending') : undefined
        )}"
        id=${cellId}
        tabindex=${!isHidden && this.currentFocusId === cellId ? '0' : '-1'}
        ?hidden=${isHidden}
      >
        ${this.loading && !column
          ? this.loadingTemplate()
          : html`
              <span class="data-grid__table-header__content data-grid__cell-content-wrapper">
                ${index === 0 && this.isTree ? this.expandAllExpanderTemplate() : ''}
                <span class="data-grid__cell-content">
                  <span class="data-grid__column__content">
                    ${column.sortable ? this.sortButtonTemplate(column) : column.content}
                  </span>
                  <slot
                    name="${this.getCellSlotName(column.field, this.headerRowId)}"
                    class="data-grid__table-header__slot"
                    @slotchange=${this.handleSlotChange}
                  ></slot>
                </span>
              </span>
            `}
      </th>
    `;
  }

  /** Row template. */
  protected rowTemplate(
    row: Row,
    index: number,
    length: number,
    visible: boolean = true,
    level: number = 1
  ): TemplateResult {
    const hasChildren = this.isTree && this.hasChildren(row);

    return html`
      <tr
        role="row"
        class=${classMap({
          'data-grid__row': true,
          'data-grid__row--hidden': !visible,
          'data-grid__row--has-children': hasChildren,
        })}
        id="${this.getHTMLRowId(row?.id)}"
        aria-selected="${ifDefined(this.select && !this.loading ? row.selected === true : undefined)}"
        aria-expanded="${ifDefined(hasChildren ? row?.expanded === true : undefined)}"
        aria-rowindex="${ifDefined(this.isTree && !this.lazy ? this.rows.indexOf(row) + 2 : undefined)}"
        aria-level="${ifDefined(this.isTree ? level : undefined)}"
        aria-posinset="${ifDefined(this.isTree ? index + 1 : undefined)}"
        aria-setsize="${ifDefined(this.isTree ? length : undefined)}"
        aria-live="${ifDefined(this.isTree && level > 1 ? 'polite' : undefined)}"
        tabindex=${this.currentFocusId === this.getHTMLRowId(row?.id) ? '0' : '-1'}
        @click=${this.handleRowClick}
      >
        ${this.columns.map((column, cellIndex) => this.cellTemplate(column, row, cellIndex, level))}
      </tr>
      ${when(hasChildren, () => {
        const childrenVisible = !!row?.expanded && visible;
        const childRows = this.getChildRows(row);
        return repeat(
          childRows,
          x => x.id,
          (x, i) => this.rowTemplate(x, i, childRows.length, childrenVisible, level + 1)
        );
      })}
    `;
  }

  /** Cell template for row header cells and body cells. */
  protected cellTemplate(column: Column, row: Row, cellIndex: number, level: number) {
    const cellId = this.getHTMLCellId(column?.field, row?.id);
    const tabIndex = this.currentFocusId === cellId ? 0 : -1;
    const isHidden = !!(column?.display?.hideAt && column.display.hideAt >= (this.componentWidth as number));
    const cellContent = this.cellContentTemplate(row, column);

    return cellIndex === 0
      ? this.rowHeaderCellTemplate(row, cellIndex, cellContent, cellId, tabIndex, isHidden, level)
      : this.bodyCellTemplate(cellContent, cellId, tabIndex, isHidden);
  }

  /** Cell template for cells in the table body. */
  protected bodyCellTemplate(cellContent: TemplateResult, cellId: string, tabIndex: number, isHidden: boolean) {
    return html`
      <td role="gridcell" class="data-grid__cell" id="${cellId}" tabindex=${tabIndex} ?hidden=${isHidden}>
        <span class="data-grid__cell-content-wrapper"> ${this.loading ? this.loadingTemplate() : cellContent} </span>
      </td>
    `;
  }

  /** Row header cell template. */
  protected rowHeaderCellTemplate(
    row: Row,
    cellIndex: number,
    cellContent: TemplateResult,
    cellId: string,
    tabIndex: number,
    isHidden: boolean,
    level: number
  ) {
    return html` ${this.select ? this.selectionCellTemplate(row) : ''}
      <th
        scope="row"
        role="rowheader"
        class="data-grid__row-header"
        id="${cellId}"
        tabindex=${tabIndex}
        ?hidden=${isHidden}
      >
        <span class="data-grid__row-header__content data-grid__cell-content-wrapper">
          ${this.isTree && !this.loading ? this.expanderTemplate(row, cellIndex, level) : ''}
          ${this.loading ? this.loadingTemplate() : cellContent}
        </span>
      </th>`;
  }

  /** Selection cell template for a row header cell when row selection is on. */
  protected selectionCellTemplate(row: Row) {
    const selectionCellId = this.getHTMLCellId('selection', row?.id);

    return html`<td
      role="gridcell"
      class="data-grid__cell data-grid__cell--selection"
      id=${selectionCellId}
      tabindex=${this.currentFocusId === selectionCellId ? '0' : '-1'}
    >
      <span class="data-grid__cell-content-wrapper">
        ${this.loading
          ? html`${this.loadingTemplate()}`
          : html`${this.isMultiSelect ? this.selectionCheckboxTemplate(row) : this.selectionRadioTemplate(row)}`}
      </span>
    </td>`;
  }

  /** Sort button template for column headers. */
  protected sortButtonTemplate(column: Column) {
    const sortIcon = html`
      <${this.scope.tag('icon')}
        name="chevron-right"
        class=${classMap({
          'data-grid__sort-icon': true,
          'data-grid__sort-icon--sorted': this.sortBy === column?.field,
          'data-grid__sort-icon--descending': this.sortBy === column?.field && this.sortDescending,
        })}
      ></${this.scope.tag('icon')}>
    `;

    return html`
      <button class="data-grid__sort data-grid__widget" @click=${() => this.handleSort(column?.field)} tabindex="-1">
        ${column?.content} ${sortIcon}
      </button>
    `;
  }

  /** Expander button template. */
  protected expanderTemplate(row: Row, index: number, level: number) {
    return html`<span
      class="data-grid__expander"
      aria-hidden="${ifDefined(this.hasChildren(row) ? undefined : 'true')}"
      data-margin-inline-start="${ifDefined(index === 0 && level === 1 ? `${(level - 1) * 24}px` : undefined)}"
    >
      ${when(
        this.hasChildren(row),
        () =>
          html`
          <button
            class=${classMap({
              'data-grid__widget': true,
              'data-grid__expander__button': true,
              'data-grid__expander__button--expanded': !!(this.isTree && row.expanded),
            })}
            appearance="stealth"
            aria-expanded=${ifDefined(this.isTree ? row?.expanded === true : undefined)}
            @click=${() => this.toggleRowExpand(row)}
            tabindex="-1"
          >
            <${this.scope.tag('icon')}
              name="chevron-right"
              label=${row?.expanded ? this.collapseRowLabel : this.expandRowLabel}
            ></${this.scope.tag('icon')}>
          </button>
          <${this.scope.tag('spinner')}
            class="data-grid__expander__progress"
          ></${this.scope.tag('spinner')}>
        `
      )}
    </span>`;
  }

  /** Selection checkbox template for rows with multi select. */
  protected selectionCheckboxTemplate(row: Row) {
    return html`
      <${this.scope.tag('checkbox')}
        class="data-grid__selector data-grid__select-row data-grid__widget"
        ?checked="${row?.selected}"
        ?disabled=${row?.disabled}
        @change="${(event: MouseEvent) => this.handleSelectRow(row, event)}"
        tabindex="-1"
        hide-label
      >
        ${this.selectRowLabel}
      </${this.scope.tag('checkbox')}>
      ${this.select && this.bulkSelectOptions?.length ? html`<span class="data-grid__bulk-select__spacer"></span>` : ''}
    `;
  }

  /** Selection radio template for rows with single select. */
  protected selectionRadioTemplate(row: Row) {
    return html`
      <${this.scope.tag('radio')}
        class="data-grid__selector data-grid__select-row data-grid__widget"
        ?checked="${row?.selected}"
        ?disabled=${row?.disabled}
        @keydown="${(event: KeyboardEvent) => event.key === ' ' && event.preventDefault()}"
        @selected="${(event: CustomEvent) => this.handleSelectRow(row, event)}"
        tabindex="-1"
        hide-label
      >
        ${this.selectRowLabel}
      </${this.scope.tag('radio')}>
    `;
  }

  /** Cell content template. */
  protected cellContentTemplate(row: Row, column: Column) {
    const cellData = row?.cells[column?.field] || '';
    const slotName = this.getCellSlotName(column?.field, row?.id);
    const htmlCellId = this.getHTMLCellId(column?.field, row?.id);

    const cellClasses = classMap({
      'data-grid__cell-content': true,
      'data-grid__no-wrap': column?.display?.noWrap ? true : false,
      'data-grid__line-clamp': column?.display?.lineClamp ? true : false,
    });

    const tooltipContent = column?.display?.lineClamp
      ? cellData || [...this.querySelectorAll(`[slot="${slotName}"]`)].map(x => x.textContent).join(' ')
      : undefined;

    return html`<span class="${cellClasses}" data-line-clamp="${ifDefined(column?.display?.lineClamp)}">
      <slot name="${slotName}" @slotchange=${this.handleSlotChange}> ${cellData} </slot>
      ${tooltipContent
        ? html`
          <${this.scope.tag('tooltip')}
            anchor=${htmlCellId}
            content=${tooltipContent}
            aria-hidden="true"
          ></${this.scope.tag('tooltip')}>
        `
        : ''}
    </span>`;
  }

  protected override render() {
    return this.dataGridTemplate();
  }
}

export default FluentDataGrid;
