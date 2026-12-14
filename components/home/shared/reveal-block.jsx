import { Paragraph } from '@/components/ui/paragraph/paragraph';

import styles from './reveal.module.css';

function RevealBlock({ as: Element = Paragraph, children }) {
  return <Element className={styles.fade}>{children}</Element>;
}

export { RevealBlock };
