import { cn } from '@/lib/cn';
import { Link } from '@/lib/i18n/navigation';

const SEPARATOR = '/';

function Breadcrumbs({ className, items, label }) {
  const lastIndex = items.length - 1;

  return (
    <nav aria-label={label} className={className}>
      <ol className="flex min-w-0 items-center gap-layout-8 text-label text-muted uppercase lg:gap-layout-12">
        {items.map(({ href, label: itemLabel }, index) =>
          index === lastIndex ? (
            <li key={itemLabel} className="min-w-0 truncate text-foreground">
              <span aria-current="page">{itemLabel}</span>
            </li>
          ) : (
            <li
              key={itemLabel}
              className="flex shrink-0 items-center gap-layout-8 lg:gap-layout-12"
            >
              <Link
                href={href}
                className={cn(
                  'underline-offset-4 transition-colors duration-control ease-smooth',
                  'hover:text-foreground hover:underline focus-visible:underline'
                )}
              >
                {itemLabel}
              </Link>
              <span aria-hidden="true" className="opacity-50">
                {SEPARATOR}
              </span>
            </li>
          )
        )}
      </ol>
    </nav>
  );
}

export { Breadcrumbs };
