import { useId } from 'react';

import { Badge } from '@/components/ui/badge/badge';

function FormSection({ children, description, scope, scopeVariant, title }) {
  const titleId = useId();

  return (
    <section
      aria-labelledby={titleId}
      className="flex min-w-0 flex-col gap-4 border p-4"
    >
      <header className="flex flex-col gap-1">
        <div className="flex flex-wrap items-center gap-brand-8">
          <h2 id={titleId}>{title}</h2>
          {scope ? <Badge variant={scopeVariant}>{scope}</Badge> : null}
        </div>
        <p>{description}</p>
      </header>
      {children}
    </section>
  );
}

export { FormSection };
