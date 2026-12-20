import { cn } from '@/lib/cn';
import { PHONE_HREF, PHONE_NUMBER } from '@/lib/site/site-phone';

function SitePhone({ children, className, numberClassName, ...props }) {
  return (
    <a {...props} className={cn('binotel-phone', className)} href={PHONE_HREF}>
      {children}
      <span className={cn('phone-number', numberClassName)}>
        {PHONE_NUMBER}
      </span>
    </a>
  );
}

export { SitePhone };
