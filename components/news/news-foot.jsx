import { LeadFormLink } from '@/components/forms/lead-form/lead-form-link';
import { ButtonVariant } from '@/components/ui/button/button-variant';
import { LinkButton } from '@/components/ui/link-button/link-button';
import { cn } from '@/lib/cn';
import { LeadEntry } from '@/lib/validation/leads/lead-entry';

const FACEBOOK_SHARE_URL = 'https://www.facebook.com/sharer/sharer.php';
const FACEBOOK_SHARE_PARAM = 'u';

const toFacebookShareHref = pageUrl => {
  const url = new URL(FACEBOOK_SHARE_URL);

  url.searchParams.set(FACEBOOK_SHARE_PARAM, pageUrl);

  return url.href;
};

function NewsFoot({ className, labels, pageUrl }) {
  return (
    <div
      className={cn(
        'flex flex-col items-stretch gap-x-layout-24 gap-y-layout-16 md:flex-row md:flex-wrap md:items-center lg:gap-x-layout-36 lg:gap-y-layout-24 xl:gap-x-layout-48 xl:gap-y-layout-32',
        className
      )}
    >
      <LeadFormLink
        entry={LeadEntry.CALLBACK}
        variant={ButtonVariant.SOLID}
        className="md:min-w-[260px]"
        hasArrow
      >
        {labels.requestCall}
      </LeadFormLink>
      <LinkButton
        href={toFacebookShareHref(pageUrl)}
        variant={ButtonVariant.TEXT}
        className="self-start md:self-auto"
        hasArrow
      >
        {labels.share}
      </LinkButton>
    </div>
  );
}

export { NewsFoot };
