import { useId } from 'react';

import { Badge } from '@/components/ui/badge/badge';

function FormSection({
  children,
  description,
  meta,
  scope,
  scopeVariant,
  title,
}) {
  const titleId = useId();

  return (
    <section
      aria-labelledby={titleId}
      className="flex min-w-0 flex-col gap-layout-24 border border-line p-layout-24"
    >
      <header className="flex flex-col gap-layout-4">
        <div className="flex flex-wrap items-center gap-layout-12">
          <h2 id={titleId} className="text-panel-title text-foreground">
            {title}
          </h2>
          {meta}
          {scope ? <Badge variant={scopeVariant}>{scope}</Badge> : null}
        </div>
        <p className="text-functional text-foreground">{description}</p>
      </header>
      {children}
    </section>
  );
}

export { FormSection };
