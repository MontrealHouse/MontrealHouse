import { cn } from '@/lib/cn';

function Alert({ children, className }) {
  return (
    <div role="alert" className={cn('border px-3 py-2', className)}>
      {children}
    </div>
  );
}

export { Alert };
