import type { Metadata } from 'next';
import { ErrorPage } from '@/components/common/ErrorPage';

export const metadata: Metadata = { title: 'Page not found' };

/** Any address the website doesn't have (including built pages that aren't published), with the menu and footer around it. */
export default function NotFound() {
  return (
    <ErrorPage
      label="Page not found"
      code="404"
      title="Sorry, we can’t find that page."
      body="The page may have moved, or the address may have a typo. Try one of the links below, or get in touch and we’ll point you in the right direction."
    />
  );
}
