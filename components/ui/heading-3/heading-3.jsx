import { cn } from '@/lib/cn';

function Heading3({ children, className, ...props }) {
  return (
    <h3 {...props} className={cn('text-h3', className)}>
      {children}
    </h3>
  );
}

export { Heading3 };
