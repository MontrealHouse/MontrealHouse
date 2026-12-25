'use client';

import { useLeadEntry } from '@/components/forms/lead-form/lead-entry-provider';
import { LinkButton } from '@/components/ui/link-button/link-button';
import { CONTACTS_ANCHOR } from '@/lib/site/navigation';

function LeadFormLink({ children, className, entry, hasArrow, variant }) {
  const { open } = useLeadEntry();

  const handleClick = () => {
    open(entry);
  };

  return (
    <LinkButton
      className={className}
      href={CONTACTS_ANCHOR}
      variant={variant}
      hasArrow={hasArrow}
      onClick={handleClick}
    >
      {children}
    </LinkButton>
  );
}

export { LeadFormLink };
