import { getTranslations } from 'next-intl/server';

import { ButtonPreviewRow } from '@/components/admin/design/button-preview-row';
import { Button } from '@/components/ui/button/button';
import { ButtonSize } from '@/components/ui/button/button-size';
import { ButtonVariant } from '@/components/ui/button/button-variant';
import { Heading1 } from '@/components/ui/heading-1/heading-1';
import { Heading2 } from '@/components/ui/heading-2/heading-2';
import { Heading3 } from '@/components/ui/heading-3/heading-3';
import { LinkButton } from '@/components/ui/link-button/link-button';
import { Section } from '@/components/ui/section/section';
import { SectionSurface } from '@/components/ui/section/section-surface';
import { AdminMessages } from '@/lib/admin/messages';
import { getPageMetadata } from '@/lib/admin/page-metadata';
import { requireAdminPage } from '@/lib/auth/guard';
import { Permission } from '@/lib/auth/permissions';

const EXTERNAL_EXAMPLE_HREF = 'https://montreal.ua/';

const getSurfaceIds = surface => {
  const id = `design-${surface}`;

  return { id, titleId: `${id}-title` };
};

export async function generateMetadata() {
  return getPageMetadata(AdminMessages.DESIGN, 'title');
}

export default async function AdminDesignPage() {
  await requireAdminPage(Permission.VIEW_DESIGN);

  const translate = await getTranslations(AdminMessages.DESIGN);

  return (
    <div className="flex flex-col gap-layout-24">
      <header className="flex flex-col gap-layout-8">
        <Heading1>{translate('title')}</Heading1>
        <p>{translate('description')}</p>
      </header>
      {Object.values(SectionSurface).map(surface => {
        const { id, titleId } = getSurfaceIds(surface);

        return (
          <Section key={surface} id={id} titleId={titleId} surface={surface}>
            <Heading2 id={titleId}>{translate(`surfaces.${surface}`)}</Heading2>
            <div className="mt-layout-24 flex flex-col gap-layout-24">
              <Heading3>{translate('rows.rest')}</Heading3>
              <ButtonPreviewRow translate={translate} />
              <Heading3>{translate('rows.disabled')}</Heading3>
              <ButtonPreviewRow disabled translate={translate} />
              <Heading3>{translate('rows.more')}</Heading3>
              <div className="flex flex-wrap items-center gap-layout-16">
                <Button
                  variant={ButtonVariant.SOLID}
                  size={ButtonSize.SMALL}
                  hasArrow
                >
                  {translate('buttons.small')}
                </Button>
                <LinkButton
                  variant={ButtonVariant.OUTLINE}
                  hasArrow
                  href={`#${id}`}
                >
                  {translate('buttons.link')}
                </LinkButton>
                <LinkButton
                  variant={ButtonVariant.TEXT}
                  hasArrow
                  href={EXTERNAL_EXAMPLE_HREF}
                >
                  {translate('buttons.external')}
                </LinkButton>
              </div>
            </div>
          </Section>
        );
      })}
    </div>
  );
}
