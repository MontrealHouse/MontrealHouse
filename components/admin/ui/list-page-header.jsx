import Link from 'next/link';

function ListPageHeader({ createHref, createLabel, description, title }) {
  return (
    <header className="flex flex-wrap items-start justify-between gap-4">
      <div className="flex min-w-0 flex-1 flex-col gap-2">
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
      {createHref ? (
        <Link href={createHref} className="underline">
          {createLabel}
        </Link>
      ) : null}
    </header>
  );
}

export { ListPageHeader };
