import { notFound } from 'next/navigation';

import { requireAdminPage } from '@/lib/auth/guard';

export default async function AdminCatchAllPage() {
  await requireAdminPage();

  notFound();
}
