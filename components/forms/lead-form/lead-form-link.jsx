'use client';

import { useLeadEntry } from '@/components/forms/lead-form/lead-entry-provider';
import { LinkButton } from '@/components/ui/link-button/link-button';

const LEAD_FORM_ANCHOR = '#contacts';

function LeadFormLink({ children, entry, hasArrow, variant }) {
  const { open } = useLeadEntry();

  const handleClick = () => {
    open(entry);
  };

  return (
    <LinkButton
      href={LEAD_FORM_ANCHOR}
      variant={variant}
      hasArrow={hasArrow}
      onClick={handleClick}
    >
      {children}
    </LinkButton>
  );
}

export { LeadFormLink };
