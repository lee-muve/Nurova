'use client';

import { useEffect } from 'react';
import { ErrorPage } from '@/components/common/ErrorPage';

/** A page that couldn't load, with the menu and footer around it. “Try again” loads the page again. */
export default function SiteError({ error, retry }: { error: Error & { digest?: string }; retry: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <ErrorPage
      label="Something went wrong"
      code="Oops"
      title="Sorry, this page didn’t load."
      body="Something went wrong on our side. Please try again in a moment. If it keeps happening, call us or use the contact page and we’ll help."
      onRetry={retry}
    />
  );
}
