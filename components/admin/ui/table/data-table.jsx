import { cn } from '@/lib/cn';

function DataTable({ caption, columns, rows }) {
  return (
    <div
      role="region"
      aria-label={caption}
      tabIndex={0}
      className="overflow-x-auto"
    >
      <table className="w-full border-collapse">
        <caption className="sr-only">{caption}</caption>
        <thead>
          <tr>
            {columns.map(column => (
              <th
                key={column.id}
                scope="col"
                className="px-3 py-2 text-start whitespace-nowrap"
              >
                {column.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map(row => (
            <tr key={row.id} className="border-t">
              {columns.map(column => {
                const Cell = column.isRowHeader ? 'th' : 'td';
                const scope = column.isRowHeader ? 'row' : undefined;

                return (
                  <Cell
                    key={column.id}
                    scope={scope}
                    className={cn('px-3 py-2 text-start', column.className)}
                  >
                    {column.render(row)}
                  </Cell>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export { DataTable };
