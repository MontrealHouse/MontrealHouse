function RecordDates({ rows }) {
  if (rows.length === 0) {
    return null;
  }

  return (
    <dl className="flex flex-col gap-layout-8 text-functional">
      {rows.map(({ by, key, label, value }) => (
        <div key={key}>
          <dt className="text-muted">{label}</dt>
          <dd className="text-foreground">{value}</dd>
          {by ? <dd className="text-fine text-muted">{by}</dd> : null}
        </div>
      ))}
    </dl>
  );
}

export { RecordDates };
