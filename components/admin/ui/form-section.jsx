import { useId } from 'react';

function FormSection({ children, description, title }) {
  const titleId = useId();

  return (
    <section
      aria-labelledby={titleId}
      className="flex min-w-0 flex-col gap-4 border p-4"
    >
      <header className="flex flex-col gap-1">
        <h2 id={titleId}>{title}</h2>
        <p>{description}</p>
      </header>
      {children}
    </section>
  );
}

export { FormSection };
