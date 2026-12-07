import Link from 'next/link';

const COPY = {
  title: 'Сторінку не знайдено',
  home: 'На головну',
};

export default function RootNotFound() {
  return (
    <main>
      <h1>{COPY.title}</h1>
      <Link href="/">{COPY.home}</Link>
    </main>
  );
}
