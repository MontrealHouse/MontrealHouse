'use client';

import { useEffect } from 'react';

import { recordVisitEntry } from '@/lib/leads/visit-entry';

function VisitEntryRecorder() {
  useEffect(() => {
    recordVisitEntry();
  }, []);

  return null;
}

export { VisitEntryRecorder };
