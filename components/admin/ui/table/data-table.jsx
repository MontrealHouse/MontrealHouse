import { cn } from '@/lib/cn';

const CELL_CLASSES = 'px-layout-12 py-layout-8 text-start';

function DataTable({
  caption,
  columns,
  emptyAction,
  emptyText,
  emptyTitle,
  rows,
}) {
  return (
    <div
      role="region"
      aria-label={caption}
      tabIndex={0}
      className="overflow-x-auto border border-line bg-white xl:overflow-visible"
    >
      <table className="w-full border-collapse">
        <caption className="sr-only">{caption}</caption>
        <thead className="bg-blush">
          <tr>
            {columns.map(column => (
              <th
                key={column.id}
                scope="col"
                className={cn(
                  CELL_CLASSES,
                  'text-label text-foreground uppercase',
                  column.headerClassName
                )}
              >
                {column.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-line border-t border-line">
          {rows.length === 0 ? (
            <tr>
              <td className={CELL_CLASSES} colSpan={columns.length}>
                <div className="flex flex-col items-center gap-layout-8 py-layout-48 text-center">
                  <p className="text-panel-title text-foreground">
                    {emptyTitle}
                  </p>
                  <p className="text-functional text-muted">{emptyText}</p>
                  {emptyAction}
                </div>
              </td>
            </tr>
          ) : (
            rows.map(row => (
              <tr
                key={row.id}
                className="transition-colors duration-control ease-smooth hover:bg-background"
              >
                {columns.map(column => {
                  const Cell = column.isRowHeader ? 'th' : 'td';
                  const scope = column.isRowHeader ? 'row' : undefined;

                  return (
                    <Cell
                      key={column.id}
                      scope={scope}
                      className={cn(
                        CELL_CLASSES,
                        'text-functional text-foreground',
                        column.className
                      )}
                    >
                      {column.render(row)}
                    </Cell>
                  );
                })}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export { DataTable };
