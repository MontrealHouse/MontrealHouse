import styles from './reveal.module.css';

function RevealLine({ children }) {
  return (
    <span className={styles.line}>
      <span className={styles.lineContent}>{children}</span>
    </span>
  );
}

export { RevealLine };
