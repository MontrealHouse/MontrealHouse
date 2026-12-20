const SCHEMA_CONTEXT = 'https://schema.org';

function StructuredData({ nodes }) {
  const data = { '@context': SCHEMA_CONTEXT, '@graph': nodes };
  const escapedJson = JSON.stringify(data).replace(/</g, '\\u003c');

  // A news title can contain markup. Escape '<' before embedding the JSON.
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: escapedJson }}
    />
  );
}

export { StructuredData };
