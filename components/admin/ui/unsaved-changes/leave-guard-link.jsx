'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';

import { useUnsavedChangesContext } from '@/components/admin/ui/unsaved-changes/use-unsaved-changes-context';

function LeaveGuardLink({ href, ...props }) {
  const router = useRouter();
  const { hasUnsavedChanges, requestLeave } = useUnsavedChangesContext();

  const handleNavigate = event => {
    if (hasUnsavedChanges()) {
      event.preventDefault();
      requestLeave(() => router.push(href));
    }
  };

  return <Link {...props} href={href} onNavigate={handleNavigate} />;
}

export { LeaveGuardLink };
