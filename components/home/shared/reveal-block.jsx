import styles from './reveal.module.css';

function RevealBlock({ as: Element = 'p', children }) {
  return <Element className={styles.fade}>{children}</Element>;
}

export { RevealBlock };
