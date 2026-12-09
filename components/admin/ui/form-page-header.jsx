import Link from 'next/link';

function FormPageHeader({ backHref, backLabel, subtitle, title }) {
  return (
    <header className="flex flex-col items-start gap-4">
      <Link href={backHref} className="underline">
        {backLabel}
      </Link>
      <div className="flex flex-col gap-1">
        <h1>{title}</h1>
        {subtitle ? <p>{subtitle}</p> : null}
      </div>
    </header>
  );
}

export { FormPageHeader };
