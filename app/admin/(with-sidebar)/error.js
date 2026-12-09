'use client';

import { RenderError } from '@/components/admin/layout/render-error';

export default function AdminError({ error, retry }) {
  return <RenderError error={error} retry={retry} />;
}
