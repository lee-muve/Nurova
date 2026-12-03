'use client';

import { useEffect } from 'react';
import { AdminErrorPanel } from '@/components/admin/AdminErrorPanel';

/** A dashboard page that couldn't load. Unsaved changes on the page may be lost, so the message says so. */
export default function AdminError({ error, retry }: { error: Error & { digest?: string }; retry: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);
  return (
    <AdminErrorPanel
      code="Oops"
      title="This part of the dashboard didn’t load."
      body={`Please try again. If you were in the middle of editing, your last saved version is safe.${error.digest ? ` If it keeps happening, tell your developer this code: ${error.digest}` : ''}`}
      onRetry={retry}
    />
  );
}
