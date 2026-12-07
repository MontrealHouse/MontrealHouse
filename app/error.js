'use client';

import Link from 'next/link';

import { ErrorScreen } from '@/components/ui/status-screen/error-screen';

const COPY = {
  title: 'Щось пішло не так',
  retry: 'Спробувати ще раз',
  home: 'На головну',
};

export default function RootError({ error, retry }) {
  return (
    <ErrorScreen
      copy={COPY}
      digest={error?.digest}
      homeComponent={Link}
      onRetry={retry}
    />
  );
}
