function LegalContacts({ contacts }) {
  return (
    <dl className="mt-layout-20 border-bs border-line md:mt-layout-28">
      {contacts.map(({ label, value, href }) => (
        <div
          key={label}
          className="grid gap-layout-4 border-be border-line py-layout-12 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-layout-16"
        >
          <dt className="text-label text-muted uppercase">{label}:</dt>
          <dd>
            {href ? (
              <a className="underline underline-offset-3" href={href}>
                {value}
              </a>
            ) : (
              value
            )}
          </dd>
        </div>
      ))}
    </dl>
  );
}

export { LegalContacts };
