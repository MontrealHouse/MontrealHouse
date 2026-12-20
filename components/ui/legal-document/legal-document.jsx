import { getTranslations } from 'next-intl/server';

import { Breadcrumbs } from '@/components/ui/breadcrumbs/breadcrumbs';
import { Heading1 } from '@/components/ui/heading-1/heading-1';
import { RichTextBlocks } from '@/components/ui/rich-text/rich-text-blocks';
import { StructuredData } from '@/components/ui/structured-data/structured-data';
import { cn } from '@/lib/cn';
import { getSiteStructuredData } from '@/lib/seo/site-structured-data';
import { LEGAL_ROUTES } from '@/lib/site/legal-routes';
import { HOME_HREF } from '@/lib/site/navigation';

import { LegalContents } from './legal-contents';
import { LegalSection } from './legal-section';

import styles from './legal-document.module.css';

const SHEET_ID = 'legal-sheet';
const PANEL_CLASS =
  'min-w-0 border-bs border-line-strong px-layout-8 pt-layout-16 nav-language:border-x md:px-layout-24 md:pt-layout-24 xl:px-layout-32 xl:pt-layout-32';

async function LegalDocument({ document, documentType, locale }) {
  const [translate, translateFooter, structuredData] = await Promise.all([
    getTranslations({ locale, namespace: 'Legal' }),
    getTranslations({ locale, namespace: 'Landing.footer' }),
    getSiteStructuredData(locale),
  ]);
  const crumbs = [
    { href: HOME_HREF, label: translate('home') },
    { label: translateFooter(LEGAL_ROUTES[documentType].label) },
  ];
  const contentsItems = document.sections.map(({ heading }, index) => ({
    id: `s${index + 1}`,
    number: String(index + 1).padStart(2, '0'),
    label: heading.slice(heading.indexOf(' ') + 1),
  }));

  return (
    <main
      id="main"
      data-legal-document=""
      tabIndex={-1}
      className="scroll-mt-header"
    >
      <StructuredData nodes={structuredData} />
      <article className="site-container px-(--page-padding) pt-(--page-padding) pb-layout-48 lg:pb-layout-80 xl:pb-layout-120">
        <header>
          <Breadcrumbs label={translate('breadcrumbs')} items={crumbs} />
          <Heading1 className="mt-layout-16 text-legal-title text-balance wrap-break-word lg:mt-layout-48">
            {document.title}
          </Heading1>
        </header>
        <div
          id={SHEET_ID}
          className="mt-layout-32 grid gap-gutter lg:mt-layout-72 lg:grid-cols-8"
        >
          <aside
            className={cn(PANEL_CLASS, styles.contentsPanel, 'lg:col-span-3')}
          >
            <LegalContents
              label={translate('contents')}
              items={contentsItems}
              sheetId={SHEET_ID}
            />
          </aside>
          <div
            className={cn(
              PANEL_CLASS,
              'pb-layout-32 text-article wrap-anywhere lg:col-span-5 lg:pb-layout-56'
            )}
          >
            {document.intro.length ? (
              <div className="mb-layout-40 max-w-[34em] nav-language:ms-layout-72 lg:mb-layout-56 xl:ms-layout-96">
                <RichTextBlocks blocks={document.intro} />
              </div>
            ) : null}
            {document.sections.map((section, index) => (
              <LegalSection
                key={contentsItems[index].id}
                section={section}
                contentsItem={contentsItems[index]}
              />
            ))}
          </div>
        </div>
      </article>
    </main>
  );
}

export { LegalDocument };
