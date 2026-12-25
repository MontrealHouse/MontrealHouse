'use client';

import { cn } from '@/lib/cn';
import { PHONE_HREF, PHONE_NUMBER } from '@/lib/site/site-phone';

const BINOTEL_NUMBER_CLASS = 'binct-phone-number-1';

function syncTrackedNumber(number) {
  const link = number.parentElement;

  function updatePhoneHref() {
    const digits = number.textContent.replace(/[^+\d]/g, '');
    const href = /^\+?\d+$/.test(digits) ? `tel:${digits}` : PHONE_HREF;

    if (link.getAttribute('href') !== href) {
      link.setAttribute('href', href);
    }
  }

  // Binotel replaces the contents of the marked element. Keep the icon in
  // the link and mirror changes from the marked number into its destination.
  const observer = new MutationObserver(updatePhoneHref);
  observer.observe(number, {
    characterData: true,
    childList: true,
    subtree: true,
  });
  updatePhoneHref();

  return () => observer.disconnect();
}

function SitePhone({ children, className, numberClassName, ...props }) {
  const hasIcon = Boolean(children);
  const trackedNumberRef = hasIcon ? syncTrackedNumber : undefined;

  return (
    <a
      {...props}
      className={cn(
        'binotel-phone',
        !hasIcon && BINOTEL_NUMBER_CLASS,
        className
      )}
      href={PHONE_HREF}
    >
      {children}
      <span
        ref={trackedNumberRef}
        className={cn(
          'phone-number',
          hasIcon && BINOTEL_NUMBER_CLASS,
          numberClassName
        )}
      >
        {PHONE_NUMBER}
      </span>
    </a>
  );
}

export { SitePhone };
