// Copyright (c) Microsoft Corporation.
// Licensed under the MIT License.

import { Column, Row } from './data-grid.js';

const demoData = Array.from({ length: 5 }, (_x, i) => i + 1); // [1, 2, 3, 4, 5]
export const simpleColumns: Column[] = demoData.map(x => {
  return {
    field: `field${x}`,
    content: `Column ${x}`,
  };
});

export const simpleRows: Row[] = demoData.map(x => {
  const row = {
    id: x,
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    cells: simpleColumns.reduce((cell: any, column: Column) => {
      cell[column.field] = `Row ${x}, ${column.content}`;
      return cell;
    }, {}),
  };
  return row;
});

export const treeGridColumns: Column[] = Array.from({ length: 4 }, (_x, i) => i + 1).map(x => {
  return {
    field: `field${x}`,
    content: `Column ${x}`,
    display: {
      width: x === 1 ? '30%' : undefined,
    },
  };
});

export const treeGridRows: Row[] = [...Array(50)].map((_x, i) => {
  const id = i + 1;
  const parentId = i % 4 ? Math.floor(Math.random() * i) + 1 : undefined;

  return {
    id,
    parentId,
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    cells: treeGridColumns.reduce((cell: any, column: Column, index) => {
      cell[column.field] =
        index === 0 && parentId ? `Row ID ${id}, Child of ${parentId}` : `Row ID ${id}, ${column.content}`;
      return cell;
    }, {}),
  };
});

export const treeGridLazyRows = simpleRows.map((row: Row) => ({ ...row, hasLazyChildren: true }));

export const treeGridLazyChildren = (row: Row): Promise<Row[]> => {
  return new Promise(resolve => {
    setTimeout(() => {
      const children = [...Array(3)].map((_, rowIndex) => ({
        id: `${row.id}-${rowIndex}`,
        hasLazyChildren: true,
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        cells: treeGridColumns.reduce((cell: any, column: Column, cellIndex) => {
          cell[column.field] =
            cellIndex === 0 && row.id
              ? `Row ID ${row.id}-${rowIndex}, Child of ${row.id}`
              : `Row ID ${row.id}-${rowIndex}, ${column.content}`;
          return cell;
        }, {}),
      }));
      resolve(children);
    }, 500);
  });
};
