import Link from 'next/link';

import { ADMIN_ROOT } from '@/lib/admin/routes';

function StatusMessage({ backLabel, children, description, title }) {
  return (
    <div className="flex max-w-3xl flex-col gap-4">
      <h1>{title}</h1>
      <p>{description}</p>
      {children}
      <Link href={ADMIN_ROOT} className="self-start underline">
        {backLabel}
      </Link>
    </div>
  );
}

export { StatusMessage };
