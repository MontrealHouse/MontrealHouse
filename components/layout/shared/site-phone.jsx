import { cn } from '@/lib/cn';

const PHONE_NUMBER = '+38 044 334 63 08';
const PHONE_HREF = `tel:${PHONE_NUMBER.replaceAll(' ', '')}`;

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
