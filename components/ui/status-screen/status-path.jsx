'use client';

import { usePathname } from 'next/navigation';

import styles from './status-screen.module.css';

function StatusPath({ requestedPath }) {
  const encodedPath = usePathname();
  let path = requestedPath ?? encodedPath ?? '/';

  try {
    path = decodeURI(path);
  } catch {
    // A malformed escape remains visible in its original form.
  }

  return (
    <s className={styles.path} title={path}>
      {path}
    </s>
  );
}

export { StatusPath };
