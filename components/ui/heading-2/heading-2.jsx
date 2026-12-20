import { cn } from '@/lib/cn';

function Heading2({ children, className, ...props }) {
  return (
    <h2 {...props} className={cn('text-h2', className)}>
      {children}
    </h2>
  );
}

export { Heading2 };
