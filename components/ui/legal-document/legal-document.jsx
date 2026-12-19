import { getTranslations } from 'next-intl/server';

import { Breadcrumbs } from '@/components/ui/breadcrumbs/breadcrumbs';
import { Heading1 } from '@/components/ui/heading-1/heading-1';
import { Heading2 } from '@/components/ui/heading-2/heading-2';
import { RichTextBlocks } from '@/components/ui/rich-text/rich-text-blocks';
import { cn } from '@/lib/cn';
import { LEGAL_ROUTES } from '@/lib/site/legal-routes';
import { HOME_HREF } from '@/lib/site/navigation';

import { LegalContents } from './legal-contents';

import styles from './legal-document.module.css';

const SHEET_ID = 'legal-sheet';
const PANEL_CLASS =
  'min-w-0 border-bs border-line-strong px-layout-8 pt-layout-16 nav-language:border-x md:px-layout-24 md:pt-layout-24 xl:px-layout-32 xl:pt-layout-32';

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

function LegalSection({ contentsItem, section }) {
  const { heading, blocks, contacts } = section;
  const { id, label, number } = contentsItem;
  const headingId = `${id}-heading`;

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      tabIndex={-1}
      className="mt-layout-40 grid scroll-mt-[calc(var(--spacing-header)+var(--spacing-layout-16))] items-start gap-x-layout-16 first:mt-0 nav-language:grid-cols-[3.5rem_minmax(0,34em)] lg:mt-layout-56 xl:grid-cols-[4.5rem_minmax(0,34em)] xl:gap-x-layout-24"
    >
      <span
        aria-hidden="true"
        className="mb-layout-8 text-label text-muted tabular-nums nav-language:mb-0 nav-language:text-number"
      >
        {number}
      </span>
      <div className="min-w-0">
        <Heading2 id={headingId} className="mb-layout-16 text-h3">
          <span className="sr-only">{heading.slice(0, -label.length)}</span>
          {label}
        </Heading2>
        <RichTextBlocks blocks={blocks} />
        {contacts ? <LegalContacts contacts={contacts} /> : null}
      </div>
    </section>
  );
}

async function LegalDocument({ document, documentType, locale }) {
  const [translate, translateFooter] = await Promise.all([
    getTranslations({ locale, namespace: 'Legal' }),
    getTranslations({ locale, namespace: 'Landing.footer' }),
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
    <main id="main" tabIndex={-1} className="scroll-mt-header">
      <article className="px-(--page-padding) pt-(--page-padding) pb-layout-48 lg:pb-layout-80 xl:pb-layout-120">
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
