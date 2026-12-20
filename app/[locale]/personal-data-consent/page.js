import { LegalDocument } from '@/components/ui/legal-document/legal-document';
import { getLegalDocument, getLegalMetadata } from '@/lib/site/legal-document';

const DOCUMENT_TYPE = 'consent';

export async function generateMetadata({ params }) {
  const { locale } = await params;

  return getLegalMetadata(locale, DOCUMENT_TYPE);
}

export default async function PersonalDataConsentPage({ params }) {
  const { locale } = await params;
  const document = await getLegalDocument(locale, DOCUMENT_TYPE);

  return (
    <LegalDocument
      document={document}
      documentType={DOCUMENT_TYPE}
      locale={locale}
    />
  );
}
