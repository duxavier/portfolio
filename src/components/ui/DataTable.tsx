import { ReactNode } from 'react';

interface Column<T> {
  header: string;
  render: (row: T) => ReactNode;
  width?: string;
}

interface DataTableProps<T> {
  data: T[];
  columns: Column<T>[];
  onRowClick?: (row: T) => void;
  getKey: (row: T) => string | number;
}

export function DataTable<T>({ data, columns, onRowClick, getKey }: DataTableProps<T>) {
  return (
    <div className="overflow-hidden rounded-xl border border-border bg-panel">
      <div className="overflow-x-auto">
        <table className="min-w-full text-left text-sm text-slate-200">
          <thead className="bg-surface/70 text-xs uppercase text-muted">
            <tr>
              {columns.map((column) => (
                <th key={column.header} className="px-4 py-3 font-medium" style={{ width: column.width }}>
                  {column.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.map((row, index) => (
              <tr
                key={getKey(row)}
                className={`border-t border-border/70 ${onRowClick ? 'cursor-pointer hover:bg-surface/60' : ''} ${
                  index % 2 === 1 ? 'bg-panel/70' : ''
                }`}
                onClick={() => onRowClick?.(row)}
              >
                {columns.map((column) => (
                  <td key={column.header} className="px-4 py-3 align-top">
                    {column.render(row)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
