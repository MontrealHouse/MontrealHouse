import styles from './lead-form.module.css';

const SIGN_SIZE = 56;

function LeadThankYouSign() {
  return (
    <svg
      viewBox="0 0 94.49 93.99"
      width={SIGN_SIZE}
      height={SIGN_SIZE}
      aria-hidden="true"
      className={styles.sign}
    >
      <path pathLength="1" d="M4 4h86.5v86H4z" className={styles.signFrame} />
      <path
        pathLength="1"
        d="M21 76V21h17.5v52h17.5V21h17.5v55"
        className={styles.signLetter}
      />
    </svg>
  );
}

export { LeadThankYouSign };
