import { Paragraph } from '@/components/ui/paragraph/paragraph';
import { cn } from '@/lib/cn';

import styles from './reveal.module.css';

function RevealBlock({
  as: Element = Paragraph,
  children,
  className,
  hasClip = false,
}) {
  const revealClass = hasClip ? styles.clip : styles.fade;

  return <Element className={cn(revealClass, className)}>{children}</Element>;
}

export { RevealBlock };
